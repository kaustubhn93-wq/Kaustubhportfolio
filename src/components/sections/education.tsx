import { education } from "@/data/portfolio";
import { GraduationCapIcon, MapPinIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";

const accents = ["from-violet-500 to-fuchsia-500", "from-orange-500 to-pink-500"];

export function Education() {
  return (
    <Section id="education" tinted>
      <SectionHeading eyebrow="Education" title="Academic" highlight="background" />

      <ol className="grid gap-6 md:grid-cols-2">
        {education.map((item, i) => (
          <Reveal
            as="li"
            key={item.degree}
            delay={i * 100}
            className="gradient-card group relative overflow-hidden rounded-3xl p-7 hover:-translate-y-1 sm:p-8"
          >
            <div
              aria-hidden="true"
              className={`absolute -top-16 -right-16 size-48 rounded-full bg-linear-to-br opacity-15 blur-2xl transition-opacity group-hover:opacity-30 ${accents[i % accents.length]}`}
            />
            <span
              className={`flex size-14 items-center justify-center rounded-2xl bg-linear-to-br text-white shadow-lg ${accents[i % accents.length]}`}
            >
              <GraduationCapIcon className="size-7" />
            </span>
            <p className="mt-6 font-mono text-sm font-medium text-accent">{item.period}</p>
            <h3 className="mt-2 font-display text-2xl font-bold text-balance">{item.degree}</h3>
            <p className="mt-2 text-lg text-muted-foreground">{item.school}</p>
            {item.location && (
              <p className="mt-4 flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPinIcon className="size-4" />
                {item.location}
              </p>
            )}
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
