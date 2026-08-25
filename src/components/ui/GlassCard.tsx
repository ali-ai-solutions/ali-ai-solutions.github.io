import type { ReactNode } from "react";
import { useRef, useState } from "react";

export function GlassCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [glow, setGlow] = useState({ x: 50, y: 50, active: false });

  return (
    <div
      ref={ref}
      onMouseMove={(e) => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        setGlow({
          x: ((e.clientX - rect.left) / rect.width) * 100,
          y: ((e.clientY - rect.top) / rect.height) * 100,
          active: true,
        });
      }}
      onMouseLeave={() => setGlow((g) => ({ ...g, active: false }))}
      style={{
        background: glow.active
          ? `radial-gradient(280px circle at ${glow.x}% ${glow.y}%, rgba(234,88,12,0.10), transparent 70%), linear-gradient(160deg, rgba(255,255,255,0.86), rgba(250,247,241,0.72))`
          : undefined,
      }}
      className={`glass-panel group relative rounded-2xl transition-[border-color,transform] duration-300 hover:border-(--color-hairline-strong) ${className}`}
    >
      {children}
    </div>
  );
}
