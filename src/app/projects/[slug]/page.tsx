import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getProject, projects } from "@/data/portfolio";
import { ProjectCard } from "@/components/projects/project-card";
import { ProjectCover } from "@/components/projects/project-cover";
import { ButtonLink } from "@/components/ui/button";
import { ArrowLeftIcon, ArrowUpRightIcon, CheckIcon, GitHubIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { Container } from "@/components/ui/section";

// Every project in src/data/portfolio.ts is prerendered; unknown slugs 404 via notFound().
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    openGraph: { title: project.title, description: project.summary },
  };
}

/*
 * The page shell (background, back link) is shared by every project URL, so it
 * must not read `params`. Everything that depends on the slug lives in
 * <ProjectDetails> behind Suspense; project links prefetch it ahead of the click.
 */
export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  return (
    <article className="relative isolate overflow-hidden pt-28 pb-20 sm:pt-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-128">
        <div className="animate-blob absolute -top-32 left-0 size-96 rounded-full bg-accent/20 blur-3xl" />
        <div
          className="animate-blob absolute -top-20 right-0 size-96 rounded-full bg-pink/20 blur-3xl"
          style={{ animationDelay: "-6s" }}
        />
      </div>

      <Container>
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-muted-foreground shadow-sm transition-colors hover:text-foreground"
        >
          <ArrowLeftIcon className="size-4" />
          Back to projects
        </Link>

        <Suspense fallback={<ProjectSkeleton />}>
          <ProjectDetails params={params} />
        </Suspense>
      </Container>
    </article>
  );
}

function ProjectSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading project" className="animate-pulse">
      <div className="mt-8 h-4 w-24 rounded-full bg-muted" />
      <div className="mt-4 h-12 w-3/4 max-w-xl rounded-2xl bg-muted" />
      <div className="mt-5 h-5 w-full max-w-2xl rounded-full bg-muted" />
      <div className="mt-3 h-5 w-2/3 max-w-xl rounded-full bg-muted" />
      <div className="mt-12 aspect-video rounded-3xl bg-muted sm:aspect-21/9" />
    </div>
  );
}

async function ProjectDetails({ params }: Pick<PageProps<"/projects/[slug]">, "params">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const meta = [
    { label: "Client", value: project.client },
    { label: "Role", value: project.role },
    { label: "Category", value: project.category },
  ].filter((m): m is { label: string; value: string } => Boolean(m.value));
  const more = projects.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <>
      <Reveal delay={80} className="mt-8 max-w-3xl">
        <p className="text-gradient text-sm font-semibold tracking-wider uppercase">
          {project.category}
        </p>
        <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-balance sm:text-6xl">
          {project.title}
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-pretty text-muted-foreground sm:text-xl">
          {project.summary}
        </p>
        {(project.liveUrl || project.repoUrl) && (
          <div className="mt-8 flex flex-wrap gap-3">
            {project.liveUrl && (
              <ButtonLink href={project.liveUrl}>
                Visit live site
                <ArrowUpRightIcon className="size-4" />
              </ButtonLink>
            )}
            {project.repoUrl && (
              <ButtonLink href={project.repoUrl} variant="secondary">
                <GitHubIcon className="size-4" />
                Source code
              </ButtonLink>
            )}
          </div>
        )}
      </Reveal>

      <Reveal delay={160}>
        <ProjectCover
          project={project}
          priority
          sizes="(min-width: 1152px) 1088px, 100vw"
          className="mt-12 aspect-video rounded-3xl shadow-2xl shadow-pink/20 sm:aspect-21/9"
        />
      </Reveal>

      <div className="mt-14 grid gap-12 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-12">
          <Reveal className="space-y-5 text-lg leading-relaxed text-pretty text-muted-foreground">
            <h2 className="font-display text-3xl font-bold text-foreground">Overview</h2>
            {project.description.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>

          <Reveal>
            <h2 className="font-display text-3xl font-bold">Highlights</h2>
            <ul className="mt-5 space-y-3">
              {project.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 text-lg">
                  <span className="bg-brand mt-1 flex size-6 shrink-0 items-center justify-center rounded-full text-white">
                    <CheckIcon className="size-3.5" />
                  </span>
                  {h}
                </li>
              ))}
            </ul>
          </Reveal>

          {project.modules && (
            <Reveal>
              <h2 className="font-display text-3xl font-bold">
                Modules developed <span className="text-gradient">({project.modules.length})</span>
              </h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {project.modules.map((m, i) => (
                  <li
                    key={m}
                    className="gradient-card flex items-center gap-3 rounded-xl px-4 py-3 font-medium"
                  >
                    <span className="text-gradient font-mono text-sm font-bold">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {m}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>

        <Reveal delay={120}>
          <aside className="gradient-card space-y-6 rounded-3xl p-6 lg:sticky lg:top-24">
            <dl className="space-y-4">
              {meta.map((m) => (
                <div key={m.label}>
                  <dt className="text-sm text-muted-foreground">{m.label}</dt>
                  <dd className="font-semibold">{m.value}</dd>
                </div>
              ))}
            </dl>
            <div>
              <p className="mb-3 text-sm text-muted-foreground">Tags</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <ButtonLink href="/#contact" className="w-full">
              Discuss a similar project
            </ButtonLink>
          </aside>
        </Reveal>
      </div>

      {more.length > 0 && (
        <section className="mt-24 border-t border-border pt-16">
          <h2 className="mb-8 font-display text-3xl font-bold">
            More <span className="text-gradient">projects</span>
          </h2>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={i * 80}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
