"use client";

import { useEffect, useState } from "react";
import Header from "@/components/Header";
import { useRouter } from "next/navigation";
import {
  FileText, ListChecks, MapPin, Users,
  PenLine, CircleCheck, CalendarDays,
  Search, Eye, ArrowRight, ChevronDown
} from "lucide-react";
import s from "./asesor.module.scss";
import {
  buscarSolicitudesDemo,
} from "./domain/expediente/expediente.mock";
import DisbursementTracker from "./components/DisbursementTracker/DisbursementTracker";
import { disbursementMock } from "./components/DisbursementTracker/disbursement.mock";

const KPIS = [
  { label: "Asignadas", value: buscarSolicitudesDemo("", "Asignada").length, detail: "Por atender", icon: FileText, color: "#E1F2FC" },
  { label: "En evaluación", value: buscarSolicitudesDemo("", "Evaluación").length, detail: "En proceso", icon: ListChecks, color: "#E9E4FA" },
  { label: "Visitas", value: buscarSolicitudesDemo("", "Visita").length, detail: "Programadas", icon: MapPin, color: "#FCE5E5" },
  { label: "En comité", value: buscarSolicitudesDemo("", "Comité").length, detail: "Pendientes", icon: Users, color: "#FFF0D4" },
  { label: "Firma contrato", value: buscarSolicitudesDemo("", "Firma contrato").length, detail: "Contrato y desembolso", icon: PenLine, color: "#E9E4FA" },
  { label: "Desembolsadas", value: buscarSolicitudesDemo("", "Desembolsada").length, detail: "Este año", icon: CircleCheck, color: "#DFF3E9" },
];


const COBRANZAS: string[] = [];


function Counter({ value }: { value: number }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const frame = requestAnimationFrame(() => {
        setCurrent(value);
      });

      return () => cancelAnimationFrame(frame);
    }

    let frame = 0;
    const start = performance.now();

    function animate(now: number) {
      const progress = Math.min((now - start) / 850, 1);
      setCurrent(Math.round(value * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(animate);
    }

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return <>{current}</>;
}

export default function AsesorDashboard() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selectedTab, setSelectedTab] = useState<number | null>(null);

  const estados = [
    "Asignada",
    "Evaluación",
    "Visita",
    "Comité",
    "Firma contrato",
    "Desembolsada",
  ];
  const [notice, setNotice] = useState("");

  const estadoSeleccionado =
    selectedTab === null
      ? undefined
      : estados[selectedTab];

  const solicitudes = buscarSolicitudesDemo(
    query,
    estadoSeleccionado,
  );

  const tituloTabla = selectedTab === null
    ? "Solicitudes en curso"
    : KPIS[selectedTab].label;

  const totalTabla = buscarSolicitudesDemo(
    "",
    estadoSeleccionado,
  ).length;

  return (
    <>
      <Header title="Inicio" />

      <main className={s.dashboard}>
        <div className={s.welcome}>
          <div>
            <h2>¡Hola, Asesor 1!</h2>
            <p>Gestiona la evaluación, visitas, comité, contrato y desembolso de tus solicitudes, y tu cartera de clientes.</p>
          </div>

          <div className={s.date}>
            <CalendarDays size={15} />
            Jue, 26 de nov de 2026
          </div>
        </div>


        <div className={s.kpis}>
          {KPIS.map((k, i) => {
            const Icon = k.icon;

            return (
              <button
                type="button"
                className={s.kpi}
                aria-pressed={selectedTab === i}
                aria-controls="solicitudes"
                onClick={() => {
                  setSelectedTab(previous => previous === i ? null : i);
                }}
                key={k.label}
                style={{ animationDelay: `${i * 70}ms` }}
              >
                <strong>{k.label}</strong>
                <div className={s.kpiValue}>
                  <Counter value={k.value} />
                </div>
                <small>{k.detail}</small>

                <div className={s.kpiIcon} style={{ background: k.color }}>
                  <Icon size={29} strokeWidth={1.8} />
                </div>
              </button>
            );
          })}
        </div>

        <div className={s.columns}>
          <div className={s.leftColumn}>

            <section className={s.card} id="solicitudes">
              <div className={s.cardHeader}>
                <h3>{tituloTabla} ({totalTabla})</h3>

                <div className={s.filters}>
                  <div className={s.period}>
                    <CalendarDays size={14} />
                    Noviembre 2026
                    <ChevronDown size={13} />
                  </div>

                  <label className={s.search}>
                    <input
                      placeholder="Buscar por cliente o CI"
                      aria-label="Buscar solicitudes de demostración"
                      value={query}
                      onChange={e => setQuery(e.target.value)}
                    />
                    <Search size={15} />
                  </label>
                </div>
              </div>

              <div className={s.tableScroll}>
                <table className={s.table}>
                  <thead>
                    <tr>
                      <th>N.º de solicitud</th>
                      <th>Cliente</th>
                      <th>Monto</th>
                      <th>Plazo</th>
                      <th>Estado</th>
                      <th>Actualización</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>

                  <tbody>
                    {solicitudes.map((r, i) => (
                      <tr key={r[0]} style={{ animationDelay: `${i * 60}ms` }}>
                        <td><strong>{r[0]}</strong></td>
                        <td>{r[1]}</td>
                        <td>Bs {r[2]}</td>
                        <td>{r[3]}</td>
                        <td>
                          <span className={`${s.status} ${r[4] === "Asignada" ? s.assigned : ""}`}>
                            {r[4]}
                          </span>
                          <small>{r[5]}</small>
                        </td>
                        <td>{r[7]}<small>{r[6]}</small></td>
                        <td>
                          <div className={s.actions}>
                            <button
                              aria-label={`Ver ${r[0]}`}
                              onClick={() => router.push(`/asesor/expediente/${r[0]}`)}
                            >
                              <Eye size={15} />
                            </button>
                            <button
                              aria-label={`Editar ${r[0]}`}
                              onClick={() => router.push(`/asesor/expediente/${r[0]}`)}
                            >
                              <PenLine size={15} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}

                    {solicitudes.length === 0 && (
                      <tr>
                        <td colSpan={7}>{query
                          ? "No se encontraron coincidencias."
                          : "No hay registros de demostración para esta etapa."}</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className={s.cardFooter}>
                <span>Mostrando {solicitudes.length} de {totalTabla} solicitudes de demostración</span>
                <button
                  className={s.primary}
                  onClick={() => setNotice("El módulo completo de solicitudes está en preparación.")}
                >
                  Ir a solicitudes <ArrowRight size={14} />
                </button>
              </div>
            </section>

            <section className={s.card} id="cobranza">
              <div className={s.cardHeader}>
                <h3>Cobranza para hoy ({COBRANZAS.length})</h3>
              </div>

              <div className={s.tableScroll}>
                <table className={s.table}>
                  <thead>
                    <tr>
                      <th>Cliente</th>
                      <th>Situación</th>
                      <th>Última gestión</th>
                      <th>Acción</th>
                    </tr>
                  </thead>

                  <tbody>
                    {COBRANZAS.length === 0 && (
                      <tr>
                        <td colSpan={4} style={{ textAlign: "center", padding: "24px" }}>
                          No tienes cobranzas pendientes.
                        </td>
                      </tr>
                    )}
                    {COBRANZAS.map(nombre => (
                      <tr key={nombre}>
                        <td><strong>{nombre}</strong></td>
                        <td><span className={s.overdue}>Atrasado · 2 días</span></td>
                        <td>Sin gestiones</td>
                        <td>
                          <button
                            className={s.secondary}
                            onClick={() => setNotice(`Gestión de cobranza: ${nombre}. Módulo en preparación.`)}
                          >
                            Gestionar
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className={s.cardFooter}>
                <span>Mostrando {COBRANZAS.length} de {COBRANZAS.length} clientes</span>
                <button
                  className={s.primary}
                  onClick={() => setNotice("El módulo de cobranza está en preparación.")}
                >
                  Ir a cobranza <ArrowRight size={14} />
                </button>
              </div>
            </section>
          </div>

          <DisbursementTracker
            data={disbursementMock}
            variant="projection"
          />
        </div>

        {notice && (
          <div className={s.noticeBackdrop} onClick={() => setNotice("")}>
            <section
              className={s.notice}
              role="dialog"
              aria-modal="true"
              aria-label="Información del prototipo"
              onClick={e => e.stopPropagation()}
              onKeyDown={e => { if (e.key === "Escape") setNotice(""); }}
            >
              <h3>Información</h3>
              <p>{notice}</p>
              <button autoFocus className={s.primary} onClick={() => setNotice("")}>
                Entendido
              </button>
            </section>
          </div>
        )}
      </main>
    </>
  );
}
