"use client";

import {
  FolderOpen,
  Folder,
  FileText,
  CheckCircle2,
  Circle,
  ArrowRight,
  Info,
} from "lucide-react";

import type {
  GrupoRequisitos,
} from "../../domain/requisitos/requisitos.types";

import type {
  DatosScoring,
} from "./CalculoScoring";

import s from "./armado-carpeta.module.scss";

type Props = {
  id: string;
  nombre: string;
  grupos: GrupoRequisitos[];
  enviados: string[];
  scoring: DatosScoring;
  scoringGuardado: boolean;
  socioeconomicaGuardada: boolean;
  resumenGuardado: boolean;
  onNavigate: (subpaso: number) => void;
};

export default function ArmadoCarpeta({
  id,
  nombre,
  grupos,
  enviados,
  scoring,
  scoringGuardado,
  socioeconomicaGuardada,
  resumenGuardado,
  onNavigate,
}: Props) {
  const requisitos = grupos.flatMap(
    grupo => grupo.requisitos,
  );

  const solicitados = requisitos.filter(
    item => enviados.includes(item.id),
  );

  const aceptados = solicitados.filter(
    item => item.estado === "ACEPTADO",
  ).length;

  const observados = solicitados.filter(
    item => item.estado === "OBSERVADO",
  ).length;

  const seleccionados = requisitos.filter(
    item => item.seleccionado,
  );

  const faltanSolicitar = seleccionados.filter(
    item => !enviados.includes(item.id),
  ).length;

  const alternativasPendientes = solicitados.filter(
    item =>
      !!item.alternativas?.length &&
      item.estado !== "ACEPTADO",
  ).length;

  const variablesRegistradas = Object.values(scoring)
    .filter(value => value?.trim()).length;

  const documentosCompletos =
    solicitados.length > 0 &&
    aceptados === solicitados.length &&
    faltanSolicitar === 0;

  const formularios = [
    {
      codigo: "FORM 1",
      titulo: "Resumen ejecutivo",
      completo: resumenGuardado,
      detalle: resumenGuardado
        ? "Borrador registrado"
        : "Pendiente de guardado",
      subpaso: 5,
    },
    {
      codigo: "FORM 2",
      titulo: "Evaluación socioeconómica",
      completo: socioeconomicaGuardada,
      detalle: socioeconomicaGuardada
        ? "Evaluación registrada"
        : "Pendiente de guardado",
      subpaso: 4,
    },
    {
      codigo: "FORM 3",
      titulo: "Cálculo de Scoring",
      completo:
        scoringGuardado &&
        variablesRegistradas === 12,
      detalle:
        `${variablesRegistradas}/12 variables registradas`,
      subpaso: 3,
    },
  ];

  const controles = [
    {
      titulo: "Documentación solicitada y aceptada",
      completo: documentosCompletos,
      subpaso: 2,
    },
    {
      titulo: "Evaluación socioeconómica registrada",
      completo: socioeconomicaGuardada,
      subpaso: 4,
    },
    {
      titulo: "Variables de Scoring registradas",
      completo:
        scoringGuardado &&
        variablesRegistradas === 12,
      subpaso: 3,
    },
    {
      titulo: "Resumen ejecutivo registrado",
      completo: resumenGuardado,
      subpaso: 5,
    },
  ];

  const completos = controles.filter(
    item => item.completo,
  ).length;

  const avance = Math.round(
    completos / controles.length * 100,
  );

  return (
    <div className={s.layout}>
      <section className={s.panel}>
        <header className={s.header}>
          <div>
            <h3>
              <FolderOpen size={20} />
              Armado de carpeta
            </h3>

            <p>
              Consolidación documental del expediente
            </p>
          </div>
        </header>

        <div className={s.identity}>
          <h2>{nombre}</h2>
          <span>{id}</span>
        </div>
      </section>

      <section className={s.hero}>
        <div className={s.heroTop}>
          <div>
            <small>Estado de la carpeta</small>
            <h2>
              {completos === controles.length
                ? "Pendiente de validación final"
                : "En preparación"}
            </h2>
          </div>

          <strong>{avance}%</strong>
        </div>

        <div
          className={s.progress}
          role="progressbar"
          aria-label="Controles de preparación completados"
          aria-valuenow={avance}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <span style={{ width: `${avance}%` }} />
        </div>

        <p>
          {completos} de {controles.length}
          {" "}controles preliminares completados
        </p>
      </section>

      <section className={s.panel}>
        <header className={s.header}>
          <h3>
            <Folder size={18} />
            Documentación del cliente
          </h3>

          <button
            type="button"
            className={s.secondary}
            onClick={() => onNavigate(2)}
          >
            Gestionar <ArrowRight size={14} />
          </button>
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

            const revisados = items.filter(
              item => item.estado === "ACEPTADO",
            ).length;

            return (
              <div
                className={s.row}
                key={grupo.categoria}
              >
                <Folder size={17} />

                <div className={s.rowText}>
                  <strong>{grupo.titulo}</strong>

                  <small>
                    {items.length
                      ? `${revisados}/${items.length} aceptados`
                      : "Sin documentos solicitados"}
                  </small>
                </div>

                <span
                  className={s.status}
                  data-complete={
                    items.length > 0 &&
                    revisados === items.length
                  }
                >
                  {items.length > 0 &&
                  revisados === items.length
                    ? "Completo"
                    : "Pendiente"}
                </span>
              </div>
            );
          })}

          {!grupos.length && (
            <p className={s.note}>
              No existe un perfil de requisitos
              para este expediente.
            </p>
          )}
        </div>

        {faltanSolicitar > 0 && (
          <div className={s.notice}>
            <Info size={17} />
            <span>
              {faltanSolicitar} requisitos seleccionados
              todavía no fueron solicitados.
            </span>

            <button
              className={s.secondary}
              onClick={() => onNavigate(1)}
            >
              Revisar
            </button>
          </div>
        )}

        {alternativasPendientes > 0 && (
          <div className={s.notice}>
            <Info size={17} />
            <span>
              {alternativasPendientes} grupos de
              documentos alternativos pendientes de
              homologación y validación.
            </span>
          </div>
        )}
      </section>

      <section className={s.panel}>
        <header className={s.header}>
          <h3>Formularios del expediente</h3>
        </header>

        <div className={s.rows}>
          {formularios.map(form => (
            <div className={s.row} key={form.codigo}>
              <div className={s.fileIcon}>
                <FileText size={21} />
              </div>

              <div className={s.rowText}>
                <strong>
                  {form.codigo} · {form.titulo}
                </strong>

                <small>{form.detalle}</small>
              </div>

              <button
                type="button"
                className={s.secondary}
                onClick={() => onNavigate(form.subpaso)}
              >
                Revisar <ArrowRight size={14} />
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className={s.panel}>
        <header className={s.header}>
          <h3>Validación preliminar de carpeta</h3>
        </header>

        <div className={s.rows}>
          {controles.map(item => (
            <div
              className={s.row}
              key={item.titulo}
            >
              {item.completo ? (
                <CheckCircle2
                  size={19}
                  color="#168344"
                />
              ) : (
                <Circle
                  size={19}
                  color="#84909f"
                />
              )}

              <div className={s.rowText}>
                <strong>{item.titulo}</strong>
                <small>
                  {item.completo
                    ? "Registrado"
                    : "Pendiente"}
                </small>
              </div>

              {!item.completo && (
                <button
                  type="button"
                  className={s.secondary}
                  onClick={() =>
                    onNavigate(item.subpaso)
                  }
                >
                  Revisar
                </button>
              )}
            </div>
          ))}
        </div>

        <div className={s.notice}>
          <Info size={18} />
          <span>
            La carpeta requiere validación humana,
            homologación del Scoring y confirmación
            de las políticas documentales.
            El avance no representa una aprobación.
          </span>
        </div>

        <footer className={s.footer}>
          <span>
            Prototipo · Sin envío a comité
          </span>

          <button
            type="button"
            className={s.primary}
            disabled
            title="Pendiente de homologación del flujo"
          >
            <FolderOpen size={16} />
            Preparar carpeta
          </button>
        </footer>
      </section>
    </div>
  );
}
