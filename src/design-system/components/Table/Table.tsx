import * as React from "react";
import { ArrowDown, ArrowUp, ChevronsUpDown } from "lucide-react";
import { cn } from "../../lib/cn";

/**
 * Tabla compuesta. Sin lógica de datos: tú decides filas, orden y selección.
 * Se pone dentro de una `Card` (sin padding) para obtener el aspecto de las referencias.
 */
export const Table = React.forwardRef<HTMLTableElement, React.TableHTMLAttributes<HTMLTableElement>>(
  ({ className, ...props }, ref) => (
    <div className="relative w-full overflow-x-auto">
      <table
        ref={ref}
        className={cn("w-full caption-bottom border-collapse text-base", className)}
        {...props}
      />
    </div>
  ),
);
Table.displayName = "Table";

export const TableCaption = React.forwardRef<
  HTMLTableCaptionElement,
  React.HTMLAttributes<HTMLTableCaptionElement>
>(({ className, ...props }, ref) => (
  <caption
    ref={ref}
    className={cn("px-4 py-3 text-left text-xs text-muted-foreground", className)}
    {...props}
  />
));
TableCaption.displayName = "TableCaption";

export const TableHeader = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <thead ref={ref} className={cn("border-b border-border", className)} {...props} />
));
TableHeader.displayName = "TableHeader";

export const TableBody = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => <tbody ref={ref} className={className} {...props} />);
TableBody.displayName = "TableBody";

export const TableRow = React.forwardRef<
  HTMLTableRowElement,
  React.HTMLAttributes<HTMLTableRowElement> & { selected?: boolean }
>(({ className, selected, ...props }, ref) => (
  <tr
    ref={ref}
    data-state={selected ? "selected" : undefined}
    className={cn(
      "border-b border-border transition-colors last:border-b-0",
      "hover:bg-surface-muted data-[state=selected]:bg-primary-subtle",
      className,
    )}
    {...props}
  />
));
TableRow.displayName = "TableRow";

type SortDirection = "asc" | "desc" | "none";

export interface TableHeadProps extends React.ThHTMLAttributes<HTMLTableCellElement> {
  /** Convierte el encabezado en un botón de orden. Requiere `onSort`. */
  sortable?: boolean;
  /** Dirección actual. Se refleja en `aria-sort`. */
  sortDirection?: SortDirection;
  onSort?: () => void;
}

const sortIcon = { asc: ArrowUp, desc: ArrowDown, none: ChevronsUpDown } as const;

export const TableHead = React.forwardRef<HTMLTableCellElement, TableHeadProps>(
  ({ className, sortable, sortDirection = "none", onSort, children, ...props }, ref) => {
    const Icon = sortIcon[sortDirection];
    return (
      <th
        ref={ref}
        scope="col"
        aria-sort={
          sortable
            ? sortDirection === "asc"
              ? "ascending"
              : sortDirection === "desc"
                ? "descending"
                : "none"
            : undefined
        }
        className={cn(
          "h-10 px-4 text-left align-middle text-xs font-medium whitespace-nowrap text-muted-foreground",
          className,
        )}
        {...props}
      >
        {sortable ? (
          <button
            type="button"
            onClick={onSort}
            className="-mx-2 inline-flex items-center gap-1 rounded-full px-2 py-1 transition-colors hover:bg-primary-subtle hover:text-primary-subtle-foreground"
          >
            {children}
            <Icon
              aria-hidden="true"
              className={cn("size-3", sortDirection === "none" && "opacity-60")}
            />
          </button>
        ) : (
          children
        )}
      </th>
    );
  },
);
TableHead.displayName = "TableHead";

export const TableCell = React.forwardRef<
  HTMLTableCellElement,
  React.TdHTMLAttributes<HTMLTableCellElement>
>(({ className, ...props }, ref) => (
  <td ref={ref} className={cn("px-4 py-3 align-middle text-foreground", className)} {...props} />
));
TableCell.displayName = "TableCell";

export interface TableGroupRowProps extends React.HTMLAttributes<HTMLTableRowElement> {
  /** Número de columnas de la tabla. */
  colSpan: number;
}

/** Fila de agrupación a todo el ancho ("At risk · 4", "On track · 19"). */
export const TableGroupRow = React.forwardRef<HTMLTableRowElement, TableGroupRowProps>(
  ({ className, colSpan, children, ...props }, ref) => (
    <tr ref={ref} className={cn("border-b border-border bg-background", className)} {...props}>
      <th
        scope="colgroup"
        colSpan={colSpan}
        className="h-9 px-4 text-left align-middle text-sm font-medium text-foreground"
      >
        {children}
      </th>
    </tr>
  ),
);
TableGroupRow.displayName = "TableGroupRow";

/** Barra sobre la tabla: búsqueda a la izquierda, filtros o acciones a la derecha. */
export const TableToolbar = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      role="search"
      className={cn(
        "flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3 [&>:first-child:is(div)]:max-w-xs [&>:first-child:is(div)]:flex-1",
        className,
      )}
      {...props}
    />
  ),
);
TableToolbar.displayName = "TableToolbar";

export interface TableEmptyProps extends Omit<React.HTMLAttributes<HTMLTableRowElement>, "title"> {
  /** Número de columnas de la tabla. */
  colSpan: number;
  title: string;
  description?: string;
  /** Acción siguiente: un botón "Clear search", "Create work order"… */
  action?: React.ReactNode;
}

/** Fila de estado vacío. También vale para "sin resultados" tras buscar o filtrar. */
export const TableEmpty = React.forwardRef<HTMLTableRowElement, TableEmptyProps>(
  ({ className, colSpan, title, description, action, ...props }, ref) => (
    <tr ref={ref} className={className} {...props}>
      <td colSpan={colSpan} className="px-4 py-12 text-center">
        <p className="font-medium text-foreground">{title}</p>
        {description && <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>}
        {action && <div className="mt-4 flex justify-center">{action}</div>}
      </td>
    </tr>
  ),
);
TableEmpty.displayName = "TableEmpty";
