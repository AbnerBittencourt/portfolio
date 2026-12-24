import { Fragment } from "react";
import { opening } from "../content";
import type { DialControl } from "../use-dial";
import { Dial } from "./Dial";
import { SiteLink } from "./SiteLink";

export function Opening({ dial }: { dial: DialControl }) {
  return (
    <section className="wrap opening" aria-labelledby="name">
      <div className="opening-id">
        <h1 id="name">
          {opening.name.split(" ").map((word, index) => (
            <Fragment key={word}>
              {index > 0 && " "}
              <span className="name-line">
                <span>{word}</span>
              </span>
            </Fragment>
          ))}
        </h1>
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
      <Dial dial={dial} />
    </section>
  );
}
