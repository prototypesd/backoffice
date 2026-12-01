"use client";

import {
  useState,
  useRef,
  type Dispatch,
  type SetStateAction,
} from "react";

import {
  ClipboardCheck,
  FileText,
  Upload,
  Check,
  Eye,
  MessageSquare,
  FolderOpen,
  X,
} from "lucide-react";

import type {
  GrupoRequisitos,
  RequisitoGenerado,
  EstadoRequisito,
} from "../../domain/requisitos/requisitos.types";

import s from "./gestion-requisitos.module.scss";

const ESTADOS: Record<EstadoRequisito, string> = {
  PENDIENTE: "Pendiente",
  SOLICITADO: "Solicitado",
  ENTREGADO: "Entregado",
  RECIBIDO: "Recibido",
  ACEPTADO: "Aceptado",
  OBSERVADO: "Observado",
};

export default function GestionRequisitos({
  grupos,
  setGrupos,
  enviados,
}: {
  grupos: GrupoRequisitos[];
  setGrupos: Dispatch<SetStateAction<GrupoRequisitos[]>>;
  enviados: string[];
}) {
  const upload = useRef<HTMLInputElement>(null);
  const documentoActivo = useRef<string>("");

  const [observando, setObservando] =
    useState<RequisitoGenerado | null>(null);

  const [observacion, setObservacion] = useState("");
  const [aviso, setAviso] = useState("");

  const visibles = grupos
    .map(grupo => ({
      ...grupo,
      requisitos: grupo.requisitos.filter(
        item => enviados.includes(item.id),
      ),
    }))
    .filter(grupo => grupo.requisitos.length > 0);

  const items = visibles.flatMap(
    grupo => grupo.requisitos,
  );

  const aceptados = items.filter(
    item => item.estado === "ACEPTADO",
  ).length;

  const observados = items.filter(
    item => item.estado === "OBSERVADO",
  ).length;

  const pendientes =
    items.length - aceptados;

  const progreso = items.length
    ? Math.round(aceptados / items.length * 100)
    : 0;

  function actualizar(
    id: string,
    cambios: Partial<RequisitoGenerado>,
  ) {
    setGrupos(prev =>
      prev.map(grupo => ({
        ...grupo,
        requisitos: grupo.requisitos.map(item =>
          item.id === id
            ? { ...item, ...cambios }
            : item
        ),
      })),
    );
  }

  if (!items.length) {
    return (
      <section className={s.panel}>
        <header className={s.header}>
          <h3>Gestión de requisitos</h3>
        </header>

        <div className={s.empty}>
          <FolderOpen size={36} />
          <h3>Aún no hay requisitos solicitados</h3>
          <p>
            Ingresa a Solicitar requisitos y prepara
            la documentación requerida para el cliente.
          </p>
        </div>
      </section>
    );
  }

  return (
    <div className={s.layout}>
      <section className={s.panel}>
        <header className={s.header}>
          <h3>
            <ClipboardCheck size={18} />
            Gestión de requisitos
          </h3>
          <span className={s.count}>
            {aceptados}/{items.length} aceptados
          </span>
        </header>

        <div className={s.overview}>
          <div className={s.metrics}>
            {[
              ["Solicitados", items.length, "total"],
              ["Aceptados", aceptados, "success"],
              ["Pendientes", pendientes, "pending"],
              ["Observados", observados, "observed"],
            ].map(([label, value, tone]) => (
              <div key={label} data-tone={tone}>
                <small>{label}</small>
                <strong>{value}</strong>
              </div>
            ))}
          </div>

          <div
            className={s.progress}
            role="progressbar"
            aria-label="Documentación aceptada"
            aria-valuenow={progreso}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <span style={{ width: `${progreso}%` }} />
          </div>

          <p className={s.note}>
            {progreso}% de requisitos aceptados.
            Los documentos alternativos están sujetos
            a validación de la política correspondiente.
          </p>
        </div>
      </section>

      {visibles.map(grupo => (
        <section className={s.panel} key={grupo.categoria}>
          <header className={s.header}>
            <h3>{grupo.titulo}</h3>

            <span className={s.count}>
              {grupo.requisitos.filter(
                item => item.estado === "ACEPTADO",
              ).length}/{grupo.requisitos.length}
              {" "}aceptados
            </span>
          </header>

          <div className={s.items}>
            {grupo.requisitos.map(item => (
              <article className={s.requirement} key={item.id}>
                <div className={s.requirementHead}>
                  <strong>{item.titulo}</strong>

                  <span
                    className={s.status}
                    data-status={item.estado}
                  >
                    {ESTADOS[item.estado]}
                  </span>
                </div>

                <p>{item.descripcion}</p>

                {!!item.alternativas?.length && (
                  <ul className={s.alternatives}>
                    {item.alternativas.map(doc => (
                      <li key={doc}>{doc}</li>
                    ))}
                  </ul>
                )}

                {item.archivos.length > 0 && (
                  <div className={s.files}>
                    {item.archivos.map((archivo, i) => (
                      <button
                        type="button"
                        key={i}
                        onClick={() => setAviso(
                          archivo === "Recepción física"
                            ? "Documento registrado en físico."
                            : archivo + ": archivo registrado en el prototipo."
                        )}
                      >
                        <FileText size={15} />
                        {archivo}
                        <Eye size={14} />
                      </button>
                    ))}
                  </div>
                )}

                {item.observacion && (
                  <div className={s.observation}>
                    <strong>Observación</strong>
                    <p>{item.observacion}</p>
                  </div>
                )}

                <div className={s.actions}>
                  <button
                    type="button"
                    className={s.secondary}
                    disabled={item.estado === "ACEPTADO"}
                    onClick={() => {
                      documentoActivo.current = item.id;
                      upload.current?.click();
                    }}
                  >
                    <Upload size={14} /> Cargar
                  </button>

                  <button
                    type="button"
                    className={s.secondary}
                    disabled={
                      item.estado === "ACEPTADO" ||
                      item.archivos.includes("Recepción física")
                    }
                    onClick={() => actualizar(item.id, {
                      estado: "RECIBIDO",
                      archivos: [
                        ...item.archivos,
                        "Recepción física",
                      ],
                    })}
                  >
                    Recibido en físico
                  </button>

                  <button
                    type="button"
                    className={s.primary}
                    disabled={
                      !["RECIBIDO", "ENTREGADO"].includes(item.estado) ||
                      !item.archivos.length ||
                      !!item.alternativas?.length
                    }
                    title={item.alternativas?.length
                      ? "Validar política de documentos alternativos"
                      : undefined}
                    onClick={() => actualizar(item.id, {
                      estado: "ACEPTADO",
                      observacion: undefined,
                    })}
                  >
                    <Check size={14} />
                    {item.estado === "ACEPTADO"
                      ? "Aceptado"
                      : "Aceptar"}
                  </button>

                  <button
                    type="button"
                    className={s.secondary}
                    disabled={!item.archivos.length}
                    onClick={() => {
                      setObservando(item);
                      setObservacion(item.observacion ?? "");
                    }}
                  >
                    <MessageSquare size={14} />
                    Observar
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}

      <input
        ref={upload}
        type="file"
        accept=".pdf,.png,.jpg,.jpeg"
        multiple
        hidden
        onChange={e => {
          const files = Array.from(e.target.files ?? [])
            .map(file => file.name);

          const item = items.find(
            r => r.id === documentoActivo.current,
          );

          if (item && files.length) {
            actualizar(item.id, {
              estado: "RECIBIDO",
              archivos: [...item.archivos, ...files],
            });
          }

          e.target.value = "";
        }}
      />

      {observando && (
        <div className={s.overlay}>
          <section
            className={s.dialog}
            role="dialog"
            aria-modal="true"
            aria-label="Observar requisito"
            onKeyDown={e => {
              if (e.key === "Escape") setObservando(null);
            }}
          >
            <header className={s.header}>
              <h3>Observar requisito</h3>
              <button
                type="button"
                className={s.close}
                aria-label="Cerrar"
                onClick={() => setObservando(null)}
              >
                <X size={19} />
              </button>
            </header>

            <div className={s.dialogBody}>
              <strong>{observando.titulo}</strong>

              <textarea
                autoFocus
                value={observacion}
                placeholder="Describe la observación..."
                onChange={e => setObservacion(e.target.value)}
              />

              <button
                className={s.primary}
                disabled={!observacion.trim()}
                onClick={() => {
                  actualizar(observando.id, {
                    estado: "OBSERVADO",
                    observacion: observacion.trim(),
                  });
                  setObservando(null);
                }}
              >
                Guardar observación
              </button>
            </div>
          </section>
        </div>
      )}

      {aviso && (
        <div className={s.toast} role="status">
          {aviso}
          <button
            className={s.close}
            aria-label="Cerrar aviso"
            onClick={() => setAviso("")}
          >
            <X size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
