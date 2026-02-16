"use client";

import { useRef, useCallback, useEffect, useState } from "react";

export function useDragScroll<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Track drag state in refs to avoid stale closures
  const isDown = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);
  const hasMoved = useRef(false);

  const onMouseDown = useCallback((e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    isDown.current = true;
    hasMoved.current = false;
    startX.current = e.pageX - el.offsetLeft;
    scrollLeft.current = el.scrollLeft;
    setIsDragging(false);
  }, []);

  const onMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDown.current) return;
    const el = ref.current;
    if (!el) return;
    e.preventDefault();
    const x = e.pageX - el.offsetLeft;
    const walk = (x - startX.current) * 1.5;
    if (Math.abs(walk) > 3) {
      hasMoved.current = true;
      setIsDragging(true);
    }
    el.scrollLeft = scrollLeft.current - walk;
  }, []);

  const onMouseUpOrLeave = useCallback(() => {
    isDown.current = false;
    // Small delay so click events on children are suppressed during drag
    if (hasMoved.current) {
      setTimeout(() => setIsDragging(false), 50);
    } else {
      setIsDragging(false);
    }
  }, []);

  // Block click on links while dragging
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    function blockClick(e: MouseEvent) {
      if (hasMoved.current) {
        e.preventDefault();
        e.stopPropagation();
        hasMoved.current = false;
      }
    }
    el.addEventListener("click", blockClick, true);
    return () => el.removeEventListener("click", blockClick, true);
  }, []);

  const handlers = {
    onMouseDown,
    onMouseMove,
    onMouseUp: onMouseUpOrLeave,
    onMouseLeave: onMouseUpOrLeave,
  };

  return { ref, isDragging, handlers };
}
