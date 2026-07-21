"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export type NeuralPose = {
  rotX: number;
  rotY: number;
  rotZ: number;
  scale: number;
  y: number;
  emissive: number;
  stream: number;
};

export const NEURAL_POSES: Record<string, NeuralPose> = {
  hero: { rotX: 0.15, rotY: 0, rotZ: 0, scale: 1.1, y: 0, emissive: 0.35, stream: 0.4 },
  features: { rotX: -0.35, rotY: 0.8, rotZ: 0.1, scale: 1.05, y: 0.1, emissive: 0.45, stream: 0.55 },
  impact: { rotX: -0.15, rotY: 0.35, rotZ: 0.05, scale: 1.02, y: 0.06, emissive: 0.4, stream: 0.48 },
  projects: { rotX: 0.4, rotY: 1.4, rotZ: -0.15, scale: 1.12, y: -0.15, emissive: 0.55, stream: 0.7 },
  "tech-stack": { rotX: 0.1, rotY: -0.5, rotZ: 0.08, scale: 1.0, y: 0, emissive: 0.38, stream: 0.45 },
  skills: { rotX: -0.5, rotY: -0.9, rotZ: 0.2, scale: 1.08, y: 0.05, emissive: 0.5, stream: 0.65 },
  "how-it-works": { rotX: 0.2, rotY: 0.45, rotZ: -0.2, scale: 1.04, y: -0.08, emissive: 0.42, stream: 0.5 },
  experience: { rotX: -0.2, rotY: -1.2, rotZ: 0.12, scale: 1.06, y: 0.12, emissive: 0.48, stream: 0.58 },
  cta: { rotX: 0, rotY: Math.PI * 2, rotZ: 0, scale: 1.15, y: 0, emissive: 0.65, stream: 0.85 },
};

function PlexusLines({ count = 22, spread = 2.2 }: { count?: number; spread?: number }) {
  const lines = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const r = spread * (0.55 + (i % 5) * 0.08);
      pts.push(
        new THREE.Vector3(
          Math.cos(a * 1.3) * r,
          Math.sin(a * 0.9) * r * 0.55,
          Math.sin(a) * r * 0.45
        )
      );
    }

    const positions: number[] = [];
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        if (pts[i].distanceTo(pts[j]) < spread * 0.95) {
          positions.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z);
        }
      }
    }
    return new Float32Array(positions);
  }, [count, spread]);

  return (
    <lineSegments>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[lines, 3]} />
      </bufferGeometry>
      <lineBasicMaterial color="#67e8f9" transparent opacity={0.14} depthWrite={false} />
    </lineSegments>
  );
}

function StreamArcs({ intensityRef }: { intensityRef: React.MutableRefObject<number> }) {
  const ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const intensity = intensityRef.current;
    ref.current.rotation.z = state.clock.elapsedTime * 0.04;
    ref.current.scale.setScalar(0.85 + intensity * 0.25);
  });

  return (
    <group ref={ref}>
      {[0, 1, 2].map((i) => (
        <mesh key={i} rotation={[0.4 + i * 0.5, i * 1.2, 0]}>
          <torusGeometry args={[1.85 + i * 0.15, 0.004, 4, 80, Math.PI * 0.65]} />
          <meshBasicMaterial
            color={i % 2 === 0 ? "#67e8f9" : "#a78bfa"}
            transparent
            opacity={0.2}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}

function NeuralCore({
  pose,
  scroll,
  mouse,
  intro,
}: {
  pose: React.MutableRefObject<NeuralPose>;
  scroll: React.MutableRefObject<{ progress: number; drift: number }>;
  mouse: React.MutableRefObject<{ x: number; y: number }>;
  intro: React.MutableRefObject<number>;
}) {
  const group = useRef<THREE.Group>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const knot = useRef<THREE.Mesh>(null);
  const core = useRef<THREE.Mesh>(null);
  const smooth = useRef({ ...NEURAL_POSES.hero });
  const streamRef = useRef(NEURAL_POSES.hero.stream);

  useFrame((state) => {
    if (!group.current) return;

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
    s.stream += (target.stream - s.stream) * lerp;
    streamRef.current = s.stream;

    const { x: mx, y: my } = mouse.current;
    const spin = scroll.current.progress * Math.PI * 1.4;
    const introScale = 0.3 + intro.current * 0.7;

    group.current.rotation.x = s.rotX + Math.sin(t * 0.2) * 0.06 + my * 0.12;
    group.current.rotation.y = s.rotY + spin + t * 0.06 + mx * 0.15;
    group.current.rotation.z = s.rotZ + mx * 0.05;
    group.current.position.y = s.y + Math.sin(t * 0.35) * 0.05 - scroll.current.drift * 0.002;
    group.current.scale.setScalar(s.scale * introScale);

    if (ringA.current) ringA.current.rotation.x = t * 0.18;
    if (ringB.current) ringB.current.rotation.y = -t * 0.14;
    if (knot.current) knot.current.rotation.z += 0.003;
    if (core.current) {
      const pulse = 0.88 + Math.sin(t * 1.5) * 0.12;
      core.current.scale.setScalar(pulse);
    }
  });

  return (
    <group ref={group}>
      <mesh ref={core}>
        <sphereGeometry args={[0.22, 16, 16]} />
        <meshBasicMaterial color="#67e8f9" transparent opacity={0.35} depthWrite={false} />
      </mesh>

      <mesh ref={ringA}>
        <torusGeometry args={[1.05, 0.012, 8, 96]} />
        <meshStandardMaterial
          color="#0f172a"
          emissive="#0ea5e9"
          emissiveIntensity={0.35}
          metalness={0.9}
          roughness={0.25}
          wireframe
        />
      </mesh>

      <mesh ref={ringB} rotation={[Math.PI / 2.4, 0.3, 0]}>
        <torusGeometry args={[1.22, 0.006, 6, 80]} />
        <meshBasicMaterial color="#a78bfa" transparent opacity={0.4} wireframe />
      </mesh>

      <mesh ref={knot} scale={0.55}>
        <torusKnotGeometry args={[0.65, 0.08, 64, 12, 2, 3]} />
        <meshStandardMaterial
          color="#1e293b"
          emissive="#67e8f9"
          emissiveIntensity={0.35}
          metalness={0.85}
          roughness={0.3}
          wireframe
        />
      </mesh>

      <StreamArcs intensityRef={streamRef} />
      <PlexusLines />
    </group>
  );
}

function NodeCloud({ scroll }: { scroll: React.MutableRefObject<{ progress: number }> }) {
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const count = 36;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const r = 1.5 + (i % 6) * 0.12;
      pos[i * 3] = Math.cos(a * 1.4) * r;
      pos[i * 3 + 1] = Math.sin(a * 0.8) * r * 0.6;
      pos[i * 3 + 2] = Math.sin(a) * r * 0.5;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.04 + scroll.current.progress * 0.3;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.035} color="#cbd5e1" transparent opacity={0.55} sizeAttenuation depthWrite={false} />
    </points>
  );
}

export function NeuralVectorScene({
  pose,
  scroll,
  mouse,
  intro,
}: {
  pose: React.MutableRefObject<NeuralPose>;
  scroll: React.MutableRefObject<{ progress: number; drift: number }>;
  mouse: React.MutableRefObject<{ x: number; y: number }>;
  intro: React.MutableRefObject<number>;
}) {
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 2, 2]} intensity={1.1} color="#f1f5f9" />
      <directionalLight position={[-2, -1, 1]} intensity={0.4} color="#67e8f9" />
      <pointLight position={[0, 0, 2]} intensity={0.6} color="#a78bfa" />
      <NeuralCore pose={pose} scroll={scroll} mouse={mouse} intro={intro} />
      <NodeCloud scroll={scroll} />
    </>
  );
}
