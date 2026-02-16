import clsx from "clsx";

type ButtonVariant = "primary" | "secondary" | "outline";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-yellow-electric text-dark-900 hover:bg-yellow-hover font-semibold",
  secondary: "bg-dark-900 text-white hover:bg-dark-800 font-semibold",
  outline:
    "border-2 border-dark-900 text-dark-900 hover:bg-dark-900 hover:text-white font-semibold",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2.5 text-sm",
  lg: "px-6 py-3 text-base",
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(
        "inline-flex items-center justify-center rounded transition-colors",
        variantClasses[variant],
        sizeClasses[size],
        props.disabled && "cursor-not-allowed opacity-60",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
