import type { DisbursementData } from "./disbursement.types";

export const disbursementMock: DisbursementData = {
  mes: "Noviembre 2026",
  meta: 150000,
  desembolsado: 158000,
  nDesembolsos: 5,
  proyectado: 376000,
  nProyectado: 11,

  semanas: [
    {
      label: "Sem. 1",
      rango: "1–8 nov",
      real: 0,
      proj: 0,
      n: 0,
    },
    {
      label: "Sem. 2",
      rango: "9–15 nov",
      real: 60000,
      proj: 0,
      n: 2,
    },
    {
      label: "Sem. 3",
      rango: "16–22 nov",
      real: 98000,
      proj: 0,
      n: 3,
    },
    {
      label: "Esta sem.",
      rango: "23–29 nov",
      real: 0,
      proj: 62000,
      n: 3,
      actual: true,
    },
    {
      label: "Próx. sem.",
      rango: "Proyección",
      real: 0,
      proj: 314000,
      n: 8,
    },
  ],
};
