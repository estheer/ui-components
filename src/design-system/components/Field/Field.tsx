import * as React from "react";
import { cn } from "../../lib/cn";

/** Ids derivados de un id base, para enlazar label, ayuda y error con el control. */
export function getFieldIds(id: string) {
  return { labelId: `${id}-label`, helpId: `${id}-help`, errorId: `${id}-error` };
}

/** Valor para `aria-describedby`: el error tiene prioridad sobre la ayuda. */
export function getDescribedBy(id: string, { helperText, error }: FieldMessages) {
  const { helpId, errorId } = getFieldIds(id);
  return error ? errorId : helperText ? helpId : undefined;
}

interface FieldMessages {
  /** Texto de ayuda bajo el campo. Se oculta si hay `error`. */
  helperText?: string | undefined;
  /** Mensaje de error. Activa el estado inválido. */
  error?: string | undefined;
}

export interface FieldProps extends FieldMessages {
  /** Id base del campo. El control debe usar este mismo id (o `labelFor`). */
  id: string;
  label?: string | undefined;
  required?: boolean | undefined;
  /**
   * Id del control al que apunta el `<label>`. Si se omite, la etiqueta es un `<span>`
   * (para grupos como RadioGroup, que se enlazan con `aria-labelledby`).
   */
  labelFor?: string | undefined;
  className?: string | undefined;
  children: React.ReactNode;
}

export function Field({
  id,
  label,
  required,
  helperText,
  error,
  labelFor,
  className,
  children,
}: FieldProps) {
  const { labelId, helpId, errorId } = getFieldIds(id);
  const labelClass = "text-sm font-medium text-foreground";
  const asterisk = required && (
    <span aria-hidden="true" className="ml-0.5 text-error-foreground">
      *
    </span>
  );

  return (
    <div className={cn("flex w-full flex-col gap-1.5", className)}>
      {label &&
        (labelFor ? (
          <label id={labelId} htmlFor={labelFor} className={labelClass}>
            {label}
            {asterisk}
          </label>
        ) : (
          <span id={labelId} className={labelClass}>
            {label}
            {asterisk}
          </span>
        ))}
      {children}
      {error ? (
        <p id={errorId} role="alert" className="text-xs text-error-foreground">
          {error}
        </p>
      ) : helperText ? (
        <p id={helpId} className="text-xs text-muted-foreground">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
