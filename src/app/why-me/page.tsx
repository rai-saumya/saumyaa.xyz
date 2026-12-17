import { PageTransition } from "@/components/page-transition";

const reasons = [
  {
    title: "Experience",
    body: "Hands-on experience shipping dApps, smart contracts, and on-chain tooling — delivering across frontend, protocol, and infrastructure.",
  },
  {
    title: "Security-Minded Engineering",
    body: "I don't just ship features. I build with security and gas-efficiency in mind, reasoning through edge cases before they ever touch mainnet.",
  },
  {
    title: "Attention to Detail",
    body: "Every contract and integration is tested, documented, and built to be maintained — not just demoed.",
  },
];

export default function WhyMe() {
  return (
    <PageTransition>
      <section className="mx-auto max-w-4xl px-6 py-16">
        <h1 className="flex items-center gap-3 text-4xl font-bold tracking-tight sm:text-5xl">
          Why Me <span className="heading-arrow text-3xl">&#8600;</span>
        </h1>

        <div className="mt-12 flex flex-col gap-10">
          {reasons.map((reason) => (
            <div key={reason.title}>
              <h2 className="text-xl font-semibold text-accent">
                {reason.title}
              </h2>
              <p className="mt-2 max-w-xl text-muted">{reason.body}</p>
            </div>
          ))}
        </div>
      </section>
    </PageTransition>
  );
}
