"use client";

import { useRef, useCallback, useEffect } from "react";

const FRICTION = 0.92;
const MIN_VELOCITY = 0.5;

export function useDragScroll<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T>(null);

  const isDown = useRef(false);
  const startX = useRef(0);
  const scrollLeftStart = useRef(0);
  const hasMoved = useRef(false);
  const lastX = useRef(0);
  const lastTime = useRef(0);
  const velocity = useRef(0);
  const rafId = useRef<number | null>(null);

  const savedScrollBehavior = useRef("");
  const savedScrollSnap = useRef("");

  const cancelMomentum = useCallback(() => {
    if (rafId.current !== null) {
      cancelAnimationFrame(rafId.current);
      rafId.current = null;
    }
  }, []);

  const restoreStyles = useCallback((el: HTMLElement) => {
    el.style.scrollBehavior = savedScrollBehavior.current;
    el.style.scrollSnapType = savedScrollSnap.current;
  }, []);

  const startMomentum = useCallback(() => {
    const el = ref.current;
    if (!el) return;

    const tick = () => {
      velocity.current *= FRICTION;
      if (Math.abs(velocity.current) < MIN_VELOCITY) {
        restoreStyles(el);
        el.classList.remove("is-dragging");
        rafId.current = null;
        return;
      }
      el.scrollLeft -= velocity.current;
      rafId.current = requestAnimationFrame(tick);
    };

    rafId.current = requestAnimationFrame(tick);
  }, [restoreStyles]);

  const onPointerDown = useCallback(
    (e: React.PointerEvent) => {
      // Only handle mouse/pen — let touch use native scroll (smoother)
      if (e.pointerType === "touch") return;

      const el = ref.current;
      if (!el) return;

      // Capture all pointer events on this element
      el.setPointerCapture(e.pointerId);
      cancelMomentum();

      isDown.current = true;
      hasMoved.current = false;
      startX.current = e.clientX;
      scrollLeftStart.current = el.scrollLeft;
      lastX.current = e.clientX;
      lastTime.current = Date.now();
      velocity.current = 0;

      savedScrollBehavior.current = el.style.scrollBehavior;
      savedScrollSnap.current = el.style.scrollSnapType;
      el.style.scrollBehavior = "auto";
      el.style.scrollSnapType = "none";
    },
    [cancelMomentum],
  );

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    if (!isDown.current) return;
    e.preventDefault();

    const el = ref.current;
    if (!el) return;

    const now = Date.now();
    const walk = e.clientX - startX.current;

    if (Math.abs(walk) > 3 && !hasMoved.current) {
      hasMoved.current = true;
      el.classList.add("is-dragging");
    }

    const dt = now - lastTime.current;
    if (dt > 0) {
      velocity.current = ((e.clientX - lastX.current) / dt) * 16;
    }
    lastX.current = e.clientX;
    lastTime.current = now;

    el.scrollLeft = scrollLeftStart.current - walk;
  }, []);

  const onPointerUp = useCallback(() => {
    if (!isDown.current) return;
    isDown.current = false;

    const el = ref.current;
    if (!el) return;

    if (hasMoved.current && Math.abs(velocity.current) > MIN_VELOCITY) {
      startMomentum();
    } else {
      restoreStyles(el);
      if (hasMoved.current) {
        setTimeout(() => el.classList.remove("is-dragging"), 50);
      }
    }
  }, [startMomentum, restoreStyles]);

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
    return () => {
      el.removeEventListener("click", blockClick, true);
      cancelMomentum();
    };
  }, [cancelMomentum]);

  const handlers = {
    onPointerDown,
    onPointerMove,
    onPointerUp,
  };

  return { ref, handlers };
}
