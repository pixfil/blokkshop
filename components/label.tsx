import clsx from "clsx";
import Price from "./price";

const Label = ({
  title,
  amount,
  currencyCode,
  position = "bottom",
}: {
  title: string;
  amount: string;
  currencyCode: string;
  position?: "bottom" | "center";
}) => {
  return (
    <div
      className={clsx(
        "absolute bottom-0 left-0 flex w-full px-4 pb-4 @container/label",
        {
          "lg:px-20 lg:pb-[35%]": position === "center",
        },
      )}
    >
      <div className="flex w-full items-center justify-between gap-2 bg-white/90 px-3 py-2.5 text-xs font-semibold text-dark-900 backdrop-blur-md">
        <h3 className="line-clamp-2 grow leading-tight tracking-tight">
          {title}
        </h3>
        <Price
          className="flex-none bg-yellow-electric px-2.5 py-1 text-xs font-bold text-dark-900"
          amount={amount}
          currencyCode={currencyCode}
          currencyCodeClassName="hidden @[275px]/label:inline"
        />
      </div>
    </div>
  );
};

export default Label;
