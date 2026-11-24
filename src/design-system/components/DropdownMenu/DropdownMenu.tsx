import * as React from "react";
import * as MenuPrimitive from "@radix-ui/react-dropdown-menu";
import { Check } from "lucide-react";
import { cn } from "../../lib/cn";

export const DropdownMenu = MenuPrimitive.Root;
export const DropdownMenuTrigger = MenuPrimitive.Trigger;
export const DropdownMenuGroup = MenuPrimitive.Group;
export const DropdownMenuRadioGroup = MenuPrimitive.RadioGroup;

export const DropdownMenuContent = React.forwardRef<
  React.ComponentRef<typeof MenuPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof MenuPrimitive.Content>
>(({ className, sideOffset = 6, align = "start", collisionPadding = 8, ...props }, ref) => (
  <MenuPrimitive.Portal>
    <MenuPrimitive.Content
      ref={ref}
      sideOffset={sideOffset}
      align={align}
      collisionPadding={collisionPadding}
      className={cn(
        "z-50 max-h-(--radix-dropdown-menu-content-available-height) min-w-48 overflow-y-auto rounded-md border border-border bg-surface p-1.5 text-foreground shadow-pop",
        className,
      )}
      {...props}
    />
  </MenuPrimitive.Portal>
));
DropdownMenuContent.displayName = "DropdownMenuContent";

const itemBase = [
  "relative flex min-h-9 cursor-pointer select-none items-center gap-2.5 rounded-sm py-2 pr-3 text-base outline-none",
  "data-[highlighted]:bg-primary-subtle data-[highlighted]:text-primary-subtle-foreground",
  "data-[disabled]:pointer-events-none data-[disabled]:text-placeholder",
  "[&_svg]:size-4 [&_svg]:shrink-0",
];

export interface DropdownMenuItemProps
  extends React.ComponentPropsWithoutRef<typeof MenuPrimitive.Item> {
  /** Icono antes del texto. Decorativo. */
  icon?: React.ReactNode;
  /** Acción destructiva ("Delete draft"): texto en rojo. */
  destructive?: boolean;
}

export const DropdownMenuItem = React.forwardRef<
  React.ComponentRef<typeof MenuPrimitive.Item>,
  DropdownMenuItemProps
>(({ className, icon, destructive = false, children, ...props }, ref) => (
  <MenuPrimitive.Item
    ref={ref}
    className={cn(
      itemBase,
      "pl-3",
      destructive &&
        "text-error-foreground data-[highlighted]:bg-error-subtle data-[highlighted]:text-error-foreground",
      className,
    )}
    {...props}
  >
    {icon && (
      <span aria-hidden="true" className="inline-flex">
        {icon}
      </span>
    )}
    {children}
  </MenuPrimitive.Item>
));
DropdownMenuItem.displayName = "DropdownMenuItem";

export const DropdownMenuCheckboxItem = React.forwardRef<
  React.ComponentRef<typeof MenuPrimitive.CheckboxItem>,
  React.ComponentPropsWithoutRef<typeof MenuPrimitive.CheckboxItem>
>(({ className, children, ...props }, ref) => (
  <MenuPrimitive.CheckboxItem ref={ref} className={cn(itemBase, "pl-9", className)} {...props}>
    <span className="absolute left-3 inline-flex">
      <MenuPrimitive.ItemIndicator>
        <Check aria-hidden="true" className="text-primary" />
      </MenuPrimitive.ItemIndicator>
    </span>
    {children}
  </MenuPrimitive.CheckboxItem>
));
DropdownMenuCheckboxItem.displayName = "DropdownMenuCheckboxItem";

export const DropdownMenuRadioItem = React.forwardRef<
  React.ComponentRef<typeof MenuPrimitive.RadioItem>,
  React.ComponentPropsWithoutRef<typeof MenuPrimitive.RadioItem>
>(({ className, children, ...props }, ref) => (
  <MenuPrimitive.RadioItem
    ref={ref}
    className={cn(itemBase, "pl-9 data-[state=checked]:font-medium", className)}
    {...props}
  >
    <span className="absolute left-3 inline-flex">
      <MenuPrimitive.ItemIndicator>
        <span aria-hidden="true" className="block size-2 rounded-full bg-primary" />
      </MenuPrimitive.ItemIndicator>
    </span>
    {children}
  </MenuPrimitive.RadioItem>
));
DropdownMenuRadioItem.displayName = "DropdownMenuRadioItem";

export const DropdownMenuLabel = React.forwardRef<
  React.ComponentRef<typeof MenuPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof MenuPrimitive.Label>
>(({ className, ...props }, ref) => (
  <MenuPrimitive.Label
    ref={ref}
    className={cn(
      "px-3 pt-2 pb-1 text-2xs font-medium tracking-eyebrow text-muted-foreground uppercase",
      className,
    )}
    {...props}
  />
));
DropdownMenuLabel.displayName = "DropdownMenuLabel";

export const DropdownMenuSeparator = React.forwardRef<
  React.ComponentRef<typeof MenuPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof MenuPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <MenuPrimitive.Separator ref={ref} className={cn("-mx-1.5 my-1.5 h-px bg-border", className)} {...props} />
));
DropdownMenuSeparator.displayName = "DropdownMenuSeparator";
