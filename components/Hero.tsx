import Image from "next/image";
import { ArrowDownRight, Github, Sparkles } from "lucide-react";
import Button from "@/components/Button";
import Section from "@/components/Section";
import { site } from "@/lib/site-data";

export default function Hero() {
  return (
    <Section className="overflow-hidden bg-[#101c2e] pb-16 pt-16 text-white sm:pb-24 sm:pt-24 lg:pb-28 lg:pt-28">
      <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_.95fr] lg:gap-20">
        <div>
          <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-[#344860] bg-[#192a40] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#c5d8ed]">
            <span className="h-2 w-2 rounded-full bg-[#7bbcff]" /> Welcome to my portfolio
          </div>
          <p className="mb-3 text-base font-medium text-[#bdcde0]">Hello, I&apos;m</p>
          <h1 className="max-w-[680px] font-display text-[clamp(3.35rem,6.8vw,6.1rem)] leading-[1.02] tracking-[-0.055em]">
            Nathan <span className="italic text-[#91c5ff]">Aina.</span>
          </h1>
          <p className="mt-5 text-lg font-semibold text-[#a9cdf5]">{site.role}</p>
          <p className="mt-5 max-w-[470px] text-[16px] leading-[1.85] text-[#bdcde0]">I build useful web experiences, from goal trackers to task management tools. I enjoy turning ideas into approachable, practical products.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button href="/projects" arrow className="!border-[#86baff] !bg-[#86baff] !text-[#102039] hover:!bg-white">View Projects</Button>
            <Button href="/contact" variant="secondary" className="!border-[#74869d] !text-white hover:!bg-[#253b55]">Contact Me</Button>
          </div>
          <a href={site.github} target="_blank" rel="noopener noreferrer" className="mt-9 inline-flex items-center gap-2 text-sm font-medium text-[#c4d5e8] hover:text-white"><Github size={18} aria-hidden="true" /> Find me on GitHub <span className="sr-only">(opens in a new tab)</span></a>
        </div>
        <div className="relative mx-auto w-full max-w-[480px]">
          <div className="absolute -left-5 top-9 hidden text-[#a2b795] sm:block"><Sparkles size={25} strokeWidth={1.2} aria-hidden="true" /></div>
          <div className="relative overflow-hidden rounded-t-[220px] rounded-b-[18px] bg-[#dfe8d8] p-3 sm:p-4">
            <div className="relative aspect-[4/4.55] overflow-hidden rounded-t-[210px] rounded-b-[10px] bg-[#c5d5ba]">
              <Image src="/profile.svg" alt="Illustrated profile placeholder; replace with your portrait" fill priority sizes="(max-width: 1024px) 90vw, 480px" className="object-cover" />
            </div>
          </div>
          <div className="absolute -bottom-5 -left-2 flex items-center gap-3 rounded-xl border border-white bg-white px-4 py-3 shadow-[0_12px_40px_rgba(47,76,53,0.12)] sm:-left-10">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#eff5e7] text-forest"><Sparkles size={18} aria-hidden="true" /></span>
            <span className="text-ink"><span className="block text-xs font-bold">A little about me</span><span className="mt-1 block text-[11px] text-muted">Curious about building useful things.</span></span>
          </div>
          <span className="absolute -bottom-8 right-1 flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.15em] text-[#89978b]">Scroll to explore <ArrowDownRight size={14} aria-hidden="true" /></span>
        </div>
      </div>
    </Section>
  );
}
