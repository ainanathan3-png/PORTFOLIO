import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ContactCTA from "@/components/ContactCTA";
import Hero from "@/components/Hero";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import { projects } from "@/lib/site-data";

export default function Home() {
  const featured = projects.filter((project) => project.featured).slice(0, 2);

  return (
    <>
      <Hero />
      <Section className="py-24 sm:py-32">
        <SectionHeading
          label="01 — Work"
          title="Selected projects"
          description="A selection of ideas brought to life, one detail at a time."
          action={<Link href="/projects" className="group inline-flex w-fit items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-ink">All projects <ArrowRight size={15} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" /></Link>}
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {featured.map((project, index) => <Reveal key={project.title} delay={index * 0.1} className="h-full"><ProjectCard project={project} /></Reveal>)}
        </div>
      </Section>
      <ContactCTA label="02 — Contact" />
    </>
  );
}
