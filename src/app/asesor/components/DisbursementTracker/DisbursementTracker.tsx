import GoalRace from "./GoalRace";
import {
  Banknote,
  CircleCheck,
  Clock3,
  TrendingUp,
} from "lucide-react";

import type { DisbursementData } from "./disbursement.types";
import s from "./DisbursementTracker.module.scss";

const bs = (n: number) =>
  `Bs ${n.toLocaleString("en-US")}`;

const compact = (n: number) =>
  n >= 1000 ? `${Math.round(n / 1000)}k` : String(n);

export default function DisbursementTracker({
  data,
  variant = "projection",
}: {
  data: DisbursementData;
  variant?: "goal" | "projection";
}) {
  const total = data.desembolsado + data.proyectado;

  const cumplido = data.meta > 0
    ? Math.round(data.desembolsado / data.meta * 100)
    : 0;


  const maxSemana = Math.max(
    1,
    ...data.semanas.map(w => w.real + w.proj)
  );

  return (
    <section
      className={`${s.card} ${
        variant === "goal" ? s.goalCard : s.projectionCard
      }`}
      aria-label={
        variant === "goal"
          ? "Mi meta comercial"
          : "Seguimiento de mis desembolsos"
      }
    >
      <div className={s.corner}>
        <Banknote size={32} strokeWidth={1.7} />
      </div>

      <header className={s.head}>
        <h3>
          {variant === "goal"
            ? "Mi meta comercial"
            : "Seguimiento de mis desembolsos"}
        </h3>
        <p>
          {data.mes} · {variant === "goal"
            ? "Cumplimiento de objetivos"
            : "Desembolsado y proyectado"}
        </p>
      </header>

      {variant === "goal" && (
        <div className={s.compactGoal}>
          <div className={s.compactHeading}>
            <div className={s.compactTitle}>
              <TrendingUp size={20} />
              <strong>Mi meta comercial</strong>
              <span>{data.mes}</span>
            </div>

            <span className={s.compactStatus}>
              <CircleCheck size={15} />
              {data.meta > 0
                ? `${cumplido}% · ${
                    data.desembolsado >= data.meta
                      ? "Meta cumplida"
                      : "En progreso"
                  }`
                : "Meta no configurada"}
            </span>
          </div>

          <div className={s.compactMetrics}>
            <div>
              <small>Meta del mes</small>
              <strong>{bs(data.meta)}</strong>
            </div>

            <div>
              <small>Desembolsado a la fecha</small>
              <strong className={s.highlight}>
                {bs(data.desembolsado)}
              </strong>
            </div>

            <div>
              <small>
                {data.desembolsado >= data.meta
                  ? "Superado en"
                  : "Falta por alcanzar"}
              </small>
              <strong>
                {bs(Math.abs(
                  data.desembolsado - data.meta
                ))}
              </strong>
            </div>
          </div>

        </div>
      )}

      {variant === "projection" && (
      <div className={s.goalLayout}>
      <div className={s.goalbox}>
        <div className={s.goalTop}>
          <span>Meta del mes</span>
          <strong>{bs(data.meta)}</strong>
        </div>


        {data.meta > 0 ? (
          <GoalRace
            achieved={data.desembolsado}
            goal={data.meta}
            celebrationKey={data.mes}
          />
        ) : (
          <div className={s.goalFoot}>
            Meta pendiente de configuración
          </div>
        )}

      </div>

      <div className={s.stats}>
        <div className={`${s.stat} ${s.completed}`}>
          <div className={s.statTop}>
            <span>Desembolsado a la fecha</span>
            <span className={s.tile}>
              <CircleCheck size={17} />
            </span>
          </div>

          <strong>{bs(data.desembolsado)}</strong>
          <small>{data.nDesembolsos} desembolsos</small>
        </div>

        <div className={`${s.stat} ${s.projected}`}>
          <div className={s.statTop}>
            <span>Proyectado por desembolsar</span>
            <span className={s.tile}>
              <Clock3 size={17} />
            </span>
          </div>

          <strong>{bs(data.proyectado)}</strong>

          <small>
            {data.nProyectado} solicitudes en contrato/comité
          </small>
        </div>
      </div>

      </div>
      )}

      {variant === "projection" && (
      <>
      <div
        className={s.chart}
        style={{
          gridTemplateColumns:
            `repeat(${data.semanas.length}, minmax(0, 1fr))`,
        }}
      >
        {data.semanas.map((week, i) => {
          const amount = week.real + week.proj;

          return (
            <div className={s.column} key={week.label}>
              <div
                className={s.plot}
                tabIndex={0}
                aria-label={
                  `${week.label}: ` +
                  `${bs(week.real)} desembolsado, ` +
                  `${bs(week.proj)} proyectado`
                }
              >
                {amount > 0 ? (
                  <>
                    <div className={s.tooltip}>
                      <strong>{bs(amount)}</strong>
                      <small>
                        {week.n} solicitudes
                      </small>
                      <small>
                        Real: {bs(week.real)}
                      </small>
                      <small>
                        Proyectado: {bs(week.proj)}
                      </small>
                    </div>

                    <span className={s.number}>
                      {compact(amount)}
                    </span>

                    <div
                      className={s.stack}
                      style={{
                        height: Math.max(
                          amount / maxSemana * 118,
                          4
                        ),
                        animationDelay: `${i * 90}ms`,
                      }}
                    >
                      {week.real > 0 && (
                        <div
                          className={s.stackReal}
                          style={{ flex: week.real }}
                        />
                      )}

                      {week.proj > 0 && (
                        <div
                          className={s.stackProjected}
                          style={{ flex: week.proj }}
                        />
                      )}
                    </div>
                  </>
                ) : (
                  <span className={s.empty}>
                    Sin desembolsos
                  </span>
                )}
              </div>

              <div className={[
                s.week,
                week.actual ? s.currentWeek : "",
              ].join(" ")}>
                {week.label}
                <small>{week.rango}</small>
              </div>
            </div>
          );
        })}
      </div>

      <div className={s.total}>
        <span className={s.totalIcon}>
          <TrendingUp size={20} />
        </span>

        <div className={s.totalText}>
          <span>Total proyectado del periodo</span>

          <small className={s.legend}>
            <span>
              <i className={s.blueDot} />
              {compact(data.desembolsado)} desembolsado
            </span>
            <span>
              <i className={s.orangeDot} />
              {compact(data.proyectado)} proyectado
            </span>
          </small>
        </div>

        <strong>{bs(total)}</strong>
      </div>
      </>
      )}
    </section>
  );
}
