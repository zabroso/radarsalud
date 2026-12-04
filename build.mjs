import * as esbuild from "esbuild";
import fs from "fs";

const r = await esbuild.build({
  entryPoints: ["src/main.jsx"], bundle: true, minify: true, write: false, outdir: "out",
  jsx: "automatic", loader: { ".js": "jsx" }, define: { "process.env.NODE_ENV": '"production"' },
});
const js = r.outputFiles.find((f) => f.path.endsWith(".js")).text;
const css = r.outputFiles.find((f) => f.path.endsWith(".css")).text;
const html = `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>LicitaFlow — Mockup sistema de licitaciones</title><style>${css}</style></head><body><div id="root"></div><script>${js.replace(/<\/script/g, "<\\/script")}</script></body></html>`;
fs.writeFileSync("index.html", html); // en la raíz para GitHub Pages
console.log("ok", (html.length / 1024).toFixed(0) + " KB");
