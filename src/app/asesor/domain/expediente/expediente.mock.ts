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
    "solicitudId": "KIVO-QA-01-2026-LP",
    "nombre": "Alejandro Demo",
    "carnet": "QA-CI-0001",
    "celular": "00000000",
    "estadoCivil": "Casado(a)",
    "domicilio": "Domicilio ficticio QA-01",
    "negocio": "Administración",
    "ingresoMensual": 8500,
    "montoSolicitado": 25000,
    "plazoMeses": 12,
    "garantia": "A sola firma",
    "etapa": "Asignada",
    "estadoDetalle": "Caso de prueba",
    "actualizado": "01/12/2026",
    "horaActualizacion": "02:30 p. m.",
    "asesor": "Asesor 1",
    "ciudad": "La Paz",
    "canal": "Web",
    "origen": "Directo",
    "perfilInicial": {
      "solicitudId": "KIVO-QA-01-2026-LP",
      "actividad": "ASALARIADO",
      "segundaActividad": false,
      "vivienda": "PROPIA",
      "edad": 35,
      "antiguedadLaboralMeses": 60,
      "pasivos": [],
      "patrimonio": {
        "vehiculo": true,
        "documentoPorCobrar": false,
        "otros": false
      },
      "garante": {
        "requerido": false,
        "motivos": []
      }
    }
  },
  {
    "solicitudId": "KIVO-QA-02-2026-LP",
    "nombre": "Valeria Demo",
    "carnet": "QA-CI-0002",
    "celular": "00000000",
    "estadoCivil": "Casado(a)",
    "domicilio": "Domicilio ficticio QA-02",
    "negocio": "Comercio minorista",
    "ingresoMensual": 14000,
    "montoSolicitado": 45000,
    "plazoMeses": 24,
    "garantia": "A sola firma",
    "etapa": "Asignada",
    "estadoDetalle": "Caso de prueba",
    "actualizado": "01/12/2026",
    "horaActualizacion": "02:30 p. m.",
    "asesor": "Asesor 1",
    "ciudad": "La Paz",
    "canal": "Web",
    "origen": "Directo",
    "perfilInicial": {
      "solicitudId": "KIVO-QA-02-2026-LP",
      "actividad": "INDEPENDIENTE",
      "segundaActividad": true,
      "vivienda": "PROPIA",
      "edad": 38,
      "antiguedadLaboralMeses": 84,
      "pasivos": [
        {
          "id": "QA-02-P-1",
          "entidad": "Entidad financiera demo 1"
        }
      ],
      "patrimonio": {
        "vehiculo": true,
        "documentoPorCobrar": true,
        "otros": false
      },
      "garante": {
        "requerido": false,
        "motivos": []
      }
    }
  },
  {
    "solicitudId": "KIVO-QA-03-2026-LP",
    "nombre": "Diego Demo",
    "carnet": "QA-CI-0003",
    "celular": "00000000",
    "estadoCivil": "Soltero(a)",
    "domicilio": "Domicilio ficticio QA-03",
    "negocio": "Soporte técnico",
    "ingresoMensual": 6200,
    "montoSolicitado": 15000,
    "plazoMeses": 12,
    "garantia": "A sola firma",
    "etapa": "Asignada",
    "estadoDetalle": "Caso de prueba",
    "actualizado": "01/12/2026",
    "horaActualizacion": "02:30 p. m.",
    "asesor": "Asesor 1",
    "ciudad": "La Paz",
    "canal": "Web",
    "origen": "Directo",
    "perfilInicial": {
      "solicitudId": "KIVO-QA-03-2026-LP",
      "actividad": "ASALARIADO",
      "segundaActividad": false,
      "vivienda": "PROPIA",
      "edad": 23,
      "antiguedadLaboralMeses": 24,
      "pasivos": [],
      "patrimonio": {
        "vehiculo": false,
        "documentoPorCobrar": false,
        "otros": false
      },
      "garante": {
        "requerido": false,
        "motivos": []
      }
    }
  },
  {
    "solicitudId": "KIVO-QA-04-2026-LP",
    "nombre": "Camila Demo",
    "carnet": "QA-CI-0004",
    "celular": "00000000",
    "estadoCivil": "Soltero(a)",
    "domicilio": "Domicilio ficticio QA-04",
    "negocio": "Venta de alimentos",
    "ingresoMensual": 4500,
    "montoSolicitado": 10000,
    "plazoMeses": 24,
    "garantia": "A sola firma",
    "etapa": "Asignada",
    "estadoDetalle": "Caso de prueba",
    "actualizado": "01/12/2026",
    "horaActualizacion": "02:30 p. m.",
    "asesor": "Asesor 1",
    "ciudad": "La Paz",
    "canal": "Web",
    "origen": "Directo",
    "perfilInicial": {
      "solicitudId": "KIVO-QA-04-2026-LP",
      "actividad": "INDEPENDIENTE",
      "segundaActividad": true,
      "vivienda": "FAMILIAR",
      "edad": 22,
      "antiguedadLaboralMeses": 8,
      "pasivos": [],
      "patrimonio": {
        "vehiculo": false,
        "documentoPorCobrar": false,
        "otros": false
      },
      "garante": {
        "requerido": false,
        "motivos": []
      }
    }
  },
  {
    "solicitudId": "KIVO-QA-05-2026-LP",
    "nombre": "Rodrigo Demo",
    "carnet": "QA-CI-0005",
    "celular": "00000000",
    "estadoCivil": "Soltero(a)",
    "domicilio": "Domicilio ficticio QA-05",
    "negocio": "Contabilidad",
    "ingresoMensual": 7800,
    "montoSolicitado": 20000,
    "plazoMeses": 12,
    "garantia": "Con garante",
    "etapa": "Asignada",
    "estadoDetalle": "Caso de prueba",
    "actualizado": "01/12/2026",
    "horaActualizacion": "02:30 p. m.",
    "asesor": "Asesor 1",
    "ciudad": "La Paz",
    "canal": "Web",
    "origen": "Directo",
    "perfilInicial": {
      "solicitudId": "KIVO-QA-05-2026-LP",
      "actividad": "ASALARIADO",
      "segundaActividad": false,
      "vivienda": "ALQUILER",
      "edad": 31,
      "antiguedadLaboralMeses": 36,
      "pasivos": [
        {
          "id": "QA-05-P-1",
          "entidad": "Entidad financiera demo 1"
        }
      ],
      "patrimonio": {
        "vehiculo": false,
        "documentoPorCobrar": false,
        "otros": false
      },
      "garante": {
        "requerido": true,
        "motivos": [
          "VIVIENDA"
        ],
        "vivienda": "PROPIA"
      }
    }
  },
  {
    "solicitudId": "KIVO-QA-06-2026-LP",
    "nombre": "Patricia Demo",
    "carnet": "QA-CI-0006",
    "celular": "00000000",
    "estadoCivil": "Divorciado(a)",
    "domicilio": "Domicilio ficticio QA-06",
    "negocio": "Taller de confección",
    "ingresoMensual": 12500,
    "montoSolicitado": 40000,
    "plazoMeses": 24,
    "garantia": "Con garante",
    "etapa": "Asignada",
    "estadoDetalle": "Caso de prueba",
    "actualizado": "01/12/2026",
    "horaActualizacion": "02:30 p. m.",
    "asesor": "Asesor 1",
    "ciudad": "La Paz",
    "canal": "Web",
    "origen": "Directo",
    "perfilInicial": {
      "solicitudId": "KIVO-QA-06-2026-LP",
      "actividad": "INDEPENDIENTE",
      "segundaActividad": false,
      "vivienda": "ANTICRETICO",
      "edad": 42,
      "antiguedadLaboralMeses": 48,
      "pasivos": [
        {
          "id": "QA-06-P-1",
          "entidad": "Entidad financiera demo 1"
        },
        {
          "id": "QA-06-P-2",
          "entidad": "Entidad financiera demo 2"
        }
      ],
      "patrimonio": {
        "vehiculo": true,
        "documentoPorCobrar": false,
        "otros": true
      },
      "garante": {
        "requerido": true,
        "motivos": [
          "VIVIENDA"
        ],
        "vivienda": "FAMILIAR",
        "familiarPrimerGrado": true
      }
    }
  },
  {
    "solicitudId": "KIVO-QA-07-2026-LP",
    "nombre": "Daniel Demo",
    "carnet": "QA-CI-0007",
    "celular": "00000000",
    "estadoCivil": "Soltero(a)",
    "domicilio": "Domicilio ficticio QA-07",
    "negocio": "Auxiliar administrativo",
    "ingresoMensual": 5500,
    "montoSolicitado": 12000,
    "plazoMeses": 12,
    "garantia": "A sola firma",
    "etapa": "Asignada",
    "estadoDetalle": "Caso de prueba",
    "actualizado": "01/12/2026",
    "horaActualizacion": "02:30 p. m.",
    "asesor": "Asesor 1",
    "ciudad": "La Paz",
    "canal": "Web",
    "origen": "Directo",
    "perfilInicial": {
      "solicitudId": "KIVO-QA-07-2026-LP",
      "actividad": "ASALARIADO",
      "segundaActividad": false,
      "vivienda": "FAMILIAR",
      "edad": 25,
      "antiguedadLaboralMeses": 12,
      "pasivos": [],
      "patrimonio": {
        "vehiculo": false,
        "documentoPorCobrar": false,
        "otros": false
      },
      "garante": {
        "requerido": false,
        "motivos": []
      }
    }
  },
  {
    "solicitudId": "KIVO-QA-08-2026-LP",
    "nombre": "Natalia Demo",
    "carnet": "QA-CI-0008",
    "celular": "00000000",
    "estadoCivil": "Casado(a)",
    "domicilio": "Domicilio ficticio QA-08",
    "negocio": "Servicios de mantenimiento",
    "ingresoMensual": 9800,
    "montoSolicitado": 30000,
    "plazoMeses": 24,
    "garantia": "A sola firma",
    "etapa": "Asignada",
    "estadoDetalle": "Caso de prueba",
    "actualizado": "01/12/2026",
    "horaActualizacion": "02:30 p. m.",
    "asesor": "Asesor 1",
    "ciudad": "La Paz",
    "canal": "Web",
    "origen": "Directo",
    "perfilInicial": {
      "solicitudId": "KIVO-QA-08-2026-LP",
      "actividad": "INDEPENDIENTE",
      "segundaActividad": true,
      "vivienda": "ALQUILER",
      "edad": 29,
      "antiguedadLaboralMeses": 13,
      "pasivos": [
        {
          "id": "QA-08-P-1",
          "entidad": "Entidad financiera demo 1"
        }
      ],
      "patrimonio": {
        "vehiculo": false,
        "documentoPorCobrar": true,
        "otros": false
      },
      "garante": {
        "requerido": false,
        "motivos": []
      }
    }
  },
  {
    "solicitudId": "KIVO-QA-09-2026-LP",
    "nombre": "Fernando Demo",
    "carnet": "QA-CI-0009",
    "celular": "00000000",
    "estadoCivil": "Casado(a)",
    "domicilio": "Domicilio ficticio QA-09",
    "negocio": "Supervisor de operaciones",
    "ingresoMensual": 18000,
    "montoSolicitado": 60000,
    "plazoMeses": 12,
    "garantia": "A sola firma",
    "etapa": "Asignada",
    "estadoDetalle": "Caso de prueba",
    "actualizado": "01/12/2026",
    "horaActualizacion": "02:30 p. m.",
    "asesor": "Asesor 1",
    "ciudad": "La Paz",
    "canal": "Web",
    "origen": "Directo",
    "perfilInicial": {
      "solicitudId": "KIVO-QA-09-2026-LP",
      "actividad": "ASALARIADO",
      "segundaActividad": true,
      "vivienda": "PROPIA",
      "edad": 45,
      "antiguedadLaboralMeses": 120,
      "pasivos": [
        {
          "id": "QA-09-P-1",
          "entidad": "Entidad financiera demo 1"
        },
        {
          "id": "QA-09-P-2",
          "entidad": "Entidad financiera demo 2"
        }
      ],
      "patrimonio": {
        "vehiculo": true,
        "documentoPorCobrar": true,
        "otros": true
      },
      "garante": {
        "requerido": false,
        "motivos": []
      }
    }
  },
  {
    "solicitudId": "KIVO-QA-10-2026-LP",
    "nombre": "Gabriela Demo",
    "carnet": "QA-CI-0010",
    "celular": "00000000",
    "estadoCivil": "Soltero(a)",
    "domicilio": "Domicilio ficticio QA-10",
    "negocio": "Servicios profesionales",
    "ingresoMensual": 7200,
    "montoSolicitado": 18000,
    "plazoMeses": 24,
    "garantia": "A sola firma",
    "etapa": "Asignada",
    "estadoDetalle": "Caso de prueba",
    "actualizado": "01/12/2026",
    "horaActualizacion": "02:30 p. m.",
    "asesor": "Asesor 1",
    "ciudad": "La Paz",
    "canal": "Web",
    "origen": "Directo",
    "perfilInicial": {
      "solicitudId": "KIVO-QA-10-2026-LP",
      "actividad": "INDEPENDIENTE",
      "segundaActividad": false,
      "vivienda": "FAMILIAR",
      "edad": 33,
      "antiguedadLaboralMeses": 36,
      "pasivos": [],
      "patrimonio": {
        "vehiculo": false,
        "documentoPorCobrar": false,
        "otros": false
      },
      "garante": {
        "requerido": false,
        "motivos": []
      }
    }
  },
  {
    "solicitudId": "KIVO-QA-11-2026-LP",
    "nombre": "Andrés Demo",
    "carnet": "QA-CI-0011",
    "celular": "00000000",
    "estadoCivil": "Casado(a)",
    "domicilio": "Domicilio ficticio QA-11",
    "negocio": "Asistente comercial",
    "ingresoMensual": 4800,
    "montoSolicitado": 8000,
    "plazoMeses": 12,
    "garantia": "A sola firma",
    "etapa": "Asignada",
    "estadoDetalle": "Caso de prueba",
    "actualizado": "01/12/2026",
    "horaActualizacion": "02:30 p. m.",
    "asesor": "Asesor 1",
    "ciudad": "La Paz",
    "canal": "Web",
    "origen": "Directo",
    "perfilInicial": {
      "solicitudId": "KIVO-QA-11-2026-LP",
      "actividad": "ASALARIADO",
      "segundaActividad": true,
      "vivienda": "ALQUILER",
      "edad": 24,
      "antiguedadLaboralMeses": 6,
      "pasivos": [
        {
          "id": "QA-11-P-1",
          "entidad": "Entidad financiera demo 1"
        },
        {
          "id": "QA-11-P-2",
          "entidad": "Entidad financiera demo 2"
        }
      ],
      "patrimonio": {
        "vehiculo": false,
        "documentoPorCobrar": false,
        "otros": false
      },
      "garante": {
        "requerido": false,
        "motivos": []
      }
    }
  },
  {
    "solicitudId": "KIVO-QA-12-2026-LP",
    "nombre": "Marcela Demo",
    "carnet": "QA-CI-0012",
    "celular": "00000000",
    "estadoCivil": "Divorciado(a)",
    "domicilio": "Domicilio ficticio QA-12",
    "negocio": "Distribución de productos",
    "ingresoMensual": 22000,
    "montoSolicitado": 70000,
    "plazoMeses": 24,
    "garantia": "A sola firma",
    "etapa": "Asignada",
    "estadoDetalle": "Caso de prueba",
    "actualizado": "01/12/2026",
    "horaActualizacion": "02:30 p. m.",
    "asesor": "Asesor 1",
    "ciudad": "La Paz",
    "canal": "Web",
    "origen": "Directo",
    "perfilInicial": {
      "solicitudId": "KIVO-QA-12-2026-LP",
      "actividad": "INDEPENDIENTE",
      "segundaActividad": false,
      "vivienda": "PROPIA",
      "edad": 50,
      "antiguedadLaboralMeses": 180,
      "pasivos": [],
      "patrimonio": {
        "vehiculo": true,
        "documentoPorCobrar": true,
        "otros": true
      },
      "garante": {
        "requerido": false,
        "motivos": []
      }
    }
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
