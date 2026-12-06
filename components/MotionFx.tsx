"use client";

import { useEffect } from "react";

/**
 * Site-wide motion layer: a cursor glow that follows the pointer, a light spotlight inside cards
 * marked `.fx-card`, and a gentle 3D tilt on cards marked `.fx-tilt`. Scroll effects are pure CSS
 * (scroll-driven animations in globals.css), so this file only handles the pointer.
 * Off on touch screens and when the visitor asks for reduced motion.
 */
export function MotionFx() {
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || calm.matches) return;

    const root = document.documentElement;
    root.dataset.fx = "on";
    let frame = 0;
    let x = 0;
    let y = 0;
    let target: Element | null = null;
    let active: HTMLElement | null = null;

    const reset = (el: HTMLElement) => {
      el.style.removeProperty("--rx");
      el.style.removeProperty("--ry");
      el.removeAttribute("data-fx-hover");
    };

    const paint = () => {
      frame = 0;
      root.style.setProperty("--mx", `${x}px`);
      root.style.setProperty("--my", `${y}px`);

      const card = target instanceof Element ? (target.closest(".fx-card") as HTMLElement | null) : null;
      if (active && active !== card) reset(active);
      active = card;
      if (!card) return;

      const r = card.getBoundingClientRect();
      const px = (x - r.left) / r.width;
      const py = (y - r.top) / r.height;
      card.dataset.fxHover = "";
      card.style.setProperty("--px", `${(px * 100).toFixed(1)}%`);
      card.style.setProperty("--py", `${(py * 100).toFixed(1)}%`);
      if (card.classList.contains("fx-tilt")) {
        card.style.setProperty("--rx", `${((0.5 - py) * 7).toFixed(2)}deg`);
        card.style.setProperty("--ry", `${((px - 0.5) * 9).toFixed(2)}deg`);
      }
    };

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      target = e.target as Element;
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const onLeave = () => {
      if (active) reset(active);
      active = null;
      root.style.setProperty("--mx", "-999px");
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      if (frame) cancelAnimationFrame(frame);
      delete root.dataset.fx;
    };
  }, []);

  return (
    <>
      <div aria-hidden className="fx-progress" />
      <div aria-hidden className="fx-cursor" />
      <div aria-hidden className="fx-grain" />
    </>
  );
}
