import { marqueeSkills, skillGroups } from "@/data/portfolio";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";

function Marquee() {
  // The list is rendered twice so the -50% translate loops seamlessly.
  const items = [...marqueeSkills, ...marqueeSkills];
  return (
    <div
      aria-hidden="true"
      className="group relative mb-14 overflow-hidden py-2 mask-[linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]"
    >
      <ul className="animate-marquee flex w-max gap-3 group-hover:[animation-play-state:paused]">
        {items.map((skill, i) => (
          <li
            key={i}
            className="rounded-full border border-border bg-card px-5 py-2.5 font-display text-lg font-semibold whitespace-nowrap shadow-sm"
          >
            <span className="text-gradient">{skill}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeading
        eyebrow="Skills"
        title="My technical"
        highlight="toolkit"
        description="Technologies and practices I use every day to deliver ERP systems and web applications in live production."
      />

      <Marquee />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => (
          <Reveal
            key={group.title}
            delay={(i % 3) * 90}
            className="gradient-card group rounded-3xl p-6 hover:-translate-y-1 sm:p-7"
          >
            <span
              className={`flex size-12 items-center justify-center rounded-2xl bg-linear-to-br text-white shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 ${group.gradient}`}
            >
              <Icon name={group.icon} className="size-6" />
            </span>
            <h3 className="mt-5 font-display text-xl font-bold">{group.title}</h3>
            {group.note && <p className="mt-1 text-sm text-muted-foreground">{group.note}</p>}
            <ul className="mt-5 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-lg border border-border bg-muted px-3 py-1.5 text-sm font-medium"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
