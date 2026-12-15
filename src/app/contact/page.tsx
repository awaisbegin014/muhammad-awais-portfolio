import type { Metadata } from "next";

import { ContactForm } from "@/components/ContactForm";
import { PageHeading } from "@/components/PageHeading";
import { PageTransition } from "@/components/PageTransition";
import { owner, socialImage } from "@/data/portfolio";
import { gmailComposeUrl } from "@/lib/email";

const description = "Contact Muhammad Awais about software roles, applied AI projects or research conversations.";

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact", description, url: "/contact", images: [socialImage] },
  twitter: { title: "Contact", description, images: [socialImage.url] },
};

// Phones open their own mail app. Computers often have none set up, so they get Gmail.
const links = [
  { label: owner.email, href: `mailto:${owner.email}`, external: false, show: "sm:hidden" },
  { label: owner.email, href: gmailComposeUrl({ to: owner.email }), external: true, show: "max-sm:hidden" },
  { label: owner.phone, href: owner.phoneHref, external: false },
  { label: "LinkedIn", href: owner.linkedin, external: true },
  { label: "GitHub", href: owner.github, external: true },
];

export default function ContactPage() {
  return (
    <PageTransition>
      <PageHeading icon="mail" title="Contact">
        Tell me about a software role, an applied AI problem or a research conversation. Your message goes straight to
        my inbox.
      </PageHeading>
      <ContactForm />
      <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-1 border-t-2 border-edge pt-6">
        {links.map((link) => (
          <li key={link.href} className={link.show}>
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
    </PageTransition>
  );
}
