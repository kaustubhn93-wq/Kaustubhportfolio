import Link from "next/link";
import type { Project } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import { ProjectCover } from "./project-cover";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="gradient-card group relative flex h-full flex-col overflow-hidden rounded-3xl hover:-translate-y-1.5">
      <ProjectCover project={project} className="aspect-16/10" />

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-2 text-xs font-semibold">
          <span className="text-gradient tracking-wider uppercase">{project.category}</span>
          {project.role && <span className="text-muted-foreground">{project.role}</span>}
        </div>

        <h3 className="mt-3 font-display text-xl font-bold">
          {/* The stretched link makes the whole card clickable. */}
          <Link
            href={`/projects/${project.slug}`}
            prefetch
            className="after:absolute after:inset-0"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-pretty text-muted-foreground">
          {project.summary}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.slice(0, 4).map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>

        <span className="mt-6 inline-flex items-center gap-1 border-t border-border pt-4 text-sm font-semibold text-accent">
          View details
          <ArrowUpRightIcon className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </article>
  );
}
