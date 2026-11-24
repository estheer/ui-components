import * as React from "react";
import { cn } from "../../lib/cn";
import { Field, getDescribedBy, getFieldIds } from "../Field";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  /** Texto de ayuda bajo el campo. Se oculta si hay `error`. */
  helperText?: string;
  /** Mensaje de error. Activa el estado inválido. */
  error?: string;
  /** Muestra el contador "0 / 500". Requiere `maxLength`. */
  showCount?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      className,
      label,
      helperText,
      error,
      showCount = false,
      id,
      required,
      maxLength,
      value,
      defaultValue,
      onChange,
      ...props
    },
    ref,
  ) => {
    const autoId = React.useId();
    const textareaId = id ?? autoId;
    const invalid = Boolean(error);
    const [uncontrolledLength, setUncontrolledLength] = React.useState(
      String(defaultValue ?? "").length,
    );
    const length = value !== undefined ? String(value).length : uncontrolledLength;
    const counterId = `${getFieldIds(textareaId).helpId}-count`;
    const describedBy =
      [getDescribedBy(textareaId, { helperText, error }), showCount && maxLength ? counterId : null]
        .filter(Boolean)
        .join(" ") || undefined;

    return (
      <Field
        id={textareaId}
        labelFor={textareaId}
        label={label}
        required={required}
        helperText={helperText}
        error={error}
      >
        <textarea
          ref={ref}
          id={textareaId}
          required={required}
          maxLength={maxLength}
          value={value}
          defaultValue={defaultValue}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          onChange={(event) => {
            setUncontrolledLength(event.target.value.length);
            onChange?.(event);
          }}
          className={cn(
            "block min-h-24 w-full resize-y rounded-md border bg-surface px-3 py-2.5 text-base text-foreground",
            "placeholder:text-placeholder transition-[border-color,box-shadow]",
            "hover:border-primary",
            "focus-visible:border-primary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15",
            "disabled:cursor-not-allowed disabled:resize-none disabled:bg-surface-muted disabled:opacity-60 disabled:hover:border-input-border",
            invalid
              ? "border-error hover:border-error focus-visible:border-error focus-visible:ring-error/15"
              : "border-input-border",
            className,
          )}
          {...props}
        />
        {showCount && maxLength ? (
          <p id={counterId} className="tabular self-end text-xs text-muted-foreground">
            {length} / {maxLength}
          </p>
        ) : null}
      </Field>
    );
  },
);
Textarea.displayName = "Textarea";
