import clsx from "clsx";

export default function LogoIcon({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      aria-label={`${process.env.SITE_NAME} logo`}
      {...props}
      className={clsx("font-heading text-lg font-bold tracking-tight", className)}
    >
      RIGGING
      <span className="text-yellow-electric">SHOP</span>
    </span>
  );
}
