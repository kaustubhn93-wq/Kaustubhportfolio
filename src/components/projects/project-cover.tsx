import Image from "next/image";
import type { Project } from "@/lib/types";
import { Icon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";
import { ProjectArt } from "./project-art";

/**
 * Uses the project's screenshot when provided; otherwise draws an illustrated
 * mock-up (or the project icon) on the project's gradient.
 */
export function ProjectCover({
  project,
  className,
  priority,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
}: {
  project: Project;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      {project.image ? (
        <Image
          src={project.image}
          alt={`${project.title} preview`}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover"
        />
      ) : (
        <div className={cn("absolute inset-0 bg-linear-to-br", project.gradient)}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(255,255,255,0.4),transparent_50%)]" />
          {/* Decorative rings */}
          <div className="absolute -right-10 -bottom-10 size-48 rounded-full border-18 border-white/15" />
          <div className="absolute top-6 -left-8 size-24 rounded-full border-10 border-white/10" />
          {project.art ? (
            <ProjectArt art={project.art} title={project.title} />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="flex size-20 items-center justify-center rounded-3xl border border-white/40 bg-white/20 text-white shadow-2xl backdrop-blur-md transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                <Icon name={project.icon} className="size-10" />
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
