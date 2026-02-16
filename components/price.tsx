import clsx from "clsx";

const Price = ({
  amount,
  className,
  currencyCode = "EUR",
  currencyCodeClassName,
  suffix,
}: {
  amount: string;
  className?: string;
  currencyCode: string;
  currencyCodeClassName?: string;
  suffix?: string;
} & React.ComponentProps<"p">) => (
  <p suppressHydrationWarning={true} className={className}>
    {`${new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: currencyCode,
      currencyDisplay: "narrowSymbol",
    }).format(parseFloat(amount))}`}
    <span
      className={clsx("ml-1 inline", currencyCodeClassName)}
    >{`${currencyCode}`}</span>
    {suffix ? <span className="ml-1 text-xs">{suffix}</span> : null}
  </p>
);

export default Price;
