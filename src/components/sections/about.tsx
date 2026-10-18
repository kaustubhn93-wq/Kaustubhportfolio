import { about, siteConfig } from "@/data/portfolio";
import { CheckIcon, GlobeIcon, Icon, StarIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";

export function About() {
  return (
    <Section id="about" tinted>
      <SectionHeading eyebrow="About me" title="Turning business challenges into" highlight="reliable software" />

      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <Reveal className="space-y-5 text-lg leading-relaxed text-pretty text-muted-foreground">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {about.highlights.map((item, i) => (
              <Reveal
                as="li"
                key={item.title}
                delay={i * 80}
                className="gradient-card rounded-2xl p-5 hover:-translate-y-1"
              >
                <span className="bg-brand flex size-11 items-center justify-center rounded-xl text-white shadow-lg shadow-pink/25">
                  <Icon name={item.icon} className="size-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </ul>
        </div>

        <div className="space-y-6">
          <Reveal delay={120} className="gradient-card rounded-3xl p-6 sm:p-8">
            <h3 className="flex items-center gap-2 font-display text-xl font-bold">
              <StarIcon className="size-5 text-orange" />
              Strengths
            </h3>
            <ul className="mt-5 space-y-3">
              {about.strengths.map((s) => (
                <li key={s} className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                    <CheckIcon className="size-3" />
                  </span>
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={200} className="gradient-card rounded-3xl p-6 sm:p-8">
            <h3 className="flex items-center gap-2 font-display text-xl font-bold">
              <GlobeIcon className="size-5 text-cyan" />
              Languages
            </h3>
            <ul className="mt-5 grid grid-cols-3 gap-3">
              {about.languages.map((lang) => (
                <li key={lang.name} className="rounded-2xl bg-muted p-3 text-center">
                  <p className="font-semibold">{lang.name}</p>
                  <p className="text-xs text-muted-foreground">{lang.level}</p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={280} className="bg-brand rounded-3xl p-6 text-white shadow-xl shadow-pink/25 sm:p-8">
            <p className="font-display text-xl font-bold">Looking for a full-stack developer?</p>
            <p className="mt-2 text-white/85">
              Based in {siteConfig.location} and open to new opportunities.
            </p>
            <a
              href="#contact"
              className="mt-5 inline-flex h-10 items-center rounded-full bg-white px-5 text-sm font-semibold text-accent transition-transform hover:-translate-y-0.5"
            >
              Get in touch
            </a>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
