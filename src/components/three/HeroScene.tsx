import { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { AICore } from "./AICore";
import { ParticleField } from "./ParticleField";
import { isWebGLAvailable } from "../../lib/webgl";

function FallbackGlow() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="h-64 w-64 rounded-full bg-(--color-mocha)/20 blur-[90px] sm:h-80 sm:w-80" />
      <div className="absolute h-40 w-40 rounded-full border border-(--color-hairline-strong) sm:h-52 sm:w-52" />
    </div>
  );
}

export function HeroScene() {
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
      camera={{ position: [0, 0, 6], fov: 42 }}
      aria-hidden
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.85} color="#ffffff" />
        <pointLight position={[4, 3, 5]} intensity={22} color="#f97316" />
        <pointLight position={[-4, -2, -3]} intensity={8} color="#c2410c" />
        <pointLight position={[0, -3, 4]} intensity={16} color="#ffffff" />
        <AICore />
        <ParticleField count={isCompact ? 110 : 260} />
      </Suspense>
    </Canvas>
  );
}
