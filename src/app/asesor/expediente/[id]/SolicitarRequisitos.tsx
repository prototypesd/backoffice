"use client";

import { useState, type Dispatch, type SetStateAction } from "react";
import {
  FileText,
  LockKeyhole,
  Send,
  CheckCircle2,
  ClipboardList,
} from "lucide-react";

import {
  evaluarGarante,
} from "../../domain/requisitos/requisitos.engine";

import type { PerfilRequisitos } from "../../domain/requisitos/requisitos.types";

import type {
  GrupoRequisitos,
} from "../../domain/requisitos/requisitos.types";

import s from "./solicitar-requisitos.module.scss";

export default function SolicitarRequisitos({
  perfil,
  grupos,
  setGrupos,
  seleccionEnviada,
  setSeleccionEnviada,
}: {
  perfil: PerfilRequisitos | null;
  grupos: GrupoRequisitos[];
  setGrupos: Dispatch<SetStateAction<GrupoRequisitos[]>>;
  seleccionEnviada: string[];
  setSeleccionEnviada: Dispatch<SetStateAction<string[]>>;
}) {


  const [enviado, setEnviado] = useState(false);

  const requisitos = grupos.flatMap(
    grupo => grupo.requisitos,
  );

  const seleccionados = requisitos.filter(
    item => item.seleccionado,
  );

  const obligatorios = requisitos.filter(
    item => item.aplicabilidad === "OBLIGATORIO",
  ).length;

  function seleccionar(id: string, value: boolean) {
    if (seleccionEnviada.includes(id)) return;

    setGrupos(prev =>
      prev.map(grupo => ({
        ...grupo,
        requisitos: grupo.requisitos.map(item =>
          item.id === id &&
          item.aplicabilidad === "SI_CORRESPONDE"
            ? { ...item, seleccionado: value }
            : item,
        ),
      })),
    );
    setEnviado(false);
  }

  function prepararSolicitud() {
    const ids = Array.from(new Set([
      ...seleccionEnviada,
      ...seleccionados.map(item => item.id),
    ]));

    setSeleccionEnviada(ids);

    setGrupos(prev => prev.map(grupo => ({
      ...grupo,
      requisitos: grupo.requisitos.map(item =>
        ids.includes(item.id) &&
        item.estado === "PENDIENTE"
          ? { ...item, estado: "SOLICITADO" }
          : item
      ),
    })));

    setEnviado(true);
  }

  if (!perfil) {
    return (
      <section className={s.panel}>
        <header className={s.header}>
          <h3>Solicitar requisitos</h3>
        </header>

        <div className={s.empty}>
          <ClipboardList size={32} />
          <h3>Perfil pendiente de confirmación</h3>
          <p>
            Primero confirma los datos del cliente para
            generar sus requisitos.
          </p>
        </div>
      </section>
    );
  }

  const garante = evaluarGarante(perfil);

  const resumen = [
    [
      "Tipo de cliente",
      perfil.actividad === "INDEPENDIENTE"
        ? "Independiente"
        : "Asalariado",
    ],
    [
      "Tipo de vivienda",
      {
        PROPIA: "Propia",
        FAMILIAR: "Familiar",
        ALQUILER: "Alquiler",
        ANTICRETICO: "Anticrético",
      }[perfil.vivienda],
    ],
    [
      "Segunda actividad",
      perfil.segundaActividad ? "Sí" : "No",
    ],
    [
      "Garante",
      perfil.garante.requerido
        ? "Requerido"
        : garante.requiereRevision
          ? "Pendiente de revisión"
          : "No requerido",
    ],
    [
      "Pasivos declarados",
      String(perfil.pasivos.length),
    ],
    [
      "Patrimonio",
      [
        perfil.patrimonio.vehiculo && "Vehículo",
        perfil.patrimonio.documentoPorCobrar &&
          "Documento por cobrar",
        perfil.patrimonio.otros && "Otros",
      ].filter(Boolean).join(", ") || "No declarado",
    ],
  ];

  return (
    <div className={s.layout}>
      <section className={s.panel}>
        <header className={s.header}>
          <h3>
            <ClipboardList size={18} />
            Solicitar requisitos
          </h3>

          <span className={s.info}>
            {seleccionados.length} seleccionados
          </span>
        </header>

        <p className={s.description}>
          Documentación requerida según los datos
          confirmados del cliente.
        </p>

        <div className={s.profile}>
          {resumen.map(([label, value]) => (
            <div key={label}>
              <small>{label}</small>
              <strong>{value}</strong>
            </div>
          ))}
        </div>
      </section>

      {garante.requiereRevision &&
        !perfil.garante.requerido && (
          <section className={s.warning}>
            La necesidad de garante debe ser revisada
            antes de finalizar la solicitud.
          </section>
      )}

      {grupos.map(grupo => (
        <section
          className={s.panel}
          key={grupo.categoria}
        >
          <header className={s.header}>
            <h3>{grupo.titulo}</h3>

            <span className={s.info}>
              {
                grupo.requisitos.filter(
                  item => item.seleccionado,
                ).length
              }/{grupo.requisitos.length}
            </span>
          </header>

          <div className={s.items}>
            {grupo.requisitos.map(item => {
              const requerido =
                item.aplicabilidad === "OBLIGATORIO";

              const solicitado =
                seleccionEnviada.includes(item.id);

              return (
                <label
                  key={item.id}
                  className={s.item}
                  data-selected={item.seleccionado}
                >
                  <input
                    type="checkbox"
                    checked={item.seleccionado}
                    disabled={requerido || solicitado}
                    onChange={e =>
                      seleccionar(
                        item.id,
                        e.target.checked,
                      )
                    }
                  />

                  <div className={s.itemContent}>
                    <strong>{item.titulo}</strong>

                    <p>{item.descripcion}</p>

                    {item.alternativas?.length ? (
                      <ul className={s.alternativas}>
                        {item.alternativas.map(doc => (
                          <li key={doc}>{doc}</li>
                        ))}
                      </ul>
                    ) : null}

                    {!requerido && (
                      <span className={s.conditional}>
                        {solicitado
                          ? "Ya solicitado"
                          : "Si corresponde"}
                      </span>
                    )}
                  </div>

                  {requerido && (
                    <LockKeyhole
                      size={15}
                      className={s.lock}
                      aria-label="Obligatorio"
                    />
                  )}
                </label>
              );
            })}
          </div>
        </section>
      ))}

      <section className={s.panel}>
        <div className={s.summary}>
          <div className={s.summaryIcon}>
            <FileText size={24} />
          </div>

          <div className={s.summaryText}>
            <strong>
              {seleccionados.length} requisitos
              seleccionados
            </strong>

            <small>
              {obligatorios} obligatorios ·{" "}
              {seleccionados.length - obligatorios}
              {" "}condicionales
            </small>
          </div>

          <button
            type="button"
            className={s.primary}
            disabled={
              seleccionados.length === 0 ||
              (
                garante.requiereRevision &&
                !perfil.garante.requerido
              )
            }
            onClick={prepararSolicitud}
          >
            <Send size={15} />
            {seleccionEnviada.length
              ? "Preparar reenvío"
              : "Enviar requisitos"}
          </button>
        </div>

        {enviado && (
          <div className={s.confirmation} role="status">
            <CheckCircle2 size={18} />
            <div>
              <strong>
                Solicitud preparada correctamente
              </strong>
              <p>
                {seleccionEnviada.length} requisitos.
                Envío simulado; no se ha contactado
                al cliente.
              </p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
