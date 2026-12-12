import type { Metadata } from "next";

import { ContactForm } from "@/components/ContactForm";
import { PageTransition } from "@/components/PageTransition";
import { owner } from "@/data/portfolio";
import { gmailComposeUrl } from "@/lib/email";

const description = "Send Muhammad Awais a message about a role or a project.";

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact", description, url: "/contact" },
};

const links = [
  { label: owner.email, href: gmailComposeUrl({ to: owner.email }), external: true },
  { label: owner.phone, href: owner.phoneHref, external: false },
  { label: "LinkedIn", href: owner.linkedin, external: true },
  { label: "GitHub", href: owner.github, external: true },
];

export default function ContactPage() {
  return (
    <PageTransition>
      <div className="page py-12 md:py-16">
        <h1 className="page-title">Contact</h1>
        <p className="mt-4 max-w-[52ch] text-xl text-ink-soft">
          Tell me about a role, a project or a question. Your message goes straight to my inbox.
        </p>
        <ContactForm />
        <ul className="mt-14 flex flex-wrap gap-x-9 gap-y-3 border-t border-line pt-8">
          {links.map((link) => (
            <li key={link.label}>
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
    </PageTransition>
  );
}
