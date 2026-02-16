"use client";

import { useSearchParams } from "next/navigation";
import { Fragment } from "react";
import { useFilterTransition } from "components/catalogue/filter-transition-context";

// Ensure children are re-rendered when the search query changes
export default function ChildrenWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const searchParams = useSearchParams();
  const { isPending } = useFilterTransition();

  return (
    <div className={isPending ? "opacity-50 transition-opacity duration-200" : "transition-opacity duration-200"}>
      <Fragment key={searchParams.get("q")}>{children}</Fragment>
    </div>
  );
}
