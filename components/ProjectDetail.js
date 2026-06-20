import Link from 'next/link';

function DetailBlock({ title, children }) {
  return (
    <section className="rounded-[2rem] border border-line bg-card p-6 md:p-8">
      <h2 className="text-2xl font-semibold text-sand">{title}</h2>
      <div className="mt-5 text-base leading-8 text-muted">{children}</div>
    </section>
  );
}

export default function ProjectDetail({ project }) {
  return (
    <main>
      <section className="border-b border-line px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-6xl">
          <Link href="/#projects" className="text-sm font-bold text-brand transition hover:text-sand">
            ← Back to projects
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-brand/40 bg-brand/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-brand">
              {project.status}
            </span>
            <span className="text-sm text-muted">{project.category}</span>
          </div>

          <h1 className="mt-6 max-w-5xl text-4xl font-semibold tracking-tight text-sand md:text-6xl">
            {project.title}
          </h1>
          <p className="mt-6 max-w-4xl text-lg leading-9 text-muted md:text-xl">{project.summary}</p>

          <div className="mt-8 flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <span key={tech} className="rounded-full border border-line bg-card px-3 py-1.5 text-sm text-sand/85">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1fr_0.85fr]">
          <div className="space-y-6">
            <DetailBlock title="Problem">
              <p>{project.problem}</p>
            </DetailBlock>
            <DetailBlock title="Solution">
              <p>{project.solution}</p>
            </DetailBlock>
            <DetailBlock title="Outcome">
              <p>{project.outcome}</p>
            </DetailBlock>
          </div>

          <div className="space-y-6">
            <DetailBlock title="Key Highlights">
              <ul className="space-y-3">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-3">
                    <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </DetailBlock>

            <DetailBlock title="Architecture Notes">
              <ul className="space-y-3">
                {project.architecture.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </DetailBlock>
          </div>
        </div>
      </section>
    </main>
  );
}
