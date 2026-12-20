import type { Metadata } from "next";
import Button from "@/components/Button";
import PageIntro from "@/components/PageIntro";
import ProjectCard from "@/components/ProjectCard";
import Section from "@/components/Section";
import { projects } from "@/lib/site-data";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  const featured = projects.filter((project) => project.featured);
  const other = projects.filter((project) => !project.featured);
  return (
    <>
      <Section className="pb-20 pt-16 sm:pb-28 sm:pt-24">
        <PageIntro eyebrow="Selected work" title="Ideas made tangible." description="A collection of thoughtful digital experiences, built with curiosity and care." />
        <div className="mt-16 border-t border-[#e0e7dc] pt-8"><div className="mb-9 flex items-end justify-between"><div><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-forest">A closer look</p><h2 className="mt-3 font-display text-3xl tracking-tight">Featured projects</h2></div><span className="hidden text-xs text-[#8b978c] sm:block">A selection of recent work</span></div><div className="grid gap-12 md:grid-cols-2 md:gap-8">{featured.map((project) => <ProjectCard key={project.title} project={project} />)}</div></div>
        {other.length > 0 && <div className="mt-20 border-t border-[#e0e7dc] pt-8"><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-forest">More to explore</p><h2 className="mb-9 mt-3 font-display text-3xl tracking-tight">Other projects</h2><div className="grid gap-12 md:grid-cols-2 md:gap-8">{other.map((project) => <ProjectCard key={project.title} project={project} />)}</div></div>}
      </Section>
      <Section className="bg-[#f0f4eb] py-16"><div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center"><div><h2 className="font-display text-3xl tracking-tight">Have an idea in mind?</h2><p className="mt-2 text-sm text-muted">I&apos;d love to hear what you&apos;re thinking about.</p></div><Button href="/contact" arrow>Let&apos;s talk</Button></div></Section>
    </>
  );
}
