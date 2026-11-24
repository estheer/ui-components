import * as React from "react";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import { cn } from "../../lib/cn";
import { Field, getDescribedBy, getFieldIds } from "../Field";

export interface RadioGroupProps
  extends Omit<
    React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Root>,
    "aria-labelledby" | "aria-describedby"
  > {
  /** Pregunta o título del grupo. */
  label?: string;
  helperText?: string;
  error?: string;
}

export const RadioGroup = React.forwardRef<
  React.ComponentRef<typeof RadioGroupPrimitive.Root>,
  RadioGroupProps
>(({ className, label, helperText, error, id, required, orientation, ...props }, ref) => {
  const autoId = React.useId();
  const groupId = id ?? autoId;
  const { labelId } = getFieldIds(groupId);

  return (
    <Field id={groupId} label={label} required={required} helperText={helperText} error={error}>
      <RadioGroupPrimitive.Root
        ref={ref}
        id={groupId}
        required={required}
        orientation={orientation}
        aria-labelledby={label ? labelId : undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={getDescribedBy(groupId, { helperText, error })}
        className={cn(
          "flex gap-3",
          orientation === "horizontal" ? "flex-row flex-wrap gap-x-6" : "flex-col",
          className,
        )}
        {...props}
      />
    </Field>
  );
});
RadioGroup.displayName = "RadioGroup";

export interface RadioGroupItemProps
  extends Omit<React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item>, "children"> {
  label: string;
  description?: string;
}

export const RadioGroupItem = React.forwardRef<
  React.ComponentRef<typeof RadioGroupPrimitive.Item>,
  RadioGroupItemProps
>(({ className, label, description, id, ...props }, ref) => {
  const autoId = React.useId();
  const itemId = id ?? autoId;
  const descriptionId = `${itemId}-description`;

  return (
    <div className="flex items-start gap-2.5">
      <RadioGroupPrimitive.Item
        ref={ref}
        id={itemId}
        aria-describedby={description ? descriptionId : undefined}
        className={cn(
          "mt-px grid size-4.5 shrink-0 place-items-center rounded-full border border-input-border bg-surface transition-colors",
          "hover:border-primary",
          "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15 focus-visible:border-primary",
          "data-[state=checked]:border-primary",
          "disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:border-input-border",
          className,
        )}
        {...props}
      >
        <RadioGroupPrimitive.Indicator className="size-2.5 rounded-full bg-primary" />
      </RadioGroupPrimitive.Item>
      <div className="flex flex-col">
        <label
          htmlFor={itemId}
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
  );
});
RadioGroupItem.displayName = "RadioGroupItem";
