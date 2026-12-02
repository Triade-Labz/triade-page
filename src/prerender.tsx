/**
 * Usado só no build (scripts/prerender.mjs): transforma as páginas públicas em HTML
 * para o Google e outros buscadores lerem o conteúdo sem precisar rodar JavaScript.
 */
import { StrictMode, type ReactNode } from "react";
import { renderToString } from "react-dom/server";
import { App } from "./landing/App";
import { PrivacyPolicy } from "./privacy/PrivacyPolicy";

const render = (app: ReactNode) => renderToString(<StrictMode>{app}</StrictMode>);

/** Arquivo HTML gerado pelo Vite → conteúdo que vai dentro de #root. */
export const pages: Record<string, () => string> = {
  "index.html": () => render(<App />),
  "politica-de-privacidade.html": () => render(<PrivacyPolicy />),
};
