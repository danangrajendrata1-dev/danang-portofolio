import Link from 'next/link';
import { profile } from '@/data/profile';

const metrics = [
  { value: '5+', label: 'Portfolio systems' },
  { value: '1,000+', label: 'Accounts supported' },
  { value: '200+', label: 'Workers reported' }
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(214,162,94,0.18),transparent_36%),radial-gradient(circle_at_top_right,rgba(163,106,88,0.18),transparent_34%)]" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-[1.1fr_0.9fr] md:px-8 md:py-28">
        <div className="flex flex-col justify-center">
          <div className="mb-6 inline-flex w-fit rounded-full border border-line bg-card/70 px-4 py-2 text-sm text-muted">
            Available for backend, full stack, and internal tools roles
          </div>
          <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-sand md:text-6xl lg:text-7xl">
            Hi, I&apos;m {profile.name}.
          </h1>
          <p className="mt-6 max-w-3xl text-xl leading-9 text-sand/90 md:text-2xl">{profile.role}</p>
          <p className="mt-5 max-w-2xl text-base leading-8 text-muted md:text-lg">{profile.headline}</p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/#projects"
              className="inline-flex items-center justify-center rounded-full bg-brand px-6 py-3 text-sm font-bold text-ink transition hover:-translate-y-0.5 hover:bg-sand"
            >
              View Projects
            </Link>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center justify-center rounded-full border border-line px-6 py-3 text-sm font-bold text-sand transition hover:-translate-y-0.5 hover:border-brand hover:text-brand"
            >
              Contact Me
            </a>
          </div>
        </div>

        <div className="rounded-[2rem] border border-line bg-card/75 p-6 shadow-soft backdrop-blur">
          <div className="rounded-[1.5rem] border border-line bg-ink/60 p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand">Core focus</p>
            <div className="mt-6 space-y-4">
              {[
                'FastAPI backend architecture',
                'PostgreSQL schema and workflow design',
                'JWT authentication and secure API surfaces',
                'Next.js frontend for business applications',
                'Cloud deployment with Vercel, Cloud Run, and Neon'
              ].map((item) => (
                <div key={item} className="flex gap-3 rounded-2xl border border-line bg-coal px-4 py-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-brand" />
                  <span className="text-sm leading-6 text-sand/90">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-3">
            {metrics.map((metric) => (
              <div key={metric.label} className="rounded-2xl border border-line bg-ink/70 p-4 text-center">
                <p className="text-xl font-bold text-sand">{metric.value}</p>
                <p className="mt-1 text-xs leading-5 text-muted">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
