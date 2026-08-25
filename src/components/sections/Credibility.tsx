import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";
import { TRUST_INDICATORS } from "../../lib/constants";

export function Credibility() {
  return (
    <section className="relative border-y border-(--color-hairline) bg-(--color-ink-soft) py-24">
      <Container className="flex flex-col items-center gap-12 text-center">
        <Reveal>
          <h2 className="text-balance max-w-3xl text-2xl font-semibold leading-snug text-(--color-ivory) sm:text-3xl md:text-4xl">
            AI isn't about adding more technology.
            <br className="hidden sm:block" /> It's about creating{" "}
            <span className="text-(--color-mocha-light)">better outcomes.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mx-auto max-w-2xl text-balance text-base leading-relaxed text-(--color-mist) md:text-lg">
            Ali helps businesses identify where AI can genuinely move the
            needle, then turns that opportunity into a working system —
            not a slide deck. The focus stays on practical implementation,
            not technology for its own sake.
          </p>
        </Reveal>

        <Reveal delay={0.18} className="w-full">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {TRUST_INDICATORS.map((item) => (
              <span
                key={item}
                className="rounded-full border border-(--color-hairline-strong) px-5 py-2 text-sm font-medium text-(--color-mist)"
              >
                {item}
              </span>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
