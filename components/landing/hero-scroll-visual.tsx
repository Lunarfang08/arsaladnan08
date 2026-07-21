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
};

const HERO_START: VisualState = {
  scale: 1.05,
  x: 0,
  y: 0,
  rotate: 0,
  rotateY: -8,
  rotateX: 4,
  brightness: 1,
  saturate: 1.05,
  glow: 0.55,
};

const HERO_END: VisualState = {
  scale: 1.24,
  x: 16,
  y: -52,
  rotate: 2.5,
  rotateY: 8,
  rotateX: -5,
  brightness: 1.14,
  saturate: 1.28,
  glow: 0.88,
};

function ParticleField({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion()) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const size = { w: 1, h: 1 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      size.w = rect.width;
      size.h = rect.height;
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    type Particle = { x: number; y: number; vx: number; vy: number; life: number; maxLife: number; hue: number; size: number };
    const particles: Particle[] = [];

    const spawn = () => {
      if (particles.length > 40) return;
      particles.push({
        x: size.w * (0.3 + Math.random() * 0.4),
        y: size.h * (0.2 + Math.random() * 0.3),
        vx: (Math.random() - 0.5) * 0.3,
        vy: 0.2 + Math.random() * 0.5,
        life: 0,
        maxLife: 80 + Math.random() * 70,
        hue: Math.random() > 0.45 ? 195 : 270,
        size: 0.8 + Math.random() * 1.6,
      });
    };

    let time = 0;
    const render = () => {
      ctx.clearRect(0, 0, size.w, size.h);
      if (active && time % 4 === 0) spawn();

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life++;
        p.x += p.vx;
        p.y += p.vy;
        const t = p.life / p.maxLife;
        const alpha = t < 0.15 ? t / 0.15 : t > 0.75 ? (1 - t) / 0.25 : 1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 90%, 68%, ${alpha * 0.5})`;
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

  return <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 z-[3] mix-blend-screen" aria-hidden />;
}

export function HeroScrollVisual() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const scanRef = useRef<HTMLDivElement>(null);
  const state = useRef<VisualState>({ ...HERO_START });
  const scroll = useRef({ progress: 0 });
  const mouse = useRef({ x: 0, y: 0 });
  const smooth = useRef({ ...HERO_START });
  const [active, setActive] = useState(true);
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

    if (scanRef.current) {
      const scanTween = gsap.to(scanRef.current, {
        y: "120%",
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 2,
        },
      });
      if (scanTween.scrollTrigger) instances.push(scanTween.scrollTrigger);
    }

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
      const parallaxX = mx * 10;
      const parallaxY = my * 8;

      if (imageWrapRef.current) {
        imageWrapRef.current.style.transform = [
          "perspective(1200px)",
          `rotateX(${s.rotateX + my * 2}deg)`,
          `rotateY(${s.rotateY + mx * 2}deg)`,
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

    const el = wrapRef.current;
    const io = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { threshold: 0.05 });
    if (el) io.observe(el);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", handleMove);
      io.disconnect();
    };
  }, [reduced]);

  if (reduced) {
    return (
      <div className="pointer-events-none absolute inset-y-0 right-0 z-[1] hidden w-[min(44vw,520px)] lg:block" aria-hidden>
        <Image src="/hero-neural.jpg" alt="" fill priority className="object-cover object-center opacity-80" sizes="44vw" />
      </div>
    );
  }

  return (
    <div
      ref={wrapRef}
      className="pointer-events-none absolute inset-y-0 right-0 z-[1] hidden w-[min(44vw,520px)] lg:block"
      aria-hidden
      style={{
        WebkitMaskImage: "linear-gradient(to left, black 58%, transparent 100%)",
        maskImage: "linear-gradient(to left, black 58%, transparent 100%)",
      }}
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
            className="relative h-[90%] w-[90%] will-change-transform"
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
        <div className="absolute inset-y-0 left-0 z-[4] w-28 bg-gradient-to-r from-black/90 to-transparent" />
      </div>
    </div>
  );
}
