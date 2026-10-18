import Link from "next/link";
import type { ComponentProps } from "react";
import { cn, isExternal, isProtocolLink } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand bg-[length:150%_100%] bg-left text-white shadow-lg shadow-pink/25 hover:-translate-y-0.5 hover:bg-right hover:shadow-xl hover:shadow-pink/35",
  secondary:
    "border border-border bg-card text-foreground shadow-sm hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent",
  ghost: "text-muted-foreground hover:bg-muted hover:text-foreground",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-sm",
  lg: "h-12 px-7 text-base",
};

interface StyleProps {
  variant?: Variant;
  size?: Size;
}

export function buttonClasses({ variant = "primary", size = "md" }: StyleProps = {}) {
  return cn(base, variants[variant], sizes[size]);
}

export function Button({
  variant,
  size,
  className,
  ...props
}: StyleProps & ComponentProps<"button">) {
  return <button className={cn(buttonClasses({ variant, size }), className)} {...props} />;
}

/** A link styled as a button. External links open in a new tab automatically. */
export function ButtonLink({
  variant,
  size,
  className,
  href,
  ...props
}: StyleProps & Omit<ComponentProps<"a">, "href"> & { href: string }) {
  const classes = cn(buttonClasses({ variant, size }), className);

  if (isExternal(href) || props.download !== undefined) {
    const newTab = !isProtocolLink(href) && props.download === undefined;
    return (
      <a
        href={href}
        className={classes}
        {...(newTab && { target: "_blank", rel: "noopener noreferrer" })}
        {...props}
      />
    );
  }

  return <Link href={href} className={classes} {...props} />;
}
