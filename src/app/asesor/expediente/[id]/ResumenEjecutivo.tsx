"use client";

import {
  ClipboardList,
  UserRound,
  FolderOpen,
  Calculator,
  Wallet,
  Save,
  Info,
  CheckCircle2,
} from "lucide-react";

import type { PerfilRequisitos } from "../../domain/requisitos/requisitos.types";

import type {
  GrupoRequisitos,
} from "../../domain/requisitos/requisitos.types";

import type {
  DatosScoring,
} from "./CalculoScoring";

import {
  resumenSocioeconomico,
  type DatosSocioeconomicos,
} from "./EvaluacionSocioeconomica";

import {
  obtenerExpedienteDemo,
  formatoMonto,
  formatoPlazo,
} from "../../domain/expediente/expediente.mock";

import s from "./resumen-ejecutivo.module.scss";

type Props = {
  perfil: PerfilRequisitos | null;
  id: string;
  nombre: string;
  grupos: GrupoRequisitos[];
  enviados: string[];
  scoring: DatosScoring;
  scoringGuardado: boolean;
  socioeconomica: DatosSocioeconomicos;
  socioeconomicaGuardada: boolean;
  conclusiones: string;
  onChange: (value: string) => void;
  guardado: boolean;
  onGuardar: () => void;
};

function bs(value: number | null) {
  return value === null
    ? "Pendiente"
    : `Bs ${value.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`;
}

export default function ResumenEjecutivo({
  perfil,
  id,
  nombre,
  grupos,
  enviados,
  scoring,
  scoringGuardado,
  socioeconomica,
  socioeconomicaGuardada,
  conclusiones,
  onChange,
  guardado,
  onGuardar,
}: Props) {


  const financiero =
    resumenSocioeconomico(socioeconomica);

  const solicitados = grupos.flatMap(
    grupo => grupo.requisitos.filter(
      item => enviados.includes(item.id),
    ),
  );

  const aceptados = solicitados.filter(
    item => item.estado === "ACEPTADO",
  ).length;

  const observados = solicitados.filter(
    item => item.estado === "OBSERVADO",
  ).length;

  const scoringRegistrados = Object.values(scoring)
    .filter(value => value?.trim()).length;

  const expediente =
    obtenerExpedienteDemo(id);

  const datosCliente = [
    [
      "Actividad",
      perfil
        ? perfil.actividad === "INDEPENDIENTE"
          ? "Independiente"
          : "Asalariado"
        : "Pendiente",
    ],
    [
      "Edad",
      perfil?.edad !== undefined
        ? `${perfil.edad} años`
        : "Pendiente",
    ],
    [
      "Antigüedad laboral",
      perfil?.antiguedadLaboralMeses !== undefined
        ? `${perfil.antiguedadLaboralMeses} meses`
        : "Pendiente",
    ],
    [
      "Vivienda",
      perfil ? {
        PROPIA: "Propia",
        FAMILIAR: "Familiar",
        ALQUILER: "Alquiler",
        ANTICRETICO: "Anticrético",
      }[perfil.vivienda] : "Pendiente",
    ],
    [
      "Segunda actividad",
      perfil
        ? perfil.segundaActividad ? "Sí" : "No"
        : "Pendiente",
    ],
    [
      "Garante",
      perfil
        ? perfil.garante.requerido
          ? "Requerido"
          : "No registrado como requerido"
        : "Pendiente",
    ],
  ];

  return (
    <div className={s.layout}>
      <section className={s.panel}>
        <header className={s.header}>
          <div>
            <h3>
              <ClipboardList size={19} />
              Resumen ejecutivo
            </h3>
            <p>
              FORM 1 · Consolidación del expediente
            </p>
          </div>

          <span className={s.badge}>
            {guardado
              ? "Borrador guardado"
              : "En preparación"}
          </span>
        </header>

        <div className={s.identity}>
          <div className={s.avatar}>
            <UserRound size={24} />
          </div>

          <div>
            <h2>{nombre}</h2>
            <small>{id}</small>
          </div>
        </div>

        <div className={s.profile}>
          {datosCliente.map(([label, value]) => (
            <div key={label}>
              <small>{label}</small>
              <strong>{value}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className={s.loan}>
        <div>
          <small>Monto solicitado</small>
          <strong>
            {formatoMonto(expediente?.montoSolicitado)}
          </strong>
        </div>

        <div>
          <small>Plazo solicitado</small>
          <strong>
            {formatoPlazo(expediente?.plazoMeses)}
          </strong>
        </div>
      </section>

      <section className={s.panel}>
        <header className={s.header}>
          <h3>
            <FolderOpen size={18} />
            Resumen de documentación
          </h3>
        </header>

        <div className={s.metrics}>
          {[
            ["Solicitados", solicitados.length],
            ["Aceptados", aceptados],
            ["Observados", observados],
            ["Por aceptar", solicitados.length - aceptados],
          ].map(([label, value]) => (
            <div key={label}>
              <small>{label}</small>
              <strong>{value}</strong>
            </div>
          ))}
        </div>

        <div className={s.rows}>
          {grupos.map(grupo => {
            const items = grupo.requisitos.filter(
              item => enviados.includes(item.id),
            );

            const completos = items.filter(
              item => item.estado === "ACEPTADO",
            ).length;

            return (
              <div
                className={s.row}
                key={grupo.categoria}
              >
                <span>{grupo.titulo}</span>

                <strong>
                  {items.length
                    ? `${completos}/${items.length} aceptados`
                    : "No solicitado"}
                </strong>
              </div>
            );
          })}

          {!solicitados.length && (
            <p className={s.note}>
              Todavía no hay requisitos solicitados.
            </p>
          )}
        </div>
      </section>

      <section className={s.panel}>
        <header className={s.header}>
          <h3>
            <Wallet size={18} />
            Evaluación socioeconómica
          </h3>

          <span className={s.badge}>
            {socioeconomicaGuardada
              ? "Registrada"
              : "Pendiente de guardado"}
          </span>
        </header>

        <div className={s.rows}>
          {[
            ["Ingresos mensuales", financiero.ingresos],
            ["Egresos mensuales", financiero.egresos],
            ["Saldo antes del préstamo", financiero.saldo],
            ["Cuota propuesta", financiero.cuota],
          ].map(([label, value]) => (
            <div className={s.row} key={label}>
              <span>{label}</span>
              <strong>{bs(value as number | null)}</strong>
            </div>
          ))}

          <div className={s.balance}>
            <small>
              Saldo después de la cuota propuesta
            </small>

            <strong>
              {bs(financiero.saldoConCuota)}
            </strong>
          </div>

          {socioeconomica.observaciones && (
            <div className={s.observations}>
              <strong>Observaciones del FORM 2</strong>
              <p>{socioeconomica.observaciones}</p>
            </div>
          )}
        </div>
      </section>

      <section className={s.panel}>
        <header className={s.header}>
          <h3>
            <Calculator size={18} />
            Cálculo de Scoring
          </h3>
        </header>

        <div className={s.rows}>
          <div className={s.row}>
            <span>Variables con datos registrados</span>
            <strong>{scoringRegistrados}/12</strong>
          </div>

          <div className={s.row}>
            <span>Estado del formulario</span>
            <strong>
              {scoringGuardado
                ? "Datos guardados"
                : "En preparación"}
            </strong>
          </div>

          <div className={s.row}>
            <span>Puntaje definitivo</span>
            <strong>Pendiente de homologación</strong>
          </div>
        </div>
      </section>

      <section className={s.panel}>
        <header className={s.header}>
          <h3>Conclusiones del asesor</h3>
        </header>

        <div className={s.fields}>
          <textarea
            aria-label="Conclusiones del asesor"
            value={conclusiones}
            placeholder="Registra el análisis y las conclusiones del expediente..."
            onChange={e => onChange(e.target.value)}
          />
        </div>

        <div className={s.notice}>
          <Info size={18} />
          <p>
            Este resumen consolida los datos actuales.
            No constituye una decisión crediticia ni
            una carpeta validada.
          </p>
        </div>

        <footer className={s.footer}>
          {guardado && (
            <span className={s.saved} role="status">
              <CheckCircle2 size={17} />
              Borrador guardado en el prototipo
            </span>
          )}

          <button
            type="button"
            className={s.primary}
            disabled={!conclusiones.trim()}
            onClick={onGuardar}
          >
            <Save size={16} />
            Guardar resumen
          </button>
        </footer>
      </section>
    </div>
  );
}
