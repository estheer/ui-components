import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "../../lib/cn";
import { ELLIPSIS, getPageRange } from "./getPageRange";

const controlClass = [
  "inline-flex size-8 items-center justify-center rounded-full text-sm font-medium transition-colors select-none",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
  "disabled:pointer-events-none disabled:opacity-50",
];

export interface PaginationProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange"> {
  /** Página actual, empezando en 1. */
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  /** Páginas vecinas visibles a cada lado de la actual. */
  siblingCount?: number;
  /** `compact`: solo anterior/siguiente y "Page 2 of 12" (móvil o espacios estrechos). */
  variant?: "full" | "compact";
  disabled?: boolean;
}

export function Pagination({
  className,
  page,
  pageCount,
  onPageChange,
  siblingCount = 1,
  variant = "full",
  disabled = false,
  "aria-label": ariaLabel = "Pagination",
  ...props
}: PaginationProps) {
  const current = Math.min(Math.max(page, 1), Math.max(pageCount, 1));
  const go = (next: number) => {
    if (!disabled && next >= 1 && next <= pageCount && next !== current) onPageChange(next);
  };

  const arrow = (direction: "prev" | "next") => {
    const isPrev = direction === "prev";
    const Icon = isPrev ? ChevronLeft : ChevronRight;
    return (
      <button
        type="button"
        aria-label={isPrev ? "Previous page" : "Next page"}
        disabled={disabled || (isPrev ? current <= 1 : current >= pageCount)}
        onClick={() => go(isPrev ? current - 1 : current + 1)}
        className={cn(controlClass, "text-foreground hover:bg-primary-subtle active:bg-primary-subtle-hover")}
      >
        <Icon aria-hidden="true" className="size-4" />
      </button>
    );
  };

  return (
    <nav aria-label={ariaLabel} className={cn("flex items-center gap-1", className)} {...props}>
      {arrow("prev")}
      {variant === "compact" ? (
        <span className="tabular px-2 text-sm text-muted-foreground" aria-live="polite">
          Page {current} of {pageCount}
        </span>
      ) : (
        <ul className="flex items-center gap-1">
          {getPageRange(current, pageCount, siblingCount).map((item, index) =>
            item === ELLIPSIS ? (
              <li key={`ellipsis-${index}`} aria-hidden="true" className="grid size-8 place-items-center text-muted-foreground">
                …
              </li>
            ) : (
              <li key={item}>
                <button
                  type="button"
                  disabled={disabled}
                  aria-label={`Page ${item}`}
                  aria-current={item === current ? "page" : undefined}
                  onClick={() => go(item)}
                  className={cn(
                    controlClass,
                    "tabular",
                    item === current
                      ? "bg-ink text-ink-foreground"
                      : "text-foreground hover:bg-primary-subtle active:bg-primary-subtle-hover",
                  )}
                >
                  {item}
                </button>
              </li>
            ),
          )}
        </ul>
      )}
      {arrow("next")}
    </nav>
  );
}
