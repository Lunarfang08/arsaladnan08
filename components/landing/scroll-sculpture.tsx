"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Group, Mesh } from "three";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

function PrismRig({ progress }: { progress: React.MutableRefObject<{ value: number }> }) {
  const group = useRef<Group>(null);
  const wire = useRef<Mesh>(null);

  useFrame((state) => {
    if (!group.current || !wire.current) return;
    const t = state.clock.elapsedTime;
    const p = progress.current.value;
    group.current.rotation.y = t * 0.2 + p * 0.9;
    group.current.rotation.x = Math.sin(t * 0.35) * 0.15 + p * 0.5;
    group.current.position.y = Math.sin(t * 0.5) * 0.06;
    wire.current.rotation.y = -t * 0.12;
  });

  return (
    <group ref={group} scale={1.05}>
      <mesh>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#1e293b"
          emissive="#0ea5e9"
          emissiveIntensity={0.2}
          metalness={0.9}
          roughness={0.3}
          flatShading
        />
      </mesh>
      <mesh ref={wire} scale={1.03}>
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial color="#94a3b8" wireframe transparent opacity={0.3} />
      </mesh>
      <mesh rotation={[Math.PI / 2.5, 0.2, 0]}>
        <torusGeometry args={[1.45, 0.006, 6, 48]} />
        <meshBasicMaterial color="#e2e8f0" transparent opacity={0.3} />
      </mesh>
      <ambientLight intensity={0.45} />
      <directionalLight position={[2, 2, 2]} intensity={1} color="#f1f5f9" />
      <directionalLight position={[-2, -1, 1]} intensity={0.3} color="#67e8f9" />
    </group>
  );
}

interface ScrollSculptureProps {
  triggerId: string;
  className?: string;
}

export function ScrollSculpture({ triggerId, className = "" }: ScrollSculptureProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const progress = useRef({ value: 0 });
  const [active, setActive] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setActive(entry.isIntersecting);
        if (entry.isIntersecting) setReady(true);
      },
      { rootMargin: "80px", threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const section = document.getElementById(triggerId);
    if (!section) return;

    const tween = gsap.to(progress.current, {
      value: 1,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        scrub: 0.8,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [triggerId]);

  if (prefersReducedMotion()) return null;

  return (
    <div
      ref={wrapRef}
      className={`pointer-events-none absolute inset-0 z-0 ${className}`}
      aria-hidden
    >
      {ready && (
        <div className="absolute right-[-5%] top-1/2 h-[280px] w-[280px] -translate-y-1/2 opacity-40 lg:right-[4%] lg:h-[380px] lg:w-[380px] lg:opacity-55">
          <Canvas
            dpr={1}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance", stencil: false }}
            camera={{ position: [0, 0, 3.8], fov: 38 }}
            frameloop={active ? "always" : "never"}
            style={{ pointerEvents: "none" }}
            events={undefined}
          >
            <Suspense fallback={null}>
              <PrismRig progress={progress} />
            </Suspense>
          </Canvas>
        </div>
      )}
    </div>
  );
}
