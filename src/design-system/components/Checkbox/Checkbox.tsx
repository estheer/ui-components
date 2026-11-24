import * as React from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { Check, Minus } from "lucide-react";
import { cn } from "../../lib/cn";

export interface CheckboxProps
  extends Omit<React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>, "children"> {
  /** Texto del label. Si se omite, pasa `aria-label` (p. ej. en celdas de tabla). */
  label?: string;
  /** Texto secundario bajo el label. */
  description?: string;
  /** Mensaje de error. Activa el estado inválido. */
  error?: string;
}

export const Checkbox = React.forwardRef<
  React.ComponentRef<typeof CheckboxPrimitive.Root>,
  CheckboxProps
>(({ className, label, description, error, id, ...props }, ref) => {
  const autoId = React.useId();
  const checkboxId = id ?? autoId;
  const descriptionId = `${checkboxId}-description`;
  const errorId = `${checkboxId}-error`;
  const invalid = Boolean(error);
  const describedBy = [error ? errorId : null, description ? descriptionId : null]
    .filter(Boolean)
    .join(" ");

  const box = (
    <CheckboxPrimitive.Root
      ref={ref}
      id={checkboxId}
      aria-invalid={invalid || undefined}
      aria-describedby={describedBy || undefined}
      className={cn(
        "peer mt-px grid size-4.5 shrink-0 place-items-center rounded-[6px] border bg-surface text-primary-foreground transition-colors",
        "hover:border-primary",
        "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15 focus-visible:border-primary",
        "data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:hover:bg-primary-hover",
        "data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary data-[state=indeterminate]:hover:bg-primary-hover",
        "disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:border-input-border",
        invalid ? "border-error" : "border-input-border",
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator>
        {props.checked === "indeterminate" ? (
          <Minus aria-hidden="true" strokeWidth={3} className="size-3" />
        ) : (
          <Check aria-hidden="true" strokeWidth={3} className="size-3" />
        )}
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );

  if (!label) return box;

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-start gap-2.5">
        {box}
        <div className="flex flex-col">
          <label
            htmlFor={checkboxId}
            className={cn(
              "cursor-pointer text-base text-foreground",
              props.disabled && "cursor-not-allowed opacity-60",
            )}
          >
            {label}
          </label>
          {description && (
            <p id={descriptionId} className="text-xs text-muted-foreground">
              {description}
            </p>
          )}
        </div>
      </div>
      {error && (
        <p id={errorId} role="alert" className="pl-7 text-xs text-error-foreground">
          {error}
        </p>
      )}
    </div>
  );
});
Checkbox.displayName = "Checkbox";
