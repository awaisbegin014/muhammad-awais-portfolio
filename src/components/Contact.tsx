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
    <section id="contact" aria-labelledby="contact-heading" className="bg-navy-950 pb-12 pt-24 text-white md:pt-32">
      <div className="page grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-14">
        <div>
          <h2 id="contact-heading" className="section-heading">
            Contact
          </h2>
          <p className="mt-3 max-w-[40ch] text-xl text-mist">
            Tell me about a role or a project. The form goes straight to my inbox.
          </p>
          <ul className="mt-6">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="link-light inline-block break-all py-2"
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
      <footer className="page mt-24 border-t border-navy-700 pt-8">
        <PageLoad />
      </footer>
    </section>
  );
}
