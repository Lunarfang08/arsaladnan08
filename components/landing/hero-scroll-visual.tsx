"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

type VisualState = {
  scale: number;
  x: number;
  y: number;
  rotate: number;
  rotateY: number;
  rotateX: number;
  brightness: number;
  saturate: number;
  glow: number;
};

const HERO_START: VisualState = {
  scale: 1.035,
  x: 0,
  y: 0,
  rotate: 0,
  rotateY: -1.5,
  rotateX: 0.75,
  brightness: 0.94,
  saturate: 1.02,
  glow: 0.42,
};

const HERO_END: VisualState = {
  scale: 1.09,
  x: 8,
  y: -24,
  rotate: 0.35,
  rotateY: 1.5,
  rotateX: -0.75,
  brightness: 1.02,
  saturate: 1.12,
  glow: 0.62,
};

export function HeroScrollVisual() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const state = useRef<VisualState>({ ...HERO_START });
  const scroll = useRef({ progress: 0 });
  const mouse = useRef({ x: 0, y: 0 });
  const smooth = useRef({ ...HERO_START });
  const reduced = prefersReducedMotion();

  useEffect(() => {
    if (reduced) return;

    const hero = document.getElementById("hero");
    if (!hero) return;

    const instances: ScrollTrigger[] = [];

    const tween = gsap.fromTo(
      state.current,
      { ...HERO_START },
      {
        ...HERO_END,
        ease: "none",
        immediateRender: false,
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 1.6,
        },
      }
    );
    if (tween.scrollTrigger) instances.push(tween.scrollTrigger);

    const progressTween = gsap.to(scroll.current, {
      progress: 1,
      ease: "none",
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: "bottom top",
        scrub: 1.6,
      },
    });
    if (progressTween.scrollTrigger) instances.push(progressTween.scrollTrigger);

    if (wrapRef.current) {
      gsap.from(wrapRef.current, {
        opacity: 0,
        x: 30,
        duration: 1.3,
        ease: "power3.out",
        delay: 0.15,
      });
    }

    return () => instances.forEach((st) => st.kill());
  }, [reduced]);

  useEffect(() => {
    if (reduced) return;

    let raf = 0;
    const tick = () => {
      const target = state.current;
      const s = smooth.current;
      const lerp = 0.07;

      s.scale += (target.scale - s.scale) * lerp;
      s.x += (target.x - s.x) * lerp;
      s.y += (target.y - s.y) * lerp;
      s.rotate += (target.rotate - s.rotate) * lerp;
      s.rotateY += (target.rotateY - s.rotateY) * lerp;
      s.rotateX += (target.rotateX - s.rotateX) * lerp;
      s.brightness += (target.brightness - s.brightness) * lerp;
      s.saturate += (target.saturate - s.saturate) * lerp;
      s.glow += (target.glow - s.glow) * lerp;

      const { x: mx, y: my } = mouse.current;
      const parallaxX = mx * 5;
      const parallaxY = my * 4;

      if (imageWrapRef.current) {
        imageWrapRef.current.style.transform = [
          "perspective(1200px)",
          `rotateX(${s.rotateX + my * 0.6}deg)`,
          `rotateY(${s.rotateY + mx * 0.8}deg)`,
          `rotate(${s.rotate}deg)`,
          `scale(${s.scale})`,
          `translate3d(${s.x + parallaxX}px, ${s.y + parallaxY}px, 0)`,
        ].join(" ");
        imageWrapRef.current.style.filter = `brightness(${s.brightness}) saturate(${s.saturate})`;
      }

      if (glowRef.current) {
        glowRef.current.style.opacity = String(s.glow);
        glowRef.current.style.transform = `translate3d(${parallaxX * 0.35}px, ${parallaxY * 0.3}px, 0) scale(${1 + scroll.current.progress * 0.12})`;
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    let ticking = false;
    const handleMove = (e: MouseEvent) => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
        mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
        ticking = false;
      });
    };
    window.addEventListener("mousemove", handleMove, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", handleMove);
    };
  }, [reduced]);

  if (reduced) {
    return (
      <div className="pointer-events-none absolute inset-y-0 right-0 z-[1] hidden w-[58vw] lg:block" aria-hidden>
        <Image src="/hero-neural.jpg" alt="" fill priority className="object-cover object-[center_42%] opacity-80" sizes="58vw" />
        <div className="absolute inset-y-0 left-0 w-[48%] bg-gradient-to-r from-black via-black/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/80" />
      </div>
    );
  }

  return (
    <div
      ref={wrapRef}
      className="pointer-events-none absolute inset-y-0 right-0 z-[1] hidden w-[58vw] overflow-hidden lg:block"
      aria-hidden
    >
      <div className="relative h-full w-full overflow-hidden">
        <div
          ref={glowRef}
          className="absolute left-1/2 top-1/2 z-[1] h-[85%] w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(103,232,249,0.22) 0%, rgba(139,92,246,0.14) 35%, rgba(14,165,233,0.06) 55%, transparent 72%)",
            opacity: 0.55,
          }}
        />

        <div className="absolute inset-0 z-[2] flex items-center justify-center">
          <div
            ref={imageWrapRef}
            className="relative h-[106%] w-[106%] will-change-transform"
            style={{
              transform: "perspective(1200px) rotateY(-1.5deg) scale(1.035)",
              filter: "brightness(0.94) saturate(1.02)",
            }}
          >
            <div className="relative h-full w-full overflow-hidden">
              <Image
                src="/hero-neural.jpg"
                alt=""
                fill
                priority
                className="hero-neural-breathe object-cover object-[center_42%]"
                sizes="(max-width: 1024px) 0vw, 58vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/35" />
              <div
                className="absolute inset-0 opacity-[0.18] mix-blend-overlay"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(103,232,249,0.04) 2px, rgba(103,232,249,0.04) 4px)",
                }}
              />
            </div>
          </div>
        </div>

        <div className="absolute inset-y-0 left-0 z-[4] w-[52%] bg-gradient-to-r from-black via-black/75 to-transparent" />
        <div className="absolute inset-x-0 top-0 z-[4] h-36 bg-gradient-to-b from-black/75 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 z-[4] h-52 bg-gradient-to-t from-black via-black/55 to-transparent" />
        <div
          className="absolute inset-0 z-[4]"
          style={{ boxShadow: "inset 0 0 140px 30px rgba(0,0,0,0.5)" }}
        />
      </div>
    </div>
  );
}
