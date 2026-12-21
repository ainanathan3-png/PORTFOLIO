import { ArrowUpRight, Github } from "lucide-react";
import BrowserFrame from "@/components/BrowserFrame";
import SpotlightCard from "@/components/SpotlightCard";
import type { Project } from "@/lib/site-data";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <SpotlightCard className="h-full rounded-2xl border border-line bg-surface/60 p-2 transition-colors hover:border-line-strong">
      <article className="flex h-full min-w-0 flex-col">
        <BrowserFrame src={project.image} alt={project.imageAlt} url={project.liveUrl?.replace("https://", "")} sizes="(max-width: 768px) 100vw, 580px" />
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3 font-mono text-xs text-muted">
            <p>{project.number} — {project.category.toLowerCase()}</p>
            <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-success" />{project.status}</span>
          </div>
          <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em]">{project.title}</h3>
          <p className="mt-2 text-sm leading-6 text-muted">{project.description}</p>
          <ul className="mt-5 flex flex-wrap gap-1.5">
            {project.technologies.map((technology) => <li key={technology} className="rounded-md border border-line bg-raised/60 px-2 py-1 font-mono text-[11px] text-muted">{technology}</li>)}
          </ul>
          <div className="mt-auto pt-6">
            {(project.liveUrl || project.githubUrl) ? (
              <div className="flex flex-wrap gap-5 text-sm font-medium">
                {project.liveUrl && <a className="inline-flex items-center gap-1 text-ink transition-colors hover:text-accent" href={project.liveUrl} target="_blank" rel="noopener noreferrer">Live demo <ArrowUpRight size={15} aria-hidden="true" /><span className="sr-only">(opens in a new tab)</span></a>}
                {project.githubUrl && <a className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-ink" href={project.githubUrl} target="_blank" rel="noopener noreferrer"><Github size={15} aria-hidden="true" /> Source <span className="sr-only">(opens in a new tab)</span></a>}
              </div>
            ) : <p className="text-xs text-muted">Project links coming soon.</p>}
          </div>
        </div>
      </article>
    </SpotlightCard>
  );
}
