import { ArrowDown, ArrowUp, Minus } from "lucide-react";
import { cn } from "../../lib/cn";

export interface TrendIndicatorProps {
  /**
   * Cambio de puesto: positivo = ha subido, negativo = ha bajado, 0 = igual.
   * `null` = no hay con qué comparar; no pinta nada.
   */
  delta: number | null;
  /** Texto para lector de pantalla ("Up 2 places"). La flecha y el número solos no se leen bien. */
  label: (delta: number) => string;
  /** Oculta el "igual" (guion). Útil en listas públicas, donde un guion en cada fila es ruido. */
  hideSame?: boolean;
  /** Oculta las bajadas. Útil donde ver tu descenso en público no motiva a nadie. */
  hideDown?: boolean;
  className?: string;
}

/**
 * Flecha de tendencia ▲ 2 / ▼ 1 / –. La forma de la flecha y el número dicen la dirección; el
 * color solo la refuerza (verde/rojo no se distinguen bien con daltonismo).
 */
export function TrendIndicator({ delta, label, hideSame, hideDown, className }: TrendIndicatorProps) {
  if (delta === null) return null;
  if (delta === 0 && hideSame) return null;
  if (delta < 0 && hideDown) return null;

  const Icon = delta > 0 ? ArrowUp : delta < 0 ? ArrowDown : Minus;
  return (
    <span
      className={cn(
        "tabular inline-flex items-center gap-0.5 text-sm font-medium",
        delta > 0 && "text-success-foreground",
        delta < 0 && "text-error-foreground",
        delta === 0 && "text-muted-foreground",
        className,
      )}
    >
      <Icon aria-hidden="true" className="size-3.5" />
      {delta !== 0 && <span aria-hidden="true">{Math.abs(delta)}</span>}
      <span className="sr-only">{label(delta)}</span>
    </span>
  );
}
