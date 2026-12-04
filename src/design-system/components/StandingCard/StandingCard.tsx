import * as React from "react";
import { cn } from "../../lib/cn";
import { Avatar } from "../Avatar";

export interface StandingCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Nombre de quien mira. */
  name: string;
  /** Texto pequeño sobre el puesto ("Your position"). */
  eyebrow: string;
  /**
   * Puesto, empezando en 1. `null` = todavía no puntúa: en lugar del puesto se enseña `emptyTitle`
   * y `emptyDescription`, sin número ni "0.º".
   */
  place: number | null;
  /** Puesto ya formateado: "5.º", "5th". */
  placeLabel?: string;
  /** "de 10". Ignorado si no hay puesto. */
  outOf?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  /** Tendencia u otra marca junto al puesto. */
  aside?: React.ReactNode;
  /** Datos propios en una fila bajo el puesto: barras de progreso, contadores. */
  children?: React.ReactNode;
}

/**
 * Tarjeta «Tu posición»: lo que ves de ti sin buscarte en la lista. Es la única superficie que
 * puede llevar datos que la lista pública no enseña (por ejemplo, tus obligatorios).
 */
export function StandingCard({
  name,
  eyebrow,
  place,
  placeLabel,
  outOf,
  emptyTitle,
  emptyDescription,
  aside,
  children,
  className,
  ...props
}: StandingCardProps) {
  return (
    <section
      aria-label={eyebrow}
      className={cn(
        "flex flex-col gap-4 rounded-lg bg-linear-to-br from-indigo-deep to-primary p-5 text-white shadow-card",
        className,
      )}
      {...props}
    >
      <div className="flex items-center gap-4">
        <Avatar
          name={name}
          size="xl"
          className="bg-white/15 text-white ring-2 ring-white/40"
        />
        <div className="min-w-0 flex-1">
          <p className="text-2xs font-medium tracking-eyebrow text-white/75 uppercase">{eyebrow}</p>
          {place !== null ? (
            <p className="flex flex-wrap items-baseline gap-x-2">
              <span className="tabular text-xl font-semibold">{placeLabel ?? place}</span>
              {outOf && <span className="text-sm text-white/80">{outOf}</span>}
              {aside && <span className="text-sm [&_*]:!text-white">{aside}</span>}
            </p>
          ) : (
            <>
              <p className="text-lg font-semibold">{emptyTitle}</p>
              {emptyDescription && <p className="text-sm text-white/80">{emptyDescription}</p>}
            </>
          )}
        </div>
      </div>
      {children && <div className="grid gap-3 sm:grid-cols-2">{children}</div>}
    </section>
  );
}

export interface StandingStatProps {
  label: string;
  /** "80 / 120 pts", "6 de 8". */
  value: string;
  /** 0–100 si el dato se pinta como barra; sin él, sólo texto. */
  percent?: number;
}

/** Un dato de `StandingCard`, con barra opcional (sobre fondo oscuro, así que no usa `Progress`). */
export function StandingStat({ label, value, percent }: StandingStatProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between gap-3 text-sm">
        <span className="text-white/80">{label}</span>
        <span className="tabular font-medium">{value}</span>
      </div>
      {percent !== undefined && (
        <div
          role="progressbar"
          aria-label={label}
          aria-valuenow={Math.round(percent)}
          aria-valuemin={0}
          aria-valuemax={100}
          className="h-1.5 overflow-hidden rounded-full bg-white/25"
        >
          <div className="h-full rounded-full bg-white" style={{ width: `${Math.min(100, Math.max(0, percent))}%` }} />
        </div>
      )}
    </div>
  );
}
