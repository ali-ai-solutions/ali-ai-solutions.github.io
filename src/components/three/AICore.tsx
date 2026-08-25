import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Icosahedron, Line } from "@react-three/drei";
import * as THREE from "three";
import { useReducedMotion } from "framer-motion";

function OrbitRing({ radius, tilt, speed, points = 96 }: { radius: number; tilt: number; speed: number; points?: number }) {
  const ref = useRef<THREE.Group>(null);
  const reduceMotion = useReducedMotion();

  const positions = useMemo(() => {
    const pts: [number, number, number][] = [];
    for (let i = 0; i <= points; i++) {
      const a = (i / points) * Math.PI * 2;
      pts.push([Math.cos(a) * radius, 0, Math.sin(a) * radius]);
    }
    return pts;
  }, [radius, points]);

  useFrame((_, delta) => {
    if (!ref.current || reduceMotion) return;
    ref.current.rotation.z += delta * speed;
  });

  return (
    <group ref={ref} rotation={[tilt, 0, 0]}>
      <Line points={positions} color="#ea580c" transparent opacity={0.32} lineWidth={1} />
    </group>
  );
}

function Node({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  const ref = useRef<THREE.Mesh>(null);
  const reduceMotion = useReducedMotion();
  const offset = useMemo(() => Math.random() * Math.PI * 2, []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = reduceMotion ? 0 : clock.getElapsedTime();
    ref.current.scale.setScalar(scale * (1 + Math.sin(t * 1.4 + offset) * 0.15));
  });

  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[0.045, 12, 12]} />
      <meshStandardMaterial
        color="#fff7ed"
        emissive="#ea580c"
        emissiveIntensity={1.6}
        toneMapped={false}
      />
    </mesh>
  );
}

export function AICore() {
  const coreRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const reduceMotion = useReducedMotion();

  const nodePositions = useMemo<[number, number, number][]>(() => {
    const pts: [number, number, number][] = [];
    const count = 10;
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 1.45;
      pts.push([
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta),
        r * Math.cos(phi),
      ]);
    }
    return pts;
  }, []);

  useFrame((state, delta) => {
    if (coreRef.current && !reduceMotion) {
      coreRef.current.rotation.y += delta * 0.15;
      coreRef.current.rotation.x += delta * 0.05;
    }
    if (groupRef.current) {
      const targetX = state.pointer.y * 0.18;
      const targetY = state.pointer.x * 0.28;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.04);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, 0.04);
    }
  });

  return (
    <group ref={groupRef}>
      <Icosahedron ref={coreRef} args={[1, 6]}>
        <MeshDistortMaterial
          color="#fbf9f5"
          emissive="#ea580c"
          emissiveIntensity={0.16}
          roughness={0.12}
          metalness={0.15}
          distort={0.28}
          speed={reduceMotion ? 0 : 1.1}
        />
      </Icosahedron>

      <OrbitRing radius={1.9} tilt={Math.PI / 2.4} speed={0.06} />
      <OrbitRing radius={2.3} tilt={Math.PI / 3.2} speed={-0.045} />

      {nodePositions.map((pos, i) => (
        <Node key={i} position={pos} scale={0.8 + (i % 3) * 0.2} />
      ))}
    </group>
  );
}
