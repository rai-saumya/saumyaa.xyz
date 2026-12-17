export const routes = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About me" },
  { href: "/why-me", label: "Why me" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
] as const;

export type RouteHref = (typeof routes)[number]["href"];
