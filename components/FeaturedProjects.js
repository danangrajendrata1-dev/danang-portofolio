import SectionHeader from './SectionHeader';
import ProjectCard from './ProjectCard';
import { projects } from '@/data/projects';

export default function FeaturedProjects() {
  return (
    <section id="projects" className="border-b border-line px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Projects"
          title="Selected systems and case studies"
          description="These projects show my ability to work with backend APIs, databases, business workflows, internal tools, deployment, and full-stack product delivery."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} featured={index === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
