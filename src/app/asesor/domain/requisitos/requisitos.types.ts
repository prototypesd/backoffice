export type TipoActividad =
  | "ASALARIADO"
  | "INDEPENDIENTE";

export type TipoVivienda =
  | "PROPIA"
  | "FAMILIAR"
  | "ALQUILER"
  | "ANTICRETICO";

export type CategoriaRequisito =
  | "GEN"
  | "ASA"
  | "IND"
  | "SEG"
  | "VIV"
  | "PAS"
  | "PAT"
  | "GAR";

export type EstadoRequisito =
  | "PENDIENTE"
  | "SOLICITADO"
  | "ENTREGADO"
  | "RECIBIDO"
  | "ACEPTADO"
  | "OBSERVADO";

export type MotivoGarante =
  | "VIVIENDA"
  | "SOLVENCIA"
  | "EDAD"
  | "HISTORIAL"
  | "ANTIGUEDAD_LABORAL"
  | "RESPALDO_PRESTAMO";

export interface Pasivo {
  id: string;
  entidad: string;
}

export type DecisionGarante =
  | "PENDIENTE"
  | "REQUIERE"
  | "NO_REQUIERE";

export interface PerfilRequisitos {
  solicitudId: string;
  actividad: TipoActividad;
  segundaActividad: boolean;
  vivienda: TipoVivienda;
  edad?: number;
  antiguedadLaboralMeses?: number;
  pasivos: Pasivo[];
  patrimonio: {
    vehiculo: boolean;
    documentoPorCobrar: boolean;
    otros: boolean;
  };
  garante: {
    requerido: boolean;
    decision?: DecisionGarante;
    justificacion?: string;
    motivos: MotivoGarante[];
    vivienda?: TipoVivienda;
    familiarPrimerGrado?: boolean;
  };
}

export interface DefinicionRequisito {
  codigo: string;
  categoria: CategoriaRequisito;
  titulo: string;
  descripcion: string;
  aplicabilidad: "OBLIGATORIO" | "SI_CORRESPONDE";
  alternativas?: string[];
}

export interface RequisitoGenerado
  extends DefinicionRequisito {
  id: string;
  estado: EstadoRequisito;
  archivos: string[];
  observacion?: string;
  seleccionado: boolean;
}

export interface GrupoRequisitos {
  categoria: CategoriaRequisito;
  titulo: string;
  requisitos: RequisitoGenerado[];
}
