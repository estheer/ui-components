import * as React from "react";
import * as AvatarPrimitive from "@radix-ui/react-avatar";
import { cva, type VariantProps } from "class-variance-authority";
import { Sparkles } from "lucide-react";
import { cn } from "../../lib/cn";

const avatarVariants = cva(
  "relative inline-flex shrink-0 select-none items-center justify-center overflow-hidden rounded-full font-medium",
  {
    variants: {
      size: {
        xs: "size-5 text-2xs [&_svg]:size-2.5",
        sm: "size-6 text-2xs [&_svg]:size-3",
        md: "size-8 text-xs [&_svg]:size-4",
        lg: "size-10 text-sm [&_svg]:size-5",
        xl: "size-14 text-lg [&_svg]:size-7",
      },
      variant: {
        person: "bg-primary-subtle text-primary-subtle-foreground",
        agent: "bg-linear-to-br from-indigo-deep to-primary text-white",
      },
    },
    defaultVariants: { size: "md", variant: "person" },
  },
);

type AvatarSize = NonNullable<VariantProps<typeof avatarVariants>["size"]>;

const SizeContext = React.createContext<AvatarSize | undefined>(undefined);

/** "Amara Okafor" → "AO"; "Daniel" → "D". */
export function getInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const first = words[0]?.[0] ?? "";
  const last = words.length > 1 ? (words[words.length - 1]?.[0] ?? "") : "";
  return (first + last).toUpperCase();
}

export interface AvatarProps
  extends Omit<React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Root>, "children">,
    VariantProps<typeof avatarVariants> {
  /** Nombre de la persona o agente. Obligatorio: es el nombre accesible y la fuente de las iniciales. */
  name: string;
  /** URL de la foto. Si falta o no carga, se muestran las iniciales. */
  src?: string;
}

/**
 * `person` muestra foto o iniciales. `agent` muestra siempre el icono ✦ (identidad del agente de IA).
 */
export const Avatar = React.forwardRef<React.ComponentRef<typeof AvatarPrimitive.Root>, AvatarProps>(
  ({ className, name, src, size, variant, ...props }, ref) => {
    const groupSize = React.useContext(SizeContext);
    const resolvedSize = size ?? groupSize;
    const isAgent = variant === "agent";

    return (
      <AvatarPrimitive.Root
        ref={ref}
        role="img"
        aria-label={name}
        className={cn(avatarVariants({ size: resolvedSize, variant }), className)}
        {...props}
      >
        {!isAgent && src && (
          <AvatarPrimitive.Image src={src} alt="" className="size-full object-cover" />
        )}
        <AvatarPrimitive.Fallback delayMs={isAgent || !src ? 0 : 300} aria-hidden="true">
          {isAgent ? <Sparkles /> : getInitials(name)}
        </AvatarPrimitive.Fallback>
      </AvatarPrimitive.Root>
    );
  },
);
Avatar.displayName = "Avatar";

export interface AvatarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: AvatarSize;
  /** Máximo de avatares visibles; el resto se resume en "+N". */
  max?: number;
  children: React.ReactNode;
}

/** Pila de avatares solapados ("4 agents running"). Los hijos deben ser `Avatar`. */
export function AvatarGroup({ className, size = "md", max, children, ...props }: AvatarGroupProps) {
  const items = React.Children.toArray(children);
  const visible = max !== undefined && items.length > max ? items.slice(0, max) : items;
  const hidden = items.length - visible.length;

  return (
    <SizeContext.Provider value={size}>
      <div role="group" className={cn("flex items-center -space-x-2", className)} {...props}>
        {visible.map((child, index) => (
          <span key={index} className="inline-flex rounded-full ring-2 ring-surface">
            {child}
          </span>
        ))}
        {hidden > 0 && (
          <span
            role="img"
            aria-label={`${hidden} more`}
            className={cn(
              avatarVariants({ size, variant: "person" }),
              "tabular bg-surface-muted text-muted-foreground ring-2 ring-surface",
            )}
          >
            +{hidden}
          </span>
        )}
      </div>
    </SizeContext.Provider>
  );
}
