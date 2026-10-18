import Image from "next/image";
import { siteConfig, stats } from "@/data/portfolio";
import { ButtonLink } from "@/components/ui/button";
import {
  ArrowRightIcon,
  BriefcaseIcon,
  DownloadIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { RotatingText } from "@/components/ui/rotating-text";
import { Container } from "@/components/ui/section";

const floatingTech = [
  { label: ".NET Core", className: "-top-2 left-0 sm:-left-6", delay: "0s" },
  { label: "Node.js", className: "top-1/4 -right-2 sm:-right-8", delay: "1.2s" },
  { label: "Next.js", className: "bottom-1/4 -left-4 sm:-left-10", delay: "2.1s" },
  { label: "SQL Server", className: "-bottom-1 right-2 sm:right-0", delay: "0.6s" },
];

function ProfileVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[22rem]">
      {/* Spinning gradient ring */}
      <div className="animate-spin-slow absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,var(--accent),var(--pink),var(--orange),var(--cyan),var(--accent))] blur-[1px]" />
      <div className="absolute inset-1.5 rounded-full bg-background" />
      <div className="absolute inset-5 overflow-hidden rounded-full shadow-2xl shadow-pink/30">
        {siteConfig.avatar ? (
          <Image
            src={siteConfig.avatar}
            alt={siteConfig.name}
            fill
            priority
            sizes="352px"
            className="object-cover object-[50%_22%]"
          />
        ) : (
          <div className="bg-brand relative flex h-full w-full items-center justify-center">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.45),transparent_55%)]" />
            <span className="relative font-display text-8xl font-extrabold tracking-tight text-white drop-shadow-lg">
              {siteConfig.initials}
            </span>
          </div>
        )}
      </div>

      {floatingTech.map((tech) => (
        <span
          key={tech.label}
          className={`animate-float absolute rounded-full border border-border bg-card/90 px-3.5 py-1.5 text-sm font-semibold shadow-lg backdrop-blur ${tech.className}`}
          style={{ animationDelay: tech.delay }}
        >
          <span className="text-gradient">{tech.label}</span>
        </span>
      ))}
    </div>
  );
}

export function Hero() {
  const contacts = [
    { icon: MailIcon, label: siteConfig.email, href: `mailto:${siteConfig.email}` },
    ...(siteConfig.phone
      ? [
          {
            icon: PhoneIcon,
            label: siteConfig.phone,
            href: `tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`,
          },
        ]
      : []),
    { icon: MapPinIcon, label: siteConfig.location },
  ];

  return (
    <section id="home" className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-24">
      {/* Animated gradient blobs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 mask-[radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
        <div className="animate-blob absolute -top-24 -left-24 size-96 rounded-full bg-accent/30 blur-3xl" />
        <div
          className="animate-blob absolute top-10 right-0 size-96 rounded-full bg-pink/25 blur-3xl"
          style={{ animationDelay: "-5s" }}
        />
        <div
          className="animate-blob absolute bottom-0 left-1/3 size-80 rounded-full bg-orange/25 blur-3xl"
          style={{ animationDelay: "-9s" }}
        />
      </div>

      <Container className="grid items-center gap-16 lg:grid-cols-[1.25fr_1fr]">
        <div className="min-w-0">
          {siteConfig.availableForWork && (
            <Reveal>
              <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-sm font-medium text-emerald-700 dark:text-emerald-300">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                </span>
                Open to new opportunities
              </span>
            </Reveal>
          )}

          <Reveal delay={80}>
            <p className="text-lg font-medium text-muted-foreground sm:text-xl">
              Hi there, I&apos;m
            </p>
            <h1 className="mt-2 font-display text-5xl leading-[1.02] font-extrabold tracking-tight sm:text-7xl">
              <span className="text-gradient">{siteConfig.name}</span>
            </h1>
            <p className="mt-4 min-h-[2.5em] font-display text-2xl font-semibold sm:min-h-0 sm:text-3xl">
              <RotatingText words={siteConfig.rotatingRoles} />
            </p>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
              {siteConfig.tagline}
            </p>
          </Reveal>

          <Reveal delay={240} className="mt-9 flex flex-wrap items-center gap-3">
            <ButtonLink href="/#contact" size="lg">
              Hire me
              <ArrowRightIcon className="size-4" />
            </ButtonLink>
            {siteConfig.resumeUrl && (
              <ButtonLink href={siteConfig.resumeUrl} variant="secondary" size="lg" download>
                <DownloadIcon className="size-4" />
                Download CV
              </ButtonLink>
            )}
            <ButtonLink href="/#projects" variant="ghost" size="lg">
              <BriefcaseIcon className="size-4" />
              View projects
            </ButtonLink>
          </Reveal>

          <Reveal delay={320}>
            <ul className="mt-9 flex flex-col gap-3 text-sm text-muted-foreground sm:flex-row sm:flex-wrap sm:gap-x-6">
              {contacts.map(({ icon: Icon, label, href }) => (
                <li key={label} className="flex min-w-0 items-center gap-2">
                  <Icon className="size-4 shrink-0 text-accent" />
                  {href ? (
                    <a href={href} className="truncate transition-colors hover:text-foreground">
                      {label}
                    </a>
                  ) : (
                    <span>{label}</span>
                  )}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={200} className="px-6 sm:px-10">
          <ProfileVisual />
        </Reveal>
      </Container>

      <Container>
        <Reveal delay={400}>
          <dl className="mt-24 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="gradient-card flex flex-col rounded-2xl p-5 text-center hover:-translate-y-1 sm:p-6"
              >
                <dt className="mt-1 text-sm text-muted-foreground">{stat.label}</dt>
                <dd className="text-gradient order-first font-display text-4xl font-extrabold sm:text-5xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </section>
  );
}
