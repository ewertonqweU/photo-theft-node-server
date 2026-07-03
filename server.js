"use strict";
const express = require("express");

const REF = (process.env.FACESEEK_REF || "YOURCODE").replace(/[^A-Za-z0-9_-]/g, "");
const PORT = Number(process.env.PORT || 3000);

const WIDGETS = {
  face: { src: "https://www.faceseek.online/widget.js", url: "https://www.faceseek.online/face-search", text: "free reverse face search" },
  ai: { src: "https://www.faceseek.online/ai-widget.js", url: "https://www.faceseek.online/ai-image-detector", text: "free AI &amp; deepfake detector" },
};

function widgetHtml(kind, ref = REF) {
  const w = WIDGETS[kind];
  if (!w) throw new Error("unknown widget: " + kind);
  return `<script src="${w.src}" data-ref="${ref}"></script>
<p style="font:12px/1.4 sans-serif;text-align:center;margin:6px 0">Powered by <a href="${w.url}" target="_blank" rel="noopener">FaceSeek</a> &mdash; ${w.text}</p>`;
}

function page(kinds = ["ai"]) {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Photographer Theft Watch</title></head>
<body style="font:16px/1.6 system-ui,sans-serif;max-width:46rem;margin:2rem auto;padding:0 1rem">
<h1>Find copies of your portraits</h1>
<p>Portrait photographers can check where their subjects' images are reused without permission.</p>
${kinds.map((k) => widgetHtml(k)).join("\n")}
<p><small>Subjects' consent applies to searching, too.</small></p>
</body></html>`;
}

const app = express();
app.get("/", (_req, res) => res.type("html").send(page()));
app.get("/health", (_req, res) => res.json({ ok: true }));

if (require.main === module) {
  app.listen(PORT, () => console.log("listening on " + PORT));
}

module.exports = { app, widgetHtml, page };
