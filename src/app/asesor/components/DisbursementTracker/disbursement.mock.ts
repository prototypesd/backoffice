import type { DisbursementData } from "./disbursement.types";

export const disbursementMock: DisbursementData = {
  mes: "Diciembre 2026",
  meta: 150000,
  desembolsado: 0,
  nDesembolsos: 0,
  proyectado: 0,
  nProyectado: 0,

  semanas: [
    {
      label: "Sem. 1",
      actual: true,
      rango: "1–6 dic",
      real: 0,
      proj: 0,
      n: 0,
    },
    {
      label: "Sem. 2",
      rango: "7–13 dic",
      real: 0,
      proj: 0,
      n: 0,
    },
    {
      label: "Sem. 3",
      rango: "14–20 dic",
      real: 0,
      proj: 0,
      n: 0,
    },
    {
      label: "Sem. 4",
      rango: "21–27 dic",
      real: 0,
      proj: 0,
      n: 0,
    },
    {
      label: "Sem. 5",
      rango: "28–31 dic",
      real: 0,
      proj: 0,
      n: 0,
    },
  ],
};
