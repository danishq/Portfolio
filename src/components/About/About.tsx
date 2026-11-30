import type { ReactNode } from 'react';
import './About.css';

interface ExpertiseArea {
  id: string;
  title: string;
  description: string;
  featured?: boolean;
  icon: ReactNode;
}

const EXPERTISE_AREAS: ExpertiseArea[] = [
  {
    id: 'frontend-personalization',
    title: 'Frontend Engineering & Website Personalization',
    description:
      'Building responsive React.js and TypeScript interfaces, DOM manipulation, HTML5/CSS3 layouts, dynamic content rendering, and cross-device client-side behavior.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    id: 'adobe-target',
    title: 'Adobe Target & Experimentation',
    description:
      'Integrating Adobe Target to deliver personalized web experiences, targeted content variations, and interaction optimizations across e-commerce user journeys.',
    featured: true,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 'backend-fullstack',
    title: 'Backend Engineering & Full Stack Development',
    description:
      'Developing Java 21 and Spring Boot REST APIs, JWT authentication, MongoDB and Elasticsearch query optimization, CDC pipelines, and third-party SaaS/e-commerce integrations.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
        <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
        <line x1="6" y1="6" x2="6.01" y2="6" />
        <line x1="6" y1="18" x2="6.01" y2="18" />
      </svg>
    ),
  },
];

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">Professional Summary</div>
          <h2 id="about-heading" className="section-title">
            Frontend Personalization Meets Full Stack Engineering
          </h2>
          <p className="section-lead">
            4.5+ years of experience building personalized web experiences, modular frontends, and reliable backend services.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-narrative">
            <p className="about-lead-text">
              Full Stack Developer with 4.5+ years of experience in frontend development, website
              personalization, and full-stack application development, with hands-on experience in
              Adobe Target.
            </p>
            <p className="about-body-text">
              Skilled in JavaScript, DOM manipulation, HTML, CSS, React, and Adobe Target
              integration, with experience implementing personalized web experiences, dynamic
              content, and website optimizations.
            </p>
            <p className="about-body-text">
              Strong background in Java, Spring Boot, REST APIs, database optimization across
              MongoDB and Elasticsearch, and third-party integrations spanning WordPress,
              WooCommerce, Mailgun, and Razorpay.
            </p>
          </div>

          <div className="about-focus-cards">
            {EXPERTISE_AREAS.map((area) => (
              <div
                key={area.id}
                className={`focus-card ${area.featured ? 'focus-card--highlight' : ''}`}
              >
                <div className="focus-card-header">
                  <div className="focus-card-icon" aria-hidden="true">
                    {area.icon}
                  </div>
                  <h3 className="focus-card-title">{area.title}</h3>
                </div>
                <p className="focus-card-desc">{area.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
