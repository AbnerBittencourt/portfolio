import { experience, sections } from "../content";
import { CareerSpan } from "./CareerSpan";
import { Section } from "./Section";
import { ToolTag } from "./ToolTag";

interface ExperienceProps {
  area: string;
  onArea: (index: number) => void;
}

export function Experience({ area, onArea }: ExperienceProps) {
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
              {job.tools && (
                <ul className="tools" aria-label={`Tools at ${job.company}`}>
                  {job.tools.map((tool) => (
                    <li key={tool.name}>
                      <ToolTag tool={tool} area={area} onArea={onArea} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="entry-when meta">
              <p>{job.dates}</p>
              {job.place && <p>{job.place}</p>}
              <CareerSpan from={job.from} to={job.to} />
            </div>
          </li>
        ))}
      </ol>
      <dl className="background">
        {experience.background.map((item) => (
          <div key={item.title} className="grid-3">
            <dt>{item.title}</dt>
            {item.lines.map((line) => (
              <dd key={line} className="grid-main">
                {line}
              </dd>
            ))}
          </div>
        ))}
      </dl>
    </Section>
  );
}
