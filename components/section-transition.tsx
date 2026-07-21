"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

export type SectionVariant =
  | "fade-up"
  | "reveal-3d"
  | "slide-blur"
  | "scale-in"
  | "perspective-tilt"
  | "mask-wipe"
  | "split-rise";

interface SectionTransitionProps {
  children: ReactNode;
  id?: string;
  className?: string;
  variant?: SectionVariant;
}

const VARIANTS: Record<
  SectionVariant,
  gsap.TweenVars & { scrollTrigger?: gsap.ScrollTrigger.Vars }
> = {
  "fade-up": {
    y: 48,
    opacity: 0,
    duration: 0.9,
    ease: "power3.out",
  },
  "reveal-3d": {
    y: 48,
    opacity: 0,
    rotateX: 6,
    scale: 0.98,
    transformOrigin: "center top",
    transformPerspective: 1200,
    duration: 0.95,
    ease: "power3.out",
  },
  "slide-blur": {
    x: -64,
    opacity: 0,
    filter: "blur(12px)",
    duration: 1.05,
    ease: "power3.out",
  },
  "scale-in": {
    scale: 0.96,
    opacity: 0,
    y: 28,
    transformOrigin: "center center",
    duration: 0.85,
    ease: "power3.out",
  },
  "perspective-tilt": {
    y: 40,
    opacity: 0,
    rotateY: -4,
    rotateX: 3,
    transformOrigin: "left center",
    transformPerspective: 1400,
    duration: 0.95,
    ease: "power3.out",
  },
  "mask-wipe": {
    clipPath: "inset(0 0 100% 0)",
    y: 32,
    opacity: 0,
    duration: 1.2,
    ease: "power4.inOut",
  },
  "split-rise": {
    y: 120,
    opacity: 0,
    skewY: 3,
    duration: 1.05,
    ease: "power3.out",
  },
};

export function SectionTransition({
  children,
  id,
  className = "",
  variant = "fade-up",
}: SectionTransitionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current || prefersReducedMotion()) return;

      const config = VARIANTS[variant];
      const { duration, ease, ...fromVars } = config;

      gsap.from(sectionRef.current, {
        ...fromVars,
        duration,
        ease,
        immediateRender: false,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 86%",
          toggleActions: "play none none none",
          once: true,
        },
        onComplete: () => {
          if (!sectionRef.current) return;
          if (variant === "slide-blur") {
            gsap.set(sectionRef.current, { clearProps: "filter" });
          }
          if (variant === "mask-wipe") {
            gsap.set(sectionRef.current, { clearProps: "clipPath" });
          }
          if (variant === "reveal-3d" || variant === "perspective-tilt" || variant === "scale-in") {
            gsap.set(sectionRef.current, { clearProps: "transform" });
          }
        },
      });
    },
    { scope: sectionRef, dependencies: [variant] }
  );

  return (
    <div ref={sectionRef} id={id} className={className} style={{ transformStyle: "preserve-3d" }}>
      {children}
    </div>
  );
}
