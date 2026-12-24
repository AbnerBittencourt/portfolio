import { contact, sections } from "../content";
import { Section } from "./Section";
import { SiteLink } from "./SiteLink";

export function Contact() {
  return (
    <Section section={sections.contact}>
      <div className="grid-3 block">
        <p className="grid-main contact-message">
          {contact.message.map((part) =>
            typeof part === "string" ? (
              part
            ) : (
              <SiteLink key={part.href} href={part.href}>
                {part.label}
              </SiteLink>
            ),
          )}
        </p>
      </div>
    </Section>
  );
}
