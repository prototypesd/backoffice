"use client";

import { useState, type ReactNode } from "react";

import DocumentoViewer, {
  type DocumentoVista,
} from "../../components/DocumentoViewer/DocumentoViewer";

import {
  MUESTRAS_IDENTIDAD,
  MUESTRAS_BURO,
} from "../../domain/documentos/documentos.demo";

import {
  UserRound,
  Wallet,
  Banknote,
  BriefcaseBusiness,
  FileText,
  Eye,
  ShieldCheck,
  MessageSquare,
  ClipboardCheck,
  ArrowRight,
  Info,
} from "lucide-react";

import {
  type ExpedienteDemo,
} from "../../domain/expediente/expediente.mock";

import s from "./asignacion.module.scss";

type Fila = [
  string,
  string | number | undefined,
];

type Props = {
  id: string;
  nombre: string;
  expediente: ExpedienteDemo | null;
  revisada: boolean;
  onConfirmar: () => void;
};

function bs(value?: number) {
  return value === undefined
    ? undefined
    : `Bs ${value.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`;
}

function Panel({
  titulo,
  icono,
  filas,
}: {
  titulo: string;
  icono: ReactNode;
  filas: Fila[];
}) {
  return (
    <section className={s.panel}>
      <header className={s.header}>
        <h3>{icono}{titulo}</h3>
      </header>

      <dl className={s.details}>
        {filas.map(([label, value]) => (
          <div className={s.row} key={label}>
            <dt>{label}</dt>
            <dd data-pending={value === undefined}>
              {value ?? "Pendiente de información"}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default function Asignacion({
  id,
  nombre,
  expediente,
  revisada,
  onConfirmar,
}: Props) {
  const [documento, setDocumento] =
    useState<DocumentoVista | null>(null);

  const [avisoDocumento, setAvisoDocumento] =
    useState("");

  async function abrirDocumento(doc: DocumentoVista) {
    setAvisoDocumento("");

    try {
      const response = await fetch(doc.url, {
        method: "HEAD",
        cache: "no-store",
      });

      const contentType =
        response.headers.get("content-type") ?? "";

      const valido = doc.tipo === "pdf"
        ? contentType.includes("application/pdf")
        : contentType.startsWith("image/");

      if (!response.ok || !valido) {
        throw new Error("Documento no disponible");
      }

      setDocumento(doc);
    } catch {
      setAvisoDocumento(
        "El archivo de muestra aún no está disponible."
      );
    }
  }



  return (
    <div className={s.layout}>
      {documento && (
        <DocumentoViewer
          key={documento.url}
          documento={documento}
          onClose={() => setDocumento(null)}
        />
      )}

      {avisoDocumento && (
        <div className={s.notice} role="status">
          <Info size={18} />
          <p>{avisoDocumento}</p>
        </div>
      )}

      <section className={s.panel}>
        <header className={s.header}>
          <div>
            <h3>
              <ClipboardCheck size={19} />
              Confirmar asignación
            </h3>

            <p>
              Revisión de la información recibida
              antes de iniciar la evaluación.
            </p>
          </div>

          <span
            className={s.status}
            data-complete={revisada}
          >
            {revisada
              ? "Revisión registrada"
              : "Por revisar"}
          </span>
        </header>

        <div className={s.identity}>
          <div className={s.avatar}>
            <UserRound size={24} />
          </div>

          <div>
            <h2>{nombre}</h2>
            <small>{id.replace(/^KIVO-QA-(\d{2})-/, "KIVO-WEB-0$1-")}</small>
          </div>
        </div>
      </section>

      {!expediente?.perfilInicial && (
        <div className={s.notice}>
          <Info size={18} />
          <p>
            No existe información detallada de
            demostración para este expediente.
            Los datos pendientes no serán completados
            con información de otros clientes.
          </p>
        </div>
      )}

      <div className={s.grid}>
        <Panel
          titulo="Datos personales"
          icono={<UserRound size={18} />}
          filas={[
            ["Nombre completo", nombre],
            ["Carnet de identidad", expediente?.carnet],
            ["Edad", expediente?.edad !== undefined
              ? `${expediente.edad} años`
              : undefined],
            ["Celular", expediente?.celular],
            ["Estado civil", expediente?.estadoCivil],
            ...(expediente?.conyuge
              ? [["Cónyuge", expediente.conyuge] as Fila]
              : []),
            ["Dirección de domicilio", expediente?.domicilio],
            ["Fecha de nacimiento", expediente?.fechaNacimiento],
            ["Género", expediente?.genero],
            ["Dependientes", expediente?.dependientes],
          ]}
        />

        <Panel
          titulo="Información financiera"
          icono={<Wallet size={18} />}
          filas={[
            ["Tipo de actividad", expediente?.actividad],
            ["Ingreso mensual declarado", bs(expediente?.ingresoMensual)],
            ["Segunda actividad",
              expediente
                ? expediente.segundaActividad
                  ? "Sí"
                  : expediente.segundaActividad === false
                    ? "No declara"
                    : undefined
                : undefined],
            ["Deudas actuales", expediente?.deudasDeclaradas],
            ["Deudas atrasadas", expediente?.deudasAtrasadas],
            ["Extractos bancarios", expediente?.extractosBancarios],
            ["Entidad bancaria principal", expediente?.entidadBancaria],
          ]}
        />

        <Panel
          titulo="Condiciones del préstamo"
          icono={<Banknote size={18} />}
          filas={[
            ["Monto solicitado", bs(expediente?.montoSolicitado)],
            ["Plazo", expediente?.plazoMeses !== undefined
              ? `${expediente.plazoMeses} meses`
              : undefined],
            ["Cuota estimada (demo)", bs(expediente?.cuotaEstimada)],
            ["Tasa mensual (demo)",
              expediente?.tasaMensualDemo !== undefined
                ? `${expediente.tasaMensualDemo}%`
                : undefined],
            ["Destino del préstamo", expediente?.destinoPrestamo],
            ["Garantía", expediente?.garantia],
            ...(expediente?.nombreGarante
              ? [["Garante", expediente.nombreGarante] as Fila]
              : []),
          ]}
        />

        <Panel
          titulo="Más sobre el cliente"
          icono={<BriefcaseBusiness size={18} />}
          filas={[
            ["Empresa o negocio", expediente?.negocio],
            ["Rubro", expediente?.rubro],
            ["Ocupación", expediente?.ocupacion],
            ["Dirección laboral", expediente?.direccionLaboral],
            ["Antigüedad laboral",
              expediente?.antiguedadLaboral !== undefined
                ? `${expediente.antiguedadLaboral} meses`
                : undefined],
            ["NIT", expediente?.nit],
            ["Tipo de vivienda", expediente?.vivienda],
            ["Patrimonio", (expediente?.patrimonio?.join(", ") || "Sin bienes declarados")],
          ]}
        />
      </div>

      <section className={s.panel}>
        <header className={s.header}>
          <h3>
            <FileText size={18} />
            Documentos del cliente
          </h3>
        </header>

        <div className={s.documents}>
          {expediente && MUESTRAS_IDENTIDAD.map(doc => (
            <button
              type="button"
              className={s.documentButton}
              key={doc.url}
              onClick={() => void abrirDocumento(doc)}
            >
              <div className={s.documentThumbnail}>
                {doc.tipo === "imagen" ? (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={doc.url}
                      alt={`Muestra: ${doc.titulo}`}
                      loading="lazy"
                      onError={e => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                    <span className={s.thumbnailFallback}>
                      <FileText size={28} />
                    </span>
                  </>
                ) : (
                  <div className={s.pdfThumbnail}>
                    <FileText size={36} />
                    <small>PDF</small>
                  </div>
                )}

                <span className={s.thumbnailOverlay}>
                  <Eye size={20} />
                </span>
              </div>

              <strong>{doc.titulo}</strong>

              <span className={s.documentAction}>
                <Eye size={14} /> Ver muestra
              </span>
            </button>
          ))}
        </div>

        <p className={s.note}>
          Documentación simulada para pruebas.
          No corresponde a documentos oficiales.
        </p>
      </section>

      <div className={s.grid}>
<section className={s.panel}>
          <header className={s.header}>
            <h3>
              <ShieldCheck size={18} />
              Buró de Información
            </h3>
          </header>

          <div className={s.pendingContent}>
            <FileText size={30} />

            <strong>{expediente?.buroDemo ?? "Pendiente"}</strong>

            {expediente && (
              <div className={s.buroDocuments}>
                {MUESTRAS_BURO.map(doc => (
                  <button
                    type="button"
                    className={s.buroDocument}
                    key={doc.url}
                    onClick={() => void abrirDocumento(doc)}
                  >
                    {doc.tipo === "imagen" ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        className={s.buroThumbnail}
                        src={doc.url}
                        alt={`Muestra: ${doc.titulo}`}
                        loading="lazy"
                        onError={e => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    ) : (
                      <FileText size={24} />
                    )}
                    <span>{doc.titulo}</span>
                    <Eye size={15} />
                  </button>
                ))}
              </div>
            )}

            <p>
              Resumen simulado. No constituye una consulta
              real al buró de información.
            </p>
          </div>
        </section>
      </div>

      <section className={s.panel}>
        <header className={s.header}>
          <h3>
            <MessageSquare size={18} />
            Notas de los gestores
          </h3>
        </header>

        <div className={s.pendingContent}>
          <MessageSquare size={26} />

          <strong>Observaciones de demostración</strong>

          <p>
            {expediente?.notasGestor ?? "Sin observaciones"}
          </p>
        </div>
      </section>

      <section className={s.panel}>
        <div className={s.footer}>
          <div>
            <strong>
              Revisión de la asignación
            </strong>

            <p>
              Continúa a Confirmar datos para
              revisar la información con el cliente.
            </p>
          </div>

          <button
            type="button"
            className={s.primary}
            disabled={!expediente?.perfilInicial}
            onClick={onConfirmar}
          >
            {revisada
              ? "Ir a Confirmar datos"
              : "Confirmar revisión"}
            <ArrowRight size={16} />
          </button>
        </div>

        <p className={s.disclaimer}>
          La acción registra únicamente la revisión
          local del prototipo. No modifica la asignación
          oficial de la solicitud.
        </p>
      </section>
    </div>
  );
}
