// Mensajes de "coach" con datos reales. Puro y determinista: se puede usar en server o client.

export type PipelineStage = "desembolso" | "contrato" | "comite";

export interface PipelineItem {
  id: string;
  cliente: string;
  monto: number;
  etapa: PipelineStage;
}

export interface CoachInput {
  achieved: number;
  goal: number;
  /** Días hábiles que quedan en el mes, incluido hoy. Opcional. */
  businessDaysLeft?: number;
  /** Solicitudes del asesor que aún pueden desembolsarse este mes. Opcional. */
  pipeline?: PipelineItem[];
  /** Siguiente escalón después del 100% (p. ej. 1.2 = 120%). */
  stretchRatio?: number;
  format: (n: number) => string;
}

export interface CoachMessage {
  tone: "behind" | "near" | "done";
  headline: string;
  detail?: string;
  /** Texto corto para la línea de estado (siempre visible). */
  status: string;
}

const STAGE_LABEL: Record<PipelineStage, string> = {
  desembolso: "en desembolso",
  contrato: "en firma de contrato",
  comite: "en comité",
};
// Qué tan cerca está de convertirse en desembolso (menor = más seguro).
const STAGE_RANK: Record<PipelineStage, number> = { desembolso: 0, contrato: 1, comite: 2 };

const firstName = (full: string) => full.trim().split(/\s+/)[0] ?? full;

export function getCoachMessage({
  achieved,
  goal,
  businessDaysLeft,
  pipeline = [],
  stretchRatio = 1.2,
  format,
}: CoachInput): CoachMessage {
  const safeGoal = goal > 0 ? goal : 1;
  const ratio = achieved / safeGoal;
  const pct = Math.round(ratio * 100);

  // ── Meta cumplida o superada: reconocer y mostrar el siguiente escalón ──
  if (ratio >= 1) {
    const extra = achieved - goal;
    const stretch = Math.round(goal * stretchRatio);
    const toStretch = stretch - achieved;
    const headline = extra > 0 ? `Superaste la meta por ${format(extra)}.` : "Cumpliste la meta del mes.";
    const detail =
      toStretch > 0
        ? `Con ${format(toStretch)} más llegas al ${Math.round(stretchRatio * 100)}%.`
        : `Ya pasaste el ${Math.round(stretchRatio * 100)}%. Cada desembolso suma a tu bonificación.`;
    return {
      tone: "done",
      headline,
      detail,
      status: `${pct}% de la meta · ${extra > 0 ? "meta superada" : "meta cumplida"}`,
    };
  }

  // ── Por debajo: brecha, ritmo y la acción concreta que la cierra ──
  const gap = goal - achieved;
  const near = ratio >= 0.9;
  const days = businessDaysLeft !== undefined ? Math.max(0, Math.floor(businessDaysLeft)) : undefined;
  const perDay = days && days > 0 ? Math.ceil(gap / days / 100) * 100 : undefined;

  // 1) Una sola solicitud que cubre la brecha: la más segura y, a igual etapa, la de menor monto.
  const sorted = [...pipeline].sort((a, b) => STAGE_RANK[a.etapa] - STAGE_RANK[b.etapa] || a.monto - b.monto);
  const single = sorted.find((p) => p.monto >= gap);

  // 2) Si ninguna alcanza sola: cuántas (de mayor monto) hacen falta.
  let needed = 0;
  if (!single && pipeline.length) {
    let acc = 0;
    for (const p of [...pipeline].sort((a, b) => b.monto - a.monto)) {
      acc += p.monto;
      needed++;
      if (acc >= gap) break;
    }
    if (acc < gap) needed = -1; // el pipeline no alcanza
  }

  let detail: string | undefined;
  if (single) {
    detail = `La solicitud de ${firstName(single.cliente)} (${format(single.monto)}, ${STAGE_LABEL[single.etapa]}) te lleva a la meta.`;
  } else if (needed > 0) {
    detail = `Cerrando ${needed} de tus solicitudes en curso llegas a la meta.`;
  } else if (needed === -1) {
    detail = "Tus solicitudes en curso no alcanzan: necesitas sumar nuevas evaluaciones.";
  }

  let headline: string;
  if (days === 0) headline = `Hoy es el último día hábil. Te faltan ${format(gap)}.`;
  else if (days !== undefined && perDay)
    headline = `Te faltan ${format(gap)} en ${days} ${days === 1 ? "día hábil" : "días hábiles"}.`;
  else headline = `Te faltan ${format(gap)} para la meta.`;

  // Ritmo como primera línea del detalle: la acción diaria va antes que la solicitud sugerida.
  const paceLine = perDay ? `Necesitas ${format(perDay)} por día.` : undefined;
  detail = [paceLine, detail].filter(Boolean).join(" ") || undefined;

  const pace = perDay ? ` · ${format(perDay)}/día` : "";
  return {
    tone: near ? "near" : "behind",
    headline,
    detail,
    status: near
      ? `¡Casi! ${pct}% · faltan ${format(gap)}${pace}`
      : `${pct}% de la meta · faltan ${format(gap)}${pace}`,
  };
}
