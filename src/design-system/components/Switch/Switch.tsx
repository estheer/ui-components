import * as React from "react";
import * as SwitchPrimitive from "@radix-ui/react-switch";
import { cn } from "../../lib/cn";

export interface SwitchProps
  extends Omit<React.ComponentPropsWithoutRef<typeof SwitchPrimitive.Root>, "children"> {
  /** Texto del label. Si se omite, pasa `aria-label`. */
  label?: string;
  /** Texto secundario bajo el label. */
  description?: string;
}

export const Switch = React.forwardRef<React.ComponentRef<typeof SwitchPrimitive.Root>, SwitchProps>(
  ({ className, label, description, id, ...props }, ref) => {
    const autoId = React.useId();
    const switchId = id ?? autoId;
    const descriptionId = `${switchId}-description`;

    const control = (
      <SwitchPrimitive.Root
        ref={ref}
        id={switchId}
        aria-describedby={description ? descriptionId : undefined}
        className={cn(
          "peer inline-flex h-5.5 w-10 shrink-0 items-center rounded-full p-0.5 transition-colors",
          "bg-input-border hover:bg-muted-foreground",
          "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/25",
          "data-[state=checked]:bg-primary data-[state=checked]:hover:bg-primary-hover",
          "disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-input-border",
          className,
        )}
        {...props}
      >
        <SwitchPrimitive.Thumb className="block size-4.5 rounded-full bg-white shadow-raised transition-transform data-[state=checked]:translate-x-4.5" />
      </SwitchPrimitive.Root>
    );

    if (!label) return control;

    return (
      <div className="flex items-start gap-3">
        {control}
        <div className="flex flex-col">
          <label
            htmlFor={switchId}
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
  },
);
Switch.displayName = "Switch";
