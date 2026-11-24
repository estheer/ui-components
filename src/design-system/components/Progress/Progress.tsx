import * as React from "react";
import * as ProgressPrimitive from "@radix-ui/react-progress";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/cn";

const trackVariants = cva("relative w-full overflow-hidden rounded-full bg-primary-subtle", {
  variants: {
    size: { sm: "h-1", md: "h-1.5", lg: "h-2.5" },
  },
  defaultVariants: { size: "md" },
});

const indicatorVariants = cva("h-full rounded-full transition-transform duration-300", {
  variants: {
    variant: {
      primary: "bg-primary",
      success: "bg-success",
      warning: "bg-warning",
      error: "bg-error",
    },
  },
  defaultVariants: { variant: "primary" },
});

export type ProgressProps = Omit<
  React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root>,
  "value" | "aria-label" | "aria-labelledby" | "children"
> &
  VariantProps<typeof trackVariants> &
  VariantProps<typeof indicatorVariants> & {
    /** Texto visible sobre la barra. Obligatorio si no pasas `aria-label`. */
    label?: string;
    /** Nombre accesible cuando no hay `label` visible. Todo `Progress` necesita uno de los dos. */
    "aria-label"?: string;
    /** Valor actual. `null` o ausente = indeterminado (animación; no sabemos cuánto falta). */
    value?: number | null;
    max?: number;
    /** Texto visible a la derecha ("2h left", "62%"). Es lo que transmite el estado, no el color. */
    valueLabel?: string;
  };

/**
 * Barra de progreso. El color refuerza el estado (`error` = SLA vencido…) pero nunca lo
 * transmite solo: acompáñalo de `valueLabel`.
 */
export const Progress = React.forwardRef<
  React.ComponentRef<typeof ProgressPrimitive.Root>,
  ProgressProps
>(
  (
    { className, label, valueLabel, value, max = 100, size, variant, id, ...props },
    ref,
  ) => {
    const autoId = React.useId();
    const progressId = id ?? autoId;
    const labelId = `${progressId}-label`;
    const indeterminate = value === null || value === undefined;
    const percent = indeterminate ? 0 : Math.min(100, Math.max(0, (value / max) * 100));

    return (
      <div className={cn("flex w-full flex-col gap-1.5", className)}>
        {(label || valueLabel) && (
          <div className="flex items-baseline justify-between gap-3 text-sm">
            {label ? (
              <span id={labelId} className="font-medium text-foreground">
                {label}
              </span>
            ) : (
              <span />
            )}
            {valueLabel && <span className="tabular text-muted-foreground">{valueLabel}</span>}
          </div>
        )}
        <ProgressPrimitive.Root
          ref={ref}
          id={progressId}
          value={indeterminate ? null : value}
          max={max}
          aria-labelledby={label ? labelId : undefined}
          className={trackVariants({ size })}
          {...props}
        >
          <ProgressPrimitive.Indicator
            className={cn(
              indicatorVariants({ variant }),
              indeterminate && "w-2/5 animate-progress-indeterminate motion-reduce:animate-none",
            )}
            style={indeterminate ? undefined : { transform: `translateX(-${100 - percent}%)` }}
          />
        </ProgressPrimitive.Root>
      </div>
    );
  },
);
Progress.displayName = "Progress";
