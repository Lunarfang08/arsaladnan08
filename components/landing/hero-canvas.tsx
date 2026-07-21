"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

type ScrollProxy = { progress: number; mouseX: number; mouseY: number };

function SignalPrism({ scroll }: { scroll: React.MutableRefObject<ScrollProxy> }) {
  const group = useRef<THREE.Group>(null);
  const prism = useRef<THREE.Mesh>(null);
  const ring = useRef<THREE.Mesh>(null);
  const core = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!group.current || !prism.current || !ring.current) return;

    const t = state.clock.elapsedTime;
    const { progress, mouseX, mouseY } = scroll.current;

    group.current.rotation.y = t * 0.12 + progress * Math.PI * 0.85;
    group.current.rotation.x =
      Math.sin(t * 0.18) * 0.1 + progress * 0.28 + mouseY * 0.12;
    group.current.rotation.z = mouseX * 0.08;
    group.current.position.y = Math.sin(t * 0.35) * 0.06 - progress * 0.45;
    group.current.position.x = THREE.MathUtils.lerp(
      group.current.position.x,
      0.35 + mouseX * 0.15,
      0.05
    );

    prism.current.rotation.y += 0.004;
    ring.current.rotation.z = t * 0.22;
    ring.current.rotation.x = Math.PI / 2.6 + Math.sin(t * 0.25) * 0.08;

    if (core.current) {
      const pulse = 0.92 + Math.sin(t * 1.4) * 0.08;
      core.current.scale.setScalar(pulse);
    }
  });

  return (
    <group ref={group} position={[0.35, 0.05, 0]} scale={1.15}>
      <mesh ref={core}>
        <sphereGeometry args={[0.32, 16, 16]} />
        <meshBasicMaterial color="#67e8f9" transparent opacity={0.14} depthWrite={false} />
      </mesh>

      <mesh ref={prism}>
        <octahedronGeometry args={[1.05, 0]} />
        <meshStandardMaterial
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
        <meshBasicMaterial color="#94a3b8" wireframe transparent opacity={0.28} />
      </mesh>

      <mesh ref={ring}>
        <torusGeometry args={[1.55, 0.008, 6, 64]} />
        <meshBasicMaterial color="#e2e8f0" transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

function DustField({ scroll }: { scroll: React.MutableRefObject<ScrollProxy> }) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const count = 18;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const r = 1.6 + (i % 4) * 0.18;
      pos[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = Math.sin(a * 1.7) * 0.7;
      pos[i * 3 + 2] = Math.sin(a) * r * 0.55;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.elapsedTime;
    pointsRef.current.rotation.y = t * 0.05 + scroll.current.progress * 0.35;
    pointsRef.current.rotation.x = scroll.current.mouseY * 0.06;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.028}
        color="#cbd5e1"
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function SceneRig({ scroll }: { scroll: React.MutableRefObject<ScrollProxy> }) {
  const { camera } = useThree();

  useFrame(() => {
    const { progress, mouseX, mouseY } = scroll.current;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, mouseX * 0.28, 0.05);
    camera.position.y = THREE.MathUtils.lerp(
      camera.position.y,
      0.12 + mouseY * 0.16 - progress * 0.25,
      0.05
    );
    camera.lookAt(0.25, 0, 0);
  });

  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[3.5, 2.5, 2]} intensity={1.1} color="#f1f5f9" />
      <directionalLight position={[-2, -1, 1]} intensity={0.35} color="#67e8f9" />
      <SignalPrism scroll={scroll} />
      <DustField scroll={scroll} />
    </>
  );
}

export function HeroCanvas() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const scroll = useRef<ScrollProxy>({ progress: 0, mouseX: 0, mouseY: 0 });
  const [active, setActive] = useState(true);
  const reduced = prefersReducedMotion();

  // Plain useEffect — avoids useGSAP hook-order issues under Fast Refresh
  useEffect(() => {
    if (reduced) return;

    const hero = document.getElementById("hero");
    if (!hero) return;

    const tween = gsap.to(scroll.current, {
      progress: 1,
      ease: "none",
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: "bottom top",
        scrub: 0.8,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [reduced]);

  useEffect(() => {
    if (reduced) return;

    let ticking = false;
    const handleMove = (e: MouseEvent) => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        scroll.current.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
        scroll.current.mouseY = -((e.clientY / window.innerHeight) * 2 - 1);
        ticking = false;
      });
    };

    window.addEventListener("mousemove", handleMove, { passive: true });

    const el = wrapRef.current;
    const io = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { threshold: 0.08 }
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
      className="pointer-events-none absolute inset-y-0 right-0 z-[1] w-full lg:w-[52%] opacity-55 lg:opacity-80"
      aria-hidden
    >
      <Canvas
        dpr={1}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          stencil: false,
          depth: true,
        }}
        camera={{ position: [0, 0.15, 4.4], fov: 38, near: 0.1, far: 30 }}
        frameloop={active ? "always" : "never"}
        style={{ background: "transparent", pointerEvents: "none" }}
        // Decorative scene — skip R3F pointer connect (avoids Provider null crash)
        events={undefined}
      >
        <Suspense fallback={null}>
          <SceneRig scroll={scroll} />
        </Suspense>
      </Canvas>
    </div>
  );
}
