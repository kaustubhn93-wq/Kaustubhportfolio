import Link from "next/link";
import { navItems, siteConfig } from "@/data/portfolio";
import { Container } from "@/components/ui/section";
import { SocialLinks } from "@/components/ui/social-links";

export function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <Container className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <Link href="/" className="font-semibold tracking-tight">
            {siteConfig.name}
          </Link>
          <p className="mt-1 text-sm text-muted-foreground">{siteConfig.role}</p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {navItems.map((item) => (
              <li key={item.id}>
                <Link href={`/#${item.id}`} className="transition-colors hover:text-foreground">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <SocialLinks />
      </Container>
      <Container>
        <p className="mt-10 text-sm text-muted-foreground">
          © {siteConfig.copyrightYear} {siteConfig.name}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
