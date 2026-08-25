import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";
import { LinkButton } from "../ui/Button";

export function FinalCTA() {
  return (
    <section className="relative py-24">
      <Container>
        <Reveal>
          <div className="glass-panel noise-overlay relative flex flex-col items-center gap-6 overflow-hidden rounded-[2rem] px-8 py-16 text-center sm:px-16">
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-(--color-mocha)/12 blur-[120px]" />
            <h2 className="relative text-balance text-3xl font-semibold leading-tight text-(--color-ivory) sm:text-4xl md:text-5xl">
              Have an AI Challenge?
              <br />
              Let's turn it into a practical solution.
            </h2>
            <LinkButton href="#contact" variant="primary" className="relative mt-2">
              Start a Conversation
            </LinkButton>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
