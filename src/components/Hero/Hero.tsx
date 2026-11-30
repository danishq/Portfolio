import { PROFILE_CONFIG } from '../../data/profile';
import { ResumeButton } from '../Common/ResumeButton';
import './Hero.css';

const CORE_STACK = [
  'Adobe Target',
  'JavaScript',
  'React',
  'TypeScript',
  'Java',
  'Spring Boot',
  'MongoDB',
  'Elasticsearch',
];

export function Hero() {
  return (
    <section className="hero-section" aria-labelledby="hero-heading">
      <div className="container">
        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="hero-eyebrow-dot" aria-hidden="true" />
            <span>{PROFILE_CONFIG.title}</span>
          </div>

          <h1 id="hero-heading" className="hero-title">
            Building Intelligent Web Experiences
            <br />
            <span className="hero-title-accent">Through Code &amp; Personalization.</span>
          </h1>

          <p className="hero-subtitle">
            I'm {PROFILE_CONFIG.name}, a Full Stack Developer specializing in Java, Spring Boot,
            React, JavaScript, and Adobe Target. I build scalable applications, dynamic web
            experiences, and personalized digital journeys.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="hero-btn-primary">
              <span>View Projects</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12" strokeLinecap="round" strokeLinejoin="round" />
                <polyline points="12 5 19 12 12 19" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <ResumeButton variant="secondary">Download Resume</ResumeButton>
          </div>

          <div className="hero-social-links" aria-label="Social and contact links">
            <a
              href={PROFILE_CONFIG.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
              aria-label={`GitHub profile of ${PROFILE_CONFIG.name}`}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              <span>GitHub</span>
            </a>

            <a
              href={PROFILE_CONFIG.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
              aria-label={`LinkedIn profile of ${PROFILE_CONFIG.name}`}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.74v-8.37H5.07v8.37h2.78z" />
              </svg>
              <span>LinkedIn</span>
            </a>

            <a
              href={`mailto:${PROFILE_CONFIG.email}`}
              className="hero-social-link"
              aria-label={`Send email to ${PROFILE_CONFIG.name}`}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              <span>{PROFILE_CONFIG.email}</span>
            </a>
          </div>

          <div className="hero-tech-strip">
            <span className="hero-tech-label">Core Technologies</span>
            {CORE_STACK.map((tech) => (
              <span key={tech} className="tech-pill">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
