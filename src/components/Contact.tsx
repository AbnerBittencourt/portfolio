import { contact, sections } from "../content";
import { Section } from "./Section";
import { TimeDial } from "./TimeDial";
import { SiteLink } from "./SiteLink";

export function Contact() {
  return (
    <Section section={sections.contact}>
      <div className="block contact">
        <p className="contact-message">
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
        <TimeDial />
      </div>
    </Section>
  );
}
