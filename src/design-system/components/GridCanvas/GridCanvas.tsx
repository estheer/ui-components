import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/cn";

/**
 * Superficie crema con rejilla sobre la que se dibujan las escenas. Es solo el
 * lienzo: el contenido lo coloca quien la usa.
 *
 * La rejilla es decorativa (contraste 1.2:1 con el fondo). No es texto ni un
 * control, así que WCAG 1.4.11 no le aplica; está pensada como referencia
 * visual de alineación, no como información.
 *
 * `fade` difumina los bordes para que la rejilla no choque con el marco de la
 * tarjeta. `inset` deja margen para que las cajas extruidas no queden cortadas
 * (la extrusión sobresale `--iso-depth` por la derecha y por abajo).
 */
const gridCanvasVariants = cva(["relative overflow-hidden grid-canvas"], {
  variants: {
    inset: {
      none: "p-0",
      sm: "p-4",
      md: "p-8",
      lg: "p-12",
    },
    rounded: {
      true: "rounded-lg border border-border",
      false: "",
    },
    fade: {
      true: "[mask-image:radial-gradient(ellipse_at_center,black_55%,transparent_100%)]",
      false: "",
    },
  },
  defaultVariants: { inset: "md", rounded: true, fade: false },
});

export interface GridCanvasProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof gridCanvasVariants> {}

export const GridCanvas = React.forwardRef<HTMLDivElement, GridCanvasProps>(
  ({ className, inset, rounded, fade, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(gridCanvasVariants({ inset, rounded, fade }), className)}
      {...props}
    >
      {children}
    </div>
  ),
);
GridCanvas.displayName = "GridCanvas";

export { gridCanvasVariants };
