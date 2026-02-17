"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { createUrl } from "lib/utils";

export function BrandFilter({ brands }: { brands: { name: string; count: number }[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const activeBrands = searchParams.get("brand")?.split(",").filter(Boolean) || [];

  const toggle = (brand: string) => {
    const params = new URLSearchParams(searchParams.toString());
    let next: string[];

    if (activeBrands.includes(brand)) {
      next = activeBrands.filter((b) => b !== brand);
    } else {
      next = [...activeBrands, brand];
    }

    if (next.length > 0) {
      params.set("brand", next.join(","));
    } else {
      params.delete("brand");
    }

    router.replace(createUrl(pathname, params), { scroll: false });
  };

  if (brands.length === 0) return null;

  return (
    <div className="space-y-1.5">
      {brands.map(({ name, count }) => (
        <label
          key={name}
          className="flex cursor-pointer items-center gap-2 text-sm text-dark-600 hover:text-dark-900"
        >
          <input
            type="checkbox"
            checked={activeBrands.includes(name)}
            onChange={() => toggle(name)}
            className="h-4 w-4 rounded border-neutral-300 text-accent accent-accent focus:ring-accent"
          />
          <span className="flex-1">{name}</span>
          <span className="text-xs text-dark-400">{count}</span>
        </label>
      ))}
    </div>
  );
}
