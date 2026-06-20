import SectionHeader from './SectionHeader';
import { profile } from '@/data/profile';

export default function About() {
  return (
    <section id="about" className="border-b border-line px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="About"
          title="I build software around real workflows, not only UI demos."
          description="My background combines software development, operational data, reporting, and business process understanding. That helps me design systems that are practical, maintainable, and useful for real teams."
        />

        <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
          <div className="rounded-[2rem] border border-line bg-card p-7 md:p-10">
            <p className="text-lg leading-9 text-sand/90">{profile.summary}</p>
            <p className="mt-6 text-base leading-8 text-muted">
              I focus on backend-first application development: clear API contracts, database structure, authentication, role-based access, clean services, and deployment. I also build the frontend when needed, especially for dashboards, internal tools, and portfolio-ready product interfaces.
            </p>
            <p className="mt-6 text-base leading-8 text-muted">
              My goal is to grow as a strong backend/full stack developer who can take a product from planning, database design, API implementation, frontend integration, testing, and deployment.
            </p>
          </div>

          <div className="grid gap-4">
            {[
              ['Backend mindset', 'API design, authentication, database schema, clean architecture, and tests.'],
              ['Business awareness', 'Experience with ERP-style workflows, reporting, Excel imports, and operational data.'],
              ['Production direction', 'Cloud deployment, safe secret handling, modular code, and maintainable project structure.']
            ].map(([title, description]) => (
              <div key={title} className="rounded-[1.5rem] border border-line bg-coal p-6">
                <h3 className="text-lg font-semibold text-sand">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
