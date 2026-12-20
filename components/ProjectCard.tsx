import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";
import type { Project } from "@/lib/site-data";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group min-w-0">
      <div className="relative aspect-[1.45] overflow-hidden rounded-xl bg-[#e6ece2]">
        <Image src={project.image} alt={project.imageAlt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.025]" />
      </div>
      <div className="pt-6">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[10px] font-bold tracking-[0.15em] text-[#718278]">{project.category} <span className="mx-1.5 text-[#bdc8bc]">/</span> {project.number}</p>
          <span className="rounded-full bg-[#eef3e9] px-3 py-1 text-[10px] font-semibold text-forest">{project.status}</span>
        </div>
        <h3 className="mt-3 font-display text-[30px] tracking-[-0.04em]">{project.title}</h3>
        <p className="mt-2 max-w-md text-sm leading-6 text-muted">{project.description}</p>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {project.technologies.map((technology) => <span key={technology} className="rounded-full border border-[#e0e7dc] px-3 py-1 text-[11px] text-[#617166]">{technology}</span>)}
        </div>
        {(project.liveUrl || project.githubUrl) && <div className="mt-5 flex flex-wrap gap-5">
          {project.liveUrl && <a className="inline-flex items-center gap-1 text-sm font-semibold text-forest hover:underline" href={project.liveUrl} target="_blank" rel="noopener noreferrer">Live Demo <ArrowUpRight size={15} aria-hidden="true" /><span className="sr-only">(opens in a new tab)</span></a>}
          {project.githubUrl && <a className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:underline" href={project.githubUrl} target="_blank" rel="noopener noreferrer"><Github size={15} aria-hidden="true" /> GitHub <span className="sr-only">(opens in a new tab)</span></a>}
        </div>}
        {!project.liveUrl && !project.githubUrl && <p className="mt-5 text-xs text-muted">Project links coming soon.</p>}
      </div>
    </article>
  );
}
