"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type RefObject } from "react";
import { createPortal } from "react-dom";
import styles from "./GoalRace.module.scss";
import { getRaceLayout, RACE_EASE_CSS } from "./raceMotion";
import { getCoachMessage, type PipelineItem } from "./coach";
import GoalCelebration from "./GoalCelebration";

type Props = {
  /** Monto desembolsado a la fecha */
  achieved: number;
  /** Meta del mes */
  goal: number;
  /** Días hábiles que quedan en el mes (incluido hoy). Activa el ritmo diario. */
  businessDaysLeft?: number;
  /** Solicitudes en curso del asesor. Activa "la solicitud de X te lleva a la meta". */
  pipeline?: PipelineItem[];
  /** Siguiente escalón después de la meta (1.2 = 120%). */
  stretchRatio?: number;
  /** Identifica el periodo para celebrar solo una vez, p. ej. `${asesorId}-2026-11`. */
  celebrationKey?: string;
  /** Permite repetir celebraciones sin persistencia. */
  demoMode?: boolean;
  bonusHref?: string;
  pipelineHref?: string;
  format?: (n: number) => string;
  logoSrc?: string;
};

const defaultFormat = (n: number) => "Bs " + n.toLocaleString("en-US");
const HINT_KEY = "kivo:goal-race:hint-seen";

const REDUCED_MOTION_QUERY =
  "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(
  callback: () => void,
) {
  const media = window.matchMedia(REDUCED_MOTION_QUERY);

  media.addEventListener("change", callback);

  return () => {
    media.removeEventListener("change", callback);
  };
}

function getReducedMotion() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getServerReducedMotion() {
  return false;
}

// localStorage puede fallar (modo privado, iframes): nunca debe romper el dashboard.
const store = {
  get(k: string) { try { return window.localStorage.getItem(k); } catch { return null; } },
  set(k: string, v: string) { try { window.localStorage.setItem(k, v); } catch { /* noop */ } },
};

// useLayoutEffect solo en el cliente (evita el warning en SSR).
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export default function GoalRace({
  achieved,
  goal,
  businessDaysLeft,
  pipeline,
  stretchRatio = 1.01,
  celebrationKey,
  demoMode = false,
  bonusHref,
  pipelineHref,
  format = defaultFormat,
  logoSrc = "/Kivo.svg",
}: Props) {
  const r = getRaceLayout(achieved, goal);
  const coach = getCoachMessage({ achieved, goal, businessDaysLeft, pipeline, stretchRatio, format });
  const pct = Math.round(r.ratio * 100);
  const tier = r.ratio >= stretchRatio ? "stretch" : "goal";
  const celebKey = `kivo:goal-celebrated:${celebrationKey ?? `goal-${goal}`}:${tier}`;

  // Todo lo que depende del navegador arranca "apagado" y se activa tras montar → sin mismatch de hidratación.
  const [celebrating, setCelebrating] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    getServerReducedMotion,
  );
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const wait = reducedMotion
      ? 0
      : r.durationMs + 120;
    const id = setTimeout(() => {
      if (r.reached && (demoMode || !store.get(celebKey))) {
        if (!demoMode) {
          store.set(celebKey, new Date().toISOString());
        }
        setOpen(false);
        setCelebrating(true);
      } else if (goal > 0 && r.ratio >= 0.9 && !r.reached) {
        setShowHint(false);
        setOpen(true);
      } else if (!store.get(HINT_KEY)) {
        setShowHint(true);
      }
    }, wait);
    return () => clearTimeout(id);
  }, [
    r.reached,
    r.durationMs,
    celebKey,
    demoMode,
    goal,
    r.ratio,
    reducedMotion,
  ]);

  const vars = {
    "--car": r.carPct.toFixed(3),
    "--flag": r.flagPct.toFixed(3),
    "--dur": `${r.durationMs}ms`,
    "--flag-delay": `${r.flagDelayMs}ms`,
    "--spin": `${r.spinDeg}deg`,
    "--ease": RACE_EASE_CSS,
  } as CSSProperties;

  const tipId = useId();
  const carRef = useRef<HTMLButtonElement>(null);

  const toggle = () => {
    setOpen((o) => !o);
    if (showHint) {
      setShowHint(false);
      store.set(HINT_KEY, "1");
    }
  };
  function close(refocus = false) {
    if (refocus) carRef.current?.focus();
    setOpen(false);
  }

  return (
    <div key={`${achieved}-${goal}`} className={styles.root} style={vars}
         data-reached={r.reached || undefined} data-exceeded={r.exceeded || undefined}
         data-near={coach.tone === "near" || undefined}>
      <div className={styles.lane} role="img" aria-label={`${format(achieved)} de ${format(goal)}, ${pct}% de la meta`}>
        <div className={styles.track}>
          <div className={styles.fill}>
            <span className={styles.base} />
            {r.exceeded && <span className={styles.extra} />}
          </div>
        </div>

        <div className={styles.flag} aria-hidden="true">
          <CheckeredFlag />
        </div>

        <div className={styles.rail}>
          <div className={styles.car}>
            {r.exceeded && <span className={styles.pulse} aria-hidden="true" />}
            {showHint && <span className={styles.hint} aria-hidden="true" />}
            <button
              ref={carRef}
              type="button"
              className={styles.carButton}
              onClick={toggle}
              onMouseEnter={() => {
                if (!celebrating) {
                  setOpen(true);
                  setShowHint(false);
                }
              }}
              onFocus={() => {
                if (!celebrating) setOpen(true);
              }}
              aria-expanded={open}
              aria-controls={open ? tipId : undefined}
              aria-label="Ver mensaje sobre tu meta"
            >
              <RaceCar logoSrc={logoSrc} />
            </button>
          </div>
        </div>
      </div>

      <p className={styles.status} data-ok={r.reached || undefined} data-near={coach.tone === "near" || undefined}>
        {r.reached ? (
          <svg className={styles.check} viewBox="0 0 16 16" aria-hidden="true">
            <circle cx="8" cy="8" r="6.5" />
            <path d="m5.2 8.2 2 2 3.8-4.2" />
          </svg>
        ) : coach.tone === "near" ? (
          <svg className={styles.nearIcon} viewBox="0 0 16 16" aria-hidden="true">
            <path d="M3.5 14V2.5" />
            <path d="M3.5 3h8l-1.8 2.6L11.5 8.2h-8" />
          </svg>
        ) : null}
        {coach.status}
      </p>

      {open && !celebrating && (
        <CoachTooltip id={tipId} anchor={carRef} onClose={close}
                      tone={coach.tone}
                      headline={coach.headline}
                      detail={coach.detail}
                      percentage={goal > 0 ? achieved / goal * 100 : 0}
                      achieved={achieved}
                      goal={goal}
                      format={format}
                      href={r.reached ? bonusHref : pipelineHref}
                      linkLabel={r.reached ? "Ver mi bonificación" : "Ver mis solicitudes"} />
      )}

      {celebrating && (
        <GoalCelebration
          percentage={goal > 0 ? achieved / goal * 100 : 0}
          title={tier === "stretch" ? `¡Superaste el ${Math.round(stretchRatio * 100)}%!` : r.exceeded ? "¡Meta superada!" : "¡Meta cumplida!"}
          subtitle={`${pct}% · ${format(achieved)} desembolsados`}
          bonusHref={bonusHref}
          reducedMotion={reducedMotion}
          onClose={() => setCelebrating(false)}
        />
      )}
    </div>
  );
}

// ── Tooltip del coach ─────────────────────────────────────
// Va en un portal con posición fija: no lo recorta el overflow del card.
function CoachTooltip({
  id, anchor, onClose, tone, href, linkLabel,
  percentage, achieved, goal, format,
}: {
  id: string;
  anchor: RefObject<HTMLButtonElement | null>;
  onClose: (refocus?: boolean) => void;
  tone: "behind" | "near" | "done";
  headline: string;
  detail?: string;
  href?: string;
  linkLabel: string;
  percentage: number;
  achieved: number;
  goal: number;
  format: (n: number) => string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ top: number; left: number; arrow: number; below: boolean } | null>(null);

  useIsoLayoutEffect(() => {
    let frame = 0;

    function reposition() {
      const a = anchor.current?.getBoundingClientRect();
      const t = ref.current?.getBoundingClientRect();

      if (!a || !t) return;

      const margin = 8;
      const cx = a.left + a.width / 2;

      const left = Math.min(
        Math.max(margin, cx - t.width / 2),
        window.innerWidth - t.width - margin,
      );

      const below =
        a.top - t.height - 12 < margin;

      setPos({
        top: below
          ? a.bottom + 10
          : a.top - t.height - 10,
        left,
        arrow: cx - left,
        below,
      });
    }

    function scheduleReposition() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(reposition);
    }

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose(true);
    }

    function onDown(e: PointerEvent) {
      const target = e.target as Node;

      if (
        !ref.current?.contains(target) &&
        !anchor.current?.contains(target)
      ) {
        onClose();
      }
    }

    scheduleReposition();

    const observer =
      new ResizeObserver(scheduleReposition);

    if (ref.current) observer.observe(ref.current);
    if (anchor.current) observer.observe(anchor.current);

    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);

    window.addEventListener("resize", scheduleReposition);
    window.addEventListener("scroll", scheduleReposition, true);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();

      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);

      window.removeEventListener("resize", scheduleReposition);
      window.removeEventListener("scroll", scheduleReposition, true);
    };
  }, [anchor, onClose]);

  return createPortal(
    <div
      ref={ref}
      id={id}
      role="dialog"
      aria-label="Mensaje sobre tu meta"
      className={styles.tooltip}
      data-tone={tone}
      data-level={
        percentage >= 101 ? "exceeded" :
        percentage >= 100 ? "completed" :
        percentage >= 90 ? "near" : "progress"
      }
      data-below={pos?.below || undefined}
      style={{
        top: pos?.top ?? -9999,
        left: pos?.left ?? -9999,
        visibility: pos ? "visible" : "hidden",
        "--arrow": `${pos?.arrow ?? 0}px`,
      } as CSSProperties}
    >
      <div className={styles.coachHeader}>
        <span className={styles.coachIcon}>
          <svg viewBox="0 0 24 24"
               width="18" height="18"
               fill="none"
               stroke="currentColor"
               strokeWidth="1.7"
               strokeLinecap="round"
               strokeLinejoin="round">
            <path d="M5 21V3"/>
            <path d="M5 4h14l-3 5 3 5H5"/>
          </svg>
        </span>

        <div className={styles.coachIdentity}>
          <strong>Kivo Coach</strong>

        </div>

        <button
          type="button"
          className={styles.coachClose}
          onClick={() => onClose(false)}
          aria-label="Cerrar mensaje"
        >
          <svg viewBox="0 0 24 24"
               width="16" height="16"
               fill="none"
               stroke="currentColor"
               strokeWidth="1.8"
               strokeLinecap="round">
            <path d="m6 6 12 12M18 6 6 18"/>
          </svg>
        </button>
      </div>

      {percentage >= 101 && (
        <div className={styles.coachStars} aria-hidden="true">
          {[0, 1, 2].map(i => (
            <svg key={i} viewBox="0 0 24 24">
              <path d="m12 2 3.1 6.3 7 .9-5 4.9
                1.2 6.9-6.3-3.3-6.3 3.3
                1.2-6.9-5-4.9 7-.9Z" />
            </svg>
          ))}
        </div>
      )}

      <div className={styles.coachPercentage}>
        {Number(percentage.toFixed(2))}%
      </div>

      <p className={styles.coachMessage}>
        {percentage > 100
          ? "¡Meta superada!"
          : percentage === 100
          ? "¡Meta cumplida!"
          : percentage >= 90
          ? "¡Ya casi llegas!"
          : "¡Sigue avanzando!"}
      </p>

      <p className={styles.coachAmount}>
        {achieved > goal
          ? `+ ${format(achieved - goal)}`
          : achieved === goal
          ? "Objetivo alcanzado"
          : `Faltan ${format(goal - achieved)}`}
      </p>

      <div className={styles.coachProgress}
           aria-hidden="true">
        <span style={{
          width: `${Math.min(100, Math.max(0, percentage))}%`
        }} />
      </div>

      {href && (
        <a className={styles.tipLink} href={href}>
          {linkLabel} →
        </a>
      )}
    </div>,
    document.body,
  );
}

// ── SVG ───────────────────────────────────────────────────
function RaceCar({ logoSrc }: { logoSrc: string }) {
  return (
    <svg className={styles.carSvg} viewBox="0 0 32 16" width="28" height="14" overflow="visible" aria-hidden="true">
      <g className={styles.lines}>
        <line x1="-7" y1="6.6" x2="-1.5" y2="6.6" />
        <line x1="-10" y1="9.8" x2="-2.5" y2="9.8" />
      </g>
      <g className={styles.body}>
        <rect x="0.6" y="4.4" width="4.6" height="1.2" rx="0.5" fill="#FF9900" />
        <rect x="2.5" y="5.4" width="0.9" height="2.6" fill="#FF9900" />
        <path
          d="M1.6 12V9.3c0-1 .7-1.6 1.7-1.7L10 7l4.2-2.4c.7-.4 1.4-.6 2.2-.6h3.8c.9 0 1.6.3 2.2.9l1.8 1.8 5 .8c1.2.2 2 1 2 2.1V12Z"
          fill="#00AEFF"
        />
        <path d="M15 5.1h5c.5 0 1 .2 1.3.6l1 1.1h-9.4Z" fill="#111111" />
        <rect x="19.8" y="9.6" width="9.6" height="0.7" rx="0.35" fill="#fff" opacity="0.9" />
        <rect x="29.9" y="8.5" width="1.3" height="1.3" rx="0.4" fill="#FF9900" />
        <circle cx="16.6" cy="9.6" r="2.4" fill="#fff" />
        <image href={logoSrc} x="14.6" y="7.6" width="4" height="4" preserveAspectRatio="xMidYMid meet" />
      </g>
      <Wheel cx={8} />
      <Wheel cx={25} />
    </svg>
  );
}

function Wheel({ cx }: { cx: number }) {
  return (
    <g>
      <circle cx={cx} cy="12.6" r="3" fill="#111111" stroke="#fff" strokeWidth="0.7" />
      <g className={styles.spokes}>
        <line x1={cx - 1.8} y1="12.6" x2={cx + 1.8} y2="12.6" />
        <line x1={cx} y1="10.8" x2={cx} y2="14.4" />
      </g>
      <circle cx={cx} cy="12.6" r="0.9" fill="#fff" />
    </g>
  );
}

function CheckeredFlag() {
  const cells = [];
  for (let row = 0; row < 2; row++)
    for (let col = 0; col < 3; col++)
      cells.push(
        <rect key={`${row}-${col}`} x={2 + col * 3} y={1.5 + row * 3} width="3" height="3"
              fill={(row + col) % 2 === 0 ? "#fff" : "#111111"} />,
      );
  return (
    <svg className={styles.flagSvg} viewBox="0 0 13 26" width="12" height="24">
      <line x1="1.5" y1="1.5" x2="1.5" y2="26" stroke="#fff" strokeOpacity="0.55" strokeWidth="1" />
      <g className={styles.cloth}>
        {cells}
        <rect x="2" y="1.5" width="9" height="6" fill="none" stroke="#fff" strokeWidth="0.5" />
      </g>
      <circle cx="1.5" cy="1.3" r="1.1" fill="#FF9900" />
    </svg>
  );
}
