import { PROJECTS } from '../../data/projects';
import { ProjectCard } from './ProjectCard';
import './Projects.css';

export function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">Featured Work</div>
          <h2 id="projects-heading" className="section-title">
            Featured Projects
          </h2>
          <p className="section-lead">
            Documented work spanning e-commerce platform integrations and AI-assisted codebase intelligence.
          </p>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
