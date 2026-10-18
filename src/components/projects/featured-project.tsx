import Link from "next/link";
import type { Project } from "@/lib/types";
import { buttonClasses } from "@/components/ui/button";
import { ArrowRightIcon, CheckIcon, StarIcon } from "@/components/ui/icons";
import { ProjectCover } from "./project-cover";

export function FeaturedProject({ project }: { project: Project }) {
  return (
    <article className="gradient-card group grid overflow-hidden rounded-3xl lg:grid-cols-[1fr_1.1fr]">
      <ProjectCover
        project={project}
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="min-h-64 lg:min-h-full"
      />

      <div className="p-7 sm:p-10">
        <span className="bg-brand inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-white">
          <StarIcon className="size-3.5" />
          Featured project
        </span>
        <h3 className="mt-4 font-display text-3xl font-bold text-balance sm:text-4xl">
          {project.title}
        </h3>
        {project.client && (
          <p className="mt-1 text-lg font-medium text-gradient">{project.client}</p>
        )}
        <p className="mt-4 leading-relaxed text-pretty text-muted-foreground">{project.summary}</p>

        <ul className="mt-6 space-y-2.5">
          {project.highlights.map((h) => (
            <li key={h} className="flex items-start gap-3 text-sm">
              <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                <CheckIcon className="size-3" />
              </span>
              {h}
            </li>
          ))}
        </ul>

        {project.modules && (
          <p className="mt-6 text-sm text-muted-foreground">
            <span className="font-display text-2xl font-bold text-foreground">
              {project.modules.length}
            </span>{" "}
            modules, including {project.modules.slice(0, 4).join(", ")} and more.
          </p>
        )}

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium"
            >
              {tag}
            </span>
          ))}
        </div>

        <Link href={`/projects/${project.slug}`} prefetch className={`${buttonClasses()} mt-8`}>
          View case study
          <ArrowRightIcon className="size-4" />
        </Link>
      </div>
    </article>
  );
}
