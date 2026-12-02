# Roaster Landing Template

A product and pricing landing page for a small coffee roaster, built as a
single page with plain HTML, CSS and JavaScript. No frameworks, no build
step, no external fonts or images. The demo site is for a fictional
Minneapolis roaster: three coffees with a roast-level filter, three
subscription plans with a frequency toggle, a brew calculator, a short story,
opening hours and a FAQ.

## What is inside

- `index.html` — the page: sticky nav, hero, roast cards, subscription
  plans, brew guide, story, visit section, FAQ, footer.
- `style.css` — all styling: card grid, responsive layout, visible keyboard
  focus, reduced-motion support.
- `script.js` — section reveals on scroll, roast filter, subscription
  frequency toggle, brew calculator (1 gram of coffee per 16 grams of water).
  No dependencies.
- `LICENSE` — MIT licence. You may use, change and sell sites built from it.

## Setup

1. Download or clone this repository.
2. Open `index.html` in any browser — that is all. To share it, upload the
   files to any static host (for example GitHub Pages).

## Customise

- **Products:** replace the three coffees, tasting notes, prices and plans in
  `index.html`. Add a card to the roast grid to add a product; give it a
  `data-level` of `light` or `medium` so the filter picks it up.
- **Prices:** plan prices live in the `data-weekly`, `data-fortnightly` and
  `data-monthly` attributes on each plan's price line.
- **Colours:** change `--accent` (warm brown) at the top of `style.css`.
- **Brew ratio:** the calculator uses 1:16 (coffee to water). Change the `16`
  in `script.js` to use a different ratio.

## Credits

- Type: system sans — no font files to license.
- Images: none. Colour blocks and type carry the design.
- Built by Loop & Lumen. Template price $49.
