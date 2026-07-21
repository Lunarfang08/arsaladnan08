"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function KineticCoreScene({
  scroll,
  mouse,
}: {
  scroll: React.MutableRefObject<{ progress: number }>;
  mouse: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const sculpture = useRef<THREE.Group>(null);
  const bladeGroup = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Mesh>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const blades = useMemo(() => Array.from({ length: 8 }, (_, i) => (i / 8) * Math.PI * 2), []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const progress = scroll.current.progress;
    if (sculpture.current) {
      sculpture.current.rotation.x = 0.35 + progress * 1.25 + mouse.current.y * 0.1;
      sculpture.current.rotation.y = t * 0.12 + progress * Math.PI * 2.2 + mouse.current.x * 0.14;
      sculpture.current.rotation.z = -0.16 + Math.sin(t * 0.28) * 0.08;
    }
    if (bladeGroup.current) bladeGroup.current.rotation.z = -t * 0.11 - progress * Math.PI;
    if (ringA.current) ringA.current.rotation.x = t * 0.32 + progress * 2;
    if (ringB.current) ringB.current.rotation.y = -t * 0.25 - progress * 1.7;
    if (inner.current) {
      const pulse = 0.86 + Math.sin(t * 2.2) * 0.08;
      inner.current.scale.setScalar(pulse);
      inner.current.rotation.y = -t * 0.45;
    }
  });

  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 4, 5]} intensity={3.4} color="#e6fbff" />
      <directionalLight position={[-4, -2, 3]} intensity={2.1} color="#7c3aed" />
      <pointLight position={[0, 0, 2.8]} intensity={18} distance={7} color="#22d3ee" />
      <pointLight position={[-2.5, 1.8, 1]} intensity={10} distance={6} color="#8b5cf6" />

      <group ref={sculpture} scale={1.05}>
        <group ref={bladeGroup}>
          {blades.map((angle, index) => (
            <mesh
              key={angle}
              position={[Math.cos(angle) * 1.34, Math.sin(angle) * 1.34, index % 2 ? -0.12 : 0.12]}
              rotation={[index % 2 ? 0.28 : -0.28, 0.32, angle - Math.PI / 2]}
              castShadow
            >
              <coneGeometry args={[0.42, 1.42, 3, 1]} />
              <meshPhysicalMaterial
                color={index % 2 ? "#101827" : "#172033"}
                metalness={0.92}
                roughness={0.16}
                clearcoat={1}
                clearcoatRoughness={0.08}
                emissive={index % 2 ? "#312e81" : "#083344"}
                emissiveIntensity={0.52}
              />
            </mesh>
          ))}
        </group>

        <mesh castShadow receiveShadow>
          <icosahedronGeometry args={[1.02, 2]} />
          <meshPhysicalMaterial
            color="#111827"
            metalness={0.82}
            roughness={0.12}
            clearcoat={1}
            clearcoatRoughness={0.05}
            transmission={0.16}
            thickness={1.1}
            emissive="#0891b2"
            emissiveIntensity={0.22}
          />
        </mesh>

        <mesh scale={1.035}>
          <icosahedronGeometry args={[1.02, 2]} />
          <meshBasicMaterial color="#a5f3fc" wireframe transparent opacity={0.2} depthWrite={false} />
        </mesh>

        <mesh ref={inner}>
          <octahedronGeometry args={[0.52, 0]} />
          <meshStandardMaterial color="#ecfeff" emissive="#22d3ee" emissiveIntensity={3.2} metalness={0.3} roughness={0.08} />
        </mesh>

        <mesh ref={ringA} rotation={[0.8, 0.2, 0.3]}>
          <torusGeometry args={[1.78, 0.022, 8, 128]} />
          <meshStandardMaterial color="#cffafe" emissive="#22d3ee" emissiveIntensity={1.8} metalness={0.7} roughness={0.12} />
        </mesh>
        <mesh ref={ringB} rotation={[1.5, 0.4, -0.5]}>
          <torusGeometry args={[1.96, 0.014, 8, 128]} />
          <meshStandardMaterial color="#ddd6fe" emissive="#8b5cf6" emissiveIntensity={1.6} metalness={0.65} roughness={0.15} />
        </mesh>

        {blades.slice(0, 4).map((angle) => (
          <mesh key={`node-${angle}`} position={[Math.cos(angle) * 2.08, Math.sin(angle) * 2.08, 0]}>
            <octahedronGeometry args={[0.09, 0]} />
            <meshBasicMaterial color="#e0f2fe" />
          </mesh>
        ))}
      </group>
    </>
  );
}
