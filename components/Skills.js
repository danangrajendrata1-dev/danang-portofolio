import SectionHeader from './SectionHeader';
import { skillGroups } from '@/data/skills';

export default function Skills() {
  return (
    <section id="skills" className="border-b border-line px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Skills"
          title="Technical stack built around backend and business applications"
          description="I focus on practical engineering skills that help transform business requirements into working applications."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.title} className="rounded-[1.75rem] border border-line bg-card p-6">
              <h3 className="text-xl font-semibold text-sand">{group.title}</h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="rounded-full border border-line bg-ink px-3 py-1.5 text-sm text-sand/85">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
