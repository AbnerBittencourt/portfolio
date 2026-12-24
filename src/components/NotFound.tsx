import { notFound } from "../content";
import { DialRing } from "./DialRing";

export function NotFound() {
  return (
    <main className="wrap not-found">
      <div>
        <h1>{notFound.message}</h1>
        <p>
          <a href="/">{notFound.link}</a>
        </p>
      </div>
      <div className="not-found-ring">
        <DialRing />
      </div>
    </main>
  );
}
