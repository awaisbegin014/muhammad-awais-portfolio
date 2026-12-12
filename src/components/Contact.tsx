import { owner } from "@/data/portfolio";
import { gmailComposeUrl } from "@/lib/email";

import { ContactForm } from "./ContactForm";

const links = [
  { label: owner.email, href: gmailComposeUrl({ to: owner.email }), external: true },
  { label: owner.phone, href: owner.phoneHref, external: false },
  { label: "LinkedIn", href: owner.linkedin, external: true },
  { label: "GitHub", href: owner.github, external: true },
];

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="bg-surface py-24">
      <div className="page grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-14">
        <div>
          <h2 id="contact-heading" className="section-heading">
            Contact
          </h2>
          <p className="mt-3 max-w-[40ch] text-lg text-ink-muted">
            Tell me about a role or a project. The form goes straight to my inbox.
          </p>
          <ul className="mt-6">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="link inline-block break-all py-2"
                  {...(link.external && { target: "_blank", rel: "noreferrer" })}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
