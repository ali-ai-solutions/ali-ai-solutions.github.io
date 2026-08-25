import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { GlassCard } from "../ui/GlassCard";
import { PROJECT_PLACEHOLDERS } from "../../lib/constants";
import { WorkflowMockup, ReceptionistMockup, SchedulingMockup } from "./ProjectMockups";

const MOCKUPS = {
  workflow: WorkflowMockup,
  receptionist: ReceptionistMockup,
  scheduling: SchedulingMockup,
};

export function Projects() {
  return (
    <section id="results" className="relative py-28 md:py-36">
      <Container className="flex flex-col gap-16">
        <SectionHeading
          eyebrow="Selected Work"
          title="Selected AI Solutions"
          description="Case studies are being prepared as engagements complete. These are concept previews of the type of work in progress — not completed client projects."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {PROJECT_PLACEHOLDERS.map((project, i) => {
            const Mockup = MOCKUPS[project.mockup];
            return (
              <Reveal key={project.title} delay={i * 0.08}>
                <GlassCard className="group flex h-full flex-col gap-6 overflow-hidden p-6">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-(--color-hairline)">
                    <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.04]">
                      <Mockup />
                    </div>
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-(--color-ink)/10 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <span className="absolute right-2.5 top-2.5 rounded-full border border-(--color-hairline-strong) bg-(--color-surface)/90 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wide text-(--color-mist)">
                      Concept
                    </span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.15em] text-(--color-mocha)">
                      {project.category}
                    </span>
                    <h3 className="text-lg font-semibold text-(--color-ivory)">{project.title}</h3>
                    <p className="text-sm leading-relaxed text-(--color-mist)">
                      {project.description}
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
