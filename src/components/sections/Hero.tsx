import { motion, useReducedMotion } from "framer-motion";
import { Container } from "../ui/Container";
import { LinkButton } from "../ui/Button";
import { ChevronDown } from "lucide-react";

const HERO_IMAGE_SRC = `${import.meta.env.BASE_URL}images/ali-hero-photo.jpg`;

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-32 pb-20"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-(--color-mocha)/10 blur-[140px]" />
        <div
          className="absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #ea580c 1px, transparent 1px), linear-gradient(to bottom, #ea580c 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      <Container className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        <div className="flex flex-col items-start gap-7">
          <motion.span
            initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-(--color-hairline-strong) px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-(--color-mocha-light)"
          >
            AI Consulting • Automation • Intelligent Systems
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-balance text-5xl font-bold leading-[1.05] tracking-tight text-(--color-ivory) sm:text-6xl md:text-7xl"
          >
            Turn AI Into Your{" "}
            <span className="bg-gradient-to-r from-(--color-mocha-light) via-(--color-mocha) to-(--color-mocha-dark) bg-clip-text text-transparent">
              Business Advantage.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-lg text-balance text-lg leading-relaxed text-(--color-mist)"
          >
            I design and build practical AI systems — intelligent automation,
            custom AI agents and workflow integrations — that remove
            repetitive work and create measurable outcomes.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-4"
          >
            <LinkButton href="#contact" variant="primary">
              Book a Consultation
            </LinkButton>
            <LinkButton href="#services" variant="ghost" icon={false}>
              Explore AI Solutions
            </LinkButton>
          </motion.div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[480px]">
          <div
            className="absolute -inset-4 rounded-full bg-(--color-mocha)/16 blur-[100px]"
            aria-hidden
          />
          <motion.div
            initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 overflow-hidden rounded-full drop-shadow-[0_30px_70px_rgba(20,18,14,0.18)]"
          >
            {/* The source photo is a square JPG with an inscribed circle
                (its corners are solid black, since JPG has no transparency).
                The circle already touches all four edges of the square, so
                this mask clips only the black corners — never the photo. */}
            <img
              src={HERO_IMAGE_SRC}
              alt="Ali, AI Consultant"
              className="h-full w-full object-cover"
            />
          </motion.div>
        </div>
      </Container>

      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-(--color-mist-dim) sm:flex"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <ChevronDown size={16} className={reduceMotion ? "" : "animate-bounce"} />
      </motion.a>
    </section>
  );
}
