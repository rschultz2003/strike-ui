// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-home-rows { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-home-rows[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-home-rows[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-home-rows { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-home-rows { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-home-rows[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-home-rows[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-home-rows { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-home-rows[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-home-rows[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-home-rows { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-home-rows { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-home-rows[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-home-rows[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-home-rows, .tlb-home-rows *, .tlb-home-rows *::before, .tlb-home-rows *::after { box-sizing: border-box; }
.tlb-home-rows :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-home-rows :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-home-rows :where(label) { display: inline; } .tlb-home-rows :where(table) { box-shadow: none; }
.tlb-home-rows :where(ul, ol) { list-style: none; }
.tlb-home-rows :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-home-rows :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-home-rows :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-home-rows :where(img, svg, video) { display: block; max-width: 100%; } .tlb-home-rows :where(img, video) { height: auto; }
.tlb-home-rows [hidden] { display: none !important; }
:where(.tlb-home-rows) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-home-rows) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-home-rows) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-home-rows) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-home-rows ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-home-rows .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-home-rows .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-home-rows .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-home-rows .tlb__btn:active { transform: scale(var(--_press)); } .tlb-home-rows .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-home-rows .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-home-rows .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-home-rows :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-home-rows :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-home-rows :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-home-rows :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-home-rows :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-home-rows :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-home-rows) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-home-rows) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-home-rows) .tlb__in { --_side: 14px; } .tlb-home-rows .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-home-rows, .tlb-home-rows *, .tlb-home-rows *::before, .tlb-home-rows *::after, .tlb-home-rows *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-home-rows.tlb-home-rows { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-home-rows :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-home-rows .tlb__btn { border: 1px solid ButtonText; } }
.tlb-home-rows__top { display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: 24px; margin-bottom: clamp(24px, 4cqi, 48px); } .tlb-home-rows__list { display: grid; gap: 12px; } .tlb .tlb-home-rows__one { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); align-items: center; gap: 0 clamp(28px, 5cqi, 64px); padding: 12px; border-radius: var(--b-round); background: color-mix(in srgb, var(--b-accent) 7%, var(--b-under, var(--b-bg))); color: inherit; text-decoration: none; transition: background-color var(--b-open) ease; -webkit-backdrop-filter: var(--b-lens, none); backdrop-filter: var(--b-lens, none); box-shadow: var(--b-rim, none); } .tlb-home-rows__pic { display: block; aspect-ratio: 16 / 9; border-radius: calc(var(--b-round) - 8px); background: color-mix(in srgb, var(--b-fg) 6%, var(--b-under, var(--b-bg))); overflow: clip; -webkit-backdrop-filter: var(--b-lens, none); backdrop-filter: var(--b-lens, none); box-shadow: var(--b-rim, none); } .tlb-home-rows__pic img { width: 100%; height: 100%; object-fit: cover; transition: transform 500ms var(--b-soft); } @media (hover: hover) and (pointer: fine) { .tlb .tlb-home-rows__one:hover { background: color-mix(in srgb, var(--b-accent) 13%, var(--b-under, var(--b-bg))); } .tlb-home-rows__one:hover img { transform: scale(calc(1 + 0.035 * var(--b-far, 1))); } }
.tlb-home-rows__one h3 { font-family: var(--b-heading, inherit); font-size: calc(clamp(26px, 3.6cqi, 42px) * var(--b-scale, 1)); font-weight: 600; line-height: 1.06; letter-spacing: -0.038em; text-wrap: balance; } .tlb-home-rows__one p { margin-top: 12px; font-size: clamp(18px, 1.8cqi, 20px); line-height: 1.4; } .tlb-home-rows__one p + p { margin-top: 4px; color: var(--_soft); } .tlb-home-rows__one p + p + p { margin-top: 20px; color: var(--_ink); font-size: 17px; font-weight: 550; } @container (max-width: 639.98px) { .tlb .tlb-home-rows__one { grid-template-columns: minmax(0, 1fr); padding-bottom: 24px; } .tlb-home-rows__one > div { padding: 20px 12px 0; } .tlb-home-rows__pic { aspect-ratio: 4 / 3; } .tlb-home-rows__one p + p + p { margin-top: 12px; } }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-home-rows:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-home-rows:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-home-rows:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
`;

/** Only web, mail and phone addresses, or a place on the same site. */
const safe = (v: string) => (/^(https?:|mailto:|tel:|sms:|data:image\/|[/#?.])/i.test(v.trim()) || !/^[a-z][a-z0-9+.-]*:/i.test(v.trim()) ? v.trim() : "#");

/** What the block does when someone uses it. Works on the markup below, and stops when `signal` aborts. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function behave(root: any, signal: AbortSignal) {
    // Soft movement that works in every browser. A visitor who asks for less motion gets fades: nothing slides, and nothing snaps either.
    const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
    // How much moves: data-motion on the piece, or on anything round it. Minimal, advanced, or nothing for in between.
    const level = () => (still() ? "minimal" : root.closest("[data-motion]")?.dataset.motion);
    const slow = (ms: number) => ms * (parseFloat(getComputedStyle(root).getPropertyValue("--b-pace")) || 1) * (level() === "minimal" ? 0.7 : level() === "advanced" ? 1.25 : 1);
    const SOFT = "cubic-bezier(0.23, 1, 0.32, 1)";
    // Advanced motion only. Headings rise out of their line, pictures are uncovered like a sheet pulled aside, and things in a row follow each other.
    const arrive = () => {
      if (level() !== "advanced" || !("IntersectionObserver" in window)) return;
      const eye = new IntersectionObserver((seen) => seen.forEach((e: any) => { if (!e.isIntersecting && e.boundingClientRect.bottom > 0) return; eye.unobserve(e.target); e.target.coming?.forEach((x: any) => x.play()); e.target.coming = null; }), { rootMargin: "0px 0px 30px" });
      signal.addEventListener("abort", () => eye.disconnect());
      const come = (x: any, frames: any[], ms: number, wait = 0, easing = SOFT) => {
        // What waits off to the side, such as the next photo in a row, is not arriving. It is there when somebody slides to it.
        const at = x.getBoundingClientRect();
        for (let p = x.parentElement; p && root.contains(p); p = p.parentElement) { const box = getComputedStyle(p).overflowX !== "visible" && p.getBoundingClientRect(); if (box && (at.right <= box.left || at.left >= box.right)) return; }
        const move = x.animate(frames, { duration: slow(ms), delay: slow(wait), easing, fill: "both" });
        move.pause();
        move.onfinish = () => move.cancel();
        (x.coming ??= []).push(move);
        eye.observe(x);
      };
      let n = 0;
      const see = (x: any): void => {
        const s = getComputedStyle(x), { width: w, height: h } = x.getBoundingClientRect(), kids = [...x.children].filter((k: any) => !k.matches("script, style, dialog, [hidden], [inert], input[type=radio], input[type=checkbox]") && k.getClientRects().length) as any[];
        if (!w || !h || s.position === "fixed" || s.opacity === "0") return;
        const wait = Math.min(n, 5) * 80;
        if (x !== root && s.position === "absolute") { if (w > 90 && h > 90) come(x, [{ opacity: 0, offset: 0 }], 900, wait); return; }
        n++;
        if (/^H[1-3]$/.test(x.tagName)) return come(x, [{ clipPath: "inset(0 -6% 106% -6%)", translate: "0 0.5em" }, { clipPath: "inset(-16% -6% -26% -6%)", translate: "0 0" }], 780, wait);
        if (/^(IMG|svg|VIDEO|CANVAS|PICTURE)$/.test(x.tagName) && w > 150 && h > 100) return come(x, [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)" }], 900, wait, "cubic-bezier(0.32, 0.72, 0, 1)");
        if (kids.length > 2 && h > 90 && kids.every((k) => k.tagName === kids[0].tagName && getComputedStyle(k).position !== "absolute")) return kids.forEach((k, i) => come(k, [{ opacity: 0, translate: "0 28px", offset: 0 }], 640, wait + Math.min(i, 7) * 60));
        if (kids.length === 1 || (kids.length > 1 && h > 170 && !x.matches("form, fieldset, table, button, a"))) return kids.forEach(see);
        come(x, [{ opacity: 0, translate: "0 20px", offset: 0 }], 640, wait);
      };
      see(root);
    };
    // After the piece has put its own things in place, and before anybody sees it.
    Promise.resolve().then(arrive);
    // An iPhone shows that something is pressed only where somebody listens for touches.
    root.addEventListener("touchstart", () => {}, { passive: true, signal });
}

export type HomeRowsProps = Omit<ComponentProps<"section">, "children" | "heading" | "text" | "place1" | "price1" | "rooms1" | "open1" | "photo1" | "link1" | "place2" | "price2" | "rooms2" | "open2" | "photo2" | "link2" | "place3" | "price3" | "rooms3" | "open3" | "photo3" | "link3" | "button" | "link"> & {
  /** Heading. */
  heading?: string;
  /** Subheading. Leave empty to hide it. */
  text?: string;
  /** Address. */
  place1?: string;
  /** Price. */
  price1?: string;
  /** Rooms. */
  rooms1?: string;
  /** When it’s open. Leave empty to hide it. */
  open1?: string;
  /** Photo. */
  photo1?: string;
  /** Link. */
  link1?: string;
  /** Address. Leave empty to hide it. */
  place2?: string;
  /** Price. */
  price2?: string;
  /** Rooms. */
  rooms2?: string;
  /** When it’s open. Leave empty to hide it. */
  open2?: string;
  /** Photo. */
  photo2?: string;
  /** Link. */
  link2?: string;
  /** Address. Leave empty to hide it. */
  place3?: string;
  /** Price. */
  price3?: string;
  /** Rooms. */
  rooms3?: string;
  /** When it’s open. Leave empty to hide it. */
  open3?: string;
  /** Photo. */
  photo3?: string;
  /** Link. */
  link3?: string;
  /** Button. Leave empty to hide it. */
  button?: string;
  /** Send to. */
  link?: string;
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function HomeRows({
  heading = "For sale now",
  text = "Updated this morning.",
  place1 = "12 Olive Street, Norwood",
  price1 = "$1,240,000",
  rooms1 = "3 beds, 2 baths, 2 cars",
  open1 = "Open Saturday, 10:00 to 10:30",
  photo1 = "",
  link1 = "#",
  place2 = "4 King Road, Unley",
  price2 = "$985,000 to $1,050,000",
  rooms2 = "4 beds, 2 baths, 1 car",
  open2 = "Open Saturday, 11:15 to 11:45",
  photo2 = "",
  link2 = "#",
  place3 = "31 Hill Street, Glenelg",
  price3 = "Auction 6 June",
  rooms3 = "2 beds, 1 bath, 1 car",
  open3 = "Open Sunday, 1:00 to 1:30",
  photo3 = "",
  link3 = "#",
  button = "See all homes",
  link = "#",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: HomeRowsProps) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [heading, text, place1, price1, rooms1, open1, photo1, link1, place2, price2, rooms2, open2, photo2, link2, place3, price3, rooms3, open3, photo3, link3, button, link]);
  return (
    <section {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-home-rows", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties}>
      <style href="tlb-home-rows-c9720830" precedence="tlb">
        {css}
      </style>
      <div className="tlb__in">
        <div className="tlb-home-rows__top">
          <div>
            <h2 className="tlb__title">{heading}</h2>
            {text ? (
              <p className="tlb__text">{text}</p>
            ) : null}
          </div>
          {button ? (
            <a className="tlb__btn" data-quiet="" href={safe(link)}>{button}</a>
          ) : null}
        </div>
        <ul className="tlb-home-rows__list">
          {place1 ? (
            <li>
              <a className="tlb-home-rows__one" href={safe(link1)}>
                <span className="tlb-home-rows__pic">
                  {photo1 ? (
                    <img src={safe(photo1)} alt="" loading="lazy" />
                  ) : null}
                </span>
                <div>
                  <h3>{place1}</h3>
                  <p>{price1}</p>
                  <p>{rooms1}</p>
                  {open1 ? (
                    <p>{open1}</p>
                  ) : null}
                </div>
              </a>
            </li>
          ) : null}
          {place2 ? (
            <li>
              <a className="tlb-home-rows__one" href={safe(link2)}>
                <span className="tlb-home-rows__pic">
                  {photo2 ? (
                    <img src={safe(photo2)} alt="" loading="lazy" />
                  ) : null}
                </span>
                <div>
                  <h3>{place2}</h3>
                  <p>{price2}</p>
                  <p>{rooms2}</p>
                  {open2 ? (
                    <p>{open2}</p>
                  ) : null}
                </div>
              </a>
            </li>
          ) : null}
          {place3 ? (
            <li>
              <a className="tlb-home-rows__one" href={safe(link3)}>
                <span className="tlb-home-rows__pic">
                  {photo3 ? (
                    <img src={safe(photo3)} alt="" loading="lazy" />
                  ) : null}
                </span>
                <div>
                  <h3>{place3}</h3>
                  <p>{price3}</p>
                  <p>{rooms3}</p>
                  {open3 ? (
                    <p>{open3}</p>
                  ) : null}
                </div>
              </a>
            </li>
          ) : null}
        </ul>
      </div>
    </section>
  );
}
