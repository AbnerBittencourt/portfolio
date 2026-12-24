import { about, sections } from "../content";
import { Section } from "./Section";

export function About() {
  return (
    <Section section={sections.about}>
      <div className="grid-3 block">
        <div className="grid-main prose">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </Section>
  );
}
