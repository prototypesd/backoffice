"use client";

import type { ReactNode } from "react";

import {
  UserRound,
  Wallet,
  Banknote,
  BriefcaseBusiness,
  FileText,
  ScanFace,
  ShieldCheck,
  MessageSquare,
  ClipboardCheck,
  ArrowRight,
  Info,
} from "lucide-react";

import {
  obtenerExpedienteDemo,
} from "../../domain/expediente/expediente.mock";

import s from "./asignacion.module.scss";

type Fila = [
  string,
  string | number | undefined,
];

type Props = {
  id: string;
  nombre: string;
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
  revisada,
  onConfirmar,
}: Props) {
  const expediente = obtenerExpedienteDemo(id);

  return (
    <div className={s.layout}>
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
            <small>{id}</small>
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
            ["Dirección de domicilio", expediente?.domicilio],
            ["Fecha de nacimiento", undefined],
            ["Género", undefined],
            ["Dependientes", undefined],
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
            ["Deudas atrasadas", undefined],
            ["Extractos bancarios", undefined],
            ["Entidad bancaria principal", undefined],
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
            ["Cuota estimada", undefined],
            ["Tasa mensual", undefined],
            ["Destino del préstamo", undefined],
            ["Garantía", expediente?.garantia],
          ]}
        />

        <Panel
          titulo="Más sobre el cliente"
          icono={<BriefcaseBusiness size={18} />}
          filas={[
            ["Empresa o negocio", expediente?.negocio],
            ["Rubro", undefined],
            ["Ocupación", undefined],
            ["Dirección laboral", undefined],
            ["Antigüedad laboral",
              expediente?.antiguedadLaboral !== undefined
                ? `${expediente.antiguedadLaboral} meses`
                : undefined],
            ["NIT", undefined],
            ["Tipo de vivienda", expediente?.vivienda],
            ["Patrimonio", expediente?.patrimonio?.join(", ")],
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
          {[
            "Carnet de identidad · Anverso",
            "Carnet de identidad · Reverso",
            "Fotografía del cliente",
            "Autorización de buró",
          ].map(titulo => (
            <div className={s.document} key={titulo}>
              <div className={s.preview}>
                <FileText size={28} />
                <small>Sin archivo vinculado</small>
              </div>

              <strong>{titulo}</strong>
            </div>
          ))}
        </div>

        <p className={s.note}>
          Los archivos se mostrarán cuando exista
          una vinculación documental por solicitud.
        </p>
      </section>

      <div className={s.grid}>
        <section className={s.panel}>
          <header className={s.header}>
            <h3>
              <ScanFace size={18} />
              Validación biométrica
            </h3>
          </header>

          <div className={s.pendingContent}>
            <ScanFace size={30} />

            <strong>Sin resultado vinculado</strong>

            <p>
              Pendiente de recuperar la validación
              de identidad desde Onboarding.
            </p>
          </div>
        </section>

        <section className={s.panel}>
          <header className={s.header}>
            <h3>
              <ShieldCheck size={18} />
              Buró de Información
            </h3>
          </header>

          <div className={s.pendingContent}>
            <FileText size={30} />

            <strong>Sin reporte vinculado</strong>

            <p>
              Pendiente de recuperar el reporte
              asociado a esta solicitud.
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

          <strong>Sin notas vinculadas</strong>

          <p>
            Aquí aparecerán las observaciones
            registradas durante la gestión anterior.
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
