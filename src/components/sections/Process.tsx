import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { PROCESS_STEPS } from "../../lib/constants";

export function Process() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 0.75", "end 0.4"],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 80, damping: 24, mass: 0.4 });

  return (
    <section id="process" className="relative py-28 md:py-36">
      <Container className="flex flex-col gap-16">
        <SectionHeading
          eyebrow="How We Work"
          title="From Problem to Intelligent Solution"
          description="A clear, structured process — so you always know what's happening and why."
        />

        <div ref={trackRef} className="relative mx-auto w-full max-w-3xl">
          <div className="absolute left-[27px] top-2 bottom-2 w-px bg-(--color-hairline-strong) sm:left-[31px]" />
          <motion.div
            style={{ scaleY: lineScale }}
            className="absolute left-[27px] top-2 bottom-2 w-px origin-top bg-gradient-to-b from-(--color-mocha-light) to-(--color-mocha-dark) sm:left-[31px]"
          />

          <ul className="flex flex-col gap-12">
            {PROCESS_STEPS.map((step, i) => (
              <Reveal key={step.tag} delay={i * 0.06} as="li">
                <div className="relative flex gap-6 pl-0">
                  <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-(--color-hairline-strong) bg-(--color-ink-soft) text-sm font-bold text-(--color-mocha-light) sm:h-16 sm:w-16">
                    {step.tag}
                  </div>
                  <div className="flex flex-col gap-1.5 pt-2">
                    <h3 className="text-xl font-semibold text-(--color-ivory)">{step.title}</h3>
                    <p className="max-w-lg text-sm leading-relaxed text-(--color-mist) md:text-base">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
