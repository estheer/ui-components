import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/cn";

/**
 * Caja plana con extrusión isométrica: cara frontal blanca y dos laterales
 * (derecha e inferior) que sugieren volumen sin proyectar toda la escena. Así
 * las etiquetas quedan rectas y un árbol o un grafo siguen siendo legibles.
 *
 * El color no se fija aquí. La caja lee tres variables CSS y, si no están
 * definidas, cae en los tokens `box-*`:
 *
 *   --iso-fill   relleno de la cara frontal
 *   --iso-edge   borde
 *   --iso-fg     color del texto
 *
 * Se resuelven primero en `--iso-f` / `--iso-e` / `--iso-t`, en lugar de dar
 * valor por defecto a `--iso-fill` aquí: si esta clase declarase `--iso-fill`,
 * competiría por orden con la clase que trae la paleta, y ganaría una u otra
 * según cómo ordene Tailwind las utilidades. Con el `var(…, fallback)` no hay
 * competencia: la sustitución ocurre al calcular el valor en el elemento.
 *
 * Los laterales se derivan del relleno con `color-mix`, así que cualquier
 * paleta queda sombreada de forma coherente. Para una paleta propia, define
 * las tres variables en una clase y pásala por `className`:
 *
 *   .tone-compare { --iso-fill: …; --iso-edge: …; --iso-fg: …; }
 *   <IsoBox className="tone-compare">7</IsoBox>
 *
 * Ojo: esa clase tiene que existir literalmente en el código. Tailwind no
 * detecta nombres construidos al vuelo (`tone-${t}`); usa un mapa de cadenas.
 *
 * La profundidad sale de `--iso-depth` (7px si no está definida).
 */
const isoBoxVariants = cva(
  [
    "relative inline-flex shrink-0 select-none items-center justify-center",
    "rounded-[4px] border text-center font-medium",
    // Resolución de la paleta, con los tokens del sistema como respaldo.
    "[--iso-f:var(--iso-fill,var(--color-box-face))]",
    "[--iso-e:var(--iso-edge,var(--color-box-edge))]",
    "[--iso-t:var(--iso-fg,var(--color-foreground))]",
    "[--iso-d:var(--iso-depth,7px)]",
    "bg-(--iso-f) text-(--iso-t) border-(--iso-e)",
    // Lateral derecho: pegado al borde derecho, inclinado hacia abajo.
    "before:absolute before:top-0 before:right-[calc(-1*var(--iso-d))] before:h-full before:w-(--iso-d)",
    "before:origin-top-left before:skew-y-[45deg]",
    "before:bg-[color-mix(in_srgb,var(--iso-f)_84%,var(--color-ink))]",
    // Lateral inferior: pegado al borde inferior, inclinado hacia la derecha.
    "after:absolute after:bottom-[calc(-1*var(--iso-d))] after:left-0 after:h-(--iso-d) after:w-full",
    "after:origin-top-left after:skew-x-[45deg]",
    "after:bg-[color-mix(in_srgb,var(--iso-f)_70%,var(--color-ink))]",
  ],
  {
    variants: {
      size: {
        sm: "h-8 min-w-8 px-1.5 text-sm",
        md: "h-11 min-w-11 px-2 text-base",
        lg: "h-14 min-w-14 px-3 text-lg",
      },
      /** Rayas diagonales violetas sobre el relleno: el elemento en foco. */
      striped: { true: "stripe-accent", false: "" },
      /** Borde discontinuo, para huecos o elementos ya retirados. */
      dashed: { true: "border-dashed", false: "" },
      /** Sin extrusión: para rejillas densas (tablas de programación dinámica). */
      flat: { true: "before:hidden after:hidden", false: "shadow-xs" },
    },
    defaultVariants: { size: "md", striped: false, dashed: false, flat: false },
  },
);

export interface IsoBoxProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof isoBoxVariants> {
  /** Etiqueta pequeña sobre la caja (un índice, un nombre de variable). */
  caption?: React.ReactNode;
  /** Etiqueta pequeña bajo la caja (un puntero, un peso). */
  footnote?: React.ReactNode;
}

export const IsoBox = React.forwardRef<HTMLDivElement, IsoBoxProps>(
  ({ className, size, striped, dashed, flat, caption, footnote, children, ...props }, ref) => {
    const box = (
      <div
        ref={ref}
        className={cn(isoBoxVariants({ size, striped, dashed, flat }), className)}
        {...props}
      >
        {/* La cara frontal va sobre los laterales, que son pseudoelementos. */}
        <span className="tabular relative z-10">{children}</span>
      </div>
    );

    if (caption === undefined && footnote === undefined) return box;

    return (
      <div className="inline-flex flex-col items-center gap-1">
        {caption !== undefined && (
          <span className="tabular text-2xs text-muted-foreground">{caption}</span>
        )}
        {box}
        {footnote !== undefined && (
          <span className="tabular text-2xs text-muted-foreground">{footnote}</span>
        )}
      </div>
    );
  },
);
IsoBox.displayName = "IsoBox";

export { isoBoxVariants };
