# Contributing to Presskit Studio

Thank you for your interest in contributing to Presskit Studio!

## Development Setup

This project is built with vanilla HTML, CSS, and JavaScript with no build step.

1. Fork and clone the repository:
   ```bash
   git clone https://github.com/nivas-baskaran/presskit-studio.git
   cd presskit-studio
   ```
2. Start a local static server:
   ```bash
   python3 -m http.server 8080
   ```
3. Open `http://localhost:8080` in your browser.

## Making Changes

- Keep the app zero-build and browser-native (avoid introducing bundlers unless discussed in an issue first).
- Test your changes across:
  - **Canvas Editor:** all 6 standard layouts, background textures, `mm Grid`, dragging, snapping, rotating, undo/redo, copy/paste/duplicate, and inspector controls.
  - **Packaging Mockup:** all 5 packaging previews.
  - **Print Sheet:** A4 & US Letter layouts, cut marks, auto-date & Lot # stamping, CSV batch import, and browser Print / Save PDF preview.
  - **Menu Designer (`menu.html`):** A4/A5/Social/Story/Custom formats, Page 1 & Page 2, Bulk Paste, Adjust Prices, Brand Kit sync, Print Sheet, SVG/300 DPI PNG, and Live Web Menu (`.html`) export.
  - **Exports & Offline:** SVG, 300 DPI PNG, Bleed PNG, `.json` export/import, and PWA service worker caching.

## Submitting a Pull Request

1. Create a new branch for your feature or fix (`git checkout -b feat/your-feature`).
2. Keep commits focused and clear.
3. Open a Pull Request describing what changed and how you tested it.
