import type { ReactNode } from "react";
import type { Section as SectionData } from "../content";

interface SectionProps {
  section: SectionData;
  children: ReactNode;
}

export function Section({ section, children }: SectionProps) {
  const headingId = `${section.id}-title`;
  return (
    <section id={section.id} className="section" aria-labelledby={headingId}>
      <div className="section-head">
        <div className="wrap">
          <h2 id={headingId}>{section.title}</h2>
        </div>
      </div>
      <div className="wrap">{children}</div>
    </section>
  );
}
