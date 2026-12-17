"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";
import { routes, type RouteHref } from "@/lib/routes";

type NavLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  href: RouteHref;
};

export function NavLink({ href, className, ...props }: NavLinkProps) {
  const pathname = usePathname();
  const fromIndex = routes.findIndex((route) => route.href === pathname);
  const toIndex = routes.findIndex((route) => route.href === href);
  const direction = toIndex >= fromIndex ? "nav-forward" : "nav-back";

  return (
    <Link
      href={href}
      transitionTypes={[direction]}
      aria-current={pathname === href ? "page" : undefined}
      className={className}
      {...props}
    />
  );
}
