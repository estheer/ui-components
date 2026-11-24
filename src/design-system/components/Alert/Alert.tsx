import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { AlertTriangle, CheckCircle2, Info, Sparkles, XCircle, X } from "lucide-react";
import { cn } from "../../lib/cn";

export const alertVariants = cva("relative flex items-start gap-3 rounded-lg p-4 text-sm", {
  variants: {
    variant: {
      info: "bg-primary-subtle text-primary-subtle-foreground",
      agent: "bg-linear-to-r from-indigo-deep to-indigo-mid text-white",
      success: "bg-success-subtle text-success-foreground",
      warning: "bg-warning-subtle text-warning-foreground",
      error: "bg-error-subtle text-error-foreground",
    },
  },
  defaultVariants: { variant: "info" },
});

type AlertVariant = NonNullable<VariantProps<typeof alertVariants>["variant"]>;

const icons: Record<AlertVariant, React.ComponentType<{ className?: string }>> = {
  info: Info,
  agent: Sparkles,
  success: CheckCircle2,
  warning: AlertTriangle,
  error: XCircle,
};

export interface AlertProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title">,
    VariantProps<typeof alertVariants> {
  title?: React.ReactNode;
  /** Si se pasa, muestra un botón de cierre accesible. */
  onDismiss?: () => void;
  dismissLabel?: string;
  /** Acción opcional (p. ej. un `<Button size="sm">`). */
  action?: React.ReactNode;
}

export const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  (
    { className, variant = "info", title, children, onDismiss, dismissLabel = "Dismiss", action, ...props },
    ref,
  ) => {
    const v: AlertVariant = variant ?? "info";
    const Icon = icons[v];
    // Errores y avisos se anuncian de inmediato; el resto de forma cortés.
    const role = v === "error" || v === "warning" ? "alert" : "status";
    return (
      <div ref={ref} role={role} className={cn(alertVariants({ variant: v }), className)} {...props}>
        <Icon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          {title && <p className="text-base font-medium">{title}</p>}
          {children && <div className="text-sm opacity-90">{children}</div>}
        </div>
        {action && <div className="shrink-0 self-center">{action}</div>}
        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            aria-label={dismissLabel}
            className="-m-1 shrink-0 rounded-full p-1 opacity-80 transition-opacity hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-current"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        )}
      </div>
    );
  },
);
Alert.displayName = "Alert";
