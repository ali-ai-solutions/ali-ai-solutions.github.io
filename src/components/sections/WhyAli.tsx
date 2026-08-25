import { Check } from "lucide-react";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { WHY_ALI_POINTS } from "../../lib/constants";

export function WhyAli() {
  return (
    <section className="relative border-y border-(--color-hairline) bg-(--color-ink-soft) py-28 md:py-36">
      <Container className="flex flex-col gap-16">
        <SectionHeading
          eyebrow="Why Ali"
          title="Why Businesses Choose AI That Actually Works"
          align="center"
        />

        <div className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-2">
          {WHY_ALI_POINTS.map((point, i) => (
            <Reveal key={point.title} delay={(i % 4) * 0.06}>
              <div className="flex gap-4 rounded-2xl border border-(--color-hairline) p-5">
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-(--color-mocha)/15 text-(--color-mocha-light)">
                  <Check size={14} strokeWidth={2.5} />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-sm font-semibold text-(--color-ivory)">{point.title}</h3>
                  <p className="text-sm leading-relaxed text-(--color-mist)">{point.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
