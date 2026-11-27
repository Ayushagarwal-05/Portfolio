"use client";

import { useEffect, useRef } from "react";

/** Desktop precision dot cursor matching the reference portfolio feel. */
export function CustomCursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!finePointer.matches) return;

    const el = ref.current;
    if (!el) return;

    let rafId = 0;
    let x = -100;
    let y = -100;
    let visible = false;

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!visible) {
        visible = true;
        el.classList.add("on");
        document.body.classList.add("custom-cursor-active");
      }

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest("a, button, [role='button'], input, textarea, .portrait__card");
      el.classList.toggle("big", Boolean(interactive));

      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          el.style.left = `${x}px`;
          el.style.top = `${y}px`;
          rafId = 0;
        });
      }
    };

    const onLeave = () => {
      visible = false;
      el.classList.remove("on");
      document.body.classList.remove("custom-cursor-active");
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.body.classList.remove("custom-cursor-active");
    };
  }, []);

  return <div id="cursor" ref={ref} aria-hidden="true" />;
}
