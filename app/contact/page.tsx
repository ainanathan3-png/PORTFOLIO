import type { Metadata } from "next";
import { ArrowUpRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import PageIntro from "@/components/PageIntro";
import Section from "@/components/Section";
import { site } from "@/lib/site-data";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  const socials = [{ name: "GitHub", href: site.github, icon: Github }, { name: "LinkedIn", href: site.linkedin, icon: Linkedin }];
  return (
    <Section className="pb-24 pt-16 sm:pb-32 sm:pt-24">
      <PageIntro eyebrow="Get in touch" title="Let's start a conversation." description="Have a project in mind, a question, or just want to say hello? I'd love to hear from you." />
      <div className="mt-16 grid gap-12 border-t border-[#e0e7dc] pt-10 lg:grid-cols-[.75fr_1.25fr] lg:gap-20">
        <div>
          <h2 className="font-display text-2xl tracking-tight">Good things start with hello.</h2>
          <p className="mt-4 max-w-sm text-sm leading-7 text-muted">Whether it&apos;s a big idea or a small question, feel free to reach out using the form or email directly.</p>
          <div className="mt-9 space-y-6">
            <div className="flex items-start gap-4"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#edf3e8] text-forest"><Mail size={18} aria-hidden="true" /></span><div><p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#829084]">Email</p><a href={`mailto:${site.email}`} className="mt-1 inline-block text-sm font-medium text-ink hover:text-forest">{site.email}</a></div></div>
            <div className="flex items-start gap-4"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#edf3e8] text-forest"><MapPin size={18} aria-hidden="true" /></span><div><p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#829084]">Location</p><p className="mt-1 text-sm font-medium">{site.location}</p></div></div>
          </div>
          <div className="mt-10 border-t border-[#e3e9df] pt-7"><p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#829084]">Find me elsewhere</p><div className="mt-4 flex flex-wrap gap-5">{socials.map(({ name, href, icon: Icon }) => href ? <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-medium text-forest hover:underline"><Icon size={16} aria-hidden="true" />{name}<ArrowUpRight size={13} aria-hidden="true" /><span className="sr-only">(opens in a new tab)</span></a> : <span key={name} className="inline-flex items-center gap-2 text-sm text-[#7b887e]"><Icon size={16} aria-hidden="true" />{name} <span className="sr-only">link not configured</span></span>)}</div></div>
        </div>
        <ContactForm />
      </div>
    </Section>
  );
}
