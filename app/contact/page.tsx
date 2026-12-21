import type { Metadata } from "next";
import { ArrowUpRight, Github, Linkedin, MapPin } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import CopyEmail from "@/components/CopyEmail";
import PageIntro from "@/components/PageIntro";
import Section from "@/components/Section";
import { site } from "@/lib/site-data";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  const socials = [{ name: "GitHub", href: site.github, icon: Github }, { name: "LinkedIn", href: site.linkedin, icon: Linkedin }];
  return (
    <Section className="pb-24 pt-20 sm:pb-32 sm:pt-28">
      <PageIntro eyebrow="Contact" title="Let's start a conversation." description="Have a project in mind, a question, or just want to say hello? I'd love to hear from you." />
      <div className="mt-16 grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">Good things start with hello.</h2>
          <p className="mt-3 max-w-sm text-sm leading-7 text-muted">Whether it&apos;s a big idea or a small question, feel free to reach out using the form or email directly.</p>
          <div className="mt-8">
            <p className="font-mono text-xs text-muted">Email</p>
            <div className="mt-2"><CopyEmail email={site.email} /></div>
          </div>
          <div className="mt-8">
            <p className="font-mono text-xs text-muted">Location</p>
            <p className="mt-2 inline-flex items-center gap-2 text-sm text-ink"><MapPin size={15} aria-hidden="true" className="text-muted" />{site.location}</p>
          </div>
          <div className="mt-8 border-t border-line pt-8">
            <p className="font-mono text-xs text-muted">Elsewhere</p>
            <div className="mt-3 flex flex-wrap gap-5">{socials.map(({ name, href, icon: Icon }) => href ? <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-ink transition-colors hover:text-accent"><Icon size={16} aria-hidden="true" />{name}<ArrowUpRight size={13} aria-hidden="true" /><span className="sr-only">(opens in a new tab)</span></a> : <span key={name} className="inline-flex items-center gap-2 text-sm text-muted"><Icon size={16} aria-hidden="true" />{name} <span className="sr-only">link not configured</span></span>)}</div>
          </div>
        </div>
        <ContactForm />
      </div>
    </Section>
  );
}
