"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Follows the reader through the story. The chapter crossing the middle of the screen becomes the
 * active one, and the stage shows everything up to that chapter (styles in app/globals.css).
 * It only sets data attributes, so the story itself stays server-rendered.
 */
export function StoryController({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const chapters = [...root.querySelectorAll<HTMLElement>("[data-chapter]")];
    const seen = new Set<number>();
    const apply = (active: number) => {
      chapters.forEach((el, i) => {
        el.dataset.on = String(i === active);
        el.dataset.done = String(i <= active);
        root.toggleAttribute(`data-s${i}`, i <= active);
      });
    };
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const i = Number((e.target as HTMLElement).dataset.chapter);
          if (e.isIntersecting) seen.add(i);
          else seen.delete(i);
        }
        if (seen.size) apply(Math.max(...seen));
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    chapters.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={className} data-s0="">
      {children}
    </div>
  );
}
