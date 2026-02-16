import { ShoppingBagIcon } from "@heroicons/react/24/outline";
import clsx from "clsx";

export default function OpenCart({
  className,
  quantity,
  isSolid = true,
}: {
  className?: string;
  quantity?: number;
  isSolid?: boolean;
}) {
  return (
    <div
      className={clsx(
        "relative flex h-11 w-11 items-center justify-center transition-colors hover:text-yellow-electric",
        isSolid ? "text-dark-900" : "text-white",
      )}
    >
      <ShoppingBagIcon
        className={clsx("h-5 transition-all ease-in-out", className)}
      />

      {quantity ? (
        <div className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center bg-yellow-electric text-[10px] font-bold text-dark-900">
          {quantity}
        </div>
      ) : null}
    </div>
  );
}
