import { experience, sections } from "../content";
import { Section } from "./Section";

export function Experience() {
  return (
    <Section section={sections.experience}>
      <ol className="entries">
        {experience.jobs.map((job) => (
          <li key={`${job.company}-${job.dates}`} className="entry">
            <h3 className="entry-title">{job.company}</h3>
            <div className="entry-body">
              <p className="entry-role">{job.role}</p>
              <p>{job.summary}</p>
              {job.highlights && (
                <ul className="highlights">
                  {job.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              )}
            </div>
            <p className="entry-when meta">
              <span>{job.dates}</span>
              {job.place && <span>{job.place}</span>}
            </p>
          </li>
        ))}
      </ol>
      <div className="grid-3 more">
        <div className="grid-main">
          <p>{experience.earlier}</p>
          <p>{experience.education}</p>
        </div>
      </div>
    </Section>
  );
}
