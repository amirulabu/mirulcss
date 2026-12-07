# Mirul CSS

A modern, class-light CSS framework for semantic HTML.

Mirul CSS is an independent fork of [Pico CSS](https://picocss.com). It keeps
Pico's best idea — write normal HTML and get a finished-looking page — and
rebuilds the implementation as hand-written modern CSS instead of Sass.

- No preprocessor, no runtime, no build required to use it.
- Cascade layers, OKLCH colors, `light-dark()`, `:has()`, `clamp()`, and
  logical properties.
- Automatic light/dark mode plus explicit overrides.
- A built-in reading mode with a serif measure, warmer contrast, and quieter
  chrome.
- A kitchen-sink example covering the HTML and components it styles.

> Mirul CSS is not affiliated with Pico CSS. The Pico CSS logo is not used here.
> The original project is MIT licensed; see [License](#license).

## Quick start

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="stylesheet" href="css/mirul.css" />
    <script src="js/mirul.js"></script>
  </head>
  <body>
    <main class="container">
      <h1>Hello, semantic HTML.</h1>
      <p>Mirul styles it.</p>
    </main>
  </body>
</html>
```

The script is optional. Theme and reading mode work purely through attributes;
the script only adds toggles, persistence, and dialog helpers.

## Use from a CDN

No install or build step is needed. Link the hosted files directly.

```html
<script src="https://cdn.jsdelivr.net/gh/amirulabu/mirulcss@main/js/mirul.js"></script>
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/gh/amirulabu/mirulcss@main/css/mirul.min.css"
/>
```

Load the script before the stylesheet if you want a saved
`data-theme` / `data-reading` preference applied before first paint.

Or with raw.githack:

```html
<script src="https://raw.githack.com/amirulabu/mirulcss/main/js/mirul.js"></script>
<link rel="stylesheet" href="https://raw.githack.com/amirulabu/mirulcss/main/css/mirul.min.css" />
```

### CDN file URLs

**jsDelivr**

- Minified CSS:
  <https://cdn.jsdelivr.net/gh/amirulabu/mirulcss@main/css/mirul.min.css>
- Unminified CSS:
  <https://cdn.jsdelivr.net/gh/amirulabu/mirulcss@main/css/mirul.css>
- Script: <https://cdn.jsdelivr.net/gh/amirulabu/mirulcss@main/js/mirul.js>

**raw.githack**

- Minified CSS:
  <https://raw.githack.com/amirulabu/mirulcss/main/css/mirul.min.css>
- Unminified CSS:
  <https://raw.githack.com/amirulabu/mirulcss/main/css/mirul.css>
- Script: <https://raw.githack.com/amirulabu/mirulcss/main/js/mirul.js>

`@main` always serves the latest commit. For production, pin a commit SHA or a
release tag instead of `@main`, so a new commit cannot change your styles
unexpectedly.

### Preview the examples online

- [Landing page](https://raw.githack.com/amirulabu/mirulcss/main/examples/index.html)
- [Kitchen sink](https://raw.githack.com/amirulabu/mirulcss/main/examples/kitchen-sink.html)
- [Reading mode](https://raw.githack.com/amirulabu/mirulcss/main/examples/reading.html)

## The three modes

### Automatic

By default the page follows the operating system:

```css
:root {
  color-scheme: light dark;
}
```

Every color token uses `light-dark()`, so there is one palette definition rather
than two duplicated themes.

### Light or dark

Force a theme by putting `data-theme` on `<html>`:

```html
<html lang="en" data-theme="light"></html>
```

Use `data-theme="dark"` for the dark palette.

Remove the attribute to return to automatic mode. The bundled script stores the
choice under `mirul-theme` and respects `prefers-color-scheme` while in automatic
mode.

Apply `data-theme` to `<html>`. Nested theme scopes are not supported: tokens
are resolved once at the root because they use `light-dark()`.

```html
<select data-theme-select>
  <option value="auto">Auto</option>
  <option value="light">Light</option>
  <option value="dark">Dark</option>
</select>

<button type="button" data-theme-toggle>Toggle dark mode</button>
```

### Reading mode

Add the `data-reading` attribute to `<html>`:

```html
<html lang="en" data-reading></html>
```

Reading mode changes the typography and layout tokens: a serif stack, 1.75
leading, a `68ch` measure, a warmer paper tint, and a warmer accent. It also
hides anything marked `data-reading-hide` and flattens card borders and shadows.

```html
<header data-reading-hide>...</header>
<main>...</main>
<footer data-reading-hide>...</footer>

<button type="button" data-reading-toggle>Reading mode</button>
```

The mode and the theme are orthogonal. A dark reading mode works exactly as you
would expect.

## JavaScript API

The script is a small progressive enhancement, not a framework:

```js
Mirul.theme.get(); // "auto" | "light" | "dark"
Mirul.theme.effective(); // "light" | "dark"
Mirul.theme.set("dark"); // persist + apply
Mirul.theme.toggle(); // flip light/dark
Mirul.theme.auto(); // follow the OS again

Mirul.reading.get(); // boolean
Mirul.reading.set(true); // persist + apply
Mirul.reading.toggle();

Mirul.dialog.open("#my-dialog");
Mirul.dialog.close("#my-dialog");
```

Events are dispatched on `document`:

```js
document.addEventListener("mirul:themechange", (event) => {
  console.log(event.detail.theme, event.detail.effective);
});

document.addEventListener("mirul:readingchange", (event) => {
  console.log(event.detail.reading);
});
```

Markup hooks:

| Attribute                | Behaviour                                          |
| ------------------------ | -------------------------------------------------- |
| `data-theme-select`      | A `<select>` with `auto`, `light`, `dark` options. |
| `data-theme-toggle`      | Cycles between light and dark.                     |
| `data-theme-set="light"` | Sets a specific theme.                             |
| `data-reading-toggle`    | Toggles reading mode.                              |
| `data-dialog-open="#id"` | Calls `showModal()` on the dialog.                 |
| `data-dialog-close`      | Closes the nearest dialog.                         |

## What is included

- Semantic typography: headings, `hgroup`, lists, description lists, quotes,
  addresses, inline semantics, code, tables, figures, and media.
- Forms: every common input type, select, datalist, textarea, file, color,
  range, checkboxes, radios, switches, fieldsets, validation states, and helper
  text.
- Components: cards, accordions, dropdowns, navigation, breadcrumbs, button
  groups, search groups, progress, meters, loading states, native dialogs, and
  tooltips.
- Layout: `.container`, `.container-fluid`, `.grid`, `.overflow-auto`, and
  semantic landmarks.
- Utilities: `.visually-hidden`, `.text-center`, `.text-muted`, reduced motion,
  higher contrast, forced colors, and print styles.

The full list is in [`examples/kitchen-sink.html`](examples/kitchen-sink.html).

## Customization

All design decisions are tokens. Change the accent hue and chroma to re-tint the
framework:

```css
:root {
  --m-hue: 20;
  --m-chroma: 0.18;
}
```

Other useful tokens:

```css
:root {
  --m-content-width: 80rem;
  --m-reading-width: 70ch;
  --m-font-sans: "Inter", system-ui, sans-serif;
  --m-font-serif: "Source Serif 4", Georgia, serif;
  --m-border-radius: 0.5rem;
  --m-spacing: 1.25rem;
  --m-grid-min: 12rem;
}
```

Cascade layers keep overrides predictable:

```css
@layer mirul.overrides {
  .my-card {
    border-color: var(--m-primary);
  }
}
```

Layer order: `reset`, `tokens`, `base`, `layout`, `forms`, `components`,
`utilities`, `reading`, `overrides`. Unlayered author CSS still wins over all
layered styles, as usual.

## Examples

```sh
npm install
npm run dev
```

Then open <http://localhost:4173/examples/>.

- [`examples/index.html`](examples/index.html) — overview and live mode switcher.
- [`examples/kitchen-sink.html`](examples/kitchen-sink.html) — every element and
  component.
- [`examples/reading.html`](examples/reading.html) — a long-form article in
  reading mode.

## Build

The source is plain CSS. The only build step minifies it:

```sh
npm run build
```

This writes `css/mirul.min.css` from `css/mirul.css` with Lightning CSS. No
preprocessor, no source maps, no transpilation of modern features.

## Browser support

Mirul targets current evergreen browsers and uses Baseline 2024/2025 features:

- Cascade layers, `:has()`, OKLCH, `color-mix()`, and `light-dark()`.
- `::details-content` for accordion animation, with a graceful fallback.
- Native `<dialog>`, `@starting-style`, and `transition-behavior:
allow-discrete`.
- `field-sizing: content` and `interpolate-size` as progressive enhancements.

Older browsers are not a target. They get a degraded page rather than an
IE-era fallback layer.

## Differences from Pico CSS

- Plain modern CSS instead of Sass. The old `/scss` source and precompiled
  output are gone.
- CSS variables use the `--m-` prefix instead of `--pico-`.
- Light and dark are defined once with `light-dark()` instead of duplicated
  theme blocks.
- Accent variants come from `--m-hue` / `--m-chroma` instead of 20 precompiled
  color themes.
- Checkboxes, radios, and ranges use native controls with `accent-color`.
- Modals use native `<dialog>` and `::backdrop` instead of full-screen styled
  dialogs and JS open/close classes.
- `.grid` is auto-responsive with `auto-fit` instead of switching at a
  breakpoint.
- Additions: reading mode, `.card` alias, `.small` / `.large` buttons,
  `.visually-hidden`, theme/reading persistence, and a dependency-free demo
  server.

## Project structure

```
css/
  mirul.css        authored, plain modern CSS
  mirul.min.css    generated by `npm run build`
js/
  mirul.js         theme, reading mode, dialog helpers
examples/
  index.html
  kitchen-sink.html
  reading.html
  example.css
  example.js
  assets/
scripts/
  build.mjs        minify
  serve.mjs        zero-dependency static server
```

## License

MIT. Mirul CSS is a fork of Pico CSS v2.1.1, copyright 2019–2025 Lucas
Larroche and Pico CSS contributors, also MIT licensed. See
[`LICENSE.md`](LICENSE.md).
