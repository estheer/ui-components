import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Search, X } from "lucide-react";
import { cn } from "../../lib/cn";

const searchVariants = cva(
  [
    "block w-full rounded-full border border-input-border bg-surface pl-9 text-base text-foreground",
    "placeholder:text-placeholder transition-[border-color,box-shadow]",
    "hover:border-primary",
    "focus-visible:border-primary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15",
    "disabled:cursor-not-allowed disabled:bg-surface-muted disabled:opacity-60 disabled:hover:border-input-border",
    // Oculta el botón de borrar nativo de WebKit: usamos el nuestro.
    "[&::-webkit-search-cancel-button]:appearance-none",
  ],
  {
    variants: {
      size: { sm: "h-9", md: "h-10" },
    },
    defaultVariants: { size: "md" },
  },
);

export interface SearchInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "type">,
    VariantProps<typeof searchVariants> {
  /** Se llama con el texto actual al escribir y al borrar. */
  onValueChange?: (value: string) => void;
  /** Etiqueta del botón de borrar. */
  clearLabel?: string;
}

/**
 * Búsqueda con icono y botón de borrar. Pasa `aria-label` (por defecto "Search"):
 * no lleva label visible. `Escape` también borra.
 */
export const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(
  (
    {
      className,
      size,
      value,
      defaultValue,
      onValueChange,
      onChange,
      onKeyDown,
      clearLabel = "Clear search",
      placeholder = "Search",
      "aria-label": ariaLabel = "Search",
      ...props
    },
    ref,
  ) => {
    const inputRef = React.useRef<HTMLInputElement>(null);
    React.useImperativeHandle(ref, () => inputRef.current as HTMLInputElement);

    const [inner, setInner] = React.useState(String(defaultValue ?? ""));
    const controlled = value !== undefined;
    const current = controlled ? String(value) : inner;

    const update = (next: string) => {
      if (!controlled) setInner(next);
      onValueChange?.(next);
    };

    const clear = () => {
      update("");
      inputRef.current?.focus();
    };

    return (
      <div className="relative w-full">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
        />
        <input
          ref={inputRef}
          type="search"
          value={current}
          placeholder={placeholder}
          aria-label={ariaLabel}
          onChange={(event) => {
            update(event.target.value);
            onChange?.(event);
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape" && current) {
              event.preventDefault();
              clear();
            }
            onKeyDown?.(event);
          }}
          className={cn(searchVariants({ size }), current ? "pr-10" : "pr-4", className)}
          {...props}
        />
        {current && !props.disabled && (
          <button
            type="button"
            aria-label={clearLabel}
            onClick={clear}
            className="absolute top-1/2 right-2 grid size-6 -translate-y-1/2 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-primary-subtle hover:text-primary-subtle-foreground focus-visible:outline-2 focus-visible:outline-primary"
          >
            <X aria-hidden="true" className="size-3.5" />
          </button>
        )}
      </div>
    );
  },
);
SearchInput.displayName = "SearchInput";
