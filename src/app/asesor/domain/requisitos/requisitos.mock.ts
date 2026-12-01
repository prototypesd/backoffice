import type {
  PerfilRequisitos,
} from "./requisitos.types";

import {
  EXPEDIENTES_DEMO,
  obtenerExpedienteDemo,
} from "../expediente/expediente.mock";

export const perfilesDemo: Record<
  string,
  PerfilRequisitos
> = Object.fromEntries(
  EXPEDIENTES_DEMO.flatMap(item =>
    item.perfilInicial
      ? [[
          item.solicitudId,
          structuredClone(item.perfilInicial),
        ]]
      : []
  )
);

export function obtenerPerfilDemo(
  id: string,
): PerfilRequisitos | null {
  return obtenerExpedienteDemo(id)
    ?.perfilInicial ?? null;
}
