import * as React from "react";
import { Slot, Slottable } from "@radix-ui/react-slot";
import { ChevronRight, ChevronsUpDown } from "lucide-react";
import { cn } from "../../lib/cn";

/**
 * Menú lateral de navegación (índigo, como en las referencias). Composición:
 *
 * Sidebar
 * ├─ SidebarHeader      → SidebarWorkspace
 * ├─ SidebarContent     → SidebarGroup (label) → SidebarItem…
 * └─ SidebarFooter
 *
 * Los textos sobre el fondo índigo usan blanco con opacidad (≥ 4.5:1 sobre `indigo-mid`).
 * El foco usa un anillo blanco: el violeta `primary` no se ve sobre este fondo.
 */
export const Sidebar = React.forwardRef<HTMLElement, React.HTMLAttributes<HTMLElement>>(
  ({ className, ...props }, ref) => (
    <aside
      ref={ref}
      className={cn(
        "flex h-full w-64 shrink-0 flex-col gap-4 bg-linear-to-b from-indigo-mid to-indigo-deep p-3 text-white",
        className,
      )}
      {...props}
    />
  ),
);
Sidebar.displayName = "Sidebar";

export function SidebarHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("shrink-0", className)} {...props} />;
}

/** Zona central con scroll propio. Pon aquí uno o varios `SidebarGroup`. */
export const SidebarContent = React.forwardRef<HTMLElement, React.HTMLAttributes<HTMLElement>>(
  ({ className, "aria-label": ariaLabel = "Main", ...props }, ref) => (
    <nav
      ref={ref}
      aria-label={ariaLabel}
      className={cn(
        "flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto",
        // Solo hay scroll si la ventana es más baja que el menú; scrollbar fina y translúcida sobre el índigo.
        "[scrollbar-width:thin] [scrollbar-color:rgb(255_255_255/0.3)_transparent]",
        className,
      )}
      {...props}
    />
  ),
);
SidebarContent.displayName = "SidebarContent";

export function SidebarFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex shrink-0 flex-col gap-2", className)} {...props} />;
}

export interface SidebarWorkspaceProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  name: string;
  description?: string;
  /** Logo o avatar del espacio de trabajo. */
  logo?: React.ReactNode;
}

/** Selector del espacio de trabajo. Es un botón: úsalo como `DropdownMenuTrigger asChild`. */
export const SidebarWorkspace = React.forwardRef<HTMLButtonElement, SidebarWorkspaceProps>(
  ({ className, name, description, logo, type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(
        "flex w-full items-center gap-3 rounded-lg bg-white/10 p-2.5 text-left transition-colors",
        "hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
        className,
      )}
      {...props}
    >
      {logo && <span className="shrink-0">{logo}</span>}
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-base font-medium">{name}</span>
        {description && <span className="truncate text-xs text-white/70">{description}</span>}
      </span>
      <ChevronsUpDown aria-hidden="true" className="size-4 shrink-0 text-white/70" />
    </button>
  ),
);
SidebarWorkspace.displayName = "SidebarWorkspace";

export interface SidebarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Etiqueta de la sección ("Workspace", "Configure"). Sin ella, el grupo no se anuncia. */
  label?: string;
  /**
   * La etiqueta se vuelve un botón que pliega el grupo.
   *
   * Apagado por defecto: un menú de dos o tres secciones se lee entero de un
   * vistazo y plegarlo sólo añade clics. Se enciende cuando hay tantas
   * secciones que la lista deja de caber, que es cuando plegar ayuda.
   *
   * Requiere `label`: sin etiqueta no hay nada que pulsar.
   */
  collapsible?: boolean;
  /** Estado inicial cuando el grupo se gobierna solo. */
  defaultOpen?: boolean;
  /** Estado, si lo lleva quien lo usa. Con esto, `defaultOpen` se ignora. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function SidebarGroup({
  className,
  label,
  collapsible = false,
  defaultOpen = true,
  open,
  onOpenChange,
  children,
  ...props
}: SidebarGroupProps) {
  const labelId = React.useId();
  const listId = React.useId();

  const [uncontrolled, setUncontrolled] = React.useState(defaultOpen);
  const expanded = open ?? uncontrolled;

  const toggle = () => {
    const next = !expanded;
    if (open === undefined) setUncontrolled(next);
    onOpenChange?.(next);
  };

  const labelClass =
    "px-3 pb-1 text-2xs font-medium tracking-eyebrow text-white/70 uppercase";

  return (
    <div
      role="group"
      aria-labelledby={label ? labelId : undefined}
      className={cn("flex flex-col gap-1", className)}
      {...props}
    >
      {label &&
        (collapsible ? (
          <button
            id={labelId}
            type="button"
            onClick={toggle}
            aria-expanded={expanded}
            aria-controls={listId}
            className={cn(
              labelClass,
              "flex w-full items-center gap-1.5 rounded-md py-1 text-left transition-colors",
              "hover:bg-white/10 hover:text-white",
              "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white",
            )}
          >
            <ChevronRight
              aria-hidden="true"
              className={cn("size-3 shrink-0 transition-transform", expanded && "rotate-90")}
            />
            <span className="min-w-0 flex-1 truncate">{label}</span>
          </button>
        ) : (
          <p id={labelId} className={labelClass}>
            {label}
          </p>
        ))}

      {/* Plegado se desmonta en vez de ocultarse: así sus enlaces salen del
          orden de tabulación y un lector de pantalla no los recorre. */}
      {(!collapsible || expanded) && (
        <ul id={listId} className="flex flex-col gap-0.5">
          {children}
        </ul>
      )}
    </div>
  );
}

type BadgeTone = "neutral" | "primary" | "warning" | "plain";

const badgeTone: Record<BadgeTone, string> = {
  neutral: "bg-white/15 text-white",
  primary: "bg-primary-subtle text-primary-subtle-foreground",
  warning: "bg-warning-subtle text-warning-foreground",
  plain: "text-white/70",
};

export interface SidebarItemProps
  extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "children"> {
  /** Icono (o miniatura) antes del texto. Decorativo. */
  icon?: React.ReactNode;
  /** Página actual: `aria-current="page"` y fondo resaltado. */
  active?: boolean;
  /** Contador al final ("Approvals 6"). */
  badge?: number | string;
  /** `plain` = solo el número (ítems fijados); el resto, pill de color. */
  badgeTone?: BadgeTone;
  /** Renderiza tu propio enlace (Link del router…) con los estilos del ítem. */
  asChild?: boolean;
  children: React.ReactNode;
}

/**
 * Con `href` renderiza un enlace; sin `href`, un botón. Con `asChild`, el hijo
 * (p. ej. `<Link to="/cases">Cases</Link>`) recibe icono, contador y estilos.
 */
export const SidebarItem = React.forwardRef<HTMLElement, SidebarItemProps>(
  (
    { className, icon, active = false, badge, badgeTone: tone = "neutral", asChild = false, href, children, ...props },
    ref,
  ) => {
    const Comp: React.ElementType = asChild ? Slot : href ? "a" : "button";
    return (
      <li>
        <Comp
          ref={ref}
          href={asChild ? undefined : href}
          type={!asChild && !href ? "button" : undefined}
          aria-current={active ? "page" : undefined}
          className={cn(
            "flex h-8 w-full items-center gap-3 rounded-md px-3 text-left text-base text-white/85 transition-colors",
            "hover:bg-white/10 hover:text-white",
            "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white",
            "aria-[current=page]:bg-white/15 aria-[current=page]:font-medium aria-[current=page]:text-white",
            "[&_svg]:size-4 [&_svg]:shrink-0",
            className,
          )}
          {...props}
        >
          {icon && (
            <span aria-hidden="true" className="inline-flex shrink-0">
              {icon}
            </span>
          )}
          {asChild ? <Slottable>{children}</Slottable> : <span className="min-w-0 flex-1 truncate">{children}</span>}
          {badge !== undefined && (
            <span
              className={cn(
                "tabular ml-auto inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full text-2xs font-medium",
                tone === "plain" ? "px-0" : "px-1.5",
                badgeTone[tone],
              )}
            >
              {badge}
            </span>
          )}
        </Comp>
      </li>
    );
  },
);
SidebarItem.displayName = "SidebarItem";
