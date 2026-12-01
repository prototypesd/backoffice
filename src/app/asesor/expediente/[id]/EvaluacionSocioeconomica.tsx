"use client";

import {
  Wallet,
  TrendingUp,
  TrendingDown,
  Calculator,
  ClipboardList,
  Save,
  Info,
  CheckCircle2,
} from "lucide-react";

import type { PerfilRequisitos } from "../../domain/requisitos/requisitos.types";

import {
  obtenerExpedienteDemo,
  formatoMonto,
  formatoPlazo,
} from "../../domain/expediente/expediente.mock";

import s from "./evaluacion-socioeconomica.module.scss";

export interface DatosSocioeconomicos {
  ingresoPrincipal: string;
  otrosIngresos: string;
  gastosFamiliares: string;
  gastosNegocio: string;
  cuotasVigentes: string;
  cuotaPropuesta: string;
  observaciones: string;
}

type CampoMonetario = Exclude<
  keyof DatosSocioeconomicos,
  "observaciones"
>;

type Props = {
  perfil: PerfilRequisitos | null;
  id: string;
  datos: DatosSocioeconomicos;
  onChange: (datos: DatosSocioeconomicos) => void;
  guardado: boolean;
  onGuardar: () => void;
};

const CAMPOS: CampoMonetario[] = [
  "ingresoPrincipal",
  "otrosIngresos",
  "gastosFamiliares",
  "gastosNegocio",
  "cuotasVigentes",
  "cuotaPropuesta",
];

function monto(valor: string): number | null {
  if (!valor.trim()) return null;

  const n = Number(valor);

  return Number.isFinite(n) &&
    n >= 0 &&
    n <= Number.MAX_SAFE_INTEGER / 100
      ? Math.round(n * 100) / 100
      : null;
}

function sumar(...valores: (number | null)[]) {
  if (valores.some(v => v === null)) return null;

  return Math.round(
    valores.reduce<number>(
      (total, valor) => total + (valor ?? 0),
      0,
    ) * 100,
  ) / 100;
}

function bs(valor: number | null) {
  if (valor === null) return "Pendiente";

  return `Bs ${valor.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function resumenSocioeconomico(
  datos: DatosSocioeconomicos,
) {
  const ingresos = sumar(
    monto(datos.ingresoPrincipal),
    monto(datos.otrosIngresos),
  );

  const egresos = sumar(
    monto(datos.gastosFamiliares),
    monto(datos.gastosNegocio),
    monto(datos.cuotasVigentes),
  );

  const saldo =
    ingresos !== null && egresos !== null
      ? Math.round((ingresos - egresos) * 100) / 100
      : null;

  const cuota = monto(datos.cuotaPropuesta);

  const saldoConCuota =
    saldo !== null && cuota !== null
      ? Math.round((saldo - cuota) * 100) / 100
      : null;

  return {
    ingresos,
    egresos,
    saldo,
    cuota,
    saldoConCuota,
  };
}

export default function EvaluacionSocioeconomica({
  perfil,
  id,
  datos,
  onChange,
  guardado,
  onGuardar,
}: Props) {


  const expediente = obtenerExpedienteDemo(id);

  const resumen = resumenSocioeconomico(datos);

  const completos = CAMPOS.filter(
    campo => monto(datos[campo]) !== null,
  ).length;

  const valido = completos === CAMPOS.length;

  function campo(
    nombre: CampoMonetario,
    titulo: string,
    ayuda?: string,
  ) {
    const valor = datos[nombre];

    return (
      <label className={s.field}>
        <span>{titulo}</span>

        <div className={s.moneyInput}>
          <span>Bs</span>

          <input
            type="number"
            inputMode="decimal"
            min="0"
            step="0.01"
            placeholder="0.00"
            value={valor}
            aria-invalid={
              valor !== "" && monto(valor) === null
            }
            onChange={e =>
              onChange({
                ...datos,
                [nombre]: e.target.value,
              })
            }
          />
        </div>

        {ayuda && <small>{ayuda}</small>}
      </label>
    );
  }

  return (
    <div className={s.layout}>
      <section className={s.panel}>
        <header className={s.header}>
          <div>
            <h3>
              <ClipboardList size={19} />
              Evaluación Socioeconómica
            </h3>

            <p>
              FORM 2 · Información económica y financiera
            </p>
          </div>

          <span className={s.badge}>
            {completos}/6 importes registrados
          </span>
        </header>

        {perfil && (
          <div className={s.profile}>
            <div>
              <small>Tipo de actividad</small>
              <strong>
                {perfil.actividad === "INDEPENDIENTE"
                  ? "Independiente"
                  : "Asalariado"}
              </strong>
            </div>

            <div>
              <small>Segunda actividad</small>
              <strong>
                {perfil.segundaActividad ? "Sí" : "No"}
              </strong>
            </div>

            <div>
              <small>Antigüedad laboral</small>
              <strong>
                {perfil.antiguedadLaboralMeses ?? "—"}
                {" "}meses
              </strong>
            </div>
          </div>
        )}
      </section>

      <div className={s.grid}>
        <section className={s.panel}>
          <header className={s.header}>
            <h3>
              <TrendingUp size={18} />
              Ingresos mensuales
            </h3>
          </header>

          <div className={s.fields}>
            {campo(
              "ingresoPrincipal",
              "Ingreso principal",
              "Ingreso declarado, sujeto a verificación.",
            )}

            {campo(
              "otrosIngresos",
              "Otros ingresos",
              "Registra 0 si no corresponde.",
            )}

            <div className={s.income}>
              <small>Total ingresos</small>
              <strong>{bs(resumen.ingresos)}</strong>
            </div>
          </div>
        </section>

        <section className={s.panel}>
          <header className={s.header}>
            <h3>
              <TrendingDown size={18} />
              Egresos mensuales
            </h3>
          </header>

          <div className={s.fields}>
            {campo(
              "gastosFamiliares",
              "Gastos familiares y personales",
            )}

            {campo(
              "gastosNegocio",
              "Gastos del negocio",
              "No dupliques gastos ya descontados del ingreso.",
            )}

            {campo(
              "cuotasVigentes",
              "Cuotas de préstamos vigentes",
            )}

            <div className={s.expense}>
              <small>Total egresos</small>
              <strong>{bs(resumen.egresos)}</strong>
            </div>
          </div>
        </section>
      </div>

      <section className={s.panel}>
        <header className={s.header}>
          <h3>
            <Calculator size={18} />
            Préstamo solicitado
          </h3>
        </header>

        <div className={s.fields}>
          {expediente && (
            <div className={s.profileInline}>
              <div>
                <small>Monto solicitado</small>
                <strong>
                  {formatoMonto(expediente.montoSolicitado)}
                </strong>
              </div>

              <div>
                <small>Plazo solicitado</small>
                <strong>
                  {formatoPlazo(expediente.plazoMeses)}
                </strong>
              </div>
            </div>
          )}

          {campo(
            "cuotaPropuesta",
            "Cuota mensual propuesta",
            "Registra la cuota con cargos obtenida de la calculadora.",
          )}
        </div>
      </section>

      <section className={s.financial}>
        <header>
          <h3>
            <Wallet size={20} />
            Resumen financiero mensual
          </h3>
        </header>

        <div className={s.financialBody}>
          {[
            ["Total ingresos", resumen.ingresos],
            ["Total egresos", resumen.egresos],
            ["Cuota propuesta", resumen.cuota],
          ].map(([label, value]) => (
            <div className={s.financialRow} key={label}>
              <span>{label}</span>
              <strong>{bs(value as number | null)}</strong>
            </div>
          ))}

          <div className={s.balance}>
            <small>Saldo mensual antes del préstamo</small>
            <strong>{bs(resumen.saldo)}</strong>
          </div>

          <div className={s.financialRow}>
            <span>Saldo después de la cuota propuesta</span>
            <strong>{bs(resumen.saldoConCuota)}</strong>
          </div>
        </div>
      </section>

      <section className={s.panel}>
        <header className={s.header}>
          <h3>Observaciones del asesor</h3>
        </header>

        <div className={s.fields}>
          <textarea
            aria-label="Observaciones del asesor"
            placeholder="Registra las observaciones de la evaluación..."
            value={datos.observaciones}
            onChange={e =>
              onChange({
                ...datos,
                observaciones: e.target.value,
              })
            }
          />
        </div>

        <div className={s.notice}>
          <Info size={18} />
          <p>
            Los resultados son descriptivos y están
            sujetos a verificación por el asesor.
            No constituyen aprobación del préstamo.
          </p>
        </div>

        <footer className={s.footer}>
          {guardado && (
            <span className={s.saved} role="status">
              <CheckCircle2 size={16} />
              Evaluación guardada en el prototipo
            </span>
          )}

          <button
            type="button"
            className={s.primary}
            disabled={!valido}
            onClick={onGuardar}
          >
            <Save size={16} />
            Guardar evaluación
          </button>
        </footer>
      </section>
    </div>
  );
}
