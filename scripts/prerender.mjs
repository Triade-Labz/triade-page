// Pré-renderiza as páginas públicas depois do `vite build`.
// Sem isso o HTML do site chega vazio (só <div id="root">) e os buscadores
// veem apenas "Ative o JavaScript...". Roda automaticamente em `npm run build`.
import { readFile, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";

const root = resolve(import.meta.dirname, "..");
const ssrOut = resolve(root, "node_modules/.prerender");

await build({
  root,
  logLevel: "warn",
  build: { ssr: resolve(root, "src/prerender.tsx"), outDir: ssrOut, emptyOutDir: true, rolldownOptions: { input: undefined } },
});

const { pages } = await import(pathToFileURL(resolve(ssrOut, "prerender.js")).href);

for (const [file, render] of Object.entries(pages)) {
  const path = resolve(root, "dist", file);
  const html = await readFile(path, "utf8");
  const marker = '<div id="root"></div>';
  if (!html.includes(marker)) throw new Error(`${file}: não achei ${marker}`);
  await writeFile(path, html.replace(marker, `<div id="root">${render()}</div>`));
  console.log(`✓ pré-renderizado: dist/${file}`);
}

await rm(ssrOut, { recursive: true, force: true });
