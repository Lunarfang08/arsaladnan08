"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

export function HeroNeuralVisual() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready || prefersReducedMotion() || !wrapRef.current || !floatRef.current || !parallaxRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(wrapRef.current, {
        opacity: 0,
        x: 40,
        duration: 1.3,
        ease: "power3.out",
        delay: 0.15,
      });

      gsap.from(parallaxRef.current, {
        scale: 0.92,
        opacity: 0,
        duration: 1.4,
        ease: "power3.out",
        delay: 0.25,
      });

      gsap.to(floatRef.current, {
        y: -8,
        duration: 3.2,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });

      const hero = document.getElementById("hero");
      if (hero && wrapRef.current) {
        gsap.to(wrapRef.current, {
          y: 40,
          opacity: 0.5,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: 1.2,
          },
        });
      }
    });

    let ticking = false;
    const onMove = (e: MouseEvent) => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
        mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
        ticking = false;
      });
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    let raf = 0;
    const tick = () => {
      const { x, y } = mouse.current;
      if (parallaxRef.current) {
        gsap.set(parallaxRef.current, { x: x * 6 });
      }
      if (glowRef.current) {
        gsap.set(glowRef.current, {
          x: x * 12,
          y: y * 8,
        });
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      ctx.revert();
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [ready]);

  return (
    <div
      ref={wrapRef}
      className="relative h-[280px] w-full max-w-md sm:h-[340px] lg:h-[min(68vh,600px)] lg:w-[44%] lg:max-w-none lg:shrink-0"
      aria-hidden
    >
      <div
        ref={glowRef}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[90%] w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(103,232,249,0.22) 0%, rgba(139,92,246,0.12) 40%, transparent 70%)",
        }}
      />

      <div ref={floatRef} className="relative h-full w-full">
        <div ref={parallaxRef} className="relative h-full w-full">
          <div className="relative h-full w-full overflow-hidden rounded-2xl border border-white/[0.08] shadow-[0_0_60px_rgba(14,165,233,0.15)]">
          <Image
            src="/hero-neural.jpg"
            alt=""
            fill
            priority
            className="object-cover object-[center_42%]"
            sizes="(max-width: 1024px) 90vw, 44vw"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/15" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-black/40 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </div>
  );
}
