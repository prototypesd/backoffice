import type {
  PerfilRequisitos,
} from "../requisitos/requisitos.types";

export interface ExpedienteDemo {
  solicitudId: string;
  nombre: string;
  carnet?: string;
  celular?: string;
  edad?: number;
  estadoCivil?: string;
  domicilio?: string;
  actividad?: string;
  negocio?: string;
  ingresoMensual?: number;
  segundaActividad?: boolean;
  deudasDeclaradas?: string;
  antiguedadLaboral?: number;
  vivienda?: string;
  montoSolicitado?: number;
  plazoMeses?: number;
  garantia?: string;
  patrimonio?: string[];

  etapa: "Asignada" | "Evaluación";
  estadoDetalle: string;
  actualizado: string;
  horaActualizacion: string;
  asesor?: string;
  ciudad?: string;
  canal?: string;
  origen?: string;
  contactoPrevio?: {
    canal: string;
    fecha: string;
    resultado: string;
    registradoPor: string;
  };

  perfilInicial?: PerfilRequisitos;
}

export const EXPEDIENTES_DEMO: ExpedienteDemo[] = [
  {
    solicitudId: "KIVO-WEB-036-2026-LP",
    nombre: "Vanesa Colque Layme",
    montoSolicitado: 63000,
    plazoMeses: 12,
    etapa: "Asignada",
    estadoDetalle: "",
    actualizado: "26/11/2026",
    horaActualizacion: "02:53 p. m.",
  },
  {
    solicitudId: "KIVO-WEB-037-2026-LP",
    nombre: "Efraín Espinoza Limachi",
    carnet: "9051103",
    celular: "67995895",
    estadoCivil: "Casado(a)",
    domicilio: "Calle Tarija N.º 1404",
    negocio: "Constructora Huayna",
    ingresoMensual: 14100,
    montoSolicitado: 54000,
    plazoMeses: 24,
    garantia: "A sola firma",

    etapa: "Evaluación",
    estadoDetalle: "En evaluación socioeconómica",
    actualizado: "26/11/2026",
    horaActualizacion: "06:15 p. m.",
    asesor: "Asesor 1",
    ciudad: "La Paz",
    canal: "Web",
    origen: "Directo",

    contactoPrevio: {
      canal: "Todas las anteriores",
      fecha: "26 nov 2026, 06:13 p. m.",
      resultado: "Conforme",
      registradoPor: "Asesor 1",
    },

    perfilInicial: {
      solicitudId: "KIVO-WEB-037-2026-LP",
      actividad: "INDEPENDIENTE",
      segundaActividad: false,
      vivienda: "PROPIA",
      edad: 28,
      antiguedadLaboralMeses: 91,
      pasivos: [],
      patrimonio: {
        vehiculo: true,
        documentoPorCobrar: false,
        otros: false,
      },
      garante: {
        requerido: false,
        motivos: [],
      },
    },
  },
  {
    solicitudId: "KIVO-WEB-035-2026-LP",
    nombre: "Ana Aliaga Espinoza",
    montoSolicitado: 10000,
    plazoMeses: 24,
    etapa: "Evaluación",
    estadoDetalle: "Requisitos pendientes",
    actualizado: "26/11/2026",
    horaActualizacion: "03:41 p. m.",
  },
  {
    solicitudId: "KIVO-WEB-020-2026-AL",
    nombre: "Ximena Aliaga Paredes",
    montoSolicitado: 12000,
    plazoMeses: 12,
    etapa: "Evaluación",
    estadoDetalle: "Requisitos pendientes",
    actualizado: "26/11/2026",
    horaActualizacion: "03:41 p. m.",
  },
  {
    solicitudId: "KIVO-APP-065-2026-LP",
    nombre: "Gonzalo Poma Rivera",
    montoSolicitado: 62000,
    plazoMeses: 12,
    etapa: "Evaluación",
    estadoDetalle: "En evaluación socioeconómica",
    actualizado: "26/11/2026",
    horaActualizacion: "03:39 p. m.",
  },
];

const VIVIENDAS = {
  PROPIA: "Propia",
  FAMILIAR: "Familiar",
  ALQUILER: "Alquiler",
  ANTICRETICO: "Anticrético",
} as const;

export function obtenerExpedienteDemo(
  id: string,
): ExpedienteDemo | null {
  const original = EXPEDIENTES_DEMO.find(
    item => item.solicitudId === id,
  );

  if (!original) return null;

  const expediente = structuredClone(original);
  const perfil = expediente.perfilInicial;

  if (!perfil) return expediente;

  return {
    ...expediente,
    edad: perfil.edad,
    antiguedadLaboral:
      perfil.antiguedadLaboralMeses,
    actividad:
      perfil.actividad === "INDEPENDIENTE"
        ? "Independiente"
        : "Asalariado",
    segundaActividad: perfil.segundaActividad,
    vivienda: VIVIENDAS[perfil.vivienda],
    deudasDeclaradas:
      perfil.pasivos.length
        ? perfil.pasivos.map(
            item => item.entidad,
          ).join(", ")
        : "Sin deudas",
    patrimonio: [
      ...(perfil.patrimonio.vehiculo
        ? ["Vehículo"] : []),
      ...(perfil.patrimonio.documentoPorCobrar
        ? ["Documento por cobrar"] : []),
      ...(perfil.patrimonio.otros
        ? ["Otros bienes"] : []),
    ],
  };
}

export function formatoMonto(
  monto?: number,
  decimales = 2,
): string {
  if (monto === undefined) return "Pendiente";

  return `Bs ${monto.toLocaleString("en-US", {
    minimumFractionDigits: decimales,
    maximumFractionDigits: decimales,
  })}`;
}

export function formatoPlazo(
  meses?: number,
): string {
  return meses === undefined
    ? "Pendiente"
    : `${meses} meses`;
}

export const solicitudesDemo =
  EXPEDIENTES_DEMO.map(item => [
    item.solicitudId,
    item.nombre,
    item.montoSolicitado?.toLocaleString(
      "en-US",
    ) ?? "—",
    formatoPlazo(item.plazoMeses),
    item.etapa,
    item.estadoDetalle,
    item.horaActualizacion,
    item.actualizado,
  ]);


function normalizarBusqueda(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function buscarSolicitudesDemo(
  query = "",
  etapa?: string,
) {
  const termino = normalizarBusqueda(query);

  return solicitudesDemo.filter(row => {
    if (etapa && row[4] !== etapa) {
      return false;
    }

    const expediente =
      EXPEDIENTES_DEMO.find(
        item => item.solicitudId === row[0],
      );

    const contenido = normalizarBusqueda([
      ...row,
      expediente?.carnet ?? "",
    ].join(" "));

    return contenido.includes(termino);
  });
}
