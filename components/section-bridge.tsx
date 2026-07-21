"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

interface SectionBridgeProps {
  label: string;
  accent?: "cyan" | "violet" | "mixed";
}

const ACCENTS = {
  cyan: {
    line: "from-transparent via-cyan-400/60 to-transparent",
    dot: "bg-cyan-400/80 shadow-[0_0_12px_rgba(103,232,249,0.6)]",
    text: "text-cyan-300/50",
  },
  violet: {
    line: "from-transparent via-violet-400/60 to-transparent",
    dot: "bg-violet-400/80 shadow-[0_0_12px_rgba(167,139,250,0.6)]",
    text: "text-violet-300/50",
  },
  mixed: {
    line: "from-cyan-400/20 via-violet-400/50 to-cyan-400/20",
    dot: "bg-gradient-to-r from-cyan-400 to-violet-400 shadow-[0_0_14px_rgba(139,92,246,0.5)]",
    text: "text-white/40",
  },
};

export function SectionBridge({ label, accent = "mixed" }: SectionBridgeProps) {
  const bridgeRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const styles = ACCENTS[accent];

  useGSAP(
    () => {
      if (!bridgeRef.current || prefersReducedMotion()) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: bridgeRef.current,
          start: "top 92%",
          toggleActions: "play none none none",
          once: true,
        },
      });

      if (lineRef.current) {
        tl.from(lineRef.current, {
          scaleX: 0,
          opacity: 0,
          duration: 1.1,
          ease: "power3.inOut",
          transformOrigin: "left center",
        });
      }

      if (labelRef.current) {
        tl.from(
          labelRef.current,
          {
            opacity: 0,
            y: 12,
            letterSpacing: "0.4em",
            duration: 0.7,
            ease: "power2.out",
          },
          "-=0.5"
        );
      }
    },
    { scope: bridgeRef }
  );

  return (
    <div
      ref={bridgeRef}
      className="relative z-20 flex items-center gap-6 px-6 py-10 lg:px-12 lg:py-14"
      aria-hidden
    >
      <div
        ref={lineRef}
        className={`h-px flex-1 bg-gradient-to-r ${styles.line}`}
        style={{ transformOrigin: "left center" }}
      />
      <span
        ref={labelRef}
        className={`shrink-0 font-mono text-[10px] uppercase tracking-[0.28em] ${styles.text}`}
      >
        {label}
      </span>
      <div className={`h-1.5 w-1.5 shrink-0 rounded-full ${styles.dot}`} />
      <div className={`h-px flex-1 bg-gradient-to-r ${styles.line}`} />
    </div>
  );
}
