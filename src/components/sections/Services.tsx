import {
  Compass,
  Workflow,
  Sparkles,
  Bot,
  Link2,
  Puzzle,
  Gauge,
  Target,
} from "lucide-react";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { GlassCard } from "../ui/GlassCard";
import { SERVICES } from "../../lib/constants";

const ICONS = [Compass, Workflow, Sparkles, Bot, Link2, Puzzle, Gauge, Target];

export function Services() {
  return (
    <section id="services" className="relative py-28 md:py-36">
      <Container className="flex flex-col gap-16">
        <SectionHeading
          eyebrow="What Ali Does"
          title="AI Services Built Around Real Business Problems"
          description="A focused set of services covering strategy, automation and custom AI development — each one grounded in practical implementation."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, i) => {
            const Icon = ICONS[i];
            return (
              <Reveal key={service.title} delay={(i % 4) * 0.06}>
                <GlassCard className="flex h-full flex-col gap-5 p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-(--color-hairline-strong) text-(--color-mocha-light)">
                      <Icon size={20} strokeWidth={1.6} />
                    </div>
                    <span className="text-xs font-semibold text-(--color-mist-dim)">
                      {service.tag}
                    </span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-lg font-semibold text-(--color-ivory)">
                      {service.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-(--color-mist)">
                      {service.description}
                    </p>
                  </div>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
