import * as React from "react";
import * as SelectPrimitive from "@radix-ui/react-select";
import { cva, type VariantProps } from "class-variance-authority";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "../../lib/cn";
import { Field, getDescribedBy } from "../Field";

const triggerVariants = cva(
  [
    "flex w-full items-center justify-between gap-2 rounded-md border bg-surface px-3 text-left text-base text-foreground",
    "transition-[border-color,box-shadow] hover:border-primary",
    "focus-visible:border-primary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15",
    "data-[state=open]:border-primary data-[state=open]:ring-4 data-[state=open]:ring-primary/15",
    "data-[placeholder]:text-placeholder",
    "disabled:cursor-not-allowed disabled:bg-surface-muted disabled:opacity-60 disabled:hover:border-input-border",
  ],
  {
    variants: {
      invalid: {
        false: "border-input-border",
        true: "border-error hover:border-error focus-visible:border-error focus-visible:ring-error/15 data-[state=open]:border-error data-[state=open]:ring-error/15",
      },
      size: { md: "h-10", lg: "h-11" },
    },
    defaultVariants: { invalid: false, size: "md" },
  },
);

export interface SelectOption {
  value: string;
  label: string;
  /** Icono o avatar opcional antes del texto. También se muestra en el campo cerrado. */
  icon?: React.ReactNode;
  disabled?: boolean;
}

export interface SelectProps extends Omit<VariantProps<typeof triggerVariants>, "invalid"> {
  options: SelectOption[];
  label?: string;
  helperText?: string;
  error?: string;
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  name?: string;
  id?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  "aria-label"?: string;
}

export const Select = React.forwardRef<HTMLButtonElement, SelectProps>(
  (
    {
      options,
      label,
      helperText,
      error,
      placeholder = "Select an option",
      size,
      id,
      required,
      disabled,
      className,
      "aria-label": ariaLabel,
      ...rootProps
    },
    ref,
  ) => {
    const autoId = React.useId();
    const selectId = id ?? autoId;
    const invalid = Boolean(error);

    return (
      <Field
        id={selectId}
        labelFor={selectId}
        label={label}
        required={required}
        helperText={helperText}
        error={error}
      >
        <SelectPrimitive.Root required={required} disabled={disabled} {...rootProps}>
          <SelectPrimitive.Trigger
            ref={ref}
            id={selectId}
            aria-label={ariaLabel}
            aria-invalid={invalid || undefined}
            aria-describedby={getDescribedBy(selectId, { helperText, error })}
            className={cn(triggerVariants({ invalid, size }), className)}
          >
            <span className="flex min-w-0 items-center gap-2 truncate">
              <SelectPrimitive.Value placeholder={placeholder} />
            </span>
            <SelectPrimitive.Icon asChild>
              <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
            </SelectPrimitive.Icon>
          </SelectPrimitive.Trigger>

          <SelectPrimitive.Portal>
            <SelectPrimitive.Content
              position="popper"
              sideOffset={6}
              className="z-50 max-h-72 w-(--radix-select-trigger-width) min-w-40 overflow-hidden rounded-md border border-border bg-surface text-foreground shadow-pop"
            >
              <SelectPrimitive.Viewport className="p-1.5">
                {options.map((option) => (
                  <SelectPrimitive.Item
                    key={option.value}
                    value={option.value}
                    disabled={option.disabled}
                    className={cn(
                      "relative flex min-h-9 cursor-pointer select-none items-center rounded-sm py-2 pr-9 pl-3 text-base outline-none",
                      "data-[highlighted]:bg-primary-subtle data-[highlighted]:text-primary-subtle-foreground",
                      "data-[state=checked]:font-medium",
                      "data-[disabled]:cursor-not-allowed data-[disabled]:text-placeholder",
                    )}
                  >
                    <SelectPrimitive.ItemText>
                      <span className="flex items-center gap-2">
                        {option.icon}
                        {option.label}
                      </span>
                    </SelectPrimitive.ItemText>
                    <SelectPrimitive.ItemIndicator className="absolute right-3 inline-flex">
                      <Check aria-hidden="true" className="size-4 text-primary" />
                    </SelectPrimitive.ItemIndicator>
                  </SelectPrimitive.Item>
                ))}
              </SelectPrimitive.Viewport>
            </SelectPrimitive.Content>
          </SelectPrimitive.Portal>
        </SelectPrimitive.Root>
      </Field>
    );
  },
);
Select.displayName = "Select";
