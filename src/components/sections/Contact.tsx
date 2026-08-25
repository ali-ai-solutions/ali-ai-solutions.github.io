import { Mail, MessageCircle, Phone } from "lucide-react";
import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";
import { InquiryForm } from "../form/InquiryForm";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_TEL,
  WHATSAPP_URL,
} from "../../lib/constants";

export function Contact() {
  return (
    <section id="contact" className="relative py-28 md:py-36">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-(--color-mocha)/8 blur-[140px]" />
      </div>

      <Container className="grid gap-16 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="flex flex-col gap-8">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-(--color-mocha)">
              Get In Touch
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="text-balance text-3xl font-semibold leading-tight text-(--color-ivory) sm:text-4xl md:text-5xl">
              Let's Build Something Intelligent.
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="max-w-md text-balance text-base leading-relaxed text-(--color-mist) md:text-lg">
              Have an AI idea, workflow problem or business process you'd
              like to improve? Let's discuss it.
            </p>
          </Reveal>

          <Reveal delay={0.24} className="flex flex-col gap-4">
            <a
              href={`tel:${CONTACT_PHONE_TEL}`}
              className="group flex items-center gap-3 text-(--color-ivory)"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-(--color-hairline-strong) text-(--color-mocha-light) transition-colors group-hover:border-(--color-mocha)">
                <Phone size={16} />
              </span>
              <span className="text-sm font-medium sm:text-base">{CONTACT_PHONE_DISPLAY}</span>
            </a>

            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="group flex items-center gap-3 text-(--color-ivory)"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-(--color-hairline-strong) text-(--color-mocha-light) transition-colors group-hover:border-(--color-mocha)">
                <Mail size={16} />
              </span>
              <span className="text-sm font-medium sm:text-base">{CONTACT_EMAIL}</span>
            </a>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex w-fit items-center gap-2 rounded-full border border-(--color-hairline-strong) px-5 py-3 text-sm font-semibold text-(--color-ivory) transition-colors hover:border-(--color-mocha) hover:text-(--color-mocha-light)"
            >
              <MessageCircle size={16} />
              Chat on WhatsApp
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <InquiryForm />
        </Reveal>
      </Container>
    </section>
  );
}
