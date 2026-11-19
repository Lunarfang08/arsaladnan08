"use client";

import { useEffect, useState, useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { HeroScrollVisual } from "@/components/landing/hero-scroll-visual";

const words = ["build", "architect", "deploy", "innovate"];

function RotatingWord({ word, trigger }: { word: string; trigger: number }) {
  const wordRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = wordRef.current;
      if (!el) return;

      if (prefersReducedMotion()) {
        gsap.set(el, { opacity: 1, y: 0 });
        return;
      }

      gsap.fromTo(
        el,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.45, ease: "power3.out", overwrite: true }
      );
    },
    { dependencies: [trigger, word] }
  );

  return (
    <span
      ref={wordRef}
      className="word-gradient inline-block min-w-[0.6em]"
      style={{ minWidth: "9ch" }}
    >
      {word}
    </span>
  );
}

export function HeroSection() {
  const [wordIndex, setWordIndex] = useState(0);
  const [mounted, setMounted] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useGSAP(
    () => {
      if (!mounted || prefersReducedMotion()) return;

      const tl = gsap.timeline({ delay: 0.15 });

      if (eyebrowRef.current) {
        tl.from(eyebrowRef.current, {
          opacity: 0,
          y: 16,
          duration: 0.7,
          ease: "power3.out",
        });
      }

      const headlineLines = headlineRef.current?.querySelectorAll("span.headline-line");
      if (headlineLines?.length) {
        tl.from(
          headlineLines,
          {
            opacity: 0,
            y: 48,
            duration: 0.95,
            stagger: 0.12,
            ease: "power3.out",
          },
          "-=0.35"
        );
      }

      if (statsRef.current) {
        tl.from(
          statsRef.current,
          {
            opacity: 0,
            y: 16,
            duration: 0.7,
            ease: "power3.out",
          },
          "-=0.45"
        );
      }
    },
    { dependencies: [mounted], scope: heroRef }
  );

  useGSAP(
    () => {
      if (!mounted || prefersReducedMotion()) return;

      const statElements = heroRef.current?.querySelectorAll(".stat-value");
      statElements?.forEach((el) => {
        const target = el.getAttribute("data-value");
        const suffix = el.getAttribute("data-suffix") || "";
        if (!target) return;

        const obj = { value: 0 };
        gsap.to(obj, {
          value: Number(target),
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            toggleActions: "play none none none",
            once: true,
          },
          onUpdate: () => {
            (el as HTMLElement).textContent = Math.floor(obj.value) + suffix;
          },
        });
      });
    },
    { dependencies: [mounted], scope: heroRef }
  );

  useEffect(() => {
    if (!mounted) return;
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % words.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [mounted]);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-svh flex flex-col justify-center items-start overflow-hidden bg-black"
    >
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-slate-950 to-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-transparent lg:via-black/55" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/90" />
      </div>

      <HeroScrollVisual />

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 lg:px-12 pb-12 pt-32 sm:py-32 lg:py-40">
        <div className="lg:max-w-[52%]">
          <div ref={eyebrowRef} className="mb-8">
            <span className="inline-flex items-center gap-2 text-xs sm:gap-3 sm:text-sm font-mono text-white/60">
              <span className="w-8 h-px bg-white/30" />
              AI Engineer | Full-Stack Developer
            </span>
          </div>

          <div className="mb-12">
            <h1
              ref={headlineRef}
              className="text-left text-[clamp(1.5rem,6vw,7rem)] font-display leading-[0.92] tracking-tight text-white"
            >
              <span className="headline-line block whitespace-nowrap">
                I{" "}
                {mounted ? (
                  <RotatingWord word={words[wordIndex]} trigger={wordIndex} />
                ) : (
                  <span className="word-gradient inline-block" style={{ minWidth: "9ch" }}>
                    {words[0]}
                  </span>
                )}
              </span>
              <span className="headline-line block whitespace-nowrap">intelligent systems</span>
            </h1>
          </div>
        </div>
      </div>

      <div ref={statsRef} className="relative w-full z-10 px-6 pb-12 sm:absolute sm:bottom-12 sm:left-0 sm:right-0 sm:pb-0 lg:px-12">
        <div className="max-w-[1400px] mx-auto grid grid-cols-3 gap-4 sm:flex sm:items-start sm:gap-10 lg:gap-20">
          <div className="flex flex-col gap-2">
            <span className="stat-value text-3xl lg:text-4xl font-display text-white" data-value="3" data-suffix="+">
              3+
            </span>
            <span className="text-xs text-white/50 leading-tight">years of experience</span>
          </div>
          <div className="flex flex-col gap-2">
            <span className="stat-value text-3xl lg:text-4xl font-display text-white" data-value="15" data-suffix="+">
              15+
            </span>
            <span className="text-xs text-white/50 leading-tight">production projects</span>
          </div>
          <div className="flex flex-col gap-2">
            <span className="stat-value text-3xl lg:text-4xl font-display text-white" data-value="60" data-suffix="%">
              60%
            </span>
            <span className="text-xs text-white/50 leading-tight">API cost reduction</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-11 right-6 z-10 hidden items-center gap-3 text-[10px] font-mono uppercase tracking-[0.24em] text-white/40 lg:flex">
        <span>Scroll to explore</span>
        <span className="hero-scroll-cue h-8 w-px bg-gradient-to-b from-cyan-300 to-transparent" />
      </div>
    </section>
  );
}
