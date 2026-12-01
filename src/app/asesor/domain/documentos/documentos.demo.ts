export type DocumentoDemo = {
  titulo: string;
  url: string;
  tipo: "imagen" | "pdf";
};

const BASE = "/demo/asesor";

export const DOCUMENTOS_DEMO = {
  carnetAnverso: {
    titulo: "Carnet de identidad · Anverso",
    url: `${BASE}/identidad/carnet-anverso.png`,
    tipo: "imagen",
  },
  carnetReverso: {
    titulo: "Carnet de identidad · Reverso",
    url: `${BASE}/identidad/carnet-reverso.png`,
    tipo: "imagen",
  },
  selfie: {
    titulo: "Fotografía del solicitante",
    url: `${BASE}/identidad/selfie.png`,
    tipo: "imagen",
  },
  autorizacionExpresa: {
    titulo: "Autorización expresa",
    url: `${BASE}/buro/autorizacion-expresa.pdf`,
    tipo: "pdf",
  },
  autorizacionReporte: {
    titulo: "Autorización de reporte",
    url: `${BASE}/buro/autorizacion-reporte.pdf`,
    tipo: "pdf",
  },
  informeInfocred: {
    titulo: "Informe INFOCRED",
    url: `${BASE}/buro/informe-infocred.png`,
    tipo: "imagen",
  },
  facturaLuz: {
    titulo: "Factura de luz",
    url: `${BASE}/domicilio/factura-luz.png`,
    tipo: "imagen",
  },
  croquis: {
    titulo: "Croquis del domicilio",
    url: `${BASE}/domicilio/croquis.png`,
    tipo: "imagen",
  },
  contratoAnticretico: {
    titulo: "Contrato de anticrético",
    url: `${BASE}/domicilio/contrato-anticretico.png`,
    tipo: "imagen",
  },
  extractoCuenta: {
    titulo: "Extracto bancario",
    url: `${BASE}/financiero/extracto-cuenta.png`,
    tipo: "imagen",
  },
  boletaPago: {
    titulo: "Boleta de pago",
    url: `${BASE}/laboral/boleta-pago.png`,
    tipo: "imagen",
  },
  certificadoTrabajo: {
    titulo: "Certificado de trabajo",
    url: `${BASE}/laboral/certificado-trabajo.png`,
    tipo: "imagen",
  },
} satisfies Record<string, DocumentoDemo>;

export const MUESTRAS_IDENTIDAD = [
  DOCUMENTOS_DEMO.carnetAnverso,
  DOCUMENTOS_DEMO.carnetReverso,
  DOCUMENTOS_DEMO.selfie,
  DOCUMENTOS_DEMO.autorizacionExpresa,
];

export const MUESTRAS_BURO = [
  DOCUMENTOS_DEMO.autorizacionReporte,
  DOCUMENTOS_DEMO.informeInfocred,
];
