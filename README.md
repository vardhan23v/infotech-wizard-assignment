# Infotech Wizard — Research Analyst Compliance

Responsive HTML/CSS/JavaScript implementation of the supplied Infotech Wizard Figma internship assignment. The page recreates the hero and compliance overview, using the supplied logo, illustrations, and icons.

## Technologies

- Semantic HTML5
- CSS3 with responsive layouts and reduced-motion support
- Vanilla JavaScript for the mobile navigation menu

## Features

- Desktop navigation and accessible mobile menu
- Compliance hero and overview sections
- Regulatory clarity, filings, and risk protection feature cards
- Supplied artwork and icon assets with responsive WebP sources and PNG fallbacks
- Keyboard skip link, visible focus indicators, and reduced-motion support
- Responsive layouts across mobile, tablet, and desktop

## Project structure

```text
.
├── index.html
├── css/style.css
├── js/main.js
├── assets/
└── screenshots/
```

## Run locally

Open `index.html` in a browser, or serve the project directory:

```sh
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

## Screenshots

Captured at the requested viewport sizes:

- `screenshots/375x812.png`
- `screenshots/768x1024.png`
- `screenshots/1366x768.png`
- `screenshots/1440x900.png`

## Verification

- No horizontal overflow from 320px through 1920px in the tested width sweep.
- All supplied page images loaded; no browser console or page errors at the requested viewports.
- Mobile menu opens, updates its accessible expanded state, and closes after navigation.
- Keyboard skip link and focus indicators support keyboard navigation.
- Responsive WebP sources reduce image payload while preserving PNG fallbacks.
- Desktop and tablet section/artboard heights match the supplied 1440px and 768px Figma frames; mobile artboard height also matches.

## Deployment

Production: [https://infotech-wizard-assignment-two.vercel.app](https://infotech-wizard-assignment-two.vercel.app)

The deployment excludes the local viewport screenshots. The project remains a local Git repository; no GitHub repository was created.

## Visual comparison notes

The desktop hero copy and section positions, plus the 1440px and 768px artboard section heights, follow the decoded Figma frame geometry. The mobile artboard height also matches; its compliance section begins about 2px above the frame coordinate and runs about 3px taller. At desktop, the hero illustration frame is about 1px left and 5px below the Figma frame position. I reviewed the browser screenshots against the decoded frame geometry and provided assets; I did not produce a pixel-difference image because the local `.fig` parser does not render Figma frames to reference PNGs.
