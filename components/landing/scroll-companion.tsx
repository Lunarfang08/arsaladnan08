"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

type Pose = {
  rotX: number;
  rotY: number;
  rotZ: number;
  scale: number;
  y: number;
  emissive: number;
  ringSpeed: number;
};

const SECTION_POSES: Record<string, Pose> = {
  hero: { rotX: 0.12, rotY: 0, rotZ: 0, scale: 1.12, y: 0.08, emissive: 0.18, ringSpeed: 0.22 },
  features: { rotX: -0.28, rotY: 0.65, rotZ: 0.08, scale: 1.08, y: 0, emissive: 0.26, ringSpeed: 0.32 },
  projects: { rotX: 0.35, rotY: 1.1, rotZ: -0.12, scale: 1.15, y: -0.12, emissive: 0.32, ringSpeed: 0.42 },
  skills: { rotX: -0.45, rotY: -0.75, rotZ: 0.18, scale: 1.18, y: 0.05, emissive: 0.28, ringSpeed: 0.38 },
  "how-it-works": { rotX: 0.18, rotY: 0.35, rotZ: -0.22, scale: 1.06, y: -0.06, emissive: 0.22, ringSpeed: 0.28 },
  experience: { rotX: -0.15, rotY: -1.05, rotZ: 0.1, scale: 1.1, y: 0.1, emissive: 0.24, ringSpeed: 0.25 },
  cta: { rotX: 0, rotY: Math.PI * 2, rotZ: 0, scale: 1.2, y: 0, emissive: 0.35, ringSpeed: 0.5 },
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

const SECTION_IDS = Object.keys(SECTION_POSES);

function CompanionPrism({
  pose,
  scroll,
  mouse,
}: {
  pose: React.MutableRefObject<Pose>;
  scroll: React.MutableRefObject<{ progress: number }>;
  mouse: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const group = useRef<THREE.Group>(null);
  const prism = useRef<THREE.Mesh>(null);
  const ring = useRef<THREE.Mesh>(null);
  const core = useRef<THREE.Mesh>(null);
  const material = useRef<THREE.MeshStandardMaterial>(null);
  const smooth = useRef({ ...SECTION_POSES.hero });

  useFrame((state) => {
    if (!group.current || !prism.current || !ring.current) return;

    const t = state.clock.elapsedTime;
    const target = pose.current;
    const s = smooth.current;
    const lerp = 0.06;

    s.rotX += (target.rotX - s.rotX) * lerp;
    s.rotY += (target.rotY - s.rotY) * lerp;
    s.rotZ += (target.rotZ - s.rotZ) * lerp;
    s.scale += (target.scale - s.scale) * lerp;
    s.y += (target.y - s.y) * lerp;
    s.emissive += (target.emissive - s.emissive) * lerp;
    s.ringSpeed += (target.ringSpeed - s.ringSpeed) * lerp;

    const scrollSpin = scroll.current.progress * Math.PI * 1.6;
    const { x: mx, y: my } = mouse.current;

    group.current.rotation.x = s.rotX + Math.sin(t * 0.18) * 0.06 + my * 0.14;
    group.current.rotation.y = s.rotY + scrollSpin + t * 0.08 + mx * 0.18;
    group.current.rotation.z = s.rotZ + mx * 0.06;
    group.current.position.y = s.y + Math.sin(t * 0.35) * 0.05;
    group.current.scale.setScalar(s.scale);

    prism.current.rotation.y += 0.003;
    ring.current.rotation.z = t * s.ringSpeed;
    ring.current.rotation.x = Math.PI / 2.5 + Math.sin(t * 0.25) * 0.1;

    if (core.current) {
      const pulse = 0.9 + Math.sin(t * 1.4) * 0.1;
      core.current.scale.setScalar(pulse);
    }

    if (material.current) {
      material.current.emissiveIntensity = s.emissive;
    }
  });

  return (
    <group ref={group}>
      <mesh ref={core}>
        <sphereGeometry args={[0.34, 16, 16]} />
        <meshBasicMaterial color="#67e8f9" transparent opacity={0.16} depthWrite={false} />
      </mesh>

      <mesh ref={prism}>
        <octahedronGeometry args={[1.05, 0]} />
        <meshStandardMaterial
          ref={material}
          color="#1e293b"
          emissive="#0ea5e9"
          emissiveIntensity={0.18}
          metalness={0.92}
          roughness={0.28}
          flatShading
        />
      </mesh>

      <mesh scale={1.02}>
        <octahedronGeometry args={[1.05, 0]} />
        <meshBasicMaterial color="#94a3b8" wireframe transparent opacity={0.32} />
      </mesh>

      <mesh ref={ring}>
        <torusGeometry args={[1.58, 0.009, 6, 72]} />
        <meshBasicMaterial color="#e2e8f0" transparent opacity={0.38} />
      </mesh>
    </group>
  );
}

function OrbitDust({ scroll }: { scroll: React.MutableRefObject<{ progress: number }> }) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const count = 22;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const r = 1.75 + (i % 5) * 0.14;
      pos[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = Math.sin(a * 1.6) * 0.55;
      pos[i * 3 + 2] = Math.sin(a) * r * 0.5;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.elapsedTime;
    pointsRef.current.rotation.y = t * 0.04 + scroll.current.progress * 0.4;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.026}
        color="#cbd5e1"
        transparent
        opacity={0.5}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

export function ScrollCompanion() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const pose = useRef<Pose>({ ...SECTION_POSES.hero });
  const scroll = useRef({ progress: 0 });
  const mouse = useRef({ x: 0, y: 0 });
  const [active, setActive] = useState(true);
  const [label, setLabel] = useState(SECTION_LABELS.hero);
  const reduced = prefersReducedMotion();

  useEffect(() => {
    if (reduced) return;

    const instances: ScrollTrigger[] = [];

    SECTION_IDS.forEach((id) => {
      const section = document.getElementById(id);
      if (!section) return;

      const st = ScrollTrigger.create({
        trigger: section,
        start: "top 55%",
        end: "bottom 45%",
        onEnter: () => {
          gsap.to(pose.current, {
            ...SECTION_POSES[id],
            duration: 1.4,
            ease: "power2.inOut",
            overwrite: true,
          });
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
          gsap.to(pose.current, {
            ...SECTION_POSES[id],
            duration: 1.4,
            ease: "power2.inOut",
            overwrite: true,
          });
          setLabel(SECTION_LABELS[id]);
          if (labelRef.current) {
            gsap.fromTo(
              labelRef.current,
              { opacity: 0, y: 8 },
              { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }
            );
          }
        },
      });

      instances.push(st);
    });

    const main = document.querySelector("main");
    if (main) {
      const scrollTween = gsap.to(scroll.current, {
        progress: 1,
        ease: "none",
        scrollTrigger: {
          trigger: main,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.2,
        },
      });
      if (scrollTween.scrollTrigger) instances.push(scrollTween.scrollTrigger);
    }

    return () => {
      instances.forEach((st) => st.kill());
    };
  }, [reduced]);

  useEffect(() => {
    if (reduced) return;

    let ticking = false;
    const handleMove = (e: MouseEvent) => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
        mouse.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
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
      className="pointer-events-none fixed inset-y-0 right-0 z-[35] hidden w-[42vw] max-w-[620px] lg:block"
      aria-hidden
    >
      <div className="absolute inset-0 bg-gradient-to-l from-cyan-500/[0.04] via-transparent to-transparent" />
      <div
        className="absolute right-[8%] top-1/2 h-[480px] w-[480px] -translate-y-1/2 rounded-full opacity-30"
        style={{
          background:
            "radial-gradient(circle, rgba(14,165,233,0.18) 0%, rgba(100,116,139,0.06) 45%, transparent 70%)",
        }}
      />

      <div className="absolute inset-0">
        <Canvas
          dpr={1}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
            stencil: false,
          }}
          camera={{ position: [0, 0.1, 4.6], fov: 36 }}
          frameloop={active ? "always" : "never"}
          style={{ background: "transparent", pointerEvents: "none" }}
          events={undefined}
        >
          <Suspense fallback={null}>
            <ambientLight intensity={0.45} />
            <directionalLight position={[3.5, 2.5, 2]} intensity={1.1} color="#f1f5f9" />
            <directionalLight position={[-2, -1, 1]} intensity={0.35} color="#67e8f9" />
            <CompanionPrism pose={pose} scroll={scroll} mouse={mouse} />
            <OrbitDust scroll={scroll} />
          </Suspense>
        </Canvas>
      </div>

      <p
        ref={labelRef}
        className="absolute bottom-[18%] right-[12%] font-mono text-[11px] uppercase tracking-[0.22em] text-white/45"
      >
        {label}
      </p>
    </div>
  );
}
