import { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { NeuralNetwork } from "./NeuralNetwork";
import { ParticleField } from "./ParticleField";
import { isWebGLAvailable } from "../../lib/webgl";

function FallbackGlow() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="h-48 w-48 rounded-full bg-(--color-mocha)/16 blur-[80px] sm:h-64 sm:w-64" />
      <div className="absolute h-32 w-32 rounded-full border border-(--color-hairline-strong) sm:h-44 sm:w-44" />
    </div>
  );
}

export function AboutScene() {
  // This component only ever mounts client-side (it's loaded via React.lazy),
  // so reading window synchronously in the initializer is safe here.
  const [supported] = useState(isWebGLAvailable);
  const [isCompact, setIsCompact] = useState(
    () => window.matchMedia("(max-width: 768px)").matches
  );

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const onChange = () => setIsCompact(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  if (!supported) return <FallbackGlow />;

  return (
    <Canvas
      dpr={[1, isCompact ? 1.5 : 2]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 5], fov: 45 }}
      aria-hidden
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.85} color="#ffffff" />
        <pointLight position={[3, 2, 4]} intensity={20} color="#f97316" />
        <pointLight position={[-3, -2, -2]} intensity={7} color="#c2410c" />
        <pointLight position={[0, -2, 3]} intensity={12} color="#ffffff" />
        <NeuralNetwork />
        <ParticleField count={isCompact ? 60 : 130} />
      </Suspense>
    </Canvas>
  );
}
