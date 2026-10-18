import { siteConfig } from "@/data/portfolio";
import { cn, isProtocolLink } from "@/lib/utils";
import { socialIcons } from "./icons";

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {siteConfig.socials.map(({ platform, label, href }) => {
        const Icon = socialIcons[platform];
        return (
          <li key={platform}>
            <a
              href={href}
              aria-label={label}
              title={label}
              className="flex size-11 items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:border-transparent hover:bg-brand hover:text-white"
              {...(!isProtocolLink(href) && { target: "_blank", rel: "noopener noreferrer" })}
            >
              <Icon className="size-4" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
