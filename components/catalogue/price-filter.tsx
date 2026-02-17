"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { createUrl } from "lib/utils";

function formatPrice(value: number): string {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export function PriceFilter({
  min,
  max,
}: {
  min: number;
  max: number;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const paramMin = searchParams.get("priceMin");
  const paramMax = searchParams.get("priceMax");

  const [localMin, setLocalMin] = useState(paramMin ? Number(paramMin) : min);
  const [localMax, setLocalMax] = useState(paramMax ? Number(paramMax) : max);

  // Sync with URL params when they change externally
  useEffect(() => {
    setLocalMin(paramMin ? Number(paramMin) : min);
    setLocalMax(paramMax ? Number(paramMax) : max);
  }, [paramMin, paramMax, min, max]);

  const apply = useCallback(() => {
    const params = new URLSearchParams(searchParams.toString());

    if (localMin > min) {
      params.set("priceMin", String(localMin));
    } else {
      params.delete("priceMin");
    }

    if (localMax < max) {
      params.set("priceMax", String(localMax));
    } else {
      params.delete("priceMax");
    }

    router.replace(createUrl(pathname, params), { scroll: false });
  }, [localMin, localMax, min, max, pathname, searchParams, router]);

  if (min === max) return null;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs text-dark-500">
        <span>{formatPrice(localMin)}</span>
        <span>{formatPrice(localMax)}</span>
      </div>

      {/* Min slider */}
      <div className="relative">
        <input
          type="range"
          min={min}
          max={max}
          step={1}
          value={localMin}
          onChange={(e) => {
            const v = Number(e.target.value);
            if (v <= localMax) setLocalMin(v);
          }}
          onMouseUp={apply}
          onTouchEnd={apply}
          className="price-slider pointer-events-none absolute z-10 w-full appearance-none bg-transparent"
        />
        <input
          type="range"
          min={min}
          max={max}
          step={1}
          value={localMax}
          onChange={(e) => {
            const v = Number(e.target.value);
            if (v >= localMin) setLocalMax(v);
          }}
          onMouseUp={apply}
          onTouchEnd={apply}
          className="price-slider pointer-events-none relative z-20 w-full appearance-none bg-transparent"
        />

        {/* Track background */}
        <div className="pointer-events-none absolute top-1/2 h-1 w-full -translate-y-1/2 rounded bg-dark-200">
          <div
            className="absolute h-full rounded bg-accent"
            style={{
              left: `${((localMin - min) / (max - min)) * 100}%`,
              right: `${100 - ((localMax - min) / (max - min)) * 100}%`,
            }}
          />
        </div>
      </div>

      <style jsx>{`
        .price-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          pointer-events: all;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: #95C43F;
          border: 2px solid white;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
          cursor: pointer;
        }
        .price-slider::-moz-range-thumb {
          pointer-events: all;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: #95C43F;
          border: 2px solid white;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
          cursor: pointer;
        }
      `}</style>
    </div>
  );
}
