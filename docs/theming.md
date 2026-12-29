# Theming

Items look right with no setup. Change them with tokens.

## The visual language

- One line. A run is drawn as a route: a solid line where the agent has been, a dashed one where it hasn’t.
- Marks, not icons. Each state has its own small mark in line. Only the one that needs a person is solid.
- One colour first. Text and lines are deep ink, and buttons and selection are one deep teal, or your own. Blue, green, amber and red appear only where something is live, good, waiting or wrong.
- A piece that stands on your page by itself has a surface: a panel, a meter, a chart, a run. Inside another piece it lies flat. Take the surface off with `data-card={undefined}`, or change it with the `--tl-card` values below.
- Large figures, plain pills, inputs that are a line. Buttons say what they do in words.

## Set tokens

```css
:root {
  --tl-accent: #0a7a5c;
  --tl-accent-fg: #ffffff;
  --tl-radius: 8px;
  --tl-font-mono: "Geist Mono", ui-monospace, monospace;
}
```

A token set on any element applies to every item inside it. To restyle one instance, set it on the item: `style={{ "--tl-radius": "4px" }}` or, with Tailwind, `className="[--tl-radius:4px]"`.

| Token | Used for | Default light | Default dark |
| --- | --- | --- | --- |
| `--tl-bg` | What a piece stands on | `#ffffff` | `#0f1a22` |
| `--tl-bg-sunken` | Code, wells, chart tracks, hover | `#eff4f6` | `#17252e` |
| `--tl-bg-raised` | Surfaces that sit above the page, such as the composer | `#ffffff` | `#17252e` |
| `--tl-fg` | Text, finished steps | `#0c1530` | `#f1f6f8` |
| `--tl-fg-muted` | Secondary text | `#51626d` | `#a4b4be` |
| `--tl-border` | Hairlines | `#dde5e9` | `#2b3b45` |
| `--tl-border-strong` | Input borders, open steps | `#7d8f9a` | `#6f838f` |
| `--tl-accent` | Primary buttons, selection. Bright blue by default | `#1c3fe0` | `#9db4ff` |
| `--tl-accent-fg` | Text on accent | `#ffffff` | `#0f1a22` |
| `--tl-live` | What is running now | `#0b6f8c` | `#7fd0e2` |
| `--tl-ok` | Positive outcomes, good deltas | `#17694a` | `#8fd6b1` |
| `--tl-ok-fill`, `--tl-warn-fill` | Brighter green and amber for shapes and bars, not text | `#1f9d6a`, `#c07a06` | `#8fd6b1`, `#f0c566` |
| `--tl-warn` | Waiting on a person, near a limit | `#7d5400` | `#f0c566` |
| `--tl-danger` | Failed, destructive, high risk | `#b3261e` | `#ff9a84` |
| `--tl-radius` | Corner radius of pictures and the few filled areas. Inner corners derive from it | `14px` | same |
| `--tl-card` | The surface under a piece | `#ffffff` | `#17252e` |
| `--tl-card-pad` | Room between its edge and what is in it | `24px` | same |
| `--tl-card-radius` | Its corners | `24px` | same |
| `--tl-card-shadow` | Its edge and shadow | a hairline and a soft shadow | same |
| `--tl-shadow` | An edge or a shadow around a piece | `none` | same |
| `--tl-move` | Easing for thumbs, markers and rows that glide to a new place | `cubic-bezier(0.77, 0, 0.175, 1)` | same |
| `--tl-soft` | Easing for what arrives, opens or closes | `cubic-bezier(0.23, 1, 0.32, 1)` | same |
| `--tl-chart-1` to `--tl-chart-6` | Series colours in `donut-breakdown` | see `donut-breakdown` | lighter versions |
| `--tl-font` | Font family | inherits from the page | same |
| `--tl-font-mono` | Tool names and code | system monospace | same |
| `--tl-font-size` | Base text size | `1rem` | same |
| `--tl-ease`, `--tl-duration` | Motion curve and base time | `cubic-bezier(0.23, 1, 0.32, 1)`, `160ms` | same |
| `--tl-focus` | Focus ring | the accent | same |

The defaults are close to monochrome: colour is spent on state and little else. Give the library your brand by setting `--tl-accent` and `--tl-accent-fg`; the status colours can stay.

If you change colours, keep text at 4.5:1 against the three surfaces and `--tl-border-strong` at 3:1. Only the defaults are verified.

One item-level token exists: `--tl-message-size` sets the text size inside `Message` (default `0.9375rem`).

## shadcn themes

```bash
npx shadcn@latest add https://strikeui.com/r/shadcn-bridge.json
```

This maps the tokens onto `--background`, `--foreground`, `--primary` and the rest, and sets `color-scheme` for `.dark`. `--tl-ok` and `--tl-warn` keep their defaults because shadcn has no matching variables. With the bridge on, contrast depends on your theme.

## Light and dark

Items follow the page's `color-scheme`, and go dark under `.dark`, `data-theme="dark"` or `data-tl-scheme="dark"`. The nearest ancestor wins.

| Your app | What to do |
| --- | --- |
| Class or attribute dark mode (shadcn, next-themes) | Nothing |
| Dark mode from the OS by media query | `:root { color-scheme: light dark; }` |
| Always dark | `data-tl-scheme="dark"` on `<html>` |
| A light panel inside a dark page | `data-tl-scheme="light"` on the panel |

The library ships one global rule: it sets `color-scheme` on those dark and light containers, at zero specificity. Any `color-scheme` you declare yourself overrides it. It also makes native scrollbars and form controls inside those containers match.

## Why utility classes don’t restyle items

Item CSS is unlayered so that no host reset can break it. Tailwind v4 utilities live in a cascade layer and lose to unlayered CSS, whatever their specificity. Spacing and sizing utilities on an item root still work, because roots set no margin, size or position. For skin, use tokens and props, or edit the file: it is in your repo.

## Density

There’s no global density token in v0.1. `RunThread` has `density="compact"`. Font size scales everything that is sized in `rem`: set `--tl-font-size`.
