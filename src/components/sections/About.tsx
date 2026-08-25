import { lazy, Suspense } from "react";
import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";

// Three.js is heavy — split it into its own chunk so the rest of the site
// stays fast on first load while the 3D scene streams in behind it.
const AboutScene = lazy(() =>
  import("../three/AboutScene").then((m) => ({ default: m.AboutScene }))
);

function ScenePlaceholder() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="h-40 w-40 rounded-full bg-(--color-mocha)/10 blur-[70px]" />
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="relative py-28 md:py-36">
      <Container className="grid items-center gap-16 lg:grid-cols-2">
        <Reveal>
          <div className="relative mx-auto aspect-square w-full max-w-sm">
            <div
              className="absolute -inset-6 rounded-[2rem] bg-(--color-mocha)/10 blur-3xl"
              aria-hidden
            />
            <div className="glass-panel noise-overlay relative h-full w-full overflow-hidden rounded-[1.75rem]">
              <Suspense fallback={<ScenePlaceholder />}>
                <AboutScene />
              </Suspense>
            </div>
          </div>
        </Reveal>

        <div className="flex flex-col gap-6">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-(--color-mocha)">
              Meet Ali
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 className="text-balance text-3xl font-semibold leading-tight text-(--color-ivory) sm:text-4xl md:text-5xl">
              AI Consultant & AI Solutions Specialist
            </h2>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="text-balance text-base leading-relaxed text-(--color-mist) md:text-lg">
              Ali works with businesses to find where AI actually makes
              sense — then designs and builds the system that gets it done.
              That means understanding the workflow first, not starting
              with a piece of technology and looking for a use case.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <p className="text-balance text-base leading-relaxed text-(--color-mist) md:text-lg">
              The work spans AI strategy, intelligent automation and custom
              AI agents, always aimed at reducing repetitive work and
              helping teams operate more efficiently. Every engagement is
              scoped around a real business problem and measured against a
              real outcome.
            </p>
          </Reveal>

          <Reveal delay={0.32}>
            <div className="mt-2 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {["AI Consultant", "Solutions Specialist", "Problem Solver", "Tech Strategist"].map(
                (role) => (
                  <div
                    key={role}
                    className="rounded-xl border border-(--color-hairline) px-3 py-3 text-center text-xs font-medium text-(--color-mist)"
                  >
                    {role}
                  </div>
                )
              )}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
