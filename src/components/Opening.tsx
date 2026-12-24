import { opening } from "../content";
import { Dial } from "./Dial";
import { SiteLink } from "./SiteLink";

export function Opening() {
  return (
    <section className="wrap opening" aria-labelledby="name">
      <div className="opening-id">
        <h1 id="name">{opening.name}</h1>
        <p className="statement">{opening.statement}</p>
        <p className="meta">{opening.location}</p>
        <ul className="opening-links">
          {opening.links.map((link) => (
            <li key={link.href}>
              <SiteLink href={link.href}>{link.label}</SiteLink>
            </li>
          ))}
        </ul>
      </div>
      <Dial />
    </section>
  );
}
