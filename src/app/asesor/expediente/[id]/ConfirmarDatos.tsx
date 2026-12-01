"use client";

import { useState } from "react";
import {
  ListChecks,
  Plus,
  Trash2,
  Check,
  Info,
  ArrowRight,
} from "lucide-react";

import {
  obtenerExpedienteDemo,
} from "../../domain/expediente/expediente.mock";

import {
  evaluarGarante,
  obtenerDecisionGarante,
  validarDecisionGarante,
} from "../../domain/requisitos/requisitos.engine";

import type {
  PerfilRequisitos,
  TipoActividad,
  TipoVivienda,
  MotivoGarante,
  DecisionGarante,
} from "../../domain/requisitos/requisitos.types";

import s from "./confirmar-datos.module.scss";

type Props = {
  id: string;
  perfil: PerfilRequisitos | null;
  confirmado: boolean;
  bloqueado: boolean;
  onInvalidar: () => void;
  onConfirmar: (perfil: PerfilRequisitos) => void;
};

const VIVIENDAS: Record<TipoVivienda, string> = {
  PROPIA: "Propia",
  FAMILIAR: "Familiar",
  ALQUILER: "Alquiler",
  ANTICRETICO: "Anticrético",
};

const MOTIVOS: {
  id: MotivoGarante;
  label: string;
}[] = [
  {
    id: "SOLVENCIA",
    label: "Cliente no cuenta con solvencia de pago",
  },
  {
    id: "HISTORIAL",
    label: "Cliente sin historial crediticio",
  },
  {
    id: "RESPALDO_PRESTAMO",
    label: "Respaldo adicional del préstamo",
  },
];

const MOTIVOS_LABEL: Record<MotivoGarante, string> = {
  VIVIENDA: "Tipo de vivienda",
  SOLVENCIA: "Solvencia de pago",
  EDAD: "Edad menor a 25 años",
  HISTORIAL: "Sin historial crediticio",
  ANTIGUEDAD_LABORAL: "Antigüedad laboral",
  RESPALDO_PRESTAMO: "Respaldo del préstamo",
};

export default function ConfirmarDatos({
  id,
  perfil,
  confirmado,
  bloqueado,
  onInvalidar,
  onConfirmar,
}: Props) {
  const expediente = obtenerExpedienteDemo(id);

  const [borrador, setBorrador] =
    useState<PerfilRequisitos | null>(
      () => perfil ? structuredClone(perfil) : null,
    );

  const [checks, setChecks] =
    useState<Record<string, boolean>>({});

  const [revisado, setRevisado] =
    useState(confirmado);

  if (!expediente || !borrador) {
    return (
      <section className={s.panel}>
        <header className={s.header}>
          <h3>Confirmación de datos con el cliente</h3>
        </header>

        <p className={s.note}>
          No existe un perfil de demostración
          para este expediente.
        </p>
      </section>
    );
  }

  const actual = borrador;

  function actualizar(
    cambios: Partial<PerfilRequisitos>,
  ) {
    if (bloqueado) return;

    onInvalidar();
    const siguiente = {
      ...actual,
      ...cambios,
    };

    const motivosAnteriores = evaluarGarante(actual)
      .motivos.slice().sort().join("|");

    const motivosNuevos = evaluarGarante(siguiente)
      .motivos.slice().sort().join("|");

    if (
      motivosAnteriores !== motivosNuevos &&
      !siguiente.garante.requerido
    ) {
      siguiente.garante = {
        ...siguiente.garante,
        decision: "PENDIENTE",
        justificacion: undefined,
      };
    }

    setBorrador(siguiente);
    setRevisado(false);
    setChecks({});
  }

  const datos = [
    ["Nombre completo", expediente.nombre],
    ["Carnet / celular",
      [expediente.carnet, expediente.celular]
        .filter(Boolean).join(" · ")],
    ["Estado civil", expediente.estadoCivil],
    ["Domicilio", expediente.domicilio],
    ["Negocio", expediente.negocio],
    ["Ingreso mensual",
      expediente.ingresoMensual !== undefined
        ? `Bs ${expediente.ingresoMensual.toLocaleString("en-US")}`
        : undefined],
    ["Segunda actividad",
      actual.segundaActividad ? "Sí declara" : "No declara"],
    ["Deudas actuales",
      actual.pasivos.length
        ? actual.pasivos.map(p => p.entidad || "Por completar").join(", ")
        : "Sin deudas declaradas"],
  ];

  const disponibles = datos.filter(
    ([, valor]) => Boolean(valor),
  );

  const confirmados = disponibles.filter(
    ([label]) => revisado || checks[label!],
  ).length;

  const todosConfirmados =
    confirmados === disponibles.length &&
    disponibles.length === datos.length;

  const revisionGarante = evaluarGarante(actual);

  const decisionGarante =
    obtenerDecisionGarante(actual);

  const garanteValido =
    validarDecisionGarante(actual);


  const pasivosValidos = actual.pasivos.every(
    pasivo => pasivo.entidad.trim().length > 0,
  );

  const datosValidos =
    todosConfirmados &&
    garanteValido &&
    pasivosValidos;

  const patrimonio = [
    {
      key: "vehiculo" as const,
      label: "Vehículo",
    },
    {
      key: "documentoPorCobrar" as const,
      label: "Documento por cobrar",
    },
    {
      key: "otros" as const,
      label: "Otros bienes declarados",
    },
  ];

  return (
    <div className={s.layout}>
      <div className={s.left}>
        <section className={s.panel}>
          <header className={s.header}>
            <h3>Confirmación de datos con el cliente</h3>

            <span className={
              todosConfirmados ? s.success : s.info
            }>
              {confirmados}/{datos.length} confirmados
            </span>
          </header>

          <div className={s.tableScroll}>
            <table className={s.confirmTable}>
              <thead>
                <tr>
                  <th>Dato</th>
                  <th>Declarado en la solicitud</th>
                  <th>Confirmado</th>
                </tr>
              </thead>

              <tbody>
                {datos.map(([label, value]) => (
                  <tr key={label}>
                    <td><strong>{label}</strong></td>
                    <td>{value || "Pendiente"}</td>
                    <td>
                      <input
                        type="checkbox"
                        checked={Boolean(
                          value &&
                          (revisado || checks[label!])
                        )}
                        disabled={!value || bloqueado}
                        aria-label={`Confirmar ${label}`}
                        onChange={e => {
                          if (bloqueado) return;

                          onInvalidar();

                          if (revisado) {
                            setChecks(Object.fromEntries(
                              disponibles.map(([campo]) => [
                                campo,
                                campo === label
                                  ? e.target.checked
                                  : true,
                              ])
                            ));
                            setRevisado(false);
                          } else {
                            setChecks(prev => ({
                              ...prev,
                              [label!]: e.target.checked,
                            }));
                          }
                        }}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className={s.panel}>
          <header className={s.header}>
            <h3>Contacto con el cliente</h3>
          </header>

          <table className={s.detailTable}>
            <tbody>
              {[
                [
                  "Canal",
                  expediente.contactoPrevio?.canal
                    ?? "Pendiente",
                ],
                [
                  "Fecha del contacto",
                  expediente.contactoPrevio?.fecha
                    ?? "Pendiente",
                ],
                [
                  "Resultado previo (demo)",
                  expediente.contactoPrevio?.resultado
                    ?? "Pendiente",
                ],
                [
                  "Registrado por",
                  expediente.contactoPrevio?.registradoPor
                    ?? "Pendiente",
                ],
              ].map(([label, value]) => (
                <tr key={label}>
                  <td>{label}</td>
                  <td><strong>{value}</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className={s.panel}>
          <header className={s.header}>
            <h3>
              <ListChecks size={18} />
              Clasificación del préstamo
            </h3>
          </header>

          <table className={s.detailTable}>
            <tbody>
              <tr>
                <td>Tipo de actividad</td>
                <td>
                  <select
                    className={s.editControl}
                    aria-label="Tipo de actividad"
                    disabled={bloqueado}
                    value={actual.actividad}
                    onChange={e => actualizar({
                      actividad: e.target.value as TipoActividad,
                    })}
                  >
                    <option value="ASALARIADO">
                      Asalariado
                    </option>
                    <option value="INDEPENDIENTE">
                      Independiente
                    </option>
                  </select>
                </td>
              </tr>

              <tr>
                <td>Segunda actividad</td>
                <td>
                  <label className={s.inlineCheck}>
                    <input
                      type="checkbox"
                      disabled={bloqueado}
                      checked={actual.segundaActividad}
                      onChange={e => actualizar({
                        segundaActividad: e.target.checked,
                      })}
                    />
                    Sí declara
                  </label>
                </td>
              </tr>

              <tr>
                <td>Monto solicitado</td>
                <td>
                  <strong>
                    {expediente.montoSolicitado !== undefined
                      ? `Bs ${expediente.montoSolicitado.toLocaleString("en-US")}`
                      : "Pendiente"}
                  </strong>
                </td>
              </tr>

              <tr>
                <td>Plazo</td>
                <td>
                  <strong>
                    {expediente.plazoMeses ?? "—"} meses
                  </strong>
                </td>
              </tr>

              <tr>
                <td>Edad</td>
                <td>
                  <strong>{actual.edad ?? "—"} años</strong>
                </td>
              </tr>

              <tr>
                <td>Antigüedad laboral</td>
                <td>
                  <strong>
                    {actual.antiguedadLaboralMeses ?? "—"}
                    {" "}meses
                  </strong>
                </td>
              </tr>

              <tr>
                <td>Tipo de vivienda</td>
                <td>
                  <select
                    className={s.editControl}
                    aria-label="Tipo de vivienda"
                    value={actual.vivienda}
                    disabled={bloqueado}
                    onChange={e => actualizar({
                      vivienda: e.target.value as TipoVivienda,
                    })}
                  >
                    {Object.entries(VIVIENDAS).map(
                      ([key, label]) => (
                        <option key={key} value={key}>
                          {label}
                        </option>
                      )
                    )}
                  </select>
                </td>
              </tr>

              <tr>
                <td>Garantía requerida</td>
                <td>
                  <strong>
                    {actual.garante.requerido
                      ? "Con garante"
                      : decisionGarante === "PENDIENTE"
                        ? "Por revisar"
                        : "No requiere garante"}
                  </strong>
                </td>
              </tr>
            </tbody>
          </table>
        </section>

        <section className={s.panel}>
          <header className={s.header}>
            <h3>Pasivos declarados</h3>
            <span className={s.info}>
              {actual.pasivos.length} registrados
            </span>
          </header>

          <div className={s.editorBody}>
            {!actual.pasivos.length && (
              <p className={s.note}>
                Sin préstamos vigentes declarados.
              </p>
            )}

            {actual.pasivos.map((pasivo, i) => (
              <div
                className={s.debtRow}
                key={pasivo.id}
              >
                <input
                  className={s.editControl}
                  placeholder="Entidad financiera"
                  aria-label={`Entidad financiera ${i + 1}`}
                  disabled={bloqueado}
                  value={pasivo.entidad}
                  onChange={e => actualizar({
                    pasivos: actual.pasivos.map(p =>
                      p.id === pasivo.id
                        ? { ...p, entidad: e.target.value }
                        : p
                    ),
                  })}
                />

                <button
                  type="button"
                  className={s.editorButton}
                  disabled={bloqueado}
                  aria-label="Quitar pasivo del borrador"
                  onClick={() => actualizar({
                    pasivos: actual.pasivos.filter(
                      p => p.id !== pasivo.id
                    ),
                  })}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}

            <button
              type="button"
              className={s.editorButton}
              disabled={bloqueado}
              onClick={() => actualizar({
                pasivos: [
                  ...actual.pasivos,
                  {
                    id: crypto.randomUUID(),
                    entidad: "",
                  },
                ],
              })}
            >
              <Plus size={15} />
              Agregar préstamo vigente
            </button>
          </div>
        </section>

        <section className={s.panel}>
          <header className={s.header}>
            <h3>Garante</h3>
          </header>

          <div className={s.editorBody}>
            {MOTIVOS.map(motivo => (
              <label
                className={s.inlineCheck}
                key={motivo.id}
              >
                <input
                  type="checkbox"
                  disabled={bloqueado}
                  checked={actual.garante.motivos.includes(
                    motivo.id
                  )}
                  onChange={e => actualizar({
                    garante: {
                      ...actual.garante,
                      motivos: e.target.checked
                        ? [
                            ...actual.garante.motivos,
                            motivo.id,
                          ]
                        : actual.garante.motivos.filter(
                            m => m !== motivo.id
                          ),
                    },
                  })}
                />
                {motivo.label}
              </label>
            ))}

            {revisionGarante.motivos.length > 0 && (
              <div className={s.editorNotice}>
                <Info size={16} />
                <div>
                  <strong>Motivos para revisión</strong>
                  <ul>
                    {revisionGarante.motivos.map(motivo => (
                      <li key={motivo}>
                        {MOTIVOS_LABEL[motivo]}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            <label className={s.editorField}>
              Decisión del asesor

              <select
                className={s.editControl}
                aria-label="Decisión del garante"
                disabled={bloqueado}
                value={decisionGarante}
                onChange={e => {
                  const decision =
                    e.target.value as DecisionGarante;

                  actualizar({
                    garante: {
                      ...actual.garante,
                      decision,
                      requerido: decision === "REQUIERE",
                      justificacion: undefined,
                      vivienda:
                        decision === "REQUIERE"
                          ? actual.garante.vivienda
                          : undefined,
                      familiarPrimerGrado:
                        decision === "REQUIERE"
                          ? actual.garante.familiarPrimerGrado
                          : undefined,
                    },
                  });
                }}
              >
                <option value="PENDIENTE">
                  Pendiente de revisión
                </option>

                <option value="REQUIERE">
                  Se requiere garante
                </option>

                <option value="NO_REQUIERE">
                  No se requiere garante
                </option>
              </select>
            </label>

            {decisionGarante === "NO_REQUIERE" &&
              revisionGarante.requiereRevision && (
                <label className={s.editorField}>
                  Justificación de la decisión

                  <textarea
                    className={s.editControl}
                    rows={3}
                    aria-label="Justificación del garante"
                    placeholder="Registra el motivo de la decisión..."
                    disabled={bloqueado}
                    value={actual.garante.justificacion ?? ""}
                    onChange={e => actualizar({
                      garante: {
                        ...actual.garante,
                        decision: "NO_REQUIERE",
                        requerido: false,
                        justificacion: e.target.value,
                      },
                    })}
                  />

                  <small className={s.editorHelp}>
                    Decisión de demostración, sujeta
                    a validación de la política de Kivo.
                  </small>
                </label>
              )}

            {actual.garante.requerido && (
              <>
                <label className={s.editorField}>
                  Tipo de vivienda del garante
                  <select
                    className={s.editControl}
                    disabled={bloqueado}
                    value={actual.garante.vivienda ?? ""}
                    onChange={e => actualizar({
                      garante: {
                        ...actual.garante,
                        vivienda: e.target.value
                          ? e.target.value as TipoVivienda
                          : undefined,
                        familiarPrimerGrado: false,
                      },
                    })}
                  >
                    <option value="">Seleccionar</option>
                    <option value="PROPIA">Propia</option>
                    <option value="FAMILIAR">Familiar</option>
                  </select>
                </label>

                {actual.garante.vivienda === "FAMILIAR" && (
                  <label className={s.inlineCheck}>
                    <input
                      type="checkbox"
                      disabled={bloqueado}
                      checked={
                        actual.garante.familiarPrimerGrado ?? false
                      }
                      onChange={e => actualizar({
                        garante: {
                          ...actual.garante,
                          familiarPrimerGrado: e.target.checked,
                        },
                      })}
                    />
                    Excepción familiar de primer grado confirmada
                  </label>
                )}
              </>
            )}

            {!garanteValido && (
              <p className={s.editorWarning}>
                Completa la decisión del garante y su
                documentación o justificación antes de continuar.
              </p>
            )}
          </div>
        </section>

        <section className={s.panel}>
          <div className={s.editorBody}>
            {bloqueado && (
              <div className={s.editorNotice}>
                <Info size={17} />
                El perfil está bloqueado para cambios
                porque existe documentación gestionada.
              </div>
            )}

            <button
              type="button"
              className={s.confirmButton}
              disabled={!datosValidos}
              onClick={() => onConfirmar(actual)}
            >
              <Check size={16} />
              Confirmar datos y continuar
              <ArrowRight size={16} />
            </button>

            <small className={s.editorHelp}>
              Los requisitos se actualizarán según
              el perfil confirmado.
            </small>
          </div>
        </section>
      </div>

      <section className={s.panel}>
        <header className={s.header}>
          <h3>Patrimonio declarado por el cliente</h3>
          <span className={s.info}>
            {Object.values(actual.patrimonio)
              .filter(Boolean).length} declarados
          </span>
        </header>

        <table className={s.assets}>
          <thead>
            <tr>
              <th>Pregúntale al cliente si tiene...</th>
              <th>Declara</th>
            </tr>
          </thead>

          <tbody>
            {patrimonio.map(item => (
              <tr key={item.key}>
                <td><strong>{item.label}</strong></td>
                <td>
                  <input
                    type="checkbox"
                    aria-label={item.label}
                    disabled={bloqueado}
                    checked={actual.patrimonio[item.key]}
                    onChange={e => actualizar({
                      patrimonio: {
                        ...actual.patrimonio,
                        [item.key]: e.target.checked,
                      },
                    })}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <p className={s.note}>
          Los bienes declarados generan requisitos
          de respaldo patrimonial. Los documentos
          de vivienda se gestionan por separado.
        </p>
      </section>
    </div>
  );
}
