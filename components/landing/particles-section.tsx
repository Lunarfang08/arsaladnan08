"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

const WaveGridBackground = dynamic(
  () =>
    import("@/components/landing/wave-grid-background").then(
      (m) => m.WaveGridBackground
    ),
  { ssr: false }
);

export function ParticlesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [enableWebGL, setEnableWebGL] = useState(false);

  useEffect(() => {
    setEnableWebGL(!prefersReducedMotion());
  }, []);

  useGSAP(
    () => {
      if (!stageRef.current || prefersReducedMotion()) return;

      gsap.from(stageRef.current, {
        opacity: 0,
        y: 24,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: stageRef.current,
          start: "top 82%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="signal"
      ref={sectionRef}
      className="relative scroll-mt-24 overflow-hidden bg-black py-16 lg:py-24"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(103,232,249,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(103,232,249,0.04) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage:
              "radial-gradient(ellipse at 50% 45%, black 20%, transparent 72%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-12">
        <div
          ref={stageRef}
          className="relative isolate overflow-hidden rounded-[32px] border border-white/[0.09] bg-[#03070c] shadow-[0_50px_140px_-60px_rgba(34,211,238,0.45)]"
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between px-5 pt-5 lg:px-8 lg:pt-7">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-cyan-200/55">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-300 shadow-[0_0_10px_#67e8f9]" />
                Live field
              </span>
              <h2 className="mt-3 font-display text-3xl tracking-tight text-white sm:text-4xl lg:text-5xl">
                Signal
              </h2>
            </div>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-white/30 sm:block">
              07 — Respond
            </span>
          </div>

          <div className="relative h-[min(70vh,640px)] w-full">
            {enableWebGL ? (
              <WaveGridBackground
                className="h-full w-full"
                gridSize={36}
                colorBase="#061018"
                colorHigh="#67e8f9"
                waveAmplitude={0.45}
                waveSpeed={6.2}
                waveFrequency={1.15}
                waveWidth={3.1}
                waveMaxHeight={0.45}
                waveJitter={0.16}
                autoAnimate
                vignette
              />
            ) : (
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse at 50% 45%, rgba(103,232,249,0.18) 0%, rgba(6,16,24,0.95) 55%, #03070c 100%)",
                }}
                aria-hidden
              />
            )}

            <div className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#03070c] via-[#03070c]/55 to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#03070c] via-[#03070c]/60 to-transparent" />

            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-between px-5 pb-5 lg:px-8 lg:pb-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/30">
                Drag to reshape
              </p>
              <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.18em] text-white/25">
                <span>GPU</span>
                <span className="h-px w-6 bg-white/15" />
                <span>Wave grid</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
