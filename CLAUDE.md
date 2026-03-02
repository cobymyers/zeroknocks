# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What This Is

ZeroKnocks is a single-page unit conversion tool — 12 converter tiles in a responsive grid. The entire app lives in **one file: `index.html`** (HTML + CSS + vanilla JS, no build step, no dependencies). Deployed on Vercel as a static site.

## Architecture

- **Single file**: `index.html` contains everything — styles in `<style>`, logic in `<script>`, no external JS/CSS files
- **No build tools**: No npm, no bundler, no package.json. Open the file directly or serve statically
- **Conversion engine**: Base-unit pattern — each unit defines `toBase()` and `fromBase()` lambdas. Conversion goes source → base → target
- **State**: Plain objects (`state`, `lastEdited`, `elecEdited`) — no framework, no reactive system
- **12th tile is special**: The Electrical tile (V × A = W) is a 3-field calculator, not a standard 2-field converter. It uses `trackElecField()` / `computeElectrical()` instead of the `convert()` function

## Design System

- **Dark/light theming** via `data-theme` attribute on `<html>`, CSS variables, and localStorage persistence
- **Color palette**: Near-black canvas (`#08080a`), warm bronze accent (`#b8975f`), light mode has inverted equivalents
- **Typography**: JetBrains Mono for numeric values, DM Sans for labels (loaded async via Google Fonts)
- **Layout**: 4×3 grid on desktop, collapses to 3→2→1 columns at breakpoints (1024, 768, 480px)
- **Hairline dividers**: 1px gap on colored background technique (not borders)

## Key Patterns

- **Event delegation**: All input/click/keydown handlers are on the grid element, not individual tiles
- **Unit dropdowns**: Created dynamically on click, destroyed on close — not pre-rendered
- **Staggered animation**: Tiles animate in with configurable delay (`TILE_ANIMATION_STAGGER_MS`)
- **`fmt()` function**: Smart number formatting — precision varies by magnitude (toPrecision for large, toFixed for medium, toPrecision for small)

## Development

No build commands. To develop:
```bash
open index.html          # Open directly in browser
# or
python3 -m http.server   # Serve locally
```

## Project Preferences

- **Mobile-first, responsive**: Test at 320px, 768px, 1024px, 1440px
- **Performance**: Target Lighthouse >90. No external JS dependencies. Fonts loaded async with print/onload trick
- **Accessible**: WCAG 2.2 AA — semantic HTML, ARIA roles on dropdowns, keyboard navigation, sufficient contrast
- **Distinctive design**: Avoid generic patterns. Premium aesthetics with bold typography and purposeful interactions
- **File size discipline**: Everything stays in `index.html` unless there's a strong reason to split
