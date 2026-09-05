"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

export function HeroScrollVisual() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const reduced = prefersReducedMotion();

  useEffect(() => {
    const wrap = wrapRef.current;
    const imageWrap = imageWrapRef.current;
    const hero = document.getElementById("hero");
    if (!wrap || !imageWrap || !hero) return;

    gsap.set(wrap, { autoAlpha: 1, x: 0 });
    if (reduced) return;

    const intro = gsap.fromTo(
      wrap,
      { autoAlpha: 0, x: 28 },
      { autoAlpha: 1, x: 0, duration: 0.9, ease: "power3.out", delay: 0.1, overwrite: true }
    );

    const tween = gsap.fromTo(
      imageWrap,
      { y: 0, scale: 1.04 },
      {
        y: -36,
        scale: 1.1,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 0.8,
        },
      }
    );

    return () => {
      intro.kill();
      tween.scrollTrigger?.kill();
      tween.kill();
      gsap.set(wrap, { autoAlpha: 1, x: 0 });
    };
  }, [reduced]);

  return (
    <div
      ref={wrapRef}
      className="pointer-events-none absolute inset-y-0 right-0 z-[1] hidden w-[58vw] overflow-hidden lg:block"
      style={{ opacity: 1 }}
      aria-hidden
    >
      <div className="relative h-full w-full overflow-hidden">
        <div
          className="absolute left-1/2 top-1/2 z-[1] h-[85%] w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(103,232,249,0.22) 0%, rgba(139,92,246,0.14) 35%, rgba(14,165,233,0.06) 55%, transparent 72%)",
          }}
        />
        <div className="absolute inset-0 z-[2] flex items-center justify-center">
          <div ref={imageWrapRef} className="relative h-[106%] w-[106%]">
            <Image
              src="/hero-neural.jpg"
              alt=""
              fill
              priority
              className="hero-neural-breathe object-cover object-[center_42%]"
              sizes="(max-width: 1024px) 0vw, 58vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/35" />
          </div>
        </div>
        <div className="absolute inset-y-0 left-0 z-[4] w-[52%] bg-gradient-to-r from-black via-black/80 to-transparent" />
        <div className="absolute inset-x-0 top-0 z-[4] h-36 bg-gradient-to-b from-black/75 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 z-[4] h-52 bg-gradient-to-t from-black via-black/55 to-transparent" />
      </div>
    </div>
  );
}
