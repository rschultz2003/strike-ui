# Conventions for agents and people using these components

Read this before you install, compose or edit an item. It’s the same text the MCP tool `get_conventions` returns.


## Blocks: website sections and widgets

Items of type `block` are whole sections and widgets. They follow simpler rules than the rest of this page.

- Every word, link and photo is a prop in React, a setting in Shopify, and plain text in the HTML.
- Three colours: `--b-accent`, `--b-bg`, `--b-fg`. In React use the `accent` prop. For every block on a page: `body .tlb { --b-accent: #24382f; }`.
- `scheme="light"`, `"dark"` or `"auto"` in React, `data-scheme` in HTML.
- They size themselves to the space they are given, from 280 pixels up. A row is always full: with fewer things in it, the ones that are left share the width. So leave out what the business doesn’t have, and never add a made-up one to fill a gap. Widgets bring no outer space. Website sections bring `--b-top` and `--b-bottom`.
- Widgets that show data take it as lines of text, one row per line, so changing the prop or the `data-` attribute redraws them. They send events when someone does something, named in the comments of the source.
- Forms: `to` is an email address, a mobile number, or a form address.
- They have no boxes, borders or shadows of their own, and neither should what you put round them. Don’t wrap one in a card.
- Everything in them is a sample until you change it. Never publish the sample prices, figures or reviews.

## React or not

- Not React (a Shopify theme, plain HTML, a page builder): use the scenes and sections as finished code. With the connector `get_code` gives a command that saves them. The free ones are also files at `https://strikeui.com/html/<slug>.html`, `https://strikeui.com/svg/<slug>-light.svg` and `https://strikeui.com/shopify/sections/strikeui-<slug>.liquid`. Paste the HTML as it is. Change only the visible words, `data-tl-scheme`, and the variables below. Totals and percentages in the HTML were worked out from the other numbers, so change those to match. Nothing else on this page applies.
- React: read on.

Scenes take a few variables of their own, in every format: `--tl-scene-duration` (seconds for one loop), `--tl-scene-loops` (a number, or `infinite`), `--tl-scene-main-a` with `--tl-scene-main-b` (light and dark end of the main colour), `--tl-scene-ground` (the background, any colour or `transparent`), and `--tl-scene-round` (corner size, `0px` for none).

A scene fills the width it is given and has no width of its own. In a flex row, or anywhere that shrinks to its content, give its box a width: `className="w-full max-w-xl"`.

Never invent reviews, ratings or sales figures for a page that real customers will see.

## Install

- Free items install by URL with no setup: `npx shadcn@latest add https://strikeui.com/r/tool-call.json`.
- Pro items, and short names such as `@strikeui/tool-call`, need the registries below merged into the project's `components.json`, and `STRIKEUI_KEY` set in the environment (for example in `.env.local`). Then: `npx shadcn@latest add @strikeui-pro/delegation-tree`.

```json
{
  "registries": {
    "@strikeui": "https://strikeui.com/r/{name}.json",
    "@strikeui-pro": {
      "url": "https://strikeui.com/pro/r/{name}.json",
      "headers": {
        "Authorization": "Bearer ${STRIKEUI_KEY}"
      }
    }
  }
}
```

- npm, pnpm, yarn and bun all work. `npx` is npm. Start the command with `pnpm dlx`, `yarn dlx` (yarn 2 or later) or `bunx --bun` in its place, whichever the project uses. No other packages are installed with a piece.
- Use shadcn CLI 4.7 or later. Older versions don’t understand the install folder and write the file to the wrong place.
- Files land in `components/strikeui/<slug>.tsx`. Import from `@/components/strikeui/<slug>`.
- Requirements: React 19.0 or later. No other packages. No Tailwind needed, and Tailwind is fine alongside.
- Each item is one file and owns its styles. Never split it, never move its CSS to a stylesheet.
- A Tailwind class prefix in `components.json` is fine. The class names inside an item start with `tl-` and must stay that way: they aren’t Tailwind classes.

## Don’t restyle with utility classes

Item styles are plain unlayered CSS. Tailwind v4 utilities sit in a cascade layer, so `className="p-4 rounded-xl bg-white"` on an item does nothing for padding, colour, border or radius. This is deliberate: it is what keeps items intact under any host reset.

What does work on every item root:

1. Spacing and sizing classes. Roots set no margin, width or position, so `className="mt-6 w-full max-w-xl"` behaves normally.
2. Tokens on any ancestor or on the item itself: `style={{ "--tl-accent": "#0a7" }}` or `className="[--tl-radius:6px]"`.
3. Props. Every item documents its variants.

If a look can’t be reached with tokens and props, edit the item file. It’s your code. Keep the `tl-` class names and the status vocabulary. When you edit an item's CSS string, also change the `href` on its `<style>` element to any new value: React keeps the first CSS it saw for an `href`, so without that the change won’t show until a full page reload.

## Tokens

Set any of these on `:root`, a container, or one item. Unset tokens use built-in defaults that pass WCAG AA in light and dark.

`--tl-bg`, `--tl-bg-sunken`, `--tl-bg-raised`, `--tl-fg`, `--tl-fg-muted`, `--tl-border`, `--tl-border-strong`, `--tl-accent`, `--tl-accent-fg`, `--tl-live`, `--tl-ok`, `--tl-warn`, `--tl-danger`, `--tl-radius`, `--tl-font`, `--tl-font-mono`, `--tl-font-size`, `--tl-ease`, `--tl-duration`, `--tl-focus`. One item-level token: `--tl-message-size` sets the text size inside `Message`.

Using shadcn? Run `npx shadcn@latest add https://strikeui.com/r/shadcn-bridge.json` once to map these onto your theme.

## Light and dark

Items follow the page's `color-scheme`. They also go dark under any ancestor with `.dark`, `data-theme="dark"` or `data-tl-scheme="dark"`.

- Class-based dark mode (shadcn, next-themes): nothing to do.
- Dark mode by media query only: add `:root { color-scheme: light dark; }` to your global CSS.
- Always-dark app: add `data-tl-scheme="dark"` to `<html>` or set `color-scheme: dark`.
- A light island inside a dark page: put `data-tl-scheme="light"` on its container.

## One status vocabulary

Every item that shows state uses exactly these values: `queued`, `running`, `waiting`, `done`, `failed`, `skipped`. `waiting` means a person has to act. Map your own states onto these at the edge of your app. Don’t invent new ones.

## Composition

- `RunThread` is the container for anything that happens in order. Put `ToolCall`, `Reasoning` and `ApprovalPrompt` inside `RunStep` children.
- `Message` frames a chat turn. Put `StreamedAnswer`, `Sources` and a `RunThread` inside an assistant message.
- Items never import each other. Compose through children and slots.
- Server Components: items without `"use client"` render on the server. Items with it need their props to be serialisable when rendered from a Server Component, so pass handlers from a client component.

## Accessibility rules to keep

- Don’t remove `labels` props. Pass translations through them.
- Don’t hide the text beside a status glyph. Colour and shape aren’t enough on their own.
- One `StreamedAnswer` announces per view. If you wrap it in your own live region, set `announce="off"`.
- `ApprovalPrompt` is inline. If the whole app must stop until it is answered, wrap it in your own modal `<dialog>`.

## Content Security Policy

Items render inline `<style>` elements. A strict `style-src` without `'unsafe-inline'` blocks them. Nonce support is on the roadmap; until then allow inline styles or move the CSS of the items you use into your stylesheet.
