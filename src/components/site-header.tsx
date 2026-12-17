"use client";

import { usePathname } from "next/navigation";
import { routes } from "@/lib/routes";
import { NavLink } from "@/components/nav-link";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className="sticky top-0 z-[101] bg-background/80 backdrop-blur"
    >
      <nav className="mx-auto flex max-w-4xl items-center gap-2 px-6 py-6">
        {routes.map((route) => (
          <NavLink
            key={route.href}
            href={route.href}
            className={
              pathname === route.href
                ? "rounded-lg border border-border px-3 py-1.5 text-sm font-medium text-foreground"
                : "rounded-lg px-3 py-1.5 text-sm text-muted hover:text-foreground"
            }
          >
            {route.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
