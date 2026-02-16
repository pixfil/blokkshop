import clsx from "clsx";

export default function LogoSquare({ size }: { size?: "sm" | undefined }) {
  return (
    <div
      className={clsx(
        "flex flex-none items-center justify-center rounded bg-yellow-electric font-heading font-bold text-dark-900",
        {
          "h-[40px] w-[40px] text-sm": !size,
          "h-[30px] w-[30px] text-xs": size === "sm",
        },
      )}
    >
      RS
    </div>
  );
}
