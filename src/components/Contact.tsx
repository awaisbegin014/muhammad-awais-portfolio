import { owner } from "@/data/portfolio";
import { gmailComposeUrl } from "@/lib/email";

import { ContactForm } from "./ContactForm";
import { PageLoad } from "./PageLoad";

const links = [
  { label: owner.email, href: gmailComposeUrl({ to: owner.email }), external: true },
  { label: owner.phone, href: owner.phoneHref, external: false },
  { label: "LinkedIn", href: owner.linkedin, external: true },
  { label: "GitHub", href: owner.github, external: true },
];

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="page pb-8 pt-4">
      <div className="grid gap-9 rounded-3xl bg-interface p-6 text-white sm:p-10 lg:grid-cols-[2fr_3fr] lg:gap-14 lg:p-12">
        <div>
          <h2 id="contact-heading" className="section-heading">
            Let&apos;s build something
          </h2>
          <p className="mt-3 max-w-[36ch] text-lg">
            Tell me about a role or a project. The form goes straight to my inbox.
          </p>
          <ul className="mt-5">
            {links.map((link) => (
              <li key={link.label} className="py-1.5">
                <a
                  href={link.href}
                  className="link break-all"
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
      <footer className="mt-6 flex flex-wrap justify-between gap-x-8 gap-y-1 text-ink-muted">
        <p>{owner.name}, Karachi</p>
        <PageLoad />
      </footer>
    </section>
  );
}
