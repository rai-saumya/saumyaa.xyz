import { PageTransition } from "@/components/page-transition";

const stack = [
  { label: "Solidity", abbr: "Sol" },
  { label: "TypeScript", abbr: "TS" },
  { label: "Rust", abbr: "Rs" },
  { label: "Next.js", abbr: "Nx" },
  { label: "Hardhat", abbr: "Hh" },
];

export default function About() {
  return (
    <PageTransition>
      <section className="mx-auto max-w-4xl px-6 py-16">
        <h1 className="flex items-center gap-3 text-4xl font-bold tracking-tight sm:text-5xl">
          About Me <span className="heading-arrow text-3xl">&#8600;</span>
        </h1>

        <p className="mt-10 max-w-2xl text-muted">
          A Web3 developer specializing in secure, user-friendly decentralized
          applications that help teams ship on-chain products their users can
          trust.
        </p>
        <p className="mt-4 max-w-2xl text-muted">
          I build smart contracts, frontend integrations, and on-chain
          tooling — blending careful engineering with product sense, so every
          release holds up under real usage, not just a demo.
        </p>

        <h2 className="mt-16 flex items-center gap-3 text-3xl font-bold tracking-tight sm:text-4xl">
          Core Stack <span className="heading-arrow text-2xl">&#8600;</span>
        </h2>

        <div className="mt-8 flex flex-wrap gap-8">
          {stack.map((tool) => (
            <div key={tool.label} className="flex flex-col items-center gap-2">
              <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-accent/70 text-sm font-semibold">
                {tool.abbr}
              </div>
              <span className="text-sm text-muted">{tool.label}</span>
            </div>
          ))}
        </div>

        <p className="mt-12 max-w-2xl text-sm text-muted">
          Also exploring AI tooling and integrating it across research,
          debugging, and prototyping.
        </p>
      </section>
    </PageTransition>
  );
}
