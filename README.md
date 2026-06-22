# Hotel Inquiry Widget — Alnoor Escapes

An embeddable Vue 3 + Vite property inquiry widget for **Alnoor Escapes**. No backend, no booking engine — visitors pick a property, dates, and guest count, then submit straight to WhatsApp with a pre-filled inquiry message.

## Features

- Property dropdown: **Prestige by Alnoor**, **Alnoor Starlet Hotel**, **Alnoor Lodges** — each routes to its own WhatsApp number
- Native date pickers for check-in / check-out (no external date library; check-out auto-resets if it falls before a newly chosen check-in)
- Adult / children guest spinners
- Optional special requests text area
- On submit, opens a pre-filled WhatsApp deep link (`https://wa.me/<number>?text=...`) in a new tab
- Dark theme (`#0a0a0a` background, `#c9a84c` gold accent), Playfair Display headings, clean card with subtle gold border
- Built with Vue 3 `<script setup>` Composition API, entirely in `.vue` SFCs
- Ships as both a normal Vite app **and** a standalone embeddable script bundle

## Setup

Requires Node.js 18+.

```bash
git clone https://github.com/HFawad0231/hotel-inquiry-widget.git
cd hotel-inquiry-widget
npm install
npm run dev
```

Open the printed local URL to see the widget in a live preview page (`src/App.vue`).

## Build

```bash
npm run build
```

This runs two builds and outputs to `dist/`:

1. **App build** (`vite build`) — `dist/index.html` + assets, useful for the live preview page
2. **Widget build** (`vite build --config vite.widget.config.js`) — a standalone, framework-free embeddable bundle:
   - `dist/widget.iife.js`
   - `dist/widget.css`

You can run either step individually with `npm run build:app` or `npm run build:widget`.

## Embedding on Alnoor Escapes (or any other site)

After running `npm run build`, copy `dist/widget.iife.js` and `dist/widget.css` to your site, then add:

```html
<link rel="stylesheet" href="/path/to/widget.css" />

<div data-alnoor-inquiry-widget></div>

<script src="/path/to/widget.iife.js"></script>
```

The widget auto-mounts onto any element with the `data-alnoor-inquiry-widget` attribute as soon as the script loads. You can also mount it programmatically:

```html
<div id="my-custom-container"></div>
<script src="/path/to/widget.iife.js"></script>
<script>
  window.AlnoorInquiryWidget.mount('#my-custom-container');
</script>
```

## Project structure

```
src/
  components/
    HotelInquiryWidget.vue   # The widget itself — form, state, submit logic
  composables/
    useWhatsappLink.js         # Builds the pre-filled wa.me deep link
  data/
    properties.js               # Property list + WhatsApp numbers
  widget-entry.js                # Standalone embed entry point (auto-mount + global API)
  App.vue                          # Dev preview page
  main.js
vite.config.js                     # Standard Vite app build config
vite.widget.config.js              # Library-mode build config for the embeddable bundle
```

## Properties & WhatsApp numbers

| Property              | WhatsApp Number |
|-------------------------|--------------------|
| Prestige by Alnoor      | +92 348 8343425       |
| Alnoor Starlet Hotel    | +92 348 8343425       |
| Alnoor Lodges           | +92 348 8343425       |

Update `src/data/properties.js` to change numbers or add properties.

## Screenshots

> _Add a screenshot of the widget card here._

`docs/screenshot-widget.png`

## License

MIT — see [LICENSE](LICENSE).
