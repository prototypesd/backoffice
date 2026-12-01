import type {
  PerfilRequisitos,
  DefinicionRequisito,
  RequisitoGenerado,
  GrupoRequisitos,
  MotivoGarante,
} from "./requisitos.types";

import {
  CATEGORIAS,
  GENERALES,
  ASALARIADO,
  INDEPENDIENTE,
  SEGUNDA_ACTIVIDAD,
  VIVIENDA_PROPIA,
  VIVIENDA_FAMILIAR,
  VIVIENDA_ALQUILER,
  VIVIENDA_ANTICRETICO,
  PASIVOS,
  VEHICULO,
  DOCUMENTO_POR_COBRAR,
  OTRO_PATRIMONIO,
  GARANTE_GENERAL,
  GARANTE_PROPIA,
  GARANTE_FAMILIAR,
} from "./requisitos.catalog";

export function evaluarGarante(perfil: PerfilRequisitos) {
  const motivos = new Set<MotivoGarante>(
    perfil.garante.motivos,
  );

  if (
    perfil.vivienda === "ALQUILER" ||
    perfil.vivienda === "ANTICRETICO"
  ) {
    motivos.add("VIVIENDA");
  }

  if (perfil.edad !== undefined && perfil.edad < 25) {
    motivos.add("EDAD");
  }

  if (
    perfil.antiguedadLaboralMeses !== undefined &&
    perfil.antiguedadLaboralMeses <= 12
  ) {
    motivos.add("ANTIGUEDAD_LABORAL");
  }

  return {
    requiereRevision:
      perfil.garante.requerido || motivos.size > 0,
    confirmado: perfil.garante.requerido,
    motivos: Array.from(motivos),
  };
}

export function obtenerDecisionGarante(
  perfil: PerfilRequisitos,
) {
  if (perfil.garante.decision) {
    return perfil.garante.decision;
  }

  if (perfil.garante.requerido) {
    return "REQUIERE";
  }

  return evaluarGarante(perfil).requiereRevision
    ? "PENDIENTE"
    : "NO_REQUIERE";
}

export function validarDecisionGarante(
  perfil: PerfilRequisitos,
): boolean {
  const revision = evaluarGarante(perfil);
  const garante = perfil.garante;
  const decision = obtenerDecisionGarante(perfil);

  if (decision === "PENDIENTE") {
    return false;
  }

  if (decision === "NO_REQUIERE") {
    return !garante.requerido && (
      !revision.requiereRevision ||
      Boolean(garante.justificacion?.trim())
    );
  }

  return garante.requerido && (
    garante.vivienda === "PROPIA" ||
    (
      garante.vivienda === "FAMILIAR" &&
      garante.familiarPrimerGrado === true
    )
  );
}

export function generarRequisitos(
  perfil: PerfilRequisitos,
): GrupoRequisitos[] {
  const resultado: RequisitoGenerado[] = [];

  function agregar(
    items: DefinicionRequisito[],
    sufijo = "",
    detalle = "",
  ) {
    for (const item of items) {
      resultado.push({
        ...item,
        alternativas: item.alternativas
          ? [...item.alternativas]
          : undefined,
        id: `${perfil.solicitudId}:${item.codigo}${sufijo}`,
        descripcion: detalle
          ? `${item.descripcion} · ${detalle}`
          : item.descripcion,
        estado: "PENDIENTE",
        archivos: [],
        seleccionado:
          item.aplicabilidad === "OBLIGATORIO",
      });
    }
  }

  agregar(GENERALES);

  agregar(
    perfil.actividad === "ASALARIADO"
      ? ASALARIADO
      : INDEPENDIENTE,
  );

  if (perfil.segundaActividad) {
    agregar(SEGUNDA_ACTIVIDAD);
  }

  switch (perfil.vivienda) {
    case "PROPIA":
      agregar(VIVIENDA_PROPIA);
      break;
    case "FAMILIAR":
      agregar(VIVIENDA_FAMILIAR);
      break;
    case "ALQUILER":
      agregar(VIVIENDA_ALQUILER);
      break;
    case "ANTICRETICO":
      agregar(VIVIENDA_ANTICRETICO);
      break;
  }

  for (const pasivo of perfil.pasivos) {
    agregar(PASIVOS, `:${pasivo.id}`, pasivo.entidad);
  }

  if (perfil.patrimonio.vehiculo) {
    agregar(VEHICULO);
  }

  if (perfil.patrimonio.documentoPorCobrar) {
    agregar(DOCUMENTO_POR_COBRAR);
  }

  if (perfil.patrimonio.otros) {
    agregar(OTRO_PATRIMONIO);
  }

  if (perfil.garante.requerido) {
    agregar(GARANTE_GENERAL);

    if (perfil.garante.vivienda === "PROPIA") {
      agregar(GARANTE_PROPIA);
    }

    if (perfil.garante.vivienda === "FAMILIAR") {
      agregar(GARANTE_FAMILIAR);
    }
  }

  return Object.entries(CATEGORIAS)
    .map(([categoria, titulo]) => ({
      categoria: categoria as GrupoRequisitos["categoria"],
      titulo,
      requisitos: resultado.filter(
        item => item.categoria === categoria,
      ),
    }))
    .filter(grupo => grupo.requisitos.length > 0);
}
