import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/cn";

/**
 * Dos presentaciones del mismo patrón:
 * - `chips`: pills sueltas con la activa en `ink` (filtros de lista, como "Open 23").
 * - `segmented`: pista continua con pastilla blanca elevada (cambio de vista).
 */
export type TabsVariant = "chips" | "segmented";

const VariantContext = React.createContext<TabsVariant>("chips");

export const Tabs = TabsPrimitive.Root;

const listVariants = cva("", {
  variants: {
    variant: {
      chips: "flex flex-wrap items-center gap-2",
      segmented: "flex w-full items-center gap-1 rounded-full bg-primary-subtle p-1",
    },
  },
});

export interface TabsListProps extends React.ComponentPropsWithoutRef<typeof TabsPrimitive.List> {
  variant?: TabsVariant;
}

export const TabsList = React.forwardRef<
  React.ComponentRef<typeof TabsPrimitive.List>,
  TabsListProps
>(({ className, variant = "chips", ...props }, ref) => (
  <VariantContext.Provider value={variant}>
    <TabsPrimitive.List ref={ref} className={cn(listVariants({ variant }), className)} {...props} />
  </VariantContext.Provider>
));
TabsList.displayName = "TabsList";

const triggerVariants = cva(
  [
    "group inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full text-sm font-medium transition-colors select-none",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
    "disabled:pointer-events-none disabled:opacity-50",
    "[&_svg]:size-3.5 [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        chips: [
          "h-8 border border-border bg-surface px-3.5 text-foreground shadow-xs",
          "hover:border-primary hover:bg-primary-subtle",
          "data-[state=active]:border-ink data-[state=active]:bg-ink data-[state=active]:text-ink-foreground data-[state=active]:hover:bg-ink-hover",
        ],
        segmented: [
          "h-8 flex-1 px-3 text-muted-foreground",
          "hover:text-foreground",
          "data-[state=active]:bg-surface data-[state=active]:text-foreground data-[state=active]:shadow-raised",
        ],
      },
    },
  },
);

export interface TabsTriggerProps
  extends React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger> {
  /** Contador al final ("Open 23"). */
  count?: number;
  /** Icono o punto de color antes del texto. Decorativo: no lleva información por sí solo. */
  icon?: React.ReactNode;
}

export const TabsTrigger = React.forwardRef<
  React.ComponentRef<typeof TabsPrimitive.Trigger>,
  TabsTriggerProps
>(({ className, count, icon, children, ...props }, ref) => {
  const variant = React.useContext(VariantContext);
  return (
    <TabsPrimitive.Trigger
      ref={ref}
      className={cn(triggerVariants({ variant }), className)}
      {...props}
    >
      {icon && <span aria-hidden="true" className="inline-flex">{icon}</span>}
      {children}
      {count !== undefined && (
        <span
          className={cn(
            "tabular text-xs font-normal",
            variant === "chips"
              ? "text-muted-foreground group-data-[state=active]:text-ink-foreground/80"
              : "text-muted-foreground",
          )}
        >
          {count}
        </span>
      )}
    </TabsPrimitive.Trigger>
  );
});
TabsTrigger.displayName = "TabsTrigger";

export const TabsContent = React.forwardRef<
  React.ComponentRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn(
      "mt-4 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
      className,
    )}
    {...props}
  />
));
TabsContent.displayName = "TabsContent";
