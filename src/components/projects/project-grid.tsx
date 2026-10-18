"use client";

import { useState } from "react";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";
import { ProjectCard } from "./project-card";

const ALL = "All";

export function ProjectGrid({ projects }: { projects: Project[] }) {
  const categories = [ALL, ...new Set(projects.map((p) => p.category))];
  const [active, setActive] = useState(ALL);
  const visible = active === ALL ? projects : projects.filter((p) => p.category === active);

  return (
    <>
      <div role="group" aria-label="Filter projects" className="mb-10 flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActive(category)}
            aria-pressed={active === category}
            className={cn(
              "rounded-full border px-5 py-2 text-sm font-semibold transition-all",
              active === category
                ? "bg-brand border-transparent text-white shadow-lg shadow-pink/25"
                : "border-border bg-card text-muted-foreground hover:border-accent/50 hover:text-foreground",
            )}
          >
            {category}
          </button>
        ))}
      </div>

      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <li key={project.slug} className="animate-[fade-in_0.4s_ease]">
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </>
  );
}
