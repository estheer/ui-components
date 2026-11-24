import * as React from "react";
import * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/cn";
import { Field, getDescribedBy, getFieldIds } from "../Field";

/**
 * Selector segmentado para formularios.
 * - `segmented`: pista continua con pastilla elevada (la "Priority" de las referencias).
 * - `chips`: pills sueltas con la activa en `ink` (selección múltiple, p. ej. categorías).
 *
 * En modo `single` se comporta como un grupo de radios: siempre hay una opción activa
 * una vez elegida (no se puede deseleccionar). Para cambiar de vista usa `Tabs`.
 */
export type ToggleGroupVariant = "segmented" | "chips";

interface GroupContextValue {
  variant: ToggleGroupVariant;
  fullWidth: boolean;
}
const GroupContext = React.createContext<GroupContextValue>({ variant: "segmented", fullWidth: false });

const rootVariants = cva("", {
  variants: {
    variant: {
      segmented: "inline-flex items-center gap-1 rounded-full bg-primary-subtle p-1",
      chips: "flex flex-wrap items-center gap-2",
    },
    fullWidth: { true: "", false: "" },
  },
  compoundVariants: [{ variant: "segmented", fullWidth: true, className: "flex w-full" }],
});

type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;

type RootProps = DistributiveOmit<
  React.ComponentPropsWithoutRef<typeof ToggleGroupPrimitive.Root>,
  "aria-labelledby" | "aria-describedby" | "dir"
>;

export type ToggleGroupProps = RootProps & {
  variant?: ToggleGroupVariant;
  /** Las opciones ocupan todo el ancho a partes iguales (solo `segmented`). */
  fullWidth?: boolean;
  /** Pregunta o título del grupo. Sin label visible, pasa `aria-label`. */
  label?: string;
  helperText?: string;
  error?: string;
  required?: boolean;
};

export const ToggleGroup = React.forwardRef<
  React.ComponentRef<typeof ToggleGroupPrimitive.Root>,
  ToggleGroupProps
>((allProps, ref) => {
  const {
    className,
    variant = "segmented",
    fullWidth = false,
    label,
    helperText,
    error,
    required,
    id,
    ...rest
  } = allProps;
  const autoId = React.useId();
  const groupId = id ?? autoId;
  const { labelId } = getFieldIds(groupId);

  // En `single`, Radix permite deseleccionar (valor ""). Lo evitamos: es un selector, no un interruptor.
  const [inner, setInner] = React.useState<string | undefined>(
    rest.type === "single" ? rest.defaultValue : undefined,
  );

  const rootProps: React.ComponentPropsWithoutRef<typeof ToggleGroupPrimitive.Root> =
    rest.type === "single"
      ? (() => {
          const { defaultValue: _d, value, onValueChange, ...single } = rest;
          const current = value ?? inner ?? "";
          return {
            ...single,
            type: "single",
            value: current,
            onValueChange: (next: string) => {
              if (!next) return;
              if (value === undefined) setInner(next);
              onValueChange?.(next);
            },
          };
        })()
      : rest;

  return (
    <Field id={groupId} label={label} required={required} helperText={helperText} error={error}>
      <GroupContext.Provider value={{ variant, fullWidth }}>
        <ToggleGroupPrimitive.Root
          ref={ref}
          id={groupId}
          aria-labelledby={label ? labelId : undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={getDescribedBy(groupId, { helperText, error })}
          className={cn(
            rootVariants({ variant, fullWidth }),
            error && variant === "segmented" && "ring-2 ring-error/40",
            className,
          )}
          {...rootProps}
        />
      </GroupContext.Provider>
    </Field>
  );
});
ToggleGroup.displayName = "ToggleGroup";

const itemVariants = cva(
  [
    "inline-flex h-8 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3.5 text-sm font-medium transition-colors select-none",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
    "disabled:pointer-events-none disabled:opacity-50",
    "[&_svg]:size-3.5 [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        segmented: [
          "text-muted-foreground hover:text-foreground",
          "data-[state=on]:bg-surface data-[state=on]:text-foreground data-[state=on]:shadow-raised",
        ],
        chips: [
          "border border-border bg-surface text-foreground shadow-xs",
          "hover:border-primary hover:bg-primary-subtle",
          "data-[state=on]:border-ink data-[state=on]:bg-ink data-[state=on]:text-ink-foreground data-[state=on]:hover:bg-ink-hover",
        ],
      },
      fullWidth: { true: "flex-1", false: "" },
    },
    defaultVariants: { variant: "segmented", fullWidth: false },
  },
);

export interface ToggleGroupItemProps
  extends React.ComponentPropsWithoutRef<typeof ToggleGroupPrimitive.Item> {
  /** Icono o punto de color antes del texto. Decorativo: el texto lleva la información. */
  icon?: React.ReactNode;
}

export const ToggleGroupItem = React.forwardRef<
  React.ComponentRef<typeof ToggleGroupPrimitive.Item>,
  ToggleGroupItemProps
>(({ className, icon, children, ...props }, ref) => {
  const { variant, fullWidth } = React.useContext(GroupContext);
  return (
    <ToggleGroupPrimitive.Item
      ref={ref}
      className={cn(itemVariants({ variant, fullWidth }), className)}
      {...props}
    >
      {icon && (
        <span aria-hidden="true" className="inline-flex">
          {icon}
        </span>
      )}
      {children}
    </ToggleGroupPrimitive.Item>
  );
});
ToggleGroupItem.displayName = "ToggleGroupItem";
