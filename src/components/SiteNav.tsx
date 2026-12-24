import { sections } from "../content";

export function SiteNav() {
  return (
    <header className="site-header">
      <div className="wrap">
        <nav aria-label="Sections">
          <ul className="site-nav">
            {Object.values(sections).map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>{section.title}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
