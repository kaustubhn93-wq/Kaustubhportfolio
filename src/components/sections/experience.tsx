import { experiences } from "@/data/portfolio";
import { BriefcaseIcon, MapPinIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";

export function Experience() {
  return (
    <Section id="experience">
      <SectionHeading
        eyebrow="Experience"
        title="Where I've been"
        highlight="building"
        description="Delivering ERP systems and real-time web applications that run in live production."
      />

      <div className="space-y-10">
        {experiences.map((job) => (
          <div key={`${job.company}-${job.period}`} className="grid gap-8 lg:grid-cols-[1fr_1.6fr]">
            <Reveal>
              <div className="bg-brand relative overflow-hidden rounded-3xl p-7 text-white shadow-xl shadow-pink/25 sm:p-8 lg:sticky lg:top-24">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_0%,rgba(255,255,255,0.3),transparent_50%)]" />
                <div className="relative">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-sm font-medium backdrop-blur">
                    <span className="size-2 rounded-full bg-white" />
                    {job.period}
                  </span>
                  <h3 className="mt-5 font-display text-3xl font-bold">{job.role}</h3>
                  <p className="mt-1 flex items-center gap-2 text-lg text-white/90">
                    <BriefcaseIcon className="size-4" />
                    {job.company}
                  </p>
                  <p className="mt-1 flex items-center gap-2 text-white/80">
                    <MapPinIcon className="size-4" />
                    {job.location}
                  </p>

                  <p className="mt-7 text-xs font-semibold tracking-wider text-white/70 uppercase">
                    Tech stack
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {job.tech.map((t) => (
                      <li key={t} className="rounded-full bg-white/15 px-3 py-1 text-sm backdrop-blur">
                        {t}
                      </li>
                    ))}
                  </ul>

                  {job.integrations && (
                    <>
                      <p className="mt-6 text-xs font-semibold tracking-wider text-white/70 uppercase">
                        Integrations
                      </p>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {job.integrations.map((t) => (
                          <li
                            key={t}
                            className="rounded-full border border-white/40 px-3 py-1 text-sm"
                          >
                            {t}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              </div>
            </Reveal>

            <div>
              <Reveal>
                <p className="mb-6 font-display text-xl font-bold">{job.summary}</p>
              </Reveal>
              <ol className="relative space-y-4 before:absolute before:top-2 before:bottom-2 before:left-2.75 before:w-0.5 before:bg-linear-to-b before:from-accent before:via-pink before:to-orange">
                {job.achievements.map((a, i) => (
                  <Reveal as="li" key={a} delay={(i % 4) * 60} className="relative pl-10">
                    <span className="absolute top-4 left-0 flex size-6 items-center justify-center rounded-full border-2 border-accent bg-background">
                      <span className="size-2 rounded-full bg-brand" />
                    </span>
                    <p className="gradient-card rounded-2xl p-4 leading-relaxed text-pretty text-muted-foreground sm:p-5">
                      {a}
                    </p>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
