import { Crown } from "lucide-react";
import { cn } from "../../lib/cn";
import { Avatar } from "../Avatar";

export interface PodiumItem {
  key: string;
  name: string;
  /** Lo que se ordena, ya formateado: "104 pts". */
  value: string;
  /** Línea secundaria opcional bajo el valor. */
  detail?: string;
  /** Resalta a la persona que mira ("tú"). */
  highlight?: boolean;
}

export interface PodiumProps {
  /** Hasta tres, en orden de puesto: el primero es el 1.º. Con menos de tres se pintan sólo esos. */
  items: PodiumItem[];
  /** Nombre accesible del puesto ("1st place"). */
  placeLabel: (place: number) => string;
  /** Etiqueta de quien mira, junto al nombre ("you"). */
  youLabel?: string;
  className?: string;
}

const STEP = {
  1: "bg-medal-gold h-24",
  2: "bg-medal-silver h-16",
  3: "bg-medal-bronze h-11",
} as const;

/**
 * Podio de tres. El orden visual es 2.º · 1.º · 3.º, pero el orden del DOM es 1, 2, 3: un lector de
 * pantalla lee la clasificación de mayor a menor.
 */
export function Podium({ items, placeLabel, youLabel, className }: PodiumProps) {
  const top = items.slice(0, 3);
  // Orden visual en la rejilla; `order` no cambia el orden de lectura.
  const visualOrder = { 1: "order-2", 2: "order-1", 3: "order-3" } as const;

  return (
    <ol
      className={cn(
        "grid items-end gap-3",
        top.length === 1 ? "grid-cols-1" : top.length === 2 ? "grid-cols-2" : "grid-cols-3",
        className,
      )}
    >
      {top.map((item, index) => {
        const place = (index + 1) as 1 | 2 | 3;
        return (
          <li
            key={item.key}
            aria-label={`${placeLabel(place)}: ${item.name}, ${item.value}`}
            className={cn("flex min-w-0 flex-col items-center", visualOrder[place])}
          >
            {place === 1 && (
              <Crown aria-hidden="true" className="mb-1 size-5 text-medal-gold" fill="currentColor" />
            )}
            <Avatar
              name={item.name}
              size="xl"
              className={cn(item.highlight && "ring-2 ring-primary ring-offset-2 ring-offset-background")}
            />
            <p className="mt-2 max-w-full truncate font-semibold text-foreground">
              {item.name}
              {item.highlight && youLabel && (
                <span className="pl-1.5 text-sm font-normal text-muted-foreground">({youLabel})</span>
              )}
            </p>
            <p className="tabular text-lg font-semibold text-primary-active">{item.value}</p>
            {item.detail && <p className="tabular text-sm text-muted-foreground">{item.detail}</p>}
            <div
              aria-hidden="true"
              className={cn(
                "mt-3 flex w-full items-start justify-center rounded-t-lg pt-2 text-xl font-semibold text-ink shadow-xs",
                STEP[place],
              )}
            >
              {place}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
