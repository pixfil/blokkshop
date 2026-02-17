"use client";

import clsx from "clsx";
import { getColorHex } from "lib/constants/color-map";
import { ProductOption, ProductVariant } from "lib/shopify/types";
import { useRouter, useSearchParams } from "next/navigation";

const OPTION_NAME_FR: Record<string, string> = {
  Color: "Couleur",
  Colour: "Couleur",
  Size: "Taille",
  Material: "Matériau",
  Length: "Longueur",
  Weight: "Poids",
  Style: "Style",
  Title: "Titre",
};

const COLOR_OPTION_NAMES = new Set(["color", "colour", "couleur"]);

type Combination = {
  id: string;
  availableForSale: boolean;
  [key: string]: string | boolean;
};

export function VariantSelector({
  options,
  variants,
}: {
  options: ProductOption[];
  variants: ProductVariant[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const hasNoOptionsOrJustOneOption =
    !options.length ||
    (options.length === 1 && options[0]?.values.length === 1);

  if (hasNoOptionsOrJustOneOption) {
    return null;
  }

  const combinations: Combination[] = variants.map((variant) => ({
    id: variant.id,
    availableForSale: variant.availableForSale,
    ...variant.selectedOptions.reduce(
      (accumulator, option) => ({
        ...accumulator,
        [option.name.toLowerCase()]: option.value,
      }),
      {},
    ),
  }));

  const updateOption = (name: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set(name, value);
    router.replace(`?${params.toString()}`, { scroll: false });
  };

  return options.map((option) => {
    const optionNameLowerCase = option.name.toLowerCase();
    const isColorOption = COLOR_OPTION_NAMES.has(optionNameLowerCase);

    return (
      <form key={option.id}>
        <dl className="mb-8">
          <dt className="mb-4 text-sm uppercase tracking-wide">
            {OPTION_NAME_FR[option.name] || option.name}
          </dt>
          <dd className="flex flex-wrap gap-3">
            {option.values.map((value) => {
              const optionParams: Record<string, string> = {};
              searchParams.forEach((v, k) => (optionParams[k] = v));
              optionParams[optionNameLowerCase] = value;

              const filtered = Object.entries(optionParams).filter(
                ([key, value]) =>
                  options.find(
                    (option) =>
                      option.name.toLowerCase() === key &&
                      option.values.includes(value),
                  ),
              );
              const isAvailableForSale = combinations.find((combination) =>
                filtered.every(
                  ([key, value]) =>
                    combination[key] === value && combination.availableForSale,
                ),
              );

              const isActive = searchParams.get(optionNameLowerCase) === value;
              const colorHex = isColorOption ? getColorHex(value) : undefined;

              // Render color swatch
              if (colorHex) {
                return (
                  <button
                    formAction={() => updateOption(optionNameLowerCase, value)}
                    key={value}
                    aria-disabled={!isAvailableForSale}
                    disabled={!isAvailableForSale}
                    title={`${OPTION_NAME_FR[option.name] || option.name} : ${value}${!isAvailableForSale ? " (Rupture de stock)" : ""}`}
                    className={clsx(
                      "relative h-8 w-8 cursor-pointer rounded-full border-2 transition duration-200",
                      {
                        "ring-2 ring-yellow-electric ring-offset-2": isActive,
                        "border-neutral-300 hover:ring-2 hover:ring-yellow-electric/50 hover:ring-offset-1":
                          !isActive && isAvailableForSale,
                        "cursor-not-allowed opacity-40": !isAvailableForSale,
                      },
                    )}
                    style={{ backgroundColor: colorHex }}
                  >
                    <span className="sr-only">{value}</span>
                    {!isAvailableForSale && (
                      <span className="absolute inset-0 flex items-center justify-center">
                        <span className="block h-px w-full rotate-45 bg-neutral-500" />
                      </span>
                    )}
                  </button>
                );
              }

              // Render text button (default)
              return (
                <button
                  formAction={() => updateOption(optionNameLowerCase, value)}
                  key={value}
                  aria-disabled={!isAvailableForSale}
                  disabled={!isAvailableForSale}
                  title={`${option.name} ${value}${!isAvailableForSale ? " (Rupture de stock)" : ""}`}
                  className={clsx(
                    "flex min-w-[48px] cursor-pointer items-center justify-center rounded border px-2 py-1 text-sm",
                    {
                      "cursor-default border-yellow-electric bg-yellow-electric font-bold text-dark-900":
                        isActive,
                      "bg-neutral-100 ring-1 ring-transparent transition duration-300 ease-in-out hover:ring-yellow-electric":
                        !isActive && isAvailableForSale,
                      "relative z-10 cursor-not-allowed overflow-hidden bg-neutral-100 text-neutral-500 ring-1 ring-neutral-300 before:absolute before:inset-x-0 before:-z-10 before:h-px before:-rotate-45 before:bg-neutral-300 before:transition-transform":
                        !isAvailableForSale,
                    },
                  )}
                >
                  {value}
                </button>
              );
            })}
          </dd>
        </dl>
      </form>
    );
  });
}
