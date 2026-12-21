import Link from "next/link";
import { ArrowRight, Github } from "lucide-react";
import BrowserFrame from "@/components/BrowserFrame";
import Button from "@/components/Button";
import Reveal from "@/components/Reveal";
import RotatingWord from "@/components/RotatingWord";
import { projects, site } from "@/lib/site-data";

const building = ["goal trackers", "task managers", "local-first apps", "useful web tools"];

export default function Hero() {
  const latest = projects.find((project) => project.featured);

  return (
    <section className="relative overflow-hidden px-6 sm:px-8">
      <div aria-hidden="true" className="grid-bg absolute inset-0" />
      <div aria-hidden="true" className="pointer-events-none absolute -top-64 left-1/2 h-[520px] w-[1000px] -translate-x-1/2 rounded-full bg-accent/20 blur-[130px]" />
      <div className="relative mx-auto max-w-[1200px] pt-20 sm:pt-28">
        <div className="mx-auto max-w-3xl text-center">
          {latest && (
            <Reveal immediate>
              <Link href={latest.liveUrl ?? "/projects"} {...(latest.liveUrl ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group inline-flex items-center gap-2.5 rounded-full border border-line-strong bg-surface/70 py-1.5 pl-3 pr-3.5 text-xs text-muted backdrop-blur transition-colors hover:border-field hover:text-ink">
                <span className="h-1.5 w-1.5 rounded-full bg-success shadow-[0_0_8px_var(--color-success)]" />
                <span className="font-mono">Latest project</span>
                <span className="h-3 w-px bg-line-strong" />
                <span className="text-ink">{latest.title}</span>
                <ArrowRight size={13} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
                {latest.liveUrl && <span className="sr-only">(opens in a new tab)</span>}
              </Link>
            </Reveal>
          )}
          <Reveal immediate delay={0.1}>
            <h1 className="mt-8 bg-linear-to-b from-ink to-ink/60 bg-clip-text text-[clamp(3.25rem,9vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.05em] text-transparent">
              {site.name}
            </h1>
          </Reveal>
          <Reveal immediate delay={0.2}>
            <p className="mt-7 text-xl text-muted sm:text-2xl">{site.role}. I build <RotatingWord words={building} />.</p>
            <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-muted">I enjoy turning ideas into approachable, practical products.</p>
          </Reveal>
          <Reveal immediate delay={0.3}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Button href="/projects" arrow>View projects</Button>
              <Button href="/contact" variant="secondary">Get in touch</Button>
              <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile (opens in a new tab)" className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line-strong bg-surface text-muted transition-colors hover:border-field hover:text-ink"><Github size={18} aria-hidden="true" /></a>
            </div>
          </Reveal>
        </div>
        {latest && (
          <Reveal immediate delay={0.45} className="relative mt-16 sm:mt-20">
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-[10%] top-10 h-2/3 rounded-full bg-accent/25 blur-[90px]" />
            <div className="relative max-h-[300px] overflow-hidden sm:max-h-[520px]">
              <BrowserFrame src={latest.image} alt={latest.imageAlt} url={latest.liveUrl?.replace("https://", "")} sizes="(max-width: 1200px) 100vw, 1150px" priority className="shadow-[0_30px_80px_-20px_rgb(0_0_0/0.7)]" />
              <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-bg to-transparent" />
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
