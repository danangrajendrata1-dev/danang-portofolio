import Link from 'next/link';

export default function ProjectCard({ project, featured = false }) {
  return (
    <article className={`group flex h-full flex-col rounded-[2rem] border border-line bg-card p-6 transition hover:-translate-y-1 hover:border-brand/70 hover:shadow-soft ${featured ? 'lg:col-span-2' : ''}`}>
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <span className="rounded-full border border-brand/40 bg-brand/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-brand">
          {project.status}
        </span>
        <span className="text-xs font-medium text-muted">{project.category}</span>
      </div>

      <h3 className="text-2xl font-semibold tracking-tight text-sand md:text-3xl">{project.title}</h3>
      <p className="mt-4 flex-1 text-sm leading-7 text-muted md:text-base">{project.summary}</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {project.tech.slice(0, featured ? 10 : 7).map((tech) => (
          <span key={tech} className="rounded-full border border-line bg-ink px-3 py-1 text-xs text-sand/80">
            {tech}
          </span>
        ))}
      </div>

      <ul className="mt-6 space-y-3">
        {project.highlights.slice(0, featured ? 4 : 3).map((highlight) => (
          <li key={highlight} className="flex gap-3 text-sm leading-6 text-muted">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
            <span>{highlight}</span>
          </li>
        ))}
      </ul>

      <Link
        href={`/projects/${project.slug}`}
        className="mt-7 inline-flex w-fit items-center gap-2 text-sm font-bold text-brand transition group-hover:gap-3 group-hover:text-sand"
      >
        View case study <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}
