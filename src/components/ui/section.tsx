import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-6xl px-5 sm:px-8", className)}>{children}</div>;
}

export function Section({
  id,
  children,
  className,
  tinted,
}: {
  id: string;
  children: ReactNode;
  className?: string;
  /** Adds a soft gradient wash behind the section. */
  tinted?: boolean;
}) {
  return (
    <section id={id} className={cn("relative py-20 sm:py-28", className)}>
      {tinted && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-accent-soft/70 via-background to-background dark:from-accent-soft/40"
        />
      )}
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  /** Words appended to the title in gradient text. */
  highlight?: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <Reveal
      className={cn("mb-12 max-w-2xl sm:mb-16", align === "center" && "mx-auto text-center")}
    >
      <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-semibold tracking-wider uppercase shadow-sm">
        <span className="size-1.5 rounded-full bg-brand" />
        <span className="text-gradient">{eyebrow}</span>
      </p>
      <h2 className="font-display text-4xl font-bold tracking-tight text-balance sm:text-5xl">
        {title} {highlight && <span className="text-gradient">{highlight}</span>}
      </h2>
      {description && (
        <p className="mt-5 text-lg leading-relaxed text-pretty text-muted-foreground">
          {description}
        </p>
      )}
    </Reveal>
  );
}
