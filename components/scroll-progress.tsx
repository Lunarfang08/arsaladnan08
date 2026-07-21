"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

export function ScrollProgress() {
  const rootRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (prefersReducedMotion() || !barRef.current) return;
    gsap.set(barRef.current, { scaleX: 0, transformOrigin: "left center" });
    gsap.to(barRef.current, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: { trigger: document.documentElement, start: "top top", end: "bottom bottom", scrub: 0.2 },
    });
  }, { scope: rootRef });

  return (
    <div ref={rootRef} className="pointer-events-none fixed inset-x-0 top-0 z-50" aria-hidden="true">
      <div className="h-px bg-white/[0.08]"><div ref={barRef} className="h-full bg-gradient-to-r from-cyan-300 via-violet-400 to-cyan-200 shadow-[0_0_16px_rgba(103,232,249,0.8)]" /></div>
    </div>
  );
}
