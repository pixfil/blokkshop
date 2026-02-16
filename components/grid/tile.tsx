import clsx from "clsx";
import Image from "next/image";
import Label from "../label";

export function GridTileImage({
  isInteractive = true,
  active,
  label,
  hoverSrc,
  ...props
}: {
  isInteractive?: boolean;
  active?: boolean;
  hoverSrc?: string;
  label?: {
    title: string;
    amount: string;
    currencyCode: string;
    position?: "bottom" | "center";
  };
} & React.ComponentProps<typeof Image>) {
  return (
    <div
      className={clsx(
        "group flex h-full w-full items-center justify-center overflow-hidden border bg-white transition-all duration-300 hover:border-yellow-electric hover:shadow-lg",
        {
          relative: label,
          "border-2 border-yellow-electric": active,
          "border-neutral-200": !active,
        },
      )}
    >
      {props.src ? (
        <>
          <Image
            className={clsx("relative h-full w-full object-contain", {
              "transition duration-500 ease-out group-hover:scale-110":
                isInteractive && !hoverSrc,
              "transition duration-300 ease-out group-hover:opacity-0":
                hoverSrc,
            })}
            {...props}
          />
          {hoverSrc && (
            <Image
              className="absolute inset-0 h-full w-full object-contain opacity-0 transition duration-300 ease-out group-hover:opacity-100"
              src={hoverSrc}
              alt={typeof props.alt === "string" ? props.alt : ""}
              fill
              sizes={typeof props.sizes === "string" ? props.sizes : undefined}
            />
          )}
        </>
      ) : null}
      {label ? (
        <Label
          title={label.title}
          amount={label.amount}
          currencyCode={label.currencyCode}
          position={label.position}
        />
      ) : null}
    </div>
  );
}
