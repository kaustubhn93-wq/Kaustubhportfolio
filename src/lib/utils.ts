/** Join class names, skipping falsy values. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/** Links that should bypass the Next.js router. */
export function isExternal(href: string) {
  return /^(https?:)?\/\//.test(href) || isProtocolLink(href);
}

/** mailto:/tel: links open an app rather than a page, so they never need a new tab. */
export function isProtocolLink(href: string) {
  return href.startsWith("mailto:") || href.startsWith("tel:");
}
