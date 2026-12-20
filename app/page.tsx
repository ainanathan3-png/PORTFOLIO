import Link from "next/link";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Heart, Lightbulb, MousePointer2 } from "lucide-react";
import Button from "@/components/Button";
import Hero from "@/components/Hero";
import ProjectCard from "@/components/ProjectCard";
import Section from "@/components/Section";
import { projects } from "@/lib/site-data";

const principles = [
  { icon: Heart, title: "People first", text: "Good work starts with understanding who it's for." },
  { icon: Lightbulb, title: "Thoughtful by design", text: "Every detail should have a reason to be there." },
  { icon: MousePointer2, title: "Made to work", text: "Beautiful is better when it's useful, too." },
];

export default function Home() {
  return (
    <>
      <Hero />
      <Section className="border-y border-[#e5ebe1] bg-[#f0f4eb] py-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-medium text-[#52665a]">A little bit of creativity. A lot of intention.</p>
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#829184]">Design <span className="mx-3 text-[#afc0a9]">✳</span> Development <span className="mx-3 text-[#afc0a9]">✳</span> Good ideas</p>
        </div>
      </Section>
      <Section className="py-20 sm:py-28">
        <div className="mb-10 flex flex-col justify-between gap-6 sm:mb-14 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-forest">01 / Selected work</p>
            <h2 className="mt-4 font-display text-4xl tracking-[-0.045em] sm:text-5xl">A few things I&apos;ve <span className="italic text-forest">made.</span></h2>
            <p className="mt-4 text-sm leading-6 text-muted">A selection of ideas brought to life, one detail at a time.</p>
          </div>
          <Link href="/projects" className="inline-flex w-fit items-center gap-2 border-b border-forest pb-1 text-sm font-semibold text-forest hover:text-ink">View all projects <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
        <div className="grid gap-12 md:grid-cols-2 md:gap-8">
          {projects.filter((project) => project.featured).slice(0, 2).map((project) => <ProjectCard key={project.title} project={project} />)}
        </div>
      </Section>
      <Section className="bg-[#f0f4eb] py-20 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-forest">02 / The approach</p>
            <h2 className="mt-4 font-display text-4xl leading-[1.12] tracking-[-0.045em] sm:text-5xl">Good things are<br />made <span className="italic text-forest">thoughtfully.</span></h2>
            <p className="mt-5 max-w-sm text-sm leading-7 text-muted">I believe the best digital experiences are the ones that make life feel a little simpler.</p>
            <Link href="/about" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-forest hover:underline">More about me <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-3">
            {principles.map(({ icon: Icon, title, text }) => <div key={title} className="rounded-xl border border-[#e0e8da] bg-[#f9fbf6] p-6"><Icon size={21} strokeWidth={1.6} className="text-forest" aria-hidden="true" /><h3 className="mt-8 font-display text-lg">{title}</h3><p className="mt-3 text-xs leading-6 text-muted">{text}</p></div>)}
          </div>
        </div>
      </Section>
      <Section className="py-20 sm:py-28">
        <div className="relative overflow-hidden rounded-2xl bg-[#315b46] px-7 py-12 text-white sm:px-14 sm:py-16">
          <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full border border-white/10 shadow-[0_0_0_45px_rgba(255,255,255,0.025),0_0_0_90px_rgba(255,255,255,0.025)]" />
          <div className="relative flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
            <div><p className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#cfdfa9]">Have something in mind?</p><h2 className="mt-4 font-display text-4xl tracking-[-0.04em] sm:text-5xl">Let&apos;s make it <span className="italic text-[#d7e8a4]">meaningful.</span></h2><p className="mt-4 text-sm leading-6 text-[#dce9df]">A good conversation is always a great place to start.</p></div>
            <Button href="/contact" className="shrink-0 !border-[#d7e8a4] !bg-[#d7e8a4] !text-ink hover:!bg-white">Get in touch <ArrowDownRight size={16} aria-hidden="true" /></Button>
          </div>
        </div>
      </Section>
    </>
  );
}
