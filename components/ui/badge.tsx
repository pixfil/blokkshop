import clsx from "clsx";

type BadgeVariant = "default" | "success" | "warning" | "danger" | "yellow";

const variantClasses: Record<BadgeVariant, string> = {
  default: "bg-dark-200 text-dark-900",
  success: "bg-emerald-100 text-emerald-800",
  warning: "bg-amber-100 text-amber-800",
  danger: "bg-red-100 text-red-800",
  yellow: "bg-yellow-electric text-dark-900",
};

export function Badge({
  variant = "default",
  className,
  children,
}: {
  variant?: BadgeVariant;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold",
        variantClasses[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
