"use client";

import {
  Calculator,
  Save,
  Info,
  CheckCircle2,
} from "lucide-react";

import s from "./calculo-scoring.module.scss";

const VARIABLES = [
  {
    id: "scoreBuro",
    titulo: "Score Buró de Información",
    fuente: "BIC",
    unidad: "Puntaje",
    tipo: "number",
  },
  {
    id: "probabilidadMora",
    titulo: "Probabilidad de mora",
    fuente: "BIC",
    unidad: "Porcentaje",
    tipo: "number",
  },
  {
    id: "historialCrediticio",
    titulo: "Historial crediticio",
    fuente: "BIC",
    unidad: "Meses",
    tipo: "number",
  },
  {
    id: "habitoPago",
    titulo: "Hábito de pago",
    fuente: "BIC",
    unidad: "Días de retraso",
    tipo: "number",
  },
  {
    id: "cuentasDerogatorias",
    titulo: "Cuentas derogatorias",
    fuente: "BIC / ASFI",
    unidad: "Seleccione",
    opciones: ["Sí", "No"],
  },
  {
    id: "estabilidadLaboral",
    titulo: "Estabilidad laboral",
    fuente: "Asesor de préstamos",
    unidad: "Meses",
    tipo: "number",
  },
  {
    id: "estabilidadDomiciliaria",
    titulo: "Estabilidad domiciliaria",
    fuente: "Asesor de préstamos",
    unidad: "Meses",
    tipo: "number",
  },
  {
    id: "casaPropia",
    titulo: "Casa propia",
    fuente: "Visita",
    unidad: "Seleccione",
    opciones: ["No", "Familiar", "Sí"],
  },
  {
    id: "estadoCivil",
    titulo: "Estado civil",
    fuente: "Asesor de préstamos",
    unidad: "Seleccione",
    opciones: ["Soltero", "Unión libre", "Casado", "Otro"],
  },
  {
    id: "dependientes",
    titulo: "Dependientes",
    fuente: "Asesor de préstamos",
    unidad: "Cantidad",
    tipo: "number",
  },
  {
    id: "capacidadPago",
    titulo: "Capacidad de pago (incluye deuda propuesta)",
    fuente: "Información financiera",
    unidad: "Porcentaje D/I",
    tipo: "number",
  },
  {
    id: "capacidadPagoGarantias",
    titulo: "Capacidad de pago (deuda propuesta + garantías)",
    fuente: "Información financiera",
    unidad: "Porcentaje D/I",
    tipo: "number",
  },
] as const;

type VariableId = typeof VARIABLES[number]["id"];

export type DatosScoring = Partial<
  Record<VariableId, string>
>;

type Props = {
  datos: DatosScoring;
  onChange: (datos: DatosScoring) => void;
  guardado: boolean;
  onGuardar: () => void;
};

function esValido(
  variable: typeof VARIABLES[number],
  valor?: string,
) {
  if (!valor?.trim()) return false;

  if ("opciones" in variable) {
    return (variable.opciones as readonly string[])
      .includes(valor);
  }

  const numero = Number(valor);

  if (!Number.isFinite(numero) || numero < 0) {
    return false;
  }

  if (
    variable.id === "probabilidadMora" &&
    numero > 100
  ) {
    return false;
  }

  if (
    [
      "historialCrediticio",
      "habitoPago",
      "estabilidadLaboral",
      "estabilidadDomiciliaria",
      "dependientes",
    ].includes(variable.id) &&
    !Number.isInteger(numero)
  ) {
    return false;
  }

  return true;
}

export default function CalculoScoring({
  datos,
  onChange,
  guardado,
  onGuardar,
}: Props) {
  const completados = VARIABLES.filter(
    item => esValido(item, datos[item.id]),
  ).length;

  const pendientes = VARIABLES.length - completados;

  const progreso = Math.round(
    completados / VARIABLES.length * 100,
  );

  function actualizar(id: VariableId, valor: string) {
    onChange({ ...datos, [id]: valor });
  }

  return (
    <div className={s.layout}>
      <section className={s.panel}>
        <header className={s.header}>
          <div>
            <h3>
              <Calculator size={18} />
              Cálculo de Scoring – Préstamos
            </h3>

            <p>
              Se registra la información del buró,
              del asesor y de la visita.
            </p>
          </div>
        </header>

        <div className={s.content}>
          <div className={s.tableScroll}>
            <table className={s.table}>
              <thead>
                <tr>
                  <th>N.º</th>
                  <th>Variable</th>
                  <th>Fuente</th>
                  <th>Dato del cliente</th>
                  <th>Estado</th>
                </tr>
              </thead>

              <tbody>
                {VARIABLES.map((item, i) => {
                  const valor = datos[item.id] ?? "";
                  const valido = esValido(item, valor);

                  return (
                    <tr key={item.id}>
                      <td>{i + 1}</td>

                      <td>
                        <strong>{item.titulo}</strong>
                      </td>

                      <td>{item.fuente}</td>

                      <td>
                        {"opciones" in item ? (
                          <select
                            aria-label={item.titulo}
                            value={valor}
                            onChange={e =>
                              actualizar(
                                item.id,
                                e.target.value,
                              )
                            }
                          >
                            <option value="">
                              Selecciona
                            </option>

                            {item.opciones.map(opcion => (
                              <option
                                key={opcion}
                                value={opcion}
                              >
                                {opcion}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <input
                            type="number"
                            min="0"
                            step={
                              item.id === "probabilidadMora" ||
                              item.id === "capacidadPago" ||
                              item.id === "capacidadPagoGarantias"
                                ? "any"
                                : "1"
                            }
                            max={
                              item.id === "probabilidadMora"
                                ? 100
                                : undefined
                            }
                            value={valor}
                            placeholder={item.unidad}
                            aria-label={item.titulo}
                            aria-invalid={
                              valor !== "" && !valido
                            }
                            onChange={e =>
                              actualizar(
                                item.id,
                                e.target.value,
                              )
                            }
                          />
                        )}
                      </td>

                      <td>
                        <span
                          className={s.status}
                          data-complete={valido}
                        >
                          {valido
                            ? "Registrado"
                            : valor
                              ? "Revisar"
                              : "Pendiente"}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <aside className={s.result}>
            <h3>Resultado</h3>

            <div className={s.score}>
              {completados}
              <small>/ 12</small>
            </div>

            <p>Variables registradas</p>

            <div
              className={s.progress}
              role="progressbar"
              aria-label="Variables registradas"
              aria-valuenow={progreso}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <span
                style={{ width: `${progreso}%` }}
              />
            </div>

            <span className={s.pending}>
              {pendientes > 0
                ? `Faltan ${pendientes} variables`
                : "Pendiente de revisión"}
            </span>

            <div className={s.policy}>
              <small>Referencia de Kivo</small>
              <strong>Puntaje máximo: 36</strong>
              <strong>Puntaje mínimo: 21</strong>
              <p>
                Matriz de calificación pendiente
                de homologación.
              </p>
            </div>
          </aside>
        </div>

        <div className={s.info}>
          <Info size={18} />

          <p>
            Las variables 1 a 5 provienen del buró
            de información. La variable 8 corresponde
            a la visita. Las variables 11 y 12
            provienen de la evaluación socioeconómica.
          </p>
        </div>

        <footer className={s.footer}>
          {guardado && (
            <span className={s.saved} role="status">
              <CheckCircle2 size={17} />
              Datos guardados en el prototipo
            </span>
          )}

          <button
            type="button"
            className={s.primary}
            onClick={onGuardar}
            disabled={
              VARIABLES.some(item =>
                datos[item.id] &&
                !esValido(item, datos[item.id]),
              )
            }
          >
            <Save size={16} />
            Guardar datos
          </button>
        </footer>
      </section>
    </div>
  );
}
