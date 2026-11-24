import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/cn";
import { Field, getDescribedBy } from "../Field";

const inputVariants = cva(
  [
    "block w-full rounded-md border bg-surface px-3 text-base text-foreground",
    "placeholder:text-placeholder transition-[border-color,box-shadow]",
    "hover:border-primary",
    "focus-visible:border-primary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15",
    "disabled:cursor-not-allowed disabled:bg-surface-muted disabled:opacity-60 disabled:hover:border-input-border",
  ],
  {
    variants: {
      invalid: {
        false: "border-input-border",
        true: "border-error hover:border-error focus-visible:border-error focus-visible:ring-error/15",
      },
      size: {
        md: "h-10",
        lg: "h-11",
      },
    },
    defaultVariants: { invalid: false, size: "md" },
  },
);

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">,
    Omit<VariantProps<typeof inputVariants>, "invalid"> {
  label?: string;
  /** Texto de ayuda bajo el campo. Se oculta si hay `error`. */
  helperText?: string;
  /** Mensaje de error. Activa el estado inválido. */
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, helperText, error, size, id, required, ...props }, ref) => {
    const autoId = React.useId();
    const inputId = id ?? autoId;
    const invalid = Boolean(error);

    return (
      <Field
        id={inputId}
        labelFor={inputId}
        label={label}
        required={required}
        helperText={helperText}
        error={error}
      >
        <input
          ref={ref}
          id={inputId}
          required={required}
          aria-invalid={invalid || undefined}
          aria-describedby={getDescribedBy(inputId, { helperText, error })}
          className={cn(inputVariants({ invalid, size }), className)}
          {...props}
        />
      </Field>
    );
  },
);
Input.displayName = "Input";
