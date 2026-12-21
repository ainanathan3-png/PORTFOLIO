import type { Metadata } from "next";
import Button from "@/components/Button";
import InterestCard from "@/components/InterestCard";
import PageIntro from "@/components/PageIntro";
import Reveal from "@/components/Reveal";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import { interests, site } from "@/lib/site-data";

export const metadata: Metadata = { title: "About" };

const skills = ["Web development", "Responsive interfaces", "Task management tools", "Local-first applications", "Problem solving"];
const technologies = ["TypeScript", "JavaScript", "React", "Next.js", "Tailwind CSS", "HTML & CSS"];

const facts = [
  { label: "name", value: site.name },
  { label: "role", value: site.role },
  { label: "location", value: site.location },
  { label: "email", value: site.email, href: `mailto:${site.email}` },
  { label: "github", value: site.github.replace("https://", ""), href: site.github, external: true },
];

export default function AboutPage() {
  return (
    <>
      <Section className="pb-20 pt-20 sm:pt-28">
        <PageIntro eyebrow="About" title="Curiosity brought me here." description="A little more about the person behind the pixels, and what makes the work meaningful." />
        <div className="mt-16 grid items-start gap-12 lg:grid-cols-[1.15fr_.85fr] lg:gap-20">
          <div>
            <h2 className="text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">I like making things that make sense.</h2>
            <div className="mt-6 space-y-4 text-base leading-7 text-muted">
              <p>I&apos;m {site.firstName}, a web developer interested in making practical tools that feel simple to use. My projects include Daymark, a local-first goal tracker, and Task Manager, a lightweight tool for organizing everyday tasks.</p>
              <p>I learn by building: exploring ideas, working with technologies like React and TypeScript, and improving the details that make an experience clear and useful.</p>
              <p>Take a look at my projects to see what I&apos;ve been working on, or get in touch if you&apos;d like to connect.</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/projects" arrow>View projects</Button>
              <Button href="/contact" variant="secondary">Get in touch</Button>
            </div>
          </div>
          <dl className="overflow-hidden rounded-2xl border border-line bg-surface/60 font-mono text-sm">
            <div className="border-b border-line bg-raised/60 px-5 py-3 text-xs text-muted">about.json</div>
            {facts.map((fact) => (
              <div key={fact.label} className="flex gap-4 border-b border-line px-5 py-3.5 last:border-b-0">
                <dt className="w-20 shrink-0 text-muted">{fact.label}</dt>
                <dd className="min-w-0 truncate text-ink">
                  {fact.href ? <a href={fact.href} {...(fact.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="text-accent hover:underline">{fact.value}{fact.external && <span className="sr-only"> (opens in a new tab)</span>}</a> : fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>
      <Section className="border-y border-line bg-surface/40 py-20 sm:py-24">
        <SectionHeading label="02 — Toolkit" title="What I care about, and what I use" />
        <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-16">
          {[{ title: "What I care about", items: skills }, { title: "Tools I like using", items: technologies }].map((group) => (
            <div key={group.title}>
              <h3 className="font-mono text-xs text-muted">{group.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">{group.items.map((item) => <li key={item} className="rounded-md border border-line-strong bg-raised/60 px-3 py-1.5 text-sm text-ink/90">{item}</li>)}</ul>
            </div>
          ))}
        </div>
      </Section>
      <Section id="interests" className="scroll-mt-24 py-20 sm:py-28">
        <SectionHeading label="03 — Interests" title="The things that keep me curious." description="A few of the ideas and areas that show up in the projects I build." />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{interests.map((interest, index) => <Reveal key={interest.title} delay={index * 0.1} className="h-full"><InterestCard interest={interest} /></Reveal>)}</div>
      </Section>
    </>
  );
}
