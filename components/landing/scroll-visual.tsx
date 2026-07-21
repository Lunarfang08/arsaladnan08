"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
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
  blur: number;
};

const SECTION_STATES: Record<string, VisualState> = {
  hero: { scale: 1.02, x: 12, y: 0, rotate: 0, rotateY: -6, rotateX: 4, brightness: 1, saturate: 1.05, glow: 0.55, blur: 0 },
  features: { scale: 1.08, x: 20, y: 36, rotate: -2, rotateY: -10, rotateX: 6, brightness: 1.1, saturate: 1.18, glow: 0.75, blur: 0 },
  projects: { scale: 1.12, x: 28, y: -40, rotate: 2, rotateY: 4, rotateX: -4, brightness: 1.14, saturate: 1.28, glow: 0.88, blur: 0 },
  skills: { scale: 1.1, x: 24, y: 24, rotate: -3, rotateY: -8, rotateX: 8, brightness: 1.08, saturate: 1.22, glow: 0.8, blur: 0 },
  "how-it-works": { scale: 1.06, x: 16, y: -20, rotate: 1, rotateY: 2, rotateX: -3, brightness: 1.06, saturate: 1.12, glow: 0.68, blur: 0 },
  experience: { scale: 1.1, x: 22, y: 40, rotate: -2, rotateY: -6, rotateX: 5, brightness: 1.1, saturate: 1.2, glow: 0.78, blur: 0 },
  cta: { scale: 1.14, x: 18, y: -48, rotate: 0, rotateY: 0, rotateX: 0, brightness: 1.18, saturate: 1.35, glow: 0.95, blur: 0 },
};

const SECTION_LABELS: Record<string, string> = {
  hero: "01 — Intro",
  features: "02 — Expertise",
  projects: "03 — Projects",
  skills: "04 — Skills",
  "how-it-works": "05 — Journey",
  experience: "06 — Experience",
  cta: "07 — Contact",
};

const SECTION_IDS = Object.keys(SECTION_STATES);

function ParticleField({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion()) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const size = { w: 1, h: 1, dpr: 1 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      size.w = rect.width;
      size.h = rect.height;
      size.dpr = dpr;
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    type Particle = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      maxLife: number;
      hue: number;
      size: number;
    };

    const particles: Particle[] = [];
    const spawn = () => {
      if (particles.length > 48) return;
      const edge = Math.random();
      let x: number, y: number, vx: number, vy: number;
      if (edge < 0.5) {
        x = size.w * (0.35 + Math.random() * 0.3);
        y = size.h * (0.25 + Math.random() * 0.25);
        vx = (Math.random() - 0.5) * 0.35;
        vy = 0.25 + Math.random() * 0.55;
      } else {
        x = size.w * (0.2 + Math.random() * 0.6);
        y = size.h * (0.15 + Math.random() * 0.35);
        const angle = Math.PI * 0.55 + (Math.random() - 0.5) * 0.8;
        const speed = 0.3 + Math.random() * 0.5;
        vx = Math.cos(angle) * speed;
        vy = Math.sin(angle) * speed;
      }
      particles.push({
        x,
        y,
        vx,
        vy,
        life: 0,
        maxLife: 90 + Math.random() * 80,
        hue: Math.random() > 0.45 ? 195 : 270,
        size: 0.8 + Math.random() * 1.8,
      });
    };

    let time = 0;
    const render = () => {
      if (!active) {
        frameRef.current = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, size.w, size.h);

      if (time % 4 === 0) spawn();

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life++;
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.998;
        p.vy *= 0.998;

        const t = p.life / p.maxLife;
        const alpha = t < 0.15 ? t / 0.15 : t > 0.75 ? (1 - t) / 0.25 : 1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (1 - t * 0.4), 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 90%, 68%, ${alpha * 0.55})`;
        ctx.fill();

        if (p.life >= p.maxLife) particles.splice(i, 1);
      }

      time++;
      frameRef.current = requestAnimationFrame(render);
    };

    frameRef.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(frameRef.current);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-[3] mix-blend-screen"
      aria-hidden
    />
  );
}

export function ScrollVisual() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const scanRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const state = useRef<VisualState>({ ...SECTION_STATES.hero });
  const scroll = useRef({ progress: 0, drift: 0 });
  const mouse = useRef({ x: 0, y: 0 });
  const smooth = useRef({ ...SECTION_STATES.hero });
  const [label, setLabel] = useState(SECTION_LABELS.hero);
  const [active, setActive] = useState(true);
  const reduced = prefersReducedMotion();

  useEffect(() => {
    if (reduced) return;

    const instances: ScrollTrigger[] = [];

    // Smooth scrub interpolation between every section pair
    for (let i = 1; i < SECTION_IDS.length; i++) {
      const id = SECTION_IDS[i];
      const prevId = SECTION_IDS[i - 1];
      const section = document.getElementById(id);
      if (!section) continue;

      const tween = gsap.fromTo(
        state.current,
        { ...SECTION_STATES[prevId] },
        {
          ...SECTION_STATES[id],
          ease: "none",
          immediateRender: false,
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "top 38%",
            scrub: 1.6,
          },
        }
      );
      if (tween.scrollTrigger) instances.push(tween.scrollTrigger);
    }

    SECTION_IDS.forEach((id) => {
      const section = document.getElementById(id);
      if (!section) return;

      instances.push(
        ScrollTrigger.create({
          trigger: section,
          start: "top 52%",
          end: "bottom 48%",
          onEnter: () => {
            setLabel(SECTION_LABELS[id]);
            if (labelRef.current) {
              gsap.fromTo(
                labelRef.current,
                { opacity: 0, y: 10 },
                { opacity: 1, y: 0, duration: 0.55, ease: "power2.out" }
              );
            }
            if (ringRef.current) {
              gsap.fromTo(
                ringRef.current,
                { scale: 0.85, opacity: 0.2 },
                { scale: 1.08, opacity: 0.55, duration: 1.2, ease: "power2.out" }
              );
            }
          },
          onEnterBack: () => {
            setLabel(SECTION_LABELS[id]);
            if (labelRef.current) {
              gsap.fromTo(
                labelRef.current,
                { opacity: 0, y: 10 },
                { opacity: 1, y: 0, duration: 0.55, ease: "power2.out" }
              );
            }
            if (ringRef.current) {
              gsap.fromTo(
                ringRef.current,
                { scale: 0.85, opacity: 0.2 },
                { scale: 1.08, opacity: 0.55, duration: 1.2, ease: "power2.out" }
              );
            }
          },
        })
      );
    });

    const main = document.querySelector("main");
    if (main) {
      const scrollTween = gsap.to(scroll.current, {
        progress: 1,
        drift: 140,
        ease: "none",
        scrollTrigger: {
          trigger: main,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.8,
        },
      });
      if (scrollTween.scrollTrigger) instances.push(scrollTween.scrollTrigger);

      if (scanRef.current) {
        const scanTween = gsap.to(scanRef.current, {
          y: "120%",
          ease: "none",
          scrollTrigger: {
            trigger: main,
            start: "top top",
            end: "bottom bottom",
            scrub: 2.2,
          },
        });
        if (scanTween.scrollTrigger) instances.push(scanTween.scrollTrigger);
      }
    }

    return () => instances.forEach((st) => st.kill());
  }, [reduced]);

  useEffect(() => {
    if (reduced) return;

    let raf = 0;
    const tick = () => {
      const target = state.current;
      const s = smooth.current;
      const lerp = 0.055;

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
      const driftY = scroll.current.drift * -0.35;
      const parallaxX = mx * 14;
      const parallaxY = my * 10 + driftY;

      if (imageWrapRef.current) {
        imageWrapRef.current.style.transform = [
          `perspective(1200px)`,
          `rotateX(${s.rotateX + my * 3}deg)`,
          `rotateY(${s.rotateY + mx * 5}deg)`,
          `rotate(${s.rotate + mx * 0.6}deg)`,
          `scale(${s.scale + scroll.current.progress * 0.08})`,
          `translate3d(${s.x + parallaxX}px, ${s.y + parallaxY}px, 0)`,
        ].join(" ");
        imageWrapRef.current.style.filter = `brightness(${s.brightness}) saturate(${s.saturate}) blur(${s.blur}px)`;
      }

      if (glowRef.current) {
        glowRef.current.style.opacity = String(s.glow);
        glowRef.current.style.transform = `translate3d(${parallaxX * 0.4}px, ${parallaxY * 0.35}px, 0) scale(${1 + scroll.current.progress * 0.15})`;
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

    const el = wrapRef.current;
    const io = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { threshold: 0.01 }
    );
    if (el) io.observe(el);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", handleMove);
      io.disconnect();
    };
  }, [reduced]);

  if (reduced) {
    return (
      <div className="pointer-events-none fixed inset-y-0 right-0 z-0 hidden w-[min(34vw,460px)] lg:block" aria-hidden>
        <Image
          src="/hero-neural.jpg"
          alt=""
          fill
          className="object-cover object-center opacity-70"
          sizes="44vw"
          priority
        />
      </div>
    );
  }

  return (
    <div
      ref={wrapRef}
      className="pointer-events-none fixed inset-y-0 right-0 z-0 hidden w-[min(34vw,460px)] lg:block"
      aria-hidden
      style={{
        WebkitMaskImage: "linear-gradient(to left, black 55%, transparent 100%)",
        maskImage: "linear-gradient(to left, black 55%, transparent 100%)",
      }}
    >
      <div ref={visualRef} className="relative h-full w-full overflow-hidden">
        <div
          ref={ringRef}
          className="absolute left-1/2 top-1/2 z-[1] h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/20 opacity-40"
          style={{
            boxShadow: "0 0 60px rgba(103,232,249,0.12), inset 0 0 40px rgba(139,92,246,0.08)",
          }}
        />

        <div
          ref={glowRef}
          className="absolute left-1/2 top-1/2 z-[1] h-[85%] w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-300"
          style={{
            background:
              "radial-gradient(circle, rgba(103,232,249,0.22) 0%, rgba(139,92,246,0.14) 35%, rgba(14,165,233,0.06) 55%, transparent 72%)",
            opacity: 0.55,
          }}
        />

        <div className="absolute inset-0 z-[2] flex items-center justify-center">
          <div
            ref={imageWrapRef}
            className="relative h-[88%] w-[88%] will-change-transform"
            style={{
              transform: "perspective(1200px) rotateY(-8deg) scale(1.05)",
              filter: "brightness(1) saturate(1.05)",
            }}
          >
            <div className="relative h-full w-full overflow-hidden rounded-2xl">
              <Image
                src="/hero-neural.jpg"
                alt=""
                fill
                priority
                className="object-cover object-[center_42%]"
                sizes="(max-width: 1024px) 0vw, 44vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />
              <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-black/40" />
              <div
                className="absolute inset-0 opacity-[0.35] mix-blend-overlay"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(103,232,249,0.04) 2px, rgba(103,232,249,0.04) 4px)",
                }}
              />
              <div
                ref={scanRef}
                className="absolute -top-full left-0 right-0 h-1/3 bg-gradient-to-b from-transparent via-cyan-300/10 to-transparent"
              />
            </div>
          </div>
        </div>

        <ParticleField active={active} />

        <div className="absolute inset-y-0 left-0 z-[4] w-24 bg-gradient-to-r from-black/80 to-transparent" />
      </div>

      <p
        ref={labelRef}
        className="absolute bottom-[16%] right-[10%] z-[5] font-mono text-[11px] uppercase tracking-[0.22em] text-cyan-200/50"
      >
        {label}
      </p>
    </div>
  );
}
