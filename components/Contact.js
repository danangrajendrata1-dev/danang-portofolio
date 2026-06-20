import SectionHeader from './SectionHeader';
import { profile } from '@/data/profile';

export default function Contact() {
  return (
    <section id="contact" className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-5xl rounded-[2.5rem] border border-line bg-card p-8 text-center shadow-soft md:p-12">
        <SectionHeader
          eyebrow="Contact"
          title="Looking for a backend-focused developer?"
          description="I am open to backend, full stack, internal tools, ERP system, and business application opportunities. Send me a message and I will respond with context about relevant projects."
        />

        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center justify-center rounded-full bg-brand px-6 py-3 text-sm font-bold text-ink transition hover:-translate-y-0.5 hover:bg-sand"
          >
            Email Me
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-line px-6 py-3 text-sm font-bold text-sand transition hover:-translate-y-0.5 hover:border-brand hover:text-brand"
          >
            LinkedIn
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-line px-6 py-3 text-sm font-bold text-sand transition hover:-translate-y-0.5 hover:border-brand hover:text-brand"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
