import { PageTransition } from "@/components/page-transition";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <PageTransition>
      <section className="mx-auto max-w-4xl px-6 py-16">
        <h1 className="flex items-center gap-3 text-4xl font-bold tracking-tight sm:text-5xl">
          Projects <span className="heading-arrow text-3xl">&#8600;</span>
        </h1>
        <p className="mt-4 text-sm text-muted">
          More details coming soon — check back as these get finished.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.title}
              className="flex flex-col gap-3 rounded-xl border border-border bg-card p-6"
            >
              <h2 className="font-semibold">{project.title}</h2>
              <p className="text-sm text-muted">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border px-2.5 py-1 text-xs text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-auto flex gap-4 pt-2 text-sm">
                <a href={project.link} className="text-accent hover:underline">
                  Live
                </a>
                <a href={project.repo} className="text-accent hover:underline">
                  Code
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </PageTransition>
  );
}
