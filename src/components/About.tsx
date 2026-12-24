import { Fragment } from "react";
import { about, sections } from "../content";
import { Section } from "./Section";

export function About() {
  return (
    <Section section={sections.about}>
      <div className="grid-3 block">
        <div className="grid-main prose">
          <p className="lead">{about.lead.split(" ").map((word, index) => (
              <Fragment key={`${index}-${word}`}>
                {index > 0 && " "}
                <span>{word}</span>
              </Fragment>
            ))}</p>
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </Section>
  );
}
