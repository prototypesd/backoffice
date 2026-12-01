"use client";

import { createPortal } from "react-dom";

import {
  useState,
  useEffect,
  useSyncExternalStore,
} from "react";
import Link from "next/link";
import Header from "@/components/Header";
import {
  Check, ChevronLeft, RefreshCw, FileText,
  Phone, MapPin, CalendarDays, UserRound,
  MessageCircle, Send, X
} from "lucide-react";
import s from "./expediente.module.scss";
import ConfirmarDatos from "./ConfirmarDatos";
import Asignacion from "./Asignacion";
import SolicitarRequisitos from "./SolicitarRequisitos";
import GestionRequisitos from "./GestionRequisitos";
import CalculoScoring from "./CalculoScoring";
import EvaluacionSocioeconomica from "./EvaluacionSocioeconomica";
import ResumenEjecutivo from "./ResumenEjecutivo";
import ArmadoCarpeta from "./ArmadoCarpeta";
import type { DatosSocioeconomicos } from "./EvaluacionSocioeconomica";
import type { DatosScoring } from "./CalculoScoring";
import { generarRequisitos } from "../../domain/requisitos/requisitos.engine";
import {
  obtenerExpedienteDemo,
  type ExpedienteDemo,
} from "../../domain/expediente/expediente.mock";

import { obtenerPerfilDemo } from "../../domain/requisitos/requisitos.mock";
import type { GrupoRequisitos, PerfilRequisitos } from "../../domain/requisitos/requisitos.types";

const ETAPAS = [
  "Asignación",
  "Evaluación",
  "Visita",
  "Comité",
  "Contrato",
  "Desembolso",
];

const SUBPASOS = [
  ["Confirmar asignación"],
  [
    "Confirmar datos",
    "Solicitar requisitos",
    "Gestión de requisitos",
    "Cálculo de Scoring",
    "Evaluación Socioeconómica",
    "Resumen ejecutivo",
    "Armado de carpeta",
  ],
  ["Programar visita", "Realizar visita", "Informe de visita"],
  ["Enviar a comité", "Resolución de comité"],
  ["Preparar contrato", "Firma de contrato"],
  ["Confirmar desembolso"],
];


type EstadoLocalExpediente = {
  version: 1;
  id: string;
  expediente: ExpedienteDemo | null;
  perfilConfirmado: PerfilRequisitos | null;
  perfilBorrador: PerfilRequisitos | null;
  etapa: number;
  subpaso: number;
  datosConfirmados: boolean;
  asignacionRevisada: boolean;
  conclusionesEjecutivas: string;
  resumenEjecutivoGuardado: boolean;
  datosSocioeconomicos: DatosSocioeconomicos;
  socioeconomicaGuardada: boolean;
  datosScoring: DatosScoring;
  scoringGuardado: boolean;
  gruposRequisitos: GrupoRequisitos[];
  requisitosEnviados: string[];
  mensajes: string[];
};

function claveExpediente(id: string) {
  return `kivo.qa.expediente.v1:${id}`;
}

function cargarEstado(id: string): EstadoLocalExpediente | null {
  try {
    if (!/^KIVO-QA-\\d{2}-2026-LP$/.test(id)) {
      return null;
    }

    const raw = window.localStorage.getItem(
      claveExpediente(id),
    );

    if (!raw) return null;

    const data = JSON.parse(raw) as EstadoLocalExpediente;

    if (
      data.version !== 1 ||
      data.id !== id ||
      data.expediente?.solicitudId !== id ||
      data.perfilConfirmado?.solicitudId !== id ||
      data.perfilBorrador?.solicitudId !== id ||
      !Number.isInteger(data.etapa) ||
      !SUBPASOS[data.etapa] ||
      !Number.isInteger(data.subpaso) ||
      !SUBPASOS[data.etapa][data.subpaso] ||
      !Array.isArray(data.gruposRequisitos) ||
      !Array.isArray(data.requisitosEnviados) ||
      !Array.isArray(data.mensajes) ||
      !data.datosSocioeconomicos ||
      !data.datosScoring
    ) {
      return null;
    }

    return data;
  } catch {
    return null;
  }
}

const subscribeMounted = () => () => {};
const clientMounted = () => true;
const serverMounted = () => false;

export default function AsesorExpediente({
  id,
}: {
  id: string;
}) {
  const mounted = useSyncExternalStore(
    subscribeMounted,
    clientMounted,
    serverMounted,
  );

  if (!mounted) {
    return <p>Cargando expediente de prueba...</p>;
  }

  return <ExpedienteLocal key={id} id={id} />;
}

function ExpedienteLocal({ id }: { id: string }) {
  const [restaurado] = useState(
    () => cargarEstado(id),
  );

  const [expediente, setExpediente] =
    useState<ExpedienteDemo | null>(
      () => restaurado?.expediente ?? obtenerExpedienteDemo(id),
    );

  const nombre =
    expediente?.nombre ?? "Cliente de demostración";

  const etapaRegistrada =
    expediente?.etapa === "Asignada" ? 0 : 1;

  const estadoOriginal = expediente
      ? expediente.etapa
      : "Estado pendiente";

  const [etapa, setEtapa] =
    useState(restaurado?.etapa ?? etapaRegistrada);
  const [subpaso, setSubpaso] = useState(restaurado?.subpaso ?? 0);

  const [perfilConfirmado, setPerfilConfirmado] =
    useState<PerfilRequisitos | null>(
      () => restaurado?.perfilConfirmado ?? obtenerPerfilDemo(id),
    );

  const [perfilBorrador, setPerfilBorrador] =
    useState<PerfilRequisitos | null>(
      () => restaurado?.perfilBorrador ?? obtenerPerfilDemo(id),
    );

  const [datosConfirmados, setDatosConfirmados] =
    useState(restaurado?.datosConfirmados ?? false);


  const [asignacionRevisada, setAsignacionRevisada] =
    useState(restaurado?.asignacionRevisada ?? false);

  const etapaActual =
    asignacionRevisada && etapaRegistrada === 0
      ? 1
      : etapaRegistrada;

  const estadoRegistrado =
    asignacionRevisada && etapaRegistrada === 0
      ? "En evaluación · revisión local"
      : estadoOriginal;


  const [conclusionesEjecutivas, setConclusionesEjecutivas] =
    useState(restaurado?.conclusionesEjecutivas ?? "");

  const [resumenEjecutivoGuardado, setResumenEjecutivoGuardado] =
    useState(restaurado?.resumenEjecutivoGuardado ?? false);


  const [datosSocioeconomicos, setDatosSocioeconomicos] =
    useState<DatosSocioeconomicos>(() => restaurado?.datosSocioeconomicos ?? ({
      ingresoPrincipal:
        expediente?.ingresoMensual !== undefined
          ? String(expediente.ingresoMensual)
          : "",
      otrosIngresos: "",
      gastosFamiliares: "",
      gastosNegocio: "",
      cuotasVigentes:
        expediente?.perfilInicial &&
        expediente.perfilInicial.pasivos.length === 0
          ? "0"
          : "",
      cuotaPropuesta: "",
      observaciones: "",
    }));

  const [socioeconomicaGuardada, setSocioeconomicaGuardada] =
    useState(restaurado?.socioeconomicaGuardada ?? false);


  const [datosScoring, setDatosScoring] =
    useState<DatosScoring>(restaurado?.datosScoring ?? {});

  const [scoringGuardado, setScoringGuardado] =
    useState(restaurado?.scoringGuardado ?? false);


  const [gruposRequisitos, setGruposRequisitos] =
    useState<GrupoRequisitos[]>(() => {
      if (restaurado) return restaurado.gruposRequisitos;
      const perfil = obtenerPerfilDemo(id);
      return perfil ? generarRequisitos(perfil) : [];
    });

  const [requisitosEnviados, setRequisitosEnviados] =
    useState<string[]>(restaurado?.requisitosEnviados ?? []);
  const [mensaje, setMensaje] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [mensajes, setMensajes] = useState<string[]>(restaurado?.mensajes ?? []);
  const [aviso, setAviso] = useState("");
  const [rechazoOpen, setRechazoOpen] = useState(false);
  const [motivoRechazo, setMotivoRechazo] = useState("");
  const [actualizando, setActualizando] = useState(false);

  const [errorGuardado, setErrorGuardado] = useState(false);

  useEffect(() => {
    if (!expediente || !/^KIVO-QA-\\d{2}-2026-LP$/.test(id)) {
      return;
    }

    const estado: EstadoLocalExpediente = {
      version: 1,
      id,
      expediente,
      perfilConfirmado,
      perfilBorrador,
      etapa,
      subpaso,
      datosConfirmados,
      asignacionRevisada,
      conclusionesEjecutivas,
      resumenEjecutivoGuardado,
      datosSocioeconomicos,
      socioeconomicaGuardada,
      datosScoring,
      scoringGuardado,
      gruposRequisitos,
      requisitosEnviados,
      mensajes,
    };

    try {
      window.localStorage.setItem(
        claveExpediente(id),
        JSON.stringify(estado),
      );

      queueMicrotask(() => setErrorGuardado(false));
    } catch {
      queueMicrotask(() => setErrorGuardado(true));
    }
  }, [
    id,
    expediente,
    perfilConfirmado,
    perfilBorrador,
    etapa,
    subpaso,
    datosConfirmados,
    asignacionRevisada,
    conclusionesEjecutivas,
    resumenEjecutivoGuardado,
    datosSocioeconomicos,
    socioeconomicaGuardada,
    datosScoring,
    scoringGuardado,
    gruposRequisitos,
    requisitosEnviados,
    mensajes,
  ]);

  const iniciales = nombre.split(" ")
    .slice(0, 2)
    .map(n => n[0])
    .join("");

  const documentosSeleccionados =
    gruposRequisitos.flatMap(grupo =>
      grupo.requisitos.filter(item => item.seleccionado)
    );

  const documentosSolicitados =
    documentosSeleccionados.length > 0 &&
    documentosSeleccionados.every(item =>
      requisitosEnviados.includes(item.id)
    );

  const documentosAceptados =
    documentosSolicitados &&
    gruposRequisitos.flatMap(grupo => grupo.requisitos)
      .filter(item =>
        requisitosEnviados.includes(item.id)
      )
      .every(item => item.estado === "ACEPTADO");

  const variablesScoringRegistradas =
    Object.values(datosScoring)
      .filter(value => value?.trim()).length;

  const evaluacionCompletada = [
    datosConfirmados,
    datosConfirmados && documentosSolicitados,
    datosConfirmados && documentosAceptados,
    datosConfirmados &&
      scoringGuardado &&
      variablesScoringRegistradas === 12,
    datosConfirmados && socioeconomicaGuardada,
    datosConfirmados && resumenEjecutivoGuardado,
    false,
  ];

  function subpasoCompletado(index: number) {
    if (etapa === 0) {
      return asignacionRevisada && index === 0;
    }

    if (etapa === 1) {
      return evaluacionCompletada[index] === true;
    }

    return false;
  }

  const perfilBloqueado =
    requisitosEnviados.length > 0 ||
    gruposRequisitos.some(grupo =>
      grupo.requisitos.some(item =>
        item.archivos.length > 0 ||
        item.estado !== "PENDIENTE"
      )
    );

  function invalidarConfirmacion() {
    if (perfilBloqueado) return;

    setDatosConfirmados(false);
    setScoringGuardado(false);
    setSocioeconomicaGuardada(false);
    setResumenEjecutivoGuardado(false);
  }

  function actualizarDatosCliente(
    cambios: Partial<ExpedienteDemo>,
  ) {
    if (perfilBloqueado) return;

    setExpediente(prev => prev ? {
      ...prev,
      ...cambios,
      solicitudId: prev.solicitudId,
    } : prev);

    if ("ingresoMensual" in cambios) {
      setDatosSocioeconomicos(prev => ({
        ...prev,
        ingresoPrincipal: cambios.ingresoMensual === undefined
          ? "" : String(cambios.ingresoMensual),
      }));
    }

    invalidarConfirmacion();
  }

  function confirmarPerfil(nuevo: PerfilRequisitos) {
    if (nuevo.solicitudId !== id) return;

    const cambio =
      JSON.stringify(nuevo) !==
      JSON.stringify(perfilConfirmado);

    if (cambio && perfilBloqueado) {
      setAviso(
        "El perfil tiene documentación gestionada. Se requiere revisión antes de modificarlo."
      );
      return;
    }

    if (cambio) {
      const nuevosGrupos = generarRequisitos(nuevo);

      setGruposRequisitos(prev => {
        const anteriores = new Map(
          prev.flatMap(grupo =>
            grupo.requisitos.map(item =>
              [item.id, item] as const
            )
          )
        );

        return nuevosGrupos.map(grupo => ({
          ...grupo,
          requisitos: grupo.requisitos.map(item => {
            const anterior = anteriores.get(item.id);

            return anterior ? {
              ...item,
              estado: anterior.estado,
              archivos: anterior.archivos,
              observacion: anterior.observacion,
              seleccionado:
                item.aplicabilidad === "OBLIGATORIO"
                  ? true
                  : anterior.seleccionado,
            } : item;
          }),
        }));
      });

      setPerfilConfirmado(nuevo);
      setScoringGuardado(false);
      setSocioeconomicaGuardada(false);
      setResumenEjecutivoGuardado(false);
    }

    setExpediente(prev => prev ? {
      ...prev,
      perfilInicial: structuredClone(nuevo),
      edad: nuevo.edad,
      actividad: nuevo.actividad === "ASALARIADO"
        ? "Asalariado" : "Independiente",
      segundaActividad: nuevo.segundaActividad,
      antiguedadLaboral: nuevo.antiguedadLaboralMeses,
      vivienda: {
        PROPIA: "Propia",
        FAMILIAR: "Familiar",
        ALQUILER: "Alquiler",
        ANTICRETICO: "Anticrético",
      }[nuevo.vivienda],
      deudasDeclaradas: nuevo.pasivos.length
        ? nuevo.pasivos.map(item => item.entidad).join(", ")
        : "Sin deudas",
      patrimonio: [
        ...(nuevo.patrimonio.vehiculo ? ["Vehículo"] : []),
        ...(nuevo.patrimonio.documentoPorCobrar
          ? ["Documento por cobrar"] : []),
        ...(nuevo.patrimonio.otros ? ["Otros bienes"] : []),
      ],
      garantia: nuevo.garante.requerido
        ? "Con garante" : "A sola firma",
    } : prev);

    setPerfilBorrador(structuredClone(nuevo));
    setDatosConfirmados(true);
    setAviso("Datos confirmados en el prototipo.");
    setSubpaso(1);
  }

  const actualizarGruposRequisitos:
    typeof setGruposRequisitos = value => {
      setGruposRequisitos(value);
      setResumenEjecutivoGuardado(false);
    };

  const actualizarRequisitosEnviados:
    typeof setRequisitosEnviados = value => {
      setRequisitosEnviados(value);
      setResumenEjecutivoGuardado(false);
    };

  function seleccionarEtapa(index: number) {
    setEtapa(index);
    setSubpaso(0);
  }

  return (
    <>
      <Header title="Expediente de solicitud" />

      <main className={s.main}>
        <div className={s.breadcrumb}>
          <Link href="/asesor">
            <ChevronLeft size={15} /> Inicio
          </Link>
          <span>/</span>
          <strong>{id.replace(/^KIVO-QA-(\d{2})-/, "KIVO-WEB-0$1-")}</strong>
        </div>

        <section className={s.profile}>
          <div className={s.avatar}>{iniciales}</div>

          <div className={s.profileContent}>
            <div className={s.profileTitle}>
              <h1>{nombre}</h1>
              <span className={s.warning}>
                {estadoRegistrado}
              </span>
            </div>

            <div className={s.metadata}>
              <span><FileText size={14} /> Solicitud <b>{id.replace(/^KIVO-QA-(\d{2})-/, "KIVO-WEB-0$1-")}</b></span>
              <span>
                <UserRound size={14} />
                {expediente?.asesor ?? "Asesor pendiente"}
              </span>
              <span>
                <MapPin size={14} />
                {expediente?.ciudad ?? "Ciudad pendiente"}
              </span>
              <span>
                <CalendarDays size={14} />
                {expediente?.actualizado ?? "Fecha pendiente"}
              </span>
            </div>

            <div className={s.metadata}>
              <span>
                Canal: {expediente?.canal ?? "Pendiente"}
                {" · "}
                Origen: {expediente?.origen ?? "Pendiente"}
              </span>
            </div>
          </div>

          <button
            className={s.secondary}
            disabled={actualizando}
            onClick={() => {
              setActualizando(true);
              setTimeout(() => {
                setActualizando(false);
                setAviso("Datos de demostración actualizados.");
              }, 650);
            }}
          >
            <RefreshCw
              size={15}
              className={actualizando ? s.spinning : ""}
            />
            Actualizar
          </button>
        </section>

        <section className={s.panel}>
          <div className={s.panelHeader}>
            <h2>Avance de la solicitud</h2>
            <span className={s.info}>
              Estado: {estadoRegistrado}
            </span>
          </div>

          <div className={s.stepScroll}>
            <div className={s.steps}>
              {ETAPAS.map((item, i) => (
                <button
                  type="button"
                  key={item}
                  className={[
                    s.step,
                    etapa === i ? s.selectedStep : "",
                    i === 0 && asignacionRevisada ? s.doneStep : "",
                    i === etapaActual &&
                     !(i === 0 && asignacionRevisada)
                       ? s.currentStep : "",
                  ].join(" ")}
                  aria-pressed={etapa === i}
                  onClick={() => seleccionarEtapa(i)}
                >
                  <span className={s.dot}>
                    {i === 0 && asignacionRevisada
                      ? <Check size={16} />
                      : i + 1}
                  </span>
                  <span>{item}</span>
                </button>
              ))}
            </div>
          </div>

          <div className={s.substeps} data-stage={etapa}>
            {SUBPASOS[etapa].map((item, i) => (
              <button
                type="button"
                key={item}
                aria-pressed={subpaso === i}
                className={[
                  s.substep,
                  subpasoCompletado(i) ? s.doneSubstep : "",
                  subpaso === i ? s.selectedSubstep : "",
                ].join(" ")}
                onClick={() => setSubpaso(i)}
              >
                <span>
                  {subpasoCompletado(i)
                    ? <Check size={13} />
                    : i + 1}
                </span>
                {item}
              </button>
            ))}
          </div>
        </section>

        <p role="status" style={{
          fontSize: 12,
          padding: "8px 0",
          color: errorGuardado ? "#a12626" : "#536171",
        }}>
          {errorGuardado
            ? "No se pudieron guardar los cambios en este navegador."
            : "Modo de prueba · Guardado local en este navegador"}
        </p>

        <div className={s.columns}>
          {etapa === 0 ? (
            <Asignacion
              id={id}
              nombre={nombre}
              expediente={expediente}
              revisada={asignacionRevisada}
              onConfirmar={() => {
                setAsignacionRevisada(true);
                setEtapa(1);
                setSubpaso(0);
                setAviso("Revisión de asignación registrada en el prototipo.");
              }}
            />
          ) : etapa === 1 && subpaso === 0 ? (
            <ConfirmarDatos
              key={id}
              id={id}
              perfil={perfilBorrador}
              onPerfilChange={setPerfilBorrador}
              expediente={expediente}
              onDatosChange={actualizarDatosCliente}
              confirmado={datosConfirmados}
              bloqueado={perfilBloqueado}
              onInvalidar={invalidarConfirmacion}
              onConfirmar={confirmarPerfil}
            />
          ) : etapa === 1 &&
              subpaso >= 2 &&
              !datosConfirmados ? (
            <section className={s.panel}>
              <div className={s.panelHeader}>
                <h2>{SUBPASOS[etapa][subpaso]}</h2>
                <span className={s.warning}>
                  Confirmación pendiente
                </span>
              </div>

              <div className={s.empty}>
                <FileText size={32} />
                <h3>Primero confirma los datos</h3>
                <p>
                  Revisa y confirma el perfil del cliente
                  antes de registrar esta actividad.
                </p>

                <button
                  type="button"
                  className={s.primary}
                  onClick={() => setSubpaso(0)}
                >
                  Ir a Confirmar datos
                </button>
              </div>
            </section>
          ) : etapa === 1 && subpaso === 1 ? (
            <SolicitarRequisitos
              perfil={
                datosConfirmados
                  ? perfilConfirmado
                  : null
              }
              key={id}
              grupos={gruposRequisitos}
              setGrupos={actualizarGruposRequisitos}
              seleccionEnviada={requisitosEnviados}
              setSeleccionEnviada={actualizarRequisitosEnviados}
            />
          ) : etapa === 1 && subpaso === 2 ? (
            <GestionRequisitos
              grupos={gruposRequisitos}
              setGrupos={actualizarGruposRequisitos}
              enviados={requisitosEnviados}
            />
          ) : etapa === 1 && subpaso === 3 ? (
            <CalculoScoring
              datos={datosScoring}
              onChange={value => {
                setDatosScoring(value);
                setScoringGuardado(false);
                setResumenEjecutivoGuardado(false);
              }}
              guardado={scoringGuardado}
              onGuardar={() => {
                setScoringGuardado(true);
                setResumenEjecutivoGuardado(false);
              }}
            />
          ) : etapa === 1 && subpaso === 4 ? (
            <EvaluacionSocioeconomica
              perfil={perfilConfirmado}
              expediente={expediente}
              datos={datosSocioeconomicos}
              onChange={value => {
                setDatosSocioeconomicos(value);
                setSocioeconomicaGuardada(false);
                setScoringGuardado(false);
                setResumenEjecutivoGuardado(false);
              }}
              guardado={socioeconomicaGuardada}
              onGuardar={() => {
                setSocioeconomicaGuardada(true);
                setResumenEjecutivoGuardado(false);
              }}
            />
          ) : etapa === 1 && subpaso === 5 ? (
            <ResumenEjecutivo
              expediente={expediente}
              perfil={perfilConfirmado}
              id={id}
              nombre={nombre}
              grupos={gruposRequisitos}
              enviados={requisitosEnviados}
              scoring={datosScoring}
              scoringGuardado={scoringGuardado}
              socioeconomica={datosSocioeconomicos}
              socioeconomicaGuardada={socioeconomicaGuardada}
              conclusiones={conclusionesEjecutivas}
              onChange={value => {
                setConclusionesEjecutivas(value);
                setResumenEjecutivoGuardado(false);
              }}
              guardado={resumenEjecutivoGuardado}
              onGuardar={() => setResumenEjecutivoGuardado(true)}
            />
          ) : etapa === 1 && subpaso === 6 ? (
            <ArmadoCarpeta
              id={id}
              nombre={nombre}
              grupos={gruposRequisitos}
              enviados={requisitosEnviados}
              scoring={datosScoring}
              scoringGuardado={scoringGuardado}
              socioeconomicaGuardada={socioeconomicaGuardada}
              resumenGuardado={resumenEjecutivoGuardado}
              onNavigate={setSubpaso}
            />
          ) : (
            <section className={s.panel}>
              <div className={s.panelHeader}>
                <h2>{SUBPASOS[etapa][subpaso]}</h2>
              </div>

              <div className={s.empty}>
                <FileText size={32} />
                <h3>{SUBPASOS[etapa][subpaso]}</h3>
                <p>Formulario de esta etapa en preparación.</p>
              </div>
            </section>
          )}

          <aside className={s.communication}>
            <section className={s.panel}>
              <div className={s.panelHeader}>
                <h2><MessageCircle size={18} /> Mensajes con el cliente</h2>
              </div>
              <div className={s.messageBody}>
                {mensajes.length === 0 ? (
                  <p>Aún no hay mensajes. Escribe al cliente por aquí.</p>
                ) : (
                  <div className={s.messages}>
                    {mensajes.map((m, i) => (
                      <div key={i}>{m}</div>
                    ))}
                  </div>
                )}

                <textarea
                  value={mensaje}
                  placeholder="Escribe un mensaje al cliente..."
                  onChange={e => setMensaje(e.target.value)}
                />

                <button
                  className={s.primary}
                  disabled={!mensaje.trim()}
                  onClick={() => {
                    setMensajes(prev => [...prev, mensaje.trim()]);
                    setMensaje("");
                  }}
                >
                  <Send size={14} /> Enviar
                </button>
              </div>
            </section>

            <section className={s.panel}>
              <div className={s.panelHeader}>
                <h2><Phone size={18} /> Enviar mensaje por WhatsApp</h2>
              </div>

              <div className={s.messageBody}>
                <textarea
                  placeholder="Escribe un mensaje..."
                  value={whatsapp}
                  onChange={e => setWhatsapp(e.target.value)}
                />

                <button
                  className={s.secondary}
                  disabled={!whatsapp.trim()}
                  onClick={() => setAviso(
                    "WhatsApp: integración pendiente en este prototipo."
                  )}
                >
                  <Send size={14} /> Abrir WhatsApp
                </button>
              </div>
            </section>
          </aside>
        </div>

        {createPortal(
<div className={s.bottomBar}>
          <div className={s.bottomIcon}>
            <FileText size={22} />
          </div>

          <div className={s.bottomText}>
            <strong>{nombre}</strong>
            <small>
              Elige cómo continuar con esta solicitud.
            </small>
          </div>

          <button
            type="button"
            className={s.rejectButton}
            onClick={() => setRechazoOpen(true)}
          >
            Proponer rechazo
          </button>
        </div>,
          document.body
        )}

        {rechazoOpen && (
          <div className={s.overlay}>
            <section
              className={s.dialog}
              role="dialog"
              aria-modal="true"
              aria-label="Proponer rechazo"
              onKeyDown={e => {
                if (e.key === "Escape") {
                  setRechazoOpen(false);
                }
              }}
            >
              <div className={s.panelHeader}>
                <h2>Proponer rechazo</h2>

                <button
                  className={s.close}
                  aria-label="Cerrar"
                  onClick={() => setRechazoOpen(false)}
                >
                  <X size={20} />
                </button>
              </div>

              <div className={s.messageBody}>
                <p>
                  Registra el motivo por el cual propones
                  rechazar esta solicitud.
                </p>

                <textarea
                  autoFocus
                  placeholder="Describe el motivo del rechazo..."
                  value={motivoRechazo}
                  onChange={e => setMotivoRechazo(e.target.value)}
                />

                <div className={s.actions}>
                  <button
                    className={s.secondary}
                    onClick={() => setRechazoOpen(false)}
                  >
                    Cancelar
                  </button>

                  <button
                    className={s.rejectButton}
                    disabled={!motivoRechazo.trim()}
                    onClick={() => {
                      setRechazoOpen(false);
                      setMotivoRechazo("");
                      setAviso(
                        "Propuesta de rechazo simulada. No enviada."
                      );
                    }}
                  >
                    Confirmar propuesta
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}

        {aviso && (
          <div className={s.toast} role="status">
            {aviso}
            <button
              className={s.close}
              onClick={() => setAviso("")}
            >
              <X size={18} />
            </button>
          </div>
        )}
      </main>
    </>
  );
}
