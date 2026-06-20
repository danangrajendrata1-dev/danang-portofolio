import SectionHeader from './SectionHeader';
import { experiences } from '@/data/experience';

export default function Experience() {
  return (
    <section id="experience" className="border-b border-line px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Experience"
          title="A practical background in software, operations, and reporting"
          description="The strongest value I bring is not only writing code, but understanding how software supports real business work."
        />

        <div className="space-y-5">
          {experiences.map((item) => (
            <article key={`${item.role}-${item.company}`} className="rounded-[2rem] border border-line bg-card p-6 md:p-8">
              <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                <div>
                  <h3 className="text-2xl font-semibold text-sand">{item.role}</h3>
                  <p className="mt-2 text-sm font-medium text-brand">{item.company}</p>
                </div>
                <span className="w-fit rounded-full border border-line bg-ink px-4 py-2 text-sm text-muted">{item.period}</span>
              </div>
              <p className="mt-5 max-w-4xl text-base leading-8 text-muted">{item.summary}</p>
              <ul className="mt-5 grid gap-3 md:grid-cols-2">
                {item.points.map((point) => (
                  <li key={point} className="flex gap-3 text-sm leading-7 text-sand/85">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
