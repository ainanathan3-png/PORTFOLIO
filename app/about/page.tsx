import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Button from "@/components/Button";
import PageIntro from "@/components/PageIntro";
import Section from "@/components/Section";
import { site } from "@/lib/site-data";

export const metadata: Metadata = { title: "About" };

const skills = ["Web development", "Responsive interfaces", "Task management tools", "Local-first applications", "Problem solving"];
const technologies = ["TypeScript", "JavaScript", "React", "Next.js", "Tailwind CSS", "HTML & CSS"];

export default function AboutPage() {
  return (
    <>
      <Section className="pb-20 pt-16 sm:pb-24 sm:pt-24">
        <PageIntro eyebrow="A little about me" title="Curiosity brought me here." description="A little more about the person behind the pixels, and what makes the work meaningful." />
        <div className="mt-14 grid items-start gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
          <div className="relative mx-auto aspect-[4/4.5] w-full max-w-[430px] overflow-hidden rounded-t-[200px] rounded-b-xl bg-[#dfe8d8]"><Image src="/profile.svg" alt="Illustrated profile placeholder; replace with your portrait" fill sizes="(max-width: 1024px) 90vw, 430px" className="object-cover" /></div>
          <div className="lg:pt-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-forest">Hello, I&apos;m {site.firstName}</p>
            <h2 className="mt-4 font-display text-3xl leading-tight tracking-[-0.04em] sm:text-4xl">I like making things that <span className="italic text-forest">make sense.</span></h2>
            <div className="mt-6 space-y-4 text-sm leading-7 text-muted">
              <p>I&apos;m Nathan, a web developer interested in making practical tools that feel simple to use. My projects include Daymark, a local-first goal tracker, and Task Manager, a lightweight tool for organizing everyday tasks.</p>
              <p>I learn by building: exploring ideas, working with technologies like React and TypeScript, and improving the details that make an experience clear and useful.</p>
              <p>Take a look at my projects to see what I&apos;ve been working on, or get in touch if you&apos;d like to connect.</p>
            </div>
            <Button href="/contact" arrow className="mt-8">Get in touch</Button>
          </div>
        </div>
      </Section>
      <Section className="bg-[#f0f4eb] py-20">
        <div className="grid gap-12 md:grid-cols-2 md:gap-20">
          {[{ title: "What I care about", items: skills }, { title: "Tools I like using", items: technologies }].map((group) => <div key={group.title}><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-forest">The toolkit</p><h2 className="mt-4 font-display text-3xl tracking-tight">{group.title}</h2><div className="mt-6 flex flex-wrap gap-2">{group.items.map((item) => <span key={item} className="rounded-full border border-[#dae4d5] bg-white/70 px-4 py-2 text-sm text-[#52665a]">{item}</span>)}</div></div>)}
        </div>
      </Section>
      <Section className="py-20"><div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center"><div><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-forest">Beyond the work</p><h2 className="mt-4 font-display text-3xl tracking-tight">There&apos;s always more to the story.</h2></div><Link href="/interests" className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:underline">Explore my interests <ArrowUpRight size={16} aria-hidden="true" /></Link></div></Section>
    </>
  );
}
