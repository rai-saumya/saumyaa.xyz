import { PageTransition } from "@/components/page-transition";

const contacts = [
  { label: "lamba.panda2704@gmail.com", href: "mailto:lamba.panda2704@gmail.com" },
  { label: "github.com/your-handle", href: "#" },
  { label: "linkedin.com/in/your-handle", href: "#" },
];

export default function Contact() {
  return (
    <PageTransition>
      <section className="mx-auto max-w-4xl px-6 py-16">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Let&apos;s Build
          <br />
          Something.
        </h1>

        <p className="mt-8 max-w-xl text-muted">
          Need a developer to bring your on-chain idea to life? I&apos;d love
          to hear from you — whether it&apos;s a smart contract, a dApp, or
          infra to support them.
        </p>
        <p className="mt-4 max-w-xl text-muted">
          Feel free to get in touch to discuss your project, ask a question,
          or simply say hello.
        </p>

        <span className="heading-arrow mt-8 block text-2xl">&#8600;</span>

        <div className="mt-6 flex flex-col gap-4">
          {contacts.map((contact) => (
            <a
              key={contact.label}
              href={contact.href}
              className="w-fit text-foreground hover:text-accent"
            >
              {contact.label}
            </a>
          ))}
        </div>
      </section>
    </PageTransition>
  );
}
