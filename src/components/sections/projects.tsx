import { projects } from "@/data/portfolio";
import { FeaturedProject } from "@/components/projects/featured-project";
import { ProjectGrid } from "@/components/projects/project-grid";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";

export function Projects() {
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => p !== featured);

  return (
    <Section id="projects" tinted>
      <SectionHeading
        eyebrow="Projects"
        title="Selected"
        highlight="work"
        description="ERP systems, banking software and web applications I've designed, built and deployed."
      />

      {featured && (
        <Reveal className="mb-16">
          <FeaturedProject project={featured} />
        </Reveal>
      )}

      <Reveal>
        <ProjectGrid projects={rest} />
      </Reveal>
    </Section>
  );
}
