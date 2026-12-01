export interface DisbursementWeek {
  label: string;
  rango: string;
  real: number;
  proj: number;
  n: number;
  actual?: boolean;
}

export interface DisbursementData {
  mes: string;
  meta: number;
  desembolsado: number;
  nDesembolsos: number;
  proyectado: number;
  nProyectado: number;
  semanas: DisbursementWeek[];
}
