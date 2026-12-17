import Image from "next/image";
import { PageTransition } from "@/components/page-transition";
import { NavLink } from "@/components/nav-link";

export default function Home() {
  return (
    <PageTransition>
      <section className="flex min-h-[calc(100svh-4.5rem)] flex-col items-center justify-center gap-8 bg-black px-6 py-16">
        <Image
          src="/backgrounds/portfolio-hero.webp"
          alt="Portfolio"
          width={736}
          height={981}
          priority
          className="h-auto max-h-[70svh] w-auto max-w-full"
        />
        <NavLink
          href="/projects"
          className="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
        >
          View my work
        </NavLink>
      </section>
    </PageTransition>
  );
}
