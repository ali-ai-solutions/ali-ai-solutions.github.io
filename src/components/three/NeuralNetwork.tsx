import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import * as THREE from "three";
import { useReducedMotion } from "framer-motion";

const NODE_COUNT = 14;

function fibonacciSphere(count: number, radius: number): THREE.Vector3[] {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i < count; i++) {
    const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    pts.push(
      new THREE.Vector3(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.sin(phi) * Math.sin(theta),
        radius * Math.cos(phi)
      )
    );
  }
  return pts;
}

function nearestNeighborEdges(points: THREE.Vector3[], neighborsPerNode: number) {
  const edges = new Set<string>();
  points.forEach((point, i) => {
    const distances = points
      .map((other, j) => ({ j, dist: i === j ? Infinity : point.distanceTo(other) }))
      .sort((a, b) => a.dist - b.dist)
      .slice(0, neighborsPerNode);

    distances.forEach(({ j }) => {
      const key = i < j ? `${i}-${j}` : `${j}-${i}`;
      edges.add(key);
    });
  });

  return Array.from(edges).map((key) => {
    const [a, b] = key.split("-").map(Number);
    return [points[a], points[b]] as const;
  });
}

function Node({ position }: { position: THREE.Vector3 }) {
  const ref = useRef<THREE.Mesh>(null);
  const reduceMotion = useReducedMotion();
  const offset = useMemo(() => Math.random() * Math.PI * 2, []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = reduceMotion ? 0 : clock.getElapsedTime();
    ref.current.scale.setScalar(1 + Math.sin(t * 1.2 + offset) * 0.18);
  });

  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[0.055, 12, 12]} />
      <meshStandardMaterial
        color="#fff7ed"
        emissive="#ea580c"
        emissiveIntensity={1.5}
        toneMapped={false}
      />
    </mesh>
  );
}

export function NeuralNetwork() {
  const groupRef = useRef<THREE.Group>(null);
  const reduceMotion = useReducedMotion();

  const nodes = useMemo(() => fibonacciSphere(NODE_COUNT, 1.5), []);
  const edges = useMemo(() => nearestNeighborEdges(nodes, 2), [nodes]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    if (!reduceMotion) {
      groupRef.current.rotation.y += delta * 0.12;
    }
    const targetX = state.pointer.y * 0.15;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.03);
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <sphereGeometry args={[0.22, 24, 24]} />
        <meshStandardMaterial
          color="#fbf9f5"
          emissive="#ea580c"
          emissiveIntensity={0.4}
          roughness={0.15}
          metalness={0.15}
        />
      </mesh>

      {edges.map(([a, b], i) => (
        <Line key={i} points={[a, b]} color="#ea580c" transparent opacity={0.28} lineWidth={1} />
      ))}

      {nodes.map((pos, i) => (
        <Node key={i} position={pos} />
      ))}
    </group>
  );
}
