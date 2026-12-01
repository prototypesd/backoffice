import type {
  CategoriaRequisito,
  DefinicionRequisito,
} from "./requisitos.types";

export const CATEGORIAS: Record<
  CategoriaRequisito,
  string
> = {
  GEN: "Requisitos generales",
  ASA: "Cliente asalariado",
  IND: "Cliente independiente",
  SEG: "Segunda actividad económica",
  VIV: "Según tipo de vivienda",
  PAS: "Según pasivos declarados",
  PAT: "Según patrimonio declarado",
  GAR: "Documentación del garante y su vivienda",
};

type Item = [
  codigo: string,
  titulo: string,
  descripcion: string,
  condicional?: boolean,
  alternativas?: string[],
];

function crear(
  categoria: CategoriaRequisito,
  items: Item[],
): DefinicionRequisito[] {
  return items.map(
    ([codigo, titulo, descripcion, condicional, alternativas]) => ({
      codigo,
      categoria,
      titulo,
      descripcion,
      aplicabilidad: condicional
        ? "SI_CORRESPONDE"
        : "OBLIGATORIO",
      alternativas,
    }),
  );
}

export const GENERALES = crear("GEN", [
  ["GEN-01", "Carnet de identidad",
    "Fotocopia legible y vigente."],

  ["GEN-02", "Factura de luz actualizada",
    "Fotocopia legible de los últimos 3 meses."],

  ["GEN-03", "Croquis de domicilio firmado",
    "Con referencia clara de ubicación."],

  ["GEN-04", "Autorización de buró de información",
    "Autorización del cliente."],
]);

export const ASALARIADO = crear("ASA", [
  ["ASA-01", "Extracto bancario",
    "Donde figure el sueldo."],

  ["ASA-02", "Boletas de pago de sueldo",
    "De los últimos 3 meses."],

  ["ASA-03", "Extracto actualizado de la Gestora",
    "En su defecto, certificado laboral con salario líquido y fecha de ingreso.",
    false,
    ["Extracto actualizado de la Gestora", "Certificado laboral"]],

  ["ASA-04", "Dirección de la fuente laboral",
    "Dirección de la fuente laboral del cliente."],
]);

export const INDEPENDIENTE = crear("IND", [
  ["IND-01", "Extractos bancarios (QR)",
    "Donde figuren los ingresos."],

  ["IND-02", "Respaldos del negocio",
    "Ingresos, gastos e inventario: recibos, facturas, cuadernos u otros."],

  ["IND-03", "NIT, SEPREC y declaraciones de impuestos",
    "Formularios 200 y 400."],

  ["IND-04", "Contrato de alquiler o anticrético del negocio",
    "Si corresponde.", true],

  ["IND-05", "Croquis del negocio firmado",
    "Croquis firmado de la ubicación del negocio."],

  ["IND-06", "Licencia de funcionamiento, patente u otros",
    "Si corresponde.", true],
]);

export const SEGUNDA_ACTIVIDAD = crear("SEG", [
  ["SEG-01", "Extractos bancarios de ingresos por QR",
    "Si corresponde.", true],

  ["SEG-02", "Contrato de alquiler o anticrético del negocio",
    "Si corresponde.", true],

  ["SEG-03", "Respaldos del negocio",
    "Ingresos, gastos e inventario: recibos, cuadernos u otros."],
]);

export const VIVIENDA_PROPIA = crear("VIV", [
  ["VIV-01", "Documentación de vivienda propia",
    "Presentar documentación que respalde la propiedad.",
    false,
    [
      "Folio real",
      "Escritura pública",
      "Plano de lote",
      "Consulta rápida",
      "Impuesto pagado actual",
    ]],
]);

export const VIVIENDA_FAMILIAR = crear("VIV", [
  ["VIV-02", "Documentación de vivienda familiar",
    "Domicilio de padres, hijos, hermanos o abuelos.",
    false,
    [
      "Folio real",
      "Testimonio de propiedad",
      "Factura de agua",
    ]],
]);

export const VIVIENDA_ALQUILER = crear("VIV", [
  ["VIV-03", "Contrato de alquiler del domicilio",
    "Contrato correspondiente al domicilio declarado."],
]);

export const VIVIENDA_ANTICRETICO = crear("VIV", [
  ["VIV-04", "Contrato de anticrético del domicilio",
    "Contrato correspondiente al domicilio declarado."],
]);

export const PASIVOS = crear("PAS", [
  ["PAS-01", "Plan de pagos de préstamos vigentes",
    "Plan de pagos emitido por la entidad financiera."],

  ["PAS-02", "Extracto de préstamo y/o comprobantes de pago",
    "Correspondientes a los últimos 6 meses."],
]);

export const VEHICULO = crear("PAT", [
  ["PAT-01", "Documentación del vehículo",
    "Respaldo del vehículo declarado.",
    false,
    ["RUAT", "Documento de compraventa"]],
]);

export const DOCUMENTO_POR_COBRAR = crear("PAT", [
  ["PAT-02", "Documentación por cobrar",
    "Documentación relacionada al patrimonio declarado."],
]);

export const OTRO_PATRIMONIO = crear("PAT", [
  ["PAT-03", "Otros documentos patrimoniales",
    "Documentos relacionados al patrimonio declarado."],
]);

export const GARANTE_GENERAL = crear("GAR", [
  ["GAR-01", "Carnet de identidad del garante",
    "Fotocopia legible y vigente."],

  ["GAR-02", "Factura de luz del garante",
    "Factura actualizada y legible."],

  ["GAR-03", "Croquis de domicilio del garante",
    "Firmado y con referencia clara de ubicación."],

  ["GAR-04", "Autorización de buró del garante",
    "Autorización de buró de información."],
]);

export const GARANTE_PROPIA = crear("GAR", [
  ["GAR-05", "Documentación de vivienda propia del garante",
    "Respaldo de la propiedad declarada.",
    false,
    [
      "Folio real",
      "Escritura pública",
      "Plano de lote",
      "Consulta rápida",
      "Impuesto pagado actual",
    ]],
]);

export const GARANTE_FAMILIAR = crear("GAR", [
  ["GAR-06", "Documentación de vivienda familiar del garante",
    "Sujeta a la excepción familiar admitida por Kivo.",
    false,
    [
      "Folio real",
      "Testimonio de propiedad",
      "Factura de agua",
    ]],
]);
