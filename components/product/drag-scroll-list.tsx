"use client";

import { useDragScroll } from "lib/hooks/use-drag-scroll";

export function DragScrollList({ children }: { children: React.ReactNode }) {
  const { ref, handlers } = useDragScroll<HTMLUListElement>();

  return (
    <ul
      ref={ref}
      {...handlers}
      className="flex w-full cursor-grab gap-4 overflow-x-auto pt-1"
      style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
    >
      {children}
    </ul>
  );
}
