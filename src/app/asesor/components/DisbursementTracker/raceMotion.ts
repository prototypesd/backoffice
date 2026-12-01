// Motion helpers for GoalRace — pure functions, safe on server and client (no window, no Date).

/** Curva del auto: aceleración progresiva + frenado largo y suave. */
export const RACE_EASE = [0.62, 0, 0.18, 1] as const;
export const RACE_EASE_CSS = `cubic-bezier(${RACE_EASE.join(",")})`;

const bez = (a: number, b: number, t: number) =>
  3 * a * (1 - t) ** 2 * t + 3 * b * (1 - t) * t ** 2 + t ** 3;

/**
 * Fracción del tiempo total en la que la curva alcanza `progress` (0–1).
 * Sirve para sincronizar el movimiento de la bandera con el instante exacto
 * en que el auto la cruza.
 */
export function timeAtProgress(progress: number, [x1, y1, x2, y2] = RACE_EASE): number {
  const target = Math.min(1, Math.max(0, progress));
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 28; i++) {
    const mid = (lo + hi) / 2;
    if (bez(y1, y2, mid) < target) lo = mid;
    else hi = mid;
  }
  return bez(x1, x2, (lo + hi) / 2);
}

export interface RaceLayout {
  ratio: number;      // cumplimiento real (1 = 100%)
  carPct: number;     // posición del frente del auto, % del ancho del track
  flagPct: number;    // posición de la bandera, % del ancho del track
  durationMs: number; // 1200–1800 ms según distancia
  flagDelayMs: number;
  spinDeg: number;    // giro total de las ruedas
  reached: boolean;
  exceeded: boolean;
  near: boolean;      // 90–99%: "¡Casi!"
}

/** Calcula todo el layout a partir de los datos reales. Determinista → sin problemas de hidratación. */
export function getRaceLayout(achieved: number, goal: number): RaceLayout {
  const safeGoal = goal > 0 ? goal : 1;
  const ratio = Math.max(0, achieved / safeGoal);
  const shown = Math.min(ratio, 1.5);              // tope visual: 150%
  const scale = Math.max(1.14, shown * 1.07);      // deja aire a la derecha de la bandera / del auto
  const carPct = (shown / scale) * 100;
  const flagPct = (1 / scale) * 100;
  const durationMs = Math.round(1200 + 600 * Math.min(shown / 1.2, 1));
  const reached = ratio >= 1;
  const flagDelayMs = reached ? Math.round(timeAtProgress(flagPct / carPct) * durationMs) : 0;

  return {
    ratio,
    carPct,
    flagPct,
    durationMs,
    flagDelayMs,
    spinDeg: Math.round(shown * 900),
    reached,
    exceeded: ratio > 1.0049, // > 100% al redondear
    near: !reached && ratio >= 0.9,
  };
}
