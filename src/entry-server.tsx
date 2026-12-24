import { renderToString } from "react-dom/server";
import { App } from "./App";
import { NotFound } from "./components/NotFound";

export function render() {
  return renderToString(<App />);
}

export function renderNotFound() {
  return renderToString(<NotFound />);
}
