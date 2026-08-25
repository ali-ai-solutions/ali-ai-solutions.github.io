import { motion, useReducedMotion } from "framer-motion";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { SOLUTION_STEPS } from "../../lib/constants";

export function Solutions() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="solutions" className="relative border-y border-(--color-hairline) bg-(--color-ink-soft) py-28 md:py-36">
      <Container className="flex flex-col gap-16">
        <SectionHeading
          eyebrow="How It Comes Together"
          title="AI Solutions Built Around Your Business"
          description="Not a random AI tool bolted onto your stack — a system designed around what your business actually needs, one deliberate step at a time."
          align="center"
        />

        <div className="grid grid-cols-2 gap-x-4 gap-y-12 sm:grid-cols-3 lg:grid-cols-6 lg:gap-x-2">
          {SOLUTION_STEPS.map((step, i) => (
            <div key={step.tag} className="relative flex flex-col items-center gap-3 text-center">
              {i < SOLUTION_STEPS.length - 1 && (
                <motion.div
                  initial={{ scaleX: reduceMotion ? 1 : 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 + 0.15 }}
                  className="absolute left-1/2 top-8 hidden h-px w-full origin-left bg-gradient-to-r from-(--color-mocha) to-(--color-mocha)/10 lg:block"
                />
              )}

              <Reveal delay={i * 0.08} className="flex flex-col items-center gap-3">
                <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border border-(--color-hairline-strong) bg-(--color-surface) text-(--color-mocha-light)">
                  <span className="text-sm font-bold">{step.tag}</span>
                  <span className="absolute inset-0 -z-10 rounded-2xl bg-(--color-mocha)/10 blur-md" />
                </div>
                <h3 className="text-base font-semibold text-(--color-ivory)">{step.title}</h3>
                <p className="max-w-[10rem] text-xs leading-relaxed text-(--color-mist)">
                  {step.description}
                </p>
              </Reveal>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
