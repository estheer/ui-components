import * as React from "react";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import { X } from "lucide-react";
import { cn } from "../../lib/cn";

export const Popover = PopoverPrimitive.Root;
export const PopoverTrigger = PopoverPrimitive.Trigger;
export const PopoverAnchor = PopoverPrimitive.Anchor;
export const PopoverClose = PopoverPrimitive.Close;

export interface PopoverContentProps
  extends React.ComponentPropsWithoutRef<typeof PopoverPrimitive.Content> {
  /** Añade un botón de cerrar en la esquina. Útil si el contenido no tiene otra salida clara. */
  showClose?: boolean;
}

/**
 * Panel flotante anclado a un disparador, con contenido propio (texto, formulario, ayuda).
 * Tiene `role="dialog"`: pasa siempre `aria-label` o `aria-labelledby`.
 * Para una lista de acciones usa `DropdownMenu`; para texto de una línea, `Tooltip`.
 */
export const PopoverContent = React.forwardRef<
  React.ComponentRef<typeof PopoverPrimitive.Content>,
  PopoverContentProps
>(
  (
    { className, sideOffset = 8, align = "center", collisionPadding = 8, showClose = false, children, ...props },
    ref,
  ) => (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        ref={ref}
        sideOffset={sideOffset}
        align={align}
        collisionPadding={collisionPadding}
        className={cn(
          "relative z-50 w-72 max-w-[calc(100vw-1rem)] rounded-lg border border-border bg-surface p-4 text-base text-foreground shadow-pop",
          className,
        )}
        {...props}
      >
        {children}
        {showClose && (
          <PopoverPrimitive.Close
            aria-label="Close"
            className="absolute top-3 right-3 grid size-7 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-primary-subtle hover:text-primary-subtle-foreground focus-visible:outline-2 focus-visible:outline-primary"
          >
            <X aria-hidden="true" className="size-4" />
          </PopoverPrimitive.Close>
        )}
      </PopoverPrimitive.Content>
    </PopoverPrimitive.Portal>
  ),
);
PopoverContent.displayName = "PopoverContent";

export function PopoverTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={cn("text-base font-medium text-foreground", className)} {...props} />;
}

export function PopoverDescription({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn("text-sm text-muted-foreground", className)} {...props} />;
}

export function PopoverFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mt-4 flex items-center justify-end gap-2", className)} {...props} />;
}
