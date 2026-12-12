import type { Metadata } from "next";

import { ContactForm } from "@/components/ContactForm";
import { PageHeading } from "@/components/PageHeading";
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
      <PageHeading icon="mail" title="Contact">
        Tell me about a role, a project or a question. Bit will carry your message straight to my inbox.
      </PageHeading>
      <ContactForm />
      <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t-2 border-edge pt-6">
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
    </PageTransition>
  );
}
