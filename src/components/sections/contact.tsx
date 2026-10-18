import { siteConfig } from "@/data/portfolio";
import { DownloadIcon, MailIcon, MapPinIcon, PhoneIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";

export function Contact() {
  const channels = [
    {
      icon: MailIcon,
      label: "Email",
      value: siteConfig.email,
      href: `mailto:${siteConfig.email}`,
      gradient: "from-violet-500 to-fuchsia-500",
    },
    ...(siteConfig.phone
      ? [
          {
            icon: PhoneIcon,
            label: "Phone",
            value: siteConfig.phone,
            href: `tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`,
            gradient: "from-pink-500 to-orange-400",
          },
        ]
      : []),
    {
      icon: MapPinIcon,
      label: "Location",
      value: siteConfig.location,
      href: undefined,
      gradient: "from-cyan-500 to-sky-500",
    },
  ];

  return (
    <Section id="contact">
      <SectionHeading
        eyebrow="Contact"
        title="Let's work"
        highlight="together"
        description="Hiring for a developer role or have a project in mind? I'd love to hear from you."
        align="center"
      />

      <Reveal className="mx-auto grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2">
        {channels.map(({ icon: Icon, label, value, href, gradient }) => {
          const content = (
            <>
              <span
                className={`flex size-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br text-white shadow-lg ${gradient}`}
              >
                <Icon className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm text-muted-foreground">{label}</span>
                <span className="block text-sm font-semibold [overflow-wrap:anywhere] sm:text-base">
                  {value}
                </span>
              </span>
            </>
          );
          const classes =
            "gradient-card flex items-center gap-4 rounded-2xl p-5 hover:-translate-y-0.5";
          return href ? (
            <a key={label} href={href} className={classes}>
              {content}
            </a>
          ) : (
            <div key={label} className={classes}>
              {content}
            </div>
          );
        })}

        {siteConfig.resumeUrl && (
          <a
            href={siteConfig.resumeUrl}
            download
            className="bg-brand flex items-center justify-between gap-4 rounded-2xl p-5 text-white shadow-xl shadow-pink/25 transition-transform hover:-translate-y-0.5"
          >
            <span>
              <span className="block font-display text-lg font-bold">Download my CV</span>
              <span className="block text-sm text-white/85">PDF, 2 pages</span>
            </span>
            <span className="flex size-11 items-center justify-center rounded-full bg-white/20">
              <DownloadIcon className="size-5" />
            </span>
          </a>
        )}
      </Reveal>
    </Section>
  );
}
