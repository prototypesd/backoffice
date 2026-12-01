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

  fechaNacimiento?: string;
  genero?: string;
  dependientes?: number;
  deudasAtrasadas?: string;
  extractosBancarios?: string;
  entidadBancaria?: string;
  cuotaEstimada?: number;
  tasaMensualDemo?: number;
  destinoPrestamo?: string;
  rubro?: string;
  ocupacion?: string;
  direccionLaboral?: string;
  nit?: string;
  conyuge?: string;
  nombreGarante?: string;
  buroDemo?: string;
  notasGestor?: string;
  documentosDemo?: {
    titulo: string;
    referencia: string;
    detalle: string;
  }[];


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
    "nombre": "Alejandro Mendoza Vargas",
    "carnet": "2345069",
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
    },
    "fechaNacimiento": "15/06/1991",
    "genero": "Masculino",
    "dependientes": 2,
    "deudasAtrasadas": "Sin atrasos declarados",
    "extractosBancarios": "Extractos de los últimos 3 meses (demo)",
    "entidadBancaria": "Entidad bancaria ficticia 01",
    "cuotaEstimada": 2363.99,
    "tasaMensualDemo": 2,
    "destinoPrestamo": "Mejoras de vivienda",
    "rubro": "Servicios administrativos",
    "ocupacion": "Administración",
    "direccionLaboral": "Dirección laboral ficticia QA-01, La Paz",
    "nit": "No corresponde en este caso",
    "buroDemo": "Sin préstamos vigentes declarados",
    "notasGestor": "Escenario ficticio QA-01. Cliente Alejandro Mendoza Vargas, 35 años, actividad asalariado. Solicitud derivada para revisión del asesor.",
    "conyuge": "Cónyuge ficticio QA-01",
    "documentosDemo": [
      {
        "titulo": "Carnet de identidad · Anverso",
        "referencia": "QA-01-DOC-01",
        "detalle": "Registro ficticio de Alejandro Mendoza Vargas. CI: 2345069."
      },
      {
        "titulo": "Carnet de identidad · Reverso",
        "referencia": "QA-01-DOC-02",
        "detalle": "Domicilio declarado: Domicilio ficticio QA-01."
      },
      {
        "titulo": "Fotografía del cliente",
        "referencia": "QA-01-DOC-03",
        "detalle": "Referencia de fotografía de prueba. No contiene imágenes personales reales."
      },
      {
        "titulo": "Autorización de buró",
        "referencia": "QA-01-DOC-04",
        "detalle": "Autorización exclusivamente simulada. No constituye consentimiento real."
      }
    ]
  },
  {
    "solicitudId": "KIVO-QA-02-2026-LP",
    "nombre": "Valeria Rojas Morales",
    "carnet": "6814293",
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
    },
    "fechaNacimiento": "15/06/1988",
    "genero": "Femenino",
    "dependientes": 2,
    "deudasAtrasadas": "Sin atrasos declarados",
    "extractosBancarios": "Extractos de los últimos 3 meses (demo)",
    "entidadBancaria": "Entidad bancaria ficticia 02",
    "cuotaEstimada": 2379.2,
    "tasaMensualDemo": 2,
    "destinoPrestamo": "Capital de trabajo",
    "rubro": "Comercio",
    "ocupacion": "Comercio minorista",
    "direccionLaboral": "Dirección laboral ficticia QA-02, La Paz",
    "nit": "NIT-DEMO-0002",
    "buroDemo": "1 préstamo(s) vigente(s) declarado(s)",
    "notasGestor": "Escenario ficticio QA-02. Cliente Valeria Rojas Morales, 38 años, actividad independiente. Solicitud derivada para revisión del asesor.",
    "conyuge": "Cónyuge ficticio QA-02",
    "documentosDemo": [
      {
        "titulo": "Carnet de identidad · Anverso",
        "referencia": "QA-02-DOC-01",
        "detalle": "Registro ficticio de Valeria Rojas Morales. CI: 6814293."
      },
      {
        "titulo": "Carnet de identidad · Reverso",
        "referencia": "QA-02-DOC-02",
        "detalle": "Domicilio declarado: Domicilio ficticio QA-02."
      },
      {
        "titulo": "Fotografía del cliente",
        "referencia": "QA-02-DOC-03",
        "detalle": "Referencia de fotografía de prueba. No contiene imágenes personales reales."
      },
      {
        "titulo": "Autorización de buró",
        "referencia": "QA-02-DOC-04",
        "detalle": "Autorización exclusivamente simulada. No constituye consentimiento real."
      }
    ]
  },
  {
    "solicitudId": "KIVO-QA-03-2026-LP",
    "nombre": "Diego Flores Salazar",
    "carnet": "8472631",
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
    },
    "fechaNacimiento": "15/06/2003",
    "genero": "Masculino",
    "dependientes": 0,
    "deudasAtrasadas": "Sin atrasos declarados",
    "extractosBancarios": "Extractos de los últimos 3 meses (demo)",
    "entidadBancaria": "Entidad bancaria ficticia 03",
    "cuotaEstimada": 1418.39,
    "tasaMensualDemo": 2,
    "destinoPrestamo": "Equipamiento personal",
    "rubro": "Tecnología",
    "ocupacion": "Soporte técnico",
    "direccionLaboral": "Dirección laboral ficticia QA-03, La Paz",
    "nit": "No corresponde en este caso",
    "buroDemo": "Sin préstamos vigentes declarados",
    "notasGestor": "Escenario ficticio QA-03. Cliente Diego Flores Salazar, 23 años, actividad asalariado. Solicitud derivada para revisión del asesor.",
    "documentosDemo": [
      {
        "titulo": "Carnet de identidad · Anverso",
        "referencia": "QA-03-DOC-01",
        "detalle": "Registro ficticio de Diego Flores Salazar. CI: 8472631."
      },
      {
        "titulo": "Carnet de identidad · Reverso",
        "referencia": "QA-03-DOC-02",
        "detalle": "Domicilio declarado: Domicilio ficticio QA-03."
      },
      {
        "titulo": "Fotografía del cliente",
        "referencia": "QA-03-DOC-03",
        "detalle": "Referencia de fotografía de prueba. No contiene imágenes personales reales."
      },
      {
        "titulo": "Autorización de buró",
        "referencia": "QA-03-DOC-04",
        "detalle": "Autorización exclusivamente simulada. No constituye consentimiento real."
      }
    ]
  },
  {
    "solicitudId": "KIVO-QA-04-2026-LP",
    "nombre": "Camila Romero Aguilar",
    "carnet": "9215648",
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
    },
    "fechaNacimiento": "15/06/2004",
    "genero": "Femenino",
    "dependientes": 1,
    "deudasAtrasadas": "Sin atrasos declarados",
    "extractosBancarios": "Extractos de los últimos 3 meses (demo)",
    "entidadBancaria": "Entidad bancaria ficticia 04",
    "cuotaEstimada": 528.71,
    "tasaMensualDemo": 2,
    "destinoPrestamo": "Compra de insumos",
    "rubro": "Gastronomía",
    "ocupacion": "Venta de alimentos",
    "direccionLaboral": "Dirección laboral ficticia QA-04, La Paz",
    "nit": "NIT-DEMO-0004",
    "buroDemo": "Sin préstamos vigentes declarados",
    "notasGestor": "Escenario ficticio QA-04. Cliente Camila Romero Aguilar, 22 años, actividad independiente. Solicitud derivada para revisión del asesor.",
    "documentosDemo": [
      {
        "titulo": "Carnet de identidad · Anverso",
        "referencia": "QA-04-DOC-01",
        "detalle": "Registro ficticio de Camila Romero Aguilar. CI: 9215648."
      },
      {
        "titulo": "Carnet de identidad · Reverso",
        "referencia": "QA-04-DOC-02",
        "detalle": "Domicilio declarado: Domicilio ficticio QA-04."
      },
      {
        "titulo": "Fotografía del cliente",
        "referencia": "QA-04-DOC-03",
        "detalle": "Referencia de fotografía de prueba. No contiene imágenes personales reales."
      },
      {
        "titulo": "Autorización de buró",
        "referencia": "QA-04-DOC-04",
        "detalle": "Autorización exclusivamente simulada. No constituye consentimiento real."
      }
    ]
  },
  {
    "solicitudId": "KIVO-QA-05-2026-LP",
    "nombre": "Rodrigo Vargas Molina",
    "carnet": "5938172",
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
    },
    "fechaNacimiento": "15/06/1995",
    "genero": "Masculino",
    "dependientes": 0,
    "deudasAtrasadas": "Sin atrasos declarados",
    "extractosBancarios": "Extractos de los últimos 3 meses (demo)",
    "entidadBancaria": "Entidad bancaria ficticia 05",
    "cuotaEstimada": 1891.19,
    "tasaMensualDemo": 2,
    "destinoPrestamo": "Gastos personales",
    "rubro": "Servicios contables",
    "ocupacion": "Contabilidad",
    "direccionLaboral": "Dirección laboral ficticia QA-05, La Paz",
    "nit": "No corresponde en este caso",
    "buroDemo": "1 préstamo(s) vigente(s) declarado(s)",
    "notasGestor": "Escenario ficticio QA-05. Cliente Rodrigo Vargas Molina, 31 años, actividad asalariado. Solicitud derivada para revisión del asesor.",
    "nombreGarante": "Garante ficticio QA-05",
    "documentosDemo": [
      {
        "titulo": "Carnet de identidad · Anverso",
        "referencia": "QA-05-DOC-01",
        "detalle": "Registro ficticio de Rodrigo Vargas Molina. CI: 5938172."
      },
      {
        "titulo": "Carnet de identidad · Reverso",
        "referencia": "QA-05-DOC-02",
        "detalle": "Domicilio declarado: Domicilio ficticio QA-05."
      },
      {
        "titulo": "Fotografía del cliente",
        "referencia": "QA-05-DOC-03",
        "detalle": "Referencia de fotografía de prueba. No contiene imágenes personales reales."
      },
      {
        "titulo": "Autorización de buró",
        "referencia": "QA-05-DOC-04",
        "detalle": "Autorización exclusivamente simulada. No constituye consentimiento real."
      }
    ]
  },
  {
    "solicitudId": "KIVO-QA-06-2026-LP",
    "nombre": "Patricia Herrera Cruz",
    "carnet": "4827361",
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
    },
    "fechaNacimiento": "15/06/1984",
    "genero": "Femenino",
    "dependientes": 2,
    "deudasAtrasadas": "Sin atrasos declarados",
    "extractosBancarios": "Extractos de los últimos 3 meses (demo)",
    "entidadBancaria": "Entidad bancaria ficticia 06",
    "cuotaEstimada": 2114.84,
    "tasaMensualDemo": 2,
    "destinoPrestamo": "Compra de maquinaria",
    "rubro": "Manufactura textil",
    "ocupacion": "Taller de confección",
    "direccionLaboral": "Dirección laboral ficticia QA-06, La Paz",
    "nit": "NIT-DEMO-0006",
    "buroDemo": "2 préstamo(s) vigente(s) declarado(s)",
    "notasGestor": "Escenario ficticio QA-06. Cliente Patricia Herrera Cruz, 42 años, actividad independiente. Solicitud derivada para revisión del asesor.",
    "nombreGarante": "Garante ficticio QA-06",
    "documentosDemo": [
      {
        "titulo": "Carnet de identidad · Anverso",
        "referencia": "QA-06-DOC-01",
        "detalle": "Registro ficticio de Patricia Herrera Cruz. CI: 4827361."
      },
      {
        "titulo": "Carnet de identidad · Reverso",
        "referencia": "QA-06-DOC-02",
        "detalle": "Domicilio declarado: Domicilio ficticio QA-06."
      },
      {
        "titulo": "Fotografía del cliente",
        "referencia": "QA-06-DOC-03",
        "detalle": "Referencia de fotografía de prueba. No contiene imágenes personales reales."
      },
      {
        "titulo": "Autorización de buró",
        "referencia": "QA-06-DOC-04",
        "detalle": "Autorización exclusivamente simulada. No constituye consentimiento real."
      }
    ]
  },
  {
    "solicitudId": "KIVO-QA-07-2026-LP",
    "nombre": "Daniel Soto Fernández",
    "carnet": "8726394",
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
    },
    "fechaNacimiento": "15/06/2001",
    "genero": "Masculino",
    "dependientes": 0,
    "deudasAtrasadas": "Sin atrasos declarados",
    "extractosBancarios": "Extractos de los últimos 3 meses (demo)",
    "entidadBancaria": "Entidad bancaria ficticia 07",
    "cuotaEstimada": 1134.72,
    "tasaMensualDemo": 2,
    "destinoPrestamo": "Equipamiento del hogar",
    "rubro": "Administración",
    "ocupacion": "Auxiliar administrativo",
    "direccionLaboral": "Dirección laboral ficticia QA-07, La Paz",
    "nit": "No corresponde en este caso",
    "buroDemo": "Sin préstamos vigentes declarados",
    "notasGestor": "Escenario ficticio QA-07. Cliente Daniel Soto Fernández, 25 años, actividad asalariado. Solicitud derivada para revisión del asesor.",
    "documentosDemo": [
      {
        "titulo": "Carnet de identidad · Anverso",
        "referencia": "QA-07-DOC-01",
        "detalle": "Registro ficticio de Daniel Soto Fernández. CI: 8726394."
      },
      {
        "titulo": "Carnet de identidad · Reverso",
        "referencia": "QA-07-DOC-02",
        "detalle": "Domicilio declarado: Domicilio ficticio QA-07."
      },
      {
        "titulo": "Fotografía del cliente",
        "referencia": "QA-07-DOC-03",
        "detalle": "Referencia de fotografía de prueba. No contiene imágenes personales reales."
      },
      {
        "titulo": "Autorización de buró",
        "referencia": "QA-07-DOC-04",
        "detalle": "Autorización exclusivamente simulada. No constituye consentimiento real."
      }
    ]
  },
  {
    "solicitudId": "KIVO-QA-08-2026-LP",
    "nombre": "Natalia Castro Méndez",
    "carnet": "7461825",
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
    },
    "fechaNacimiento": "15/06/1997",
    "genero": "Femenino",
    "dependientes": 1,
    "deudasAtrasadas": "Sin atrasos declarados",
    "extractosBancarios": "Extractos de los últimos 3 meses (demo)",
    "entidadBancaria": "Entidad bancaria ficticia 08",
    "cuotaEstimada": 1586.13,
    "tasaMensualDemo": 2,
    "destinoPrestamo": "Herramientas de trabajo",
    "rubro": "Mantenimiento",
    "ocupacion": "Servicios de mantenimiento",
    "direccionLaboral": "Dirección laboral ficticia QA-08, La Paz",
    "nit": "NIT-DEMO-0008",
    "buroDemo": "1 préstamo(s) vigente(s) declarado(s)",
    "notasGestor": "Escenario ficticio QA-08. Cliente Natalia Castro Méndez, 29 años, actividad independiente. Solicitud derivada para revisión del asesor.",
    "conyuge": "Cónyuge ficticio QA-08",
    "documentosDemo": [
      {
        "titulo": "Carnet de identidad · Anverso",
        "referencia": "QA-08-DOC-01",
        "detalle": "Registro ficticio de Natalia Castro Méndez. CI: 7461825."
      },
      {
        "titulo": "Carnet de identidad · Reverso",
        "referencia": "QA-08-DOC-02",
        "detalle": "Domicilio declarado: Domicilio ficticio QA-08."
      },
      {
        "titulo": "Fotografía del cliente",
        "referencia": "QA-08-DOC-03",
        "detalle": "Referencia de fotografía de prueba. No contiene imágenes personales reales."
      },
      {
        "titulo": "Autorización de buró",
        "referencia": "QA-08-DOC-04",
        "detalle": "Autorización exclusivamente simulada. No constituye consentimiento real."
      }
    ]
  },
  {
    "solicitudId": "KIVO-QA-09-2026-LP",
    "nombre": "Fernando Ríos Gutiérrez",
    "carnet": "3918264",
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
    },
    "fechaNacimiento": "15/06/1981",
    "genero": "Masculino",
    "dependientes": 3,
    "deudasAtrasadas": "Sin atrasos declarados",
    "extractosBancarios": "Extractos de los últimos 3 meses (demo)",
    "entidadBancaria": "Entidad bancaria ficticia 09",
    "cuotaEstimada": 5673.58,
    "tasaMensualDemo": 2,
    "destinoPrestamo": "Mejoras de vivienda",
    "rubro": "Operaciones",
    "ocupacion": "Supervisor de operaciones",
    "direccionLaboral": "Dirección laboral ficticia QA-09, La Paz",
    "nit": "No corresponde en este caso",
    "buroDemo": "2 préstamo(s) vigente(s) declarado(s)",
    "notasGestor": "Escenario ficticio QA-09. Cliente Fernando Ríos Gutiérrez, 45 años, actividad asalariado. Solicitud derivada para revisión del asesor.",
    "conyuge": "Cónyuge ficticio QA-09",
    "documentosDemo": [
      {
        "titulo": "Carnet de identidad · Anverso",
        "referencia": "QA-09-DOC-01",
        "detalle": "Registro ficticio de Fernando Ríos Gutiérrez. CI: 3918264."
      },
      {
        "titulo": "Carnet de identidad · Reverso",
        "referencia": "QA-09-DOC-02",
        "detalle": "Domicilio declarado: Domicilio ficticio QA-09."
      },
      {
        "titulo": "Fotografía del cliente",
        "referencia": "QA-09-DOC-03",
        "detalle": "Referencia de fotografía de prueba. No contiene imágenes personales reales."
      },
      {
        "titulo": "Autorización de buró",
        "referencia": "QA-09-DOC-04",
        "detalle": "Autorización exclusivamente simulada. No constituye consentimiento real."
      }
    ]
  },
  {
    "solicitudId": "KIVO-QA-10-2026-LP",
    "nombre": "Gabriela Torres Jiménez",
    "carnet": "6382951",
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
    },
    "fechaNacimiento": "15/06/1993",
    "genero": "Femenino",
    "dependientes": 0,
    "deudasAtrasadas": "Sin atrasos declarados",
    "extractosBancarios": "Extractos de los últimos 3 meses (demo)",
    "entidadBancaria": "Entidad bancaria ficticia 10",
    "cuotaEstimada": 951.68,
    "tasaMensualDemo": 2,
    "destinoPrestamo": "Equipamiento profesional",
    "rubro": "Servicios profesionales",
    "ocupacion": "Servicios profesionales",
    "direccionLaboral": "Dirección laboral ficticia QA-10, La Paz",
    "nit": "NIT-DEMO-0010",
    "buroDemo": "Sin préstamos vigentes declarados",
    "notasGestor": "Escenario ficticio QA-10. Cliente Gabriela Torres Jiménez, 33 años, actividad independiente. Solicitud derivada para revisión del asesor.",
    "documentosDemo": [
      {
        "titulo": "Carnet de identidad · Anverso",
        "referencia": "QA-10-DOC-01",
        "detalle": "Registro ficticio de Gabriela Torres Jiménez. CI: 6382951."
      },
      {
        "titulo": "Carnet de identidad · Reverso",
        "referencia": "QA-10-DOC-02",
        "detalle": "Domicilio declarado: Domicilio ficticio QA-10."
      },
      {
        "titulo": "Fotografía del cliente",
        "referencia": "QA-10-DOC-03",
        "detalle": "Referencia de fotografía de prueba. No contiene imágenes personales reales."
      },
      {
        "titulo": "Autorización de buró",
        "referencia": "QA-10-DOC-04",
        "detalle": "Autorización exclusivamente simulada. No constituye consentimiento real."
      }
    ]
  },
  {
    "solicitudId": "KIVO-QA-11-2026-LP",
    "nombre": "Andrés Morales Vega",
    "carnet": "8936174",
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
    },
    "fechaNacimiento": "15/06/2002",
    "genero": "Masculino",
    "dependientes": 1,
    "deudasAtrasadas": "Una cuota atrasada (simulación)",
    "extractosBancarios": "Extractos de los últimos 3 meses (demo)",
    "entidadBancaria": "Entidad bancaria ficticia 11",
    "cuotaEstimada": 756.48,
    "tasaMensualDemo": 2,
    "destinoPrestamo": "Gastos familiares",
    "rubro": "Comercio y ventas",
    "ocupacion": "Asistente comercial",
    "direccionLaboral": "Dirección laboral ficticia QA-11, La Paz",
    "nit": "No corresponde en este caso",
    "buroDemo": "2 préstamo(s) vigente(s) declarado(s)",
    "notasGestor": "Escenario ficticio QA-11. Cliente Andrés Morales Vega, 24 años, actividad asalariado. Solicitud derivada para revisión del asesor.",
    "conyuge": "Cónyuge ficticio QA-11",
    "documentosDemo": [
      {
        "titulo": "Carnet de identidad · Anverso",
        "referencia": "QA-11-DOC-01",
        "detalle": "Registro ficticio de Andrés Morales Vega. CI: 8936174."
      },
      {
        "titulo": "Carnet de identidad · Reverso",
        "referencia": "QA-11-DOC-02",
        "detalle": "Domicilio declarado: Domicilio ficticio QA-11."
      },
      {
        "titulo": "Fotografía del cliente",
        "referencia": "QA-11-DOC-03",
        "detalle": "Referencia de fotografía de prueba. No contiene imágenes personales reales."
      },
      {
        "titulo": "Autorización de buró",
        "referencia": "QA-11-DOC-04",
        "detalle": "Autorización exclusivamente simulada. No constituye consentimiento real."
      }
    ]
  },
  {
    "solicitudId": "KIVO-QA-12-2026-LP",
    "nombre": "Marcela Suárez López",
    "carnet": "3175846",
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
    },
    "fechaNacimiento": "15/06/1976",
    "genero": "Femenino",
    "dependientes": 2,
    "deudasAtrasadas": "Sin atrasos declarados",
    "extractosBancarios": "Extractos de los últimos 3 meses (demo)",
    "entidadBancaria": "Entidad bancaria ficticia 12",
    "cuotaEstimada": 3700.98,
    "tasaMensualDemo": 2,
    "destinoPrestamo": "Ampliación del negocio",
    "rubro": "Distribución",
    "ocupacion": "Distribución de productos",
    "direccionLaboral": "Dirección laboral ficticia QA-12, La Paz",
    "nit": "NIT-DEMO-0012",
    "buroDemo": "Sin préstamos vigentes declarados",
    "notasGestor": "Escenario ficticio QA-12. Cliente Marcela Suárez López, 50 años, actividad independiente. Solicitud derivada para revisión del asesor.",
    "documentosDemo": [
      {
        "titulo": "Carnet de identidad · Anverso",
        "referencia": "QA-12-DOC-01",
        "detalle": "Registro ficticio de Marcela Suárez López. CI: 3175846."
      },
      {
        "titulo": "Carnet de identidad · Reverso",
        "referencia": "QA-12-DOC-02",
        "detalle": "Domicilio declarado: Domicilio ficticio QA-12."
      },
      {
        "titulo": "Fotografía del cliente",
        "referencia": "QA-12-DOC-03",
        "detalle": "Referencia de fotografía de prueba. No contiene imágenes personales reales."
      },
      {
        "titulo": "Autorización de buró",
        "referencia": "QA-12-DOC-04",
        "detalle": "Autorización exclusivamente simulada. No constituye consentimiento real."
      }
    ]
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
