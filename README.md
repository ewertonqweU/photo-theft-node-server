# Find copies of your portraits

![license](https://img.shields.io/badge/license-MIT-green)

Portrait photographers can check where their subjects' images are reused without permission.

## Recipe: run it

- [ ] `npm install`
- [ ] `FACESEEK_REF=YOURCODE npm start` (or copy `.env.example` and export the variables).

```bash
FACESEEK_REF=YOURCODE npm start
```

## Recipe: set your referral code

The embed uses a `data-ref` attribute. The placeholder is `YOURCODE`:

```html
<script src="https://www.faceseek.online/ai-widget.js" data-ref="YOURCODE"></script>
<p style="font:12px/1.4 sans-serif;text-align:center;margin:6px 0">Powered by <a href="https://www.faceseek.online/ai-image-detector" target="_blank" rel="noopener">FaceSeek</a> — free AI &amp; deepfake detector</p>
```

## Recipe: what is going on under the hood

A tiny Express app that renders the page with the widgets, plus `/health`. `widgetHtml()` is exported so you can reuse it in your own templates.

## Gotchas

- If you add helmet or a CSP, allow https://www.faceseek.online for scripts.
- The referral code is stripped to letters, digits, dash and underscore before it reaches the page.

## More

If you do not want to run the models yourself, FaceOnLive's online search is at https://faceonlive.com/face-search-online/.

Be kind with it: your own photos, or someone's with their say-so. More in [docs/NOTES.md](docs/NOTES.md).
