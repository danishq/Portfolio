import { EDUCATION } from '../../data/education';
import './Education.css';

export function Education() {
  return (
    <section id="education" className="section" aria-labelledby="education-heading">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">Academic Background</div>
          <h2 id="education-heading" className="section-title">
            Education
          </h2>
          <p className="section-lead">
            Formal grounding in computer applications, data science, and mathematics.
          </p>
        </div>

        <div className="education-grid" role="list">
          {EDUCATION.map((item) => (
            <article key={item.id} className="education-card" role="listitem">
              <div className="education-card-top">
                <span className="education-period">{item.period}</span>
                <span className="education-cgpa">CGPA: {item.cgpa}</span>
              </div>

              <h3 className="education-degree">
                {item.degree} — <span className="education-field">{item.field}</span>
              </h3>

              <p className="education-institution">
                {item.institution}, {item.location}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

