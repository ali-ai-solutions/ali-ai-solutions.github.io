import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from "react";
import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

type Variant = "primary" | "ghost";

// framer-motion redefines these event handlers with its own event types,
// which conflict with the native DOM event types of the same name.
type MotionConflictingProps =
  | "onDrag"
  | "onDragStart"
  | "onDragEnd"
  | "onDragEnter"
  | "onDragLeave"
  | "onDragOver"
  | "onDragExit"
  | "onAnimationStart"
  | "onAnimationEnd"
  | "onAnimationIteration";

type NativeButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, MotionConflictingProps>;
type NativeAnchorProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, MotionConflictingProps>;

const base =
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2";

const variants: Record<Variant, string> = {
  primary:
    "bg-(--color-mocha) text-(--color-ink) hover:bg-(--color-mocha-light)",
  ghost:
    "border border-(--color-hairline-strong) text-(--color-ivory) hover:border-(--color-mocha) hover:text-(--color-mocha-light)",
};

function useMagnetic() {
  const ref = useRef<HTMLElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const reduceMotion = useReducedMotion();

  const handlers = reduceMotion
    ? {}
    : {
        onMouseMove: (e: React.MouseEvent) => {
          const el = ref.current;
          if (!el) return;
          const rect = el.getBoundingClientRect();
          const relX = e.clientX - (rect.left + rect.width / 2);
          const relY = e.clientY - (rect.top + rect.height / 2);
          setOffset({ x: relX * 0.25, y: relY * 0.35 });
        },
        onMouseLeave: () => setOffset({ x: 0, y: 0 }),
      };

  return { ref, offset, handlers };
}

export function Button({
  children,
  variant = "primary",
  icon = true,
  className = "",
  ...props
}: {
  children: ReactNode;
  variant?: Variant;
  icon?: boolean;
  className?: string;
} & NativeButtonProps) {
  const { ref, offset, handlers } = useMagnetic();

  return (
    <motion.button
      ref={ref as React.Ref<HTMLButtonElement>}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 200, damping: 15, mass: 0.4 }}
      className={`${base} ${variants[variant]} ${className}`}
      {...handlers}
      {...props}
    >
      <span>{children}</span>
      {icon && (
        <ArrowUpRight
          size={16}
          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </motion.button>
  );
}

export function LinkButton({
  children,
  variant = "primary",
  icon = true,
  className = "",
  ...props
}: {
  children: ReactNode;
  variant?: Variant;
  icon?: boolean;
  className?: string;
} & NativeAnchorProps) {
  const { ref, offset, handlers } = useMagnetic();

  return (
    <motion.a
      ref={ref as React.Ref<HTMLAnchorElement>}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 200, damping: 15, mass: 0.4 }}
      className={`${base} ${variants[variant]} ${className}`}
      {...handlers}
      {...props}
    >
      <span>{children}</span>
      {icon && (
        <ArrowUpRight
          size={16}
          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </motion.a>
  );
}
