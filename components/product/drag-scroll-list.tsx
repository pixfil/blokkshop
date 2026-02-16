"use client";

import clsx from "clsx";
import { useDragScroll } from "lib/hooks/use-drag-scroll";

export function DragScrollList({ children }: { children: React.ReactNode }) {
  const { ref, isDragging, handlers } = useDragScroll<HTMLUListElement>();

  return (
    <ul
      ref={ref}
      {...handlers}
      className={clsx(
        "flex w-full gap-4 overflow-x-auto pt-1",
        isDragging ? "cursor-grabbing [&_a]:pointer-events-none" : "cursor-grab",
      )}
      style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
    >
      {children}
    </ul>
  );
}
