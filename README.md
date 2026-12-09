# YouTube Thumbnail Preview & Safe Zone Checker

A free, browser-based tool to preview YouTube thumbnails and catch common issues before publishing.

![YouTube Thumbnail Preview Tool](./assets/screenshot-preview.svg)

## What it does

- **Real layout previews:** See your thumbnail in `Home`, `Search`, `Sidebar`, and `Mobile` layouts.
- **Safe zone overlay:** Check that faces and text won't be covered by the YouTube duration badge or cropped awkwardly.
- **Technical checks:** Validates resolution (`1280x720`), aspect ratio (`16:9`), and file size (under 2 MB).
- **Visual analysis (local):** Estimates contrast/readability, brightness, color punch, and composition signals.
- **Pro feedback:** Gives a verdict, sub-scores (Technical / Readability / Contrast & Color / Composition), and prioritized suggestions:
  - Priority fixes
  - Design upgrades
  - Quick wins
- **Scan animation:** A scan/progress overlay while the thumbnail is being analyzed (for a clear, trustworthy UX).
- **Preview export:** Download a mockup preview image (PNG) for sharing or review.
- **Privacy-first:** Everything runs locally in your browser. No image upload to a server.

## Demo (local)

1. Open `index.html` in your browser, or run a small local server:

```bash
python3 -m http.server 8080
```

2. Visit `http://localhost:8080`

## Project structure

```text
youtube-thumbnail-preview/
├── index.html          # Main page (standalone tool)
├── assets/
│   ├── style.css       # UI styles
│   ├── app.js          # Tool logic (preview, checks, feedback)
│   └── screenshot-preview.svg
├── LICENSE
└── README.md
```

## How it works

- The image is loaded in the browser using a local object URL (no network upload).
- A canvas-based pass computes lightweight visual signals (luminance/contrast, edge density, saturation/colorfulness, brightness balance).
- The UI combines those signals with technical checks to generate a score, verdict, and actionable suggestions.

> Note: This is a heuristic design/quality helper. It does not OCR text or detect faces like a human reviewer. Final CTR also depends on topic, audience, and packaging.

## Tech stack

- HTML
- CSS
- Vanilla JavaScript (Canvas API)

No build step. No dependencies.

## Customization

- Edit UI copy/layout in `index.html`
- Edit styles/theme in `assets/style.css`
- Edit checks/scoring/feedback logic in `assets/app.js`

## License

MIT — see [LICENSE](./LICENSE).
