import { openSource, sections } from "../content";
import { PullRequestDemo } from "./PullRequestDemo";
import { Section } from "./Section";
import { SiteLink } from "./SiteLink";

export function OpenSource() {
  return (
    <Section section={sections.openSource}>
      {openSource.projects.map((project) => (
        <div key={project.name} className="grid-3 block project">
          <h3 className="entry-title">{project.name}</h3>
          <div className="grid-main prose">
            <p>{project.summary}</p>
            <p>{project.motivation}</p>
            <p>
              <SiteLink href={project.link.href}>{project.link.label}</SiteLink>
            </p>
          </div>
          <PullRequestDemo />
        </div>
      ))}
    </Section>
  );
}
