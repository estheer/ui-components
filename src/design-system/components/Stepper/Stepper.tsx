import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "../../lib/cn";

export interface StepperStep {
  /** Título del paso; se pinta centrado bajo la bola y es el nombre accesible. */
  label: string;
}

export interface StepperProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Los pasos, en orden. El número de la bola es la posición (1…n). */
  steps: StepperStep[];
  /** Paso actual, empezando en 1. */
  current: number;
  /** Si lo pasas, las bolas son clicables para saltar de paso. */
  onStepChange?: (step: number) => void;
  /** Mover el paso actual con las flechas ← / → del teclado. Requiere `onStepChange`. */
  keyboardNavigation?: boolean;
}

/** Ancho mínimo de cada columna de paso; por debajo de él la hilera desborda y scrollea. */
const STEP_MIN_WIDTH = "min-w-[6.5rem]";

/**
 * Hilera de bolas numeradas unidas por una línea de progreso, con el título de cada
 * paso centrado debajo. La actual lleva halo; las hechas van rellenas y las futuras
 * huecas. Con `onStepChange` las bolas navegan; con `keyboardNavigation`, también las
 * flechas del teclado. Si los pasos no caben, aparecen botones ‹ › para recorrerlos.
 */
export function Stepper({
  className,
  steps,
  current,
  onStepChange,
  keyboardNavigation = false,
  "aria-label": ariaLabel = "Steps",
  ...props
}: StepperProps) {
  const total = steps.length;
  const cur = Math.min(Math.max(current, 1), Math.max(total, 1));
  const interactive = typeof onStepChange === "function";

  const scrollRef = React.useRef<HTMLDivElement>(null);
  const dotRefs = React.useRef<(HTMLElement | null)[]>([]);
  const [edges, setEdges] = React.useState({ scrollable: false, left: false, right: false });

  const updateEdges = React.useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setEdges({ scrollable: max > 1, left: el.scrollLeft > 1, right: el.scrollLeft < max - 1 });
  }, []);

  // Recalcular overflow en montaje, al redimensionar y cuando cambian los pasos.
  React.useLayoutEffect(() => {
    updateEdges();
    const el = scrollRef.current;
    if (!el) return;
    const ro = new ResizeObserver(updateEdges);
    ro.observe(el);
    return () => ro.disconnect();
  }, [updateEdges, total]);

  // Llevar la bola activa a la vista al cambiar de paso.
  React.useEffect(() => {
    dotRefs.current[cur - 1]?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [cur]);

  // Navegación con las flechas del teclado (ignorada si escribes en un campo).
  React.useEffect(() => {
    if (!keyboardNavigation || !interactive) return;
    function onKey(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      if (e.key === "ArrowRight" && cur < total) onStepChange!(cur + 1);
      else if (e.key === "ArrowLeft" && cur > 1) onStepChange!(cur - 1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [keyboardNavigation, interactive, cur, total, onStepChange]);

  const scrollByDir = (dir: -1 | 1) => {
    const el = scrollRef.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: "smooth" });
  };

  const edgeBtn =
    "flex size-8 shrink-0 items-center justify-center self-start rounded-full border border-border bg-surface text-muted-foreground transition-colors hover:border-primary hover:text-foreground disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

  return (
    <div className={cn("flex items-start gap-2", className)} {...props}>
      {edges.scrollable && (
        <button
          type="button"
          aria-label="Pasos anteriores"
          disabled={!edges.left}
          onClick={() => scrollByDir(-1)}
          className={edgeBtn}
        >
          <ChevronLeft aria-hidden className="size-4" />
        </button>
      )}

      <div
        ref={scrollRef}
        onScroll={updateEdges}
        aria-label={ariaLabel}
        className="flex min-w-0 flex-1 overflow-x-auto scroll-smooth pt-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {steps.map((s, i) => {
          const n = i + 1;
          const active = n === cur;
          const done = n < cur;

          const dotClass = cn(
            "tabular relative z-10 flex size-7 shrink-0 items-center justify-center rounded-full text-sm font-medium transition-all duration-200",
            active
              ? "bg-primary text-primary-foreground ring-4 ring-primary-subtle"
              : done
                ? "bg-primary text-primary-foreground"
                : "border-2 border-border bg-surface text-muted-foreground",
            interactive && "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
            interactive && !active && (done ? "hover:scale-110" : "hover:border-primary"),
          );

          return (
            <div key={n} className={cn("flex shrink-0 grow basis-0 flex-col items-center", STEP_MIN_WIDTH)}>
              <div className="relative flex w-full items-center justify-center">
                {i > 0 && (
                  <span
                    aria-hidden
                    className={cn(
                      "absolute top-1/2 left-0 h-0.5 w-1/2 -translate-y-1/2 rounded-full transition-colors duration-300",
                      n <= cur ? "bg-primary" : "bg-border",
                    )}
                  />
                )}
                {i < total - 1 && (
                  <span
                    aria-hidden
                    className={cn(
                      "absolute top-1/2 right-0 h-0.5 w-1/2 -translate-y-1/2 rounded-full transition-colors duration-300",
                      n < cur ? "bg-primary" : "bg-border",
                    )}
                  />
                )}
                {interactive ? (
                  <button
                    ref={(el) => {
                      dotRefs.current[i] = el;
                    }}
                    type="button"
                    onClick={() => onStepChange!(n)}
                    title={s.label}
                    aria-label={s.label}
                    aria-current={active ? "step" : undefined}
                    className={dotClass}
                  >
                    {n}
                  </button>
                ) : (
                  <span
                    ref={(el) => {
                      dotRefs.current[i] = el;
                    }}
                    title={s.label}
                    aria-current={active ? "step" : undefined}
                    className={cn(dotClass, "cursor-default")}
                  >
                    {n}
                  </span>
                )}
              </div>
              <span
                className={cn(
                  "mt-2 line-clamp-2 px-1.5 text-center text-xs leading-snug transition-colors",
                  active ? "font-medium text-foreground" : "text-muted-foreground",
                )}
              >
                {s.label}
              </span>
            </div>
          );
        })}
      </div>

      {edges.scrollable && (
        <button
          type="button"
          aria-label="Pasos siguientes"
          disabled={!edges.right}
          onClick={() => scrollByDir(1)}
          className={edgeBtn}
        >
          <ChevronRight aria-hidden className="size-4" />
        </button>
      )}
    </div>
  );
}
