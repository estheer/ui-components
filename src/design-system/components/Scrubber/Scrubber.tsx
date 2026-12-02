import * as React from "react";
import * as SliderPrimitive from "@radix-ui/react-slider";
import { cn } from "../../lib/cn";

export interface ScrubberProps
  extends Omit<React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>, "value" | "onValueChange" | "max" | "min" | "step"> {
  /** Paso actual, empezando en 0. */
  value: number;
  /** Número total de pasos. El máximo del control es `count - 1`. */
  count: number;
  onValueChange: (value: number) => void;
  /**
   * Índices que merecen una marca en la pista: los pasos en los que la
   * estructura cambia, frente a los que solo la miran. Dan una lectura rápida
   * de dónde "pasa algo" en un recorrido largo.
   */
  ticks?: readonly number[];
  /** Texto a la izquierda del contador. */
  label?: string;
  /** Oculta el contador "12 / 148". */
  hideCounter?: boolean;
}

/**
 * Pista para recorrer una traza paso a paso.
 *
 * Es un slider de Radix, no un `input[type=range]` a mano, por el teclado y la
 * ARIA: flechas, Inicio/Fin, RePág/AvPág y `aria-valuetext` salen ya resueltos.
 *
 * A diferencia de `Stepper`, que es un asistente de pasos con nombre, aquí los
 * pasos son cientos y anónimos: lo que importa es la posición relativa y poder
 * saltar a cualquier punto.
 */
export const Scrubber = React.forwardRef<
  React.ComponentRef<typeof SliderPrimitive.Root>,
  ScrubberProps
>(({ className, value, count, onValueChange, ticks, label, hideCounter = false, ...props }, ref) => {
  const max = Math.max(0, count - 1);
  const current = Math.min(Math.max(value, 0), max);

  return (
    <div className={cn("flex items-center gap-3", className)}>
      {label && <span className="shrink-0 text-sm text-muted-foreground">{label}</span>}

      <SliderPrimitive.Root
        ref={ref}
        min={0}
        max={max}
        step={1}
        value={[current]}
        onValueChange={([v]) => onValueChange(v ?? 0)}
        aria-label={props["aria-label"] ?? "Step"}
        aria-valuetext={`Step ${current + 1} of ${count}`}
        className="relative flex h-5 min-w-0 flex-1 touch-none items-center select-none"
        {...props}
      >
        <SliderPrimitive.Track className="relative h-1.5 w-full grow overflow-hidden rounded-full bg-primary-subtle">
          <SliderPrimitive.Range className="absolute h-full rounded-full bg-primary" />
        </SliderPrimitive.Track>

        {/* Decorativas: la información que llevan ya está en el texto del paso. */}
        {ticks?.map((t) => (
          <span
            key={t}
            aria-hidden="true"
            style={{ left: `${max === 0 ? 0 : (t / max) * 100}%` }}
            className="pointer-events-none absolute top-1/2 h-2.5 w-px -translate-x-1/2 -translate-y-1/2 bg-primary-active/45"
          />
        ))}

        <SliderPrimitive.Thumb
          className={cn(
            "block size-4 rounded-full border-2 border-primary bg-surface shadow-raised transition-transform",
            "hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
          )}
        />
      </SliderPrimitive.Root>

      {!hideCounter && (
        <span className="tabular shrink-0 text-sm text-muted-foreground">
          {count === 0 ? "0 / 0" : `${current + 1} / ${count}`}
        </span>
      )}
    </div>
  );
});
Scrubber.displayName = "Scrubber";
