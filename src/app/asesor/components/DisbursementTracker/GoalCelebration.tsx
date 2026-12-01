"use client";

import {
  useEffect,
  useRef,
  useSyncExternalStore,
  type CSSProperties,
} from "react";

import { createPortal } from "react-dom";
import Image from "next/image";

import s from "./GoalCelebration.module.scss";

const subscribeMounted = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

type Props = {
  title: string;
  subtitle?: string;
  bonusHref?: string;
  reducedMotion?: boolean;
  onClose: () => void;
  percentage?: number;
};

export default function GoalCelebration({
  title,
  subtitle,
  reducedMotion = false,
  onClose,
  percentage = 100,
}: Props) {

  const mounted = useSyncExternalStore(
    subscribeMounted,
    getClientSnapshot,
    getServerSnapshot,
  );
  const closeRef = useRef<HTMLButtonElement>(null);
  const callback = useRef(onClose);

  const hasStars = percentage >= 101;
  const exceeded = percentage > 100;

  useEffect(() => {
    callback.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!mounted) return;

    const previousFocus =
      document.activeElement as HTMLElement | null;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    closeRef.current?.focus();

    const timer = window.setTimeout(() => {
      callback.current();
    }, 5500);

    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        callback.current();
      }

      if (event.key === "Tab") {
        event.preventDefault();
        closeRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKey);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };

  }, [mounted]);

  if (!mounted) return null;

  return createPortal(
    <div
      className={s.overlay}
      data-reduced={reducedMotion || undefined}
      onClick={() => callback.current()}
    >
      <div
        className={s.dialog}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={event => event.stopPropagation()}
      >

        {!reducedMotion && (
          <div className={s.particles} aria-hidden="true">
            {Array.from({ length: 36 }, (_, i) => {
              const angle = i / 36 * Math.PI * 2;
              const radius = 190 + (i % 4) * 20;

              const style = {
                "--x": `${Math.cos(angle) * radius}px`,
                "--y": `${Math.sin(angle) * radius}px`,
                "--delay": `${450 + (i % 5) * 45}ms`,
                "--rotation": `${120 + i * 13}deg`,
                background: [
                  "#00AEFF",
                  "#FF9900",
                  "#FFFFFF",
                ][i % 3],
              } as CSSProperties;

              return <span key={i} style={style} />;
            })}
          </div>
        )}

        <div className={s.circle}>

          <Image
            src="/Kivo.svg"
            alt="Kivo"
            width={120}
            height={40}
            unoptimized
            style={{ objectFit: "contain" }}
            className={s.logo}
          />

          {hasStars && (
            <div className={s.stars} aria-hidden="true">
              {[0, 1, 2].map(i => (
                <svg
                  key={i}
                  viewBox="0 0 24 24"
                  className={s.star}
                >
                  <path d="m12 2 3.1 6.3 7 .9-5 4.9
                    1.2 6.9-6.3-3.3-6.3 3.3
                    1.2-6.9-5-4.9 7-.9Z" />
                </svg>
              ))}
            </div>
          )}

          <svg
            className={s.trophy}
            viewBox="0 0 100 100"
            aria-hidden="true"
          >
            <path
              d="M26 17H10V29Q10 49 33 51
                 M74 17H90V29Q90 49 67 51"
              stroke="#FF9900"
              strokeWidth="7"
              fill="none"
              strokeLinejoin="round"
            />

            <path
              d="M24 10H76V35Q76 58 55 64V78
                 H66L73 88H27L34 78H45V64
                 Q24 58 24 35Z"
              fill="#FF9900"
            />

            <path
              d="m50 23 5 10 11 2-8 8
                 2 11-10-5-10 5 2-11-8-8 11-2Z"
              fill="#111111"
            />

            <rect
              x="26"
              y="88"
              width="48"
              height="6"
              rx="2"
              fill="#00AEFF"
            />
          </svg>

          <div className={s.percentage}>
            {Number(percentage.toFixed(2))}%
          </div>

          <h2 className={s.title}>
            {exceeded
              ? "¡Meta superada!"
              : "¡Meta cumplida!"}
          </h2>

          <p className={s.subtitle}>
            {subtitle || (
              exceeded
                ? "Superaste tu objetivo comercial."
                : "Alcanzaste tu objetivo comercial."
            )}
          </p>

          <button
            ref={closeRef}
            className={s.continueButton}
            type="button"
            onClick={() => callback.current()}
          >
            Continuar
          </button>

        </div>
      </div>
    </div>,
    document.body
  );
}
