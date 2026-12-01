"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function headingOffset(top: number, end = .5) {
  const progress = Math.min(1, Math.max(0, (.95 - top) / (.95 - end)));
  return `${110 * (1 - progress)}%`;
}

export default function SectionHeading({ id, className, children }: { id?: string; className?: string; children: ReactNode }) {
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const element = heading.current;
    if (!element) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    function update() {
      frame = 0;
      if (!element) return;
      const top = element.getBoundingClientRect().top / window.innerHeight;
      element.style.setProperty("--heading-offset", reducedMotion.matches ? "0%" : headingOffset(top));
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reducedMotion.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reducedMotion.removeEventListener("change", schedule);
    };
  }, []);

  return <h2 ref={heading} id={id} className={`section-display-heading recent-project-mask${className ? ` ${className}` : ""}`}><span>{children}</span></h2>;
}
