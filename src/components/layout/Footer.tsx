import { Mail, Phone } from "lucide-react";
import { Container } from "../ui/Container";
import {
  BRAND_NAME,
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_TEL,
  NAV_LINKS,
} from "../../lib/constants";

const FOOTER_LINKS = NAV_LINKS.filter((l) =>
  ["Home", "About", "Services", "Process", "Contact"].includes(l.label)
);

export function Footer() {
  return (
    <footer className="border-t border-(--color-hairline) bg-(--color-ink-soft)">
      <Container className="grid gap-12 py-16 md:grid-cols-3">
        <div className="flex flex-col gap-4">
          <span className="text-xl font-bold text-(--color-ivory)">{BRAND_NAME}</span>
          <p className="max-w-xs text-sm leading-relaxed text-(--color-mist)">
            AI Consulting • Automation • Intelligent Solutions
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-(--color-mist-dim)">
            Navigate
          </span>
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-(--color-mist) transition-colors hover:text-(--color-mocha-light)"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-(--color-mist-dim)">
            Contact
          </span>
          <a
            href={`tel:${CONTACT_PHONE_TEL}`}
            className="flex items-center gap-2 text-sm text-(--color-mist) transition-colors hover:text-(--color-mocha-light)"
          >
            <Phone size={14} /> {CONTACT_PHONE_DISPLAY}
          </a>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="flex items-center gap-2 text-sm text-(--color-mist) transition-colors hover:text-(--color-mocha-light)"
          >
            <Mail size={14} /> {CONTACT_EMAIL}
          </a>
        </div>
      </Container>

      <div className="border-t border-(--color-hairline)">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 text-xs text-(--color-mist-dim) sm:flex-row">
          <span>© 2026 {BRAND_NAME}. All rights reserved.</span>
        </Container>
      </div>
    </footer>
  );
}
