"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import {
  NEURAL_POSES,
  NeuralVectorScene,
  type NeuralPose,
} from "@/components/landing/neural-vector-scene";

const SECTION_LABELS: Record<string, string> = {
  hero: "01 — Intro",
  features: "02 — Expertise",
  impact: "03 — Impact",
  projects: "04 — Projects",
  "tech-stack": "05 — Stack",
  skills: "06 — Skills",
  "how-it-works": "07 — Journey",
  experience: "08 — Experience",
  cta: "09 — Contact",
};

const SECTION_IDS = Object.keys(NEURAL_POSES);

export function PortfolioVisual() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const pose = useRef<NeuralPose>({ ...NEURAL_POSES.hero });
  const scroll = useRef({ progress: 0, drift: 0 });
  const mouse = useRef({ x: 0, y: 0 });
  const intro = useRef(0);
  const [label, setLabel] = useState(SECTION_LABELS.hero);
  const [active, setActive] = useState(true);
  const reduced = prefersReducedMotion();

  useEffect(() => {
    if (reduced) {
      intro.current = 1;
      return;
    }

    const introObj = { value: 0 };
    gsap.to(introObj, {
      value: 1,
      duration: 1.8,
      ease: "power3.out",
      delay: 0.2,
      onUpdate: () => {
        intro.current = introObj.value;
      },
    });

    if (wrapRef.current) {
      gsap.set(wrapRef.current, { opacity: 0 });
    }
  }, [reduced]);

  useEffect(() => {
    if (reduced) return;

    const instances: ScrollTrigger[] = [];

    for (let i = 1; i < SECTION_IDS.length; i++) {
      const id = SECTION_IDS[i];
      const prevId = SECTION_IDS[i - 1];
      const section = document.getElementById(id);
      if (!section) continue;

      const tween = gsap.fromTo(
        pose.current,
        { ...NEURAL_POSES[prevId] },
        {
          ...NEURAL_POSES[id],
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
                { opacity: 0, y: 8 },
                { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }
              );
            }
          },
          onEnterBack: () => {
            setLabel(SECTION_LABELS[id]);
            if (labelRef.current) {
              gsap.fromTo(
                labelRef.current,
                { opacity: 0, y: 8 },
                { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }
              );
            }
          },
        })
      );
    });

    if (wrapRef.current) {
      gsap.set(wrapRef.current, { opacity: 0 });
    }

    const hero = document.getElementById("hero");
    if (hero && wrapRef.current) {
      const heroSt = ScrollTrigger.create({
        trigger: hero,
        start: "top top",
        end: "bottom top",
        onEnter: () => gsap.to(wrapRef.current, { opacity: 0, duration: 0.5, ease: "power2.out" }),
        onLeave: () => gsap.to(wrapRef.current, { opacity: 1, duration: 0.8, ease: "power2.out" }),
        onEnterBack: () => gsap.to(wrapRef.current, { opacity: 0, duration: 0.5, ease: "power2.out" }),
        onLeaveBack: () => gsap.to(wrapRef.current, { opacity: 1, duration: 0.8, ease: "power2.out" }),
      });
      instances.push(heroSt);
    }

    const showcase = document.getElementById("system-showcase");
    if (showcase && wrapRef.current) {
      instances.push(
        ScrollTrigger.create({
          trigger: showcase,
          start: "top 65%",
          end: "bottom 35%",
          onEnter: () => gsap.to(wrapRef.current, { opacity: 0, duration: 0.45, overwrite: true }),
          onLeave: () => gsap.to(wrapRef.current, { opacity: 1, duration: 0.65, overwrite: true }),
          onEnterBack: () => gsap.to(wrapRef.current, { opacity: 0, duration: 0.45, overwrite: true }),
          onLeaveBack: () => gsap.to(wrapRef.current, { opacity: 1, duration: 0.65, overwrite: true }),
        })
      );
    }

    const main = document.querySelector("main");
    if (main) {
      const scrollTween = gsap.to(scroll.current, {
        progress: 1,
        drift: 120,
        ease: "none",
        scrollTrigger: {
          trigger: main,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.8,
        },
      });
      if (scrollTween.scrollTrigger) instances.push(scrollTween.scrollTrigger);
    }

    return () => instances.forEach((st) => st.kill());
  }, [reduced]);

  useEffect(() => {
    if (reduced) return;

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
      window.removeEventListener("mousemove", handleMove);
      io.disconnect();
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <div
      ref={wrapRef}
      className="pointer-events-none fixed inset-y-0 right-0 z-0 hidden opacity-0 lg:block"
      style={{
        width: "min(42vw, 520px)",
        WebkitMaskImage: "linear-gradient(to left, black 50%, transparent 100%)",
        maskImage: "linear-gradient(to left, black 50%, transparent 100%)",
      }}
      aria-hidden
    >
      <div
        className="absolute left-1/2 top-1/2 h-[min(85vh,720px)] w-full -translate-x-1/2 -translate-y-1/2"
        style={{
          background:
            "radial-gradient(circle, rgba(103,232,249,0.12) 0%, rgba(139,92,246,0.06) 40%, transparent 70%)",
        }}
      />

      <Canvas
        dpr={1}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance", stencil: false }}
        camera={{ position: [0, 0, 4.2], fov: 40 }}
        frameloop={active ? "always" : "never"}
        style={{ background: "transparent", pointerEvents: "none" }}
        events={undefined}
      >
        <Suspense fallback={null}>
          <NeuralVectorScene pose={pose} scroll={scroll} mouse={mouse} intro={intro} />
        </Suspense>
      </Canvas>

      <p
        ref={labelRef}
        className="absolute bottom-[14%] right-[8%] font-mono text-[11px] uppercase tracking-[0.22em] text-cyan-200/45"
      >
        {label}
      </p>
    </div>
  );
}
