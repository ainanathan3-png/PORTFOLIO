import type { Metadata } from "next";
import ContactCTA from "@/components/ContactCTA";
import PageIntro from "@/components/PageIntro";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import { projects } from "@/lib/site-data";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  const featured = projects.filter((project) => project.featured);
  const other = projects.filter((project) => !project.featured);
  return (
    <>
      <Section className="pb-8 pt-20 sm:pt-28">
        <PageIntro eyebrow="Projects" title="Ideas made tangible." description="A collection of thoughtful digital experiences, built with curiosity and care." />
        <div className="mt-16">
          <SectionHeading label="01 — Featured" title="Featured projects" />
          <div className="mt-10 grid gap-6 md:grid-cols-2">{featured.map((project, index) => <Reveal key={project.title} delay={index * 0.1} className="h-full"><ProjectCard project={project} /></Reveal>)}</div>
        </div>
        {other.length > 0 && (
          <div className="mt-24">
            <SectionHeading label="02 — More" title="Other projects" />
            <div className="mt-10 grid gap-6 md:grid-cols-2">{other.map((project, index) => <Reveal key={project.title} delay={index * 0.1} className="h-full"><ProjectCard project={project} /></Reveal>)}</div>
          </div>
        )}
      </Section>
      <ContactCTA label="Have an idea in mind?" />
    </>
  );
}
