// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useId, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-logo-grid { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-logo-grid[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-logo-grid[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-logo-grid { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-logo-grid { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-logo-grid[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-logo-grid[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-logo-grid { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-logo-grid[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-logo-grid[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-logo-grid { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-logo-grid { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-logo-grid[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-logo-grid[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-logo-grid, .tlb-logo-grid *, .tlb-logo-grid *::before, .tlb-logo-grid *::after { box-sizing: border-box; }
.tlb-logo-grid :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-logo-grid :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-logo-grid :where(label) { display: inline; } .tlb-logo-grid :where(table) { box-shadow: none; }
.tlb-logo-grid :where(ul, ol) { list-style: none; }
.tlb-logo-grid :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-logo-grid :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-logo-grid :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-logo-grid :where(img, svg, video) { display: block; max-width: 100%; } .tlb-logo-grid :where(img, video) { height: auto; }
.tlb-logo-grid [hidden] { display: none !important; }
:where(.tlb-logo-grid) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-logo-grid) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-logo-grid) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-logo-grid) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-logo-grid ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-logo-grid .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-logo-grid .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-logo-grid .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-logo-grid .tlb__btn:active { transform: scale(var(--_press)); } .tlb-logo-grid .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-logo-grid .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-logo-grid .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-logo-grid :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-logo-grid :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-logo-grid :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-logo-grid :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-logo-grid :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-logo-grid :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-logo-grid) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-logo-grid) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-logo-grid) .tlb__in { --_side: 14px; } .tlb-logo-grid .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-logo-grid, .tlb-logo-grid *, .tlb-logo-grid *::before, .tlb-logo-grid *::after, .tlb-logo-grid *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-logo-grid.tlb-logo-grid { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-logo-grid :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-logo-grid .tlb__btn { border: 1px solid ButtonText; } }
.tlb-logo-grid [data-word] { display: block; } .tlb-logo-grid [data-word] svg { display: block; width: auto; height: clamp(28px, 3.6cqi, 38px); } .tlb-logo-grid [data-word] > span { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); } .tlb-logo-grid [data-word][data-named] svg { display: none; } .tlb-logo-grid [data-word][data-named] > span { position: static; width: auto; height: auto; clip-path: none; }
.tlb-logo-grid__top { margin-bottom: 28px; color: var(--_soft); font-size: 18px; } .tlb-logo-grid__grid { display: grid; border-radius: calc(var(--b-round) * 1.1); background: var(--b-pane, var(--b-card)); box-shadow: var(--b-rim, 0 0 #0000), 0 0 0 1px color-mix(in srgb, var(--b-fg) 7%, transparent), 0 1px 2px rgba(10, 20, 28, 0.05), 0 16px 40px -20px rgba(10, 20, 28, 0.24); overflow: clip; -webkit-backdrop-filter: var(--b-lens, none); backdrop-filter: var(--b-lens, none); } .tlb-logo-grid__grid li { box-shadow: 1px 1px 0 color-mix(in srgb, var(--b-fg) 10%, transparent); display: flex; align-items: center; justify-content: center; gap: 12px; min-height: clamp(104px, 14.6cqi, 164px); padding: 16px; font-size: clamp(20px, 2.4cqi, 26px); font-weight: 600; letter-spacing: -0.04em; } .tlb-logo-grid__grid svg { flex: none; } .tlb-logo-grid__grid img { width: auto; height: 36px; max-width: 80%; object-fit: contain; }
@container (max-width: 639.98px) { .tlb-logo-grid__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } .tlb-logo-grid__grid > li:nth-last-child(1):nth-child(odd) { grid-column: span 2; } }
@container (min-width: 640px) { .tlb-logo-grid__grid { grid-template-columns: repeat(6, minmax(0, 1fr)); } .tlb-logo-grid__grid > li { grid-column: span 2; } .tlb-logo-grid__grid > li:nth-last-child(2):nth-child(3n + 1), .tlb-logo-grid__grid > li:nth-last-child(2):nth-child(3n + 1) ~ li { grid-column: span 3; } .tlb-logo-grid__grid > li:nth-last-child(4):nth-child(3n + 1), .tlb-logo-grid__grid > li:nth-last-child(4):nth-child(3n + 1) ~ li { grid-column: span 3; } .tlb-logo-grid__grid > li:nth-last-child(1):nth-child(1) { grid-column: span 6; } }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-logo-grid:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-logo-grid:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-logo-grid:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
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

    root.querySelectorAll("[data-word]").forEach((x: any) => x.toggleAttribute("data-named", x.dataset.word !== x.dataset.own));
}

export type LogoGridProps = Omit<ComponentProps<"section">, "children" | "heading" | "name1" | "logo1" | "name2" | "logo2" | "name3" | "logo3" | "name4" | "logo4" | "name5" | "logo5" | "name6" | "logo6"> & {
  /** Line above. Leave empty to hide it. */
  heading?: string;
  /** Name 1. */
  name1?: string;
  /** Logo 1. */
  logo1?: string;
  /** Name 2. */
  name2?: string;
  /** Logo 2. */
  logo2?: string;
  /** Name 3. Leave empty to hide it. */
  name3?: string;
  /** Logo 3. */
  logo3?: string;
  /** Name 4. Leave empty to hide it. */
  name4?: string;
  /** Logo 4. */
  logo4?: string;
  /** Name 5. Leave empty to hide it. */
  name5?: string;
  /** Logo 5. */
  logo5?: string;
  /** Name 6. Leave empty to hide it. */
  name6?: string;
  /** Logo 6. */
  logo6?: string;
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function LogoGrid({
  heading = "Some of our customers",
  name1 = "Northwind",
  logo1 = "",
  name2 = "Halo",
  logo2 = "",
  name3 = "Sudsday",
  logo3 = "",
  name4 = "Brickyard",
  logo4 = "",
  name5 = "Tideline",
  logo5 = "",
  name6 = "Quarry",
  logo6 = "",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: LogoGridProps) {
  const ref = useRef<HTMLElement>(null);
  const uid = useId();
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [heading, name1, logo1, name2, logo2, name3, logo3, name4, logo4, name5, logo5, name6, logo6]);
  return (
    <section {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-logo-grid", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties}>
      <style href="tlb-logo-grid-e3e0607b" precedence="tlb">
        {css}
      </style>
      <div className="tlb__in">
        {heading ? (
          <p className="tlb-logo-grid__top">{heading}</p>
        ) : null}
        <ul className="tlb-logo-grid__grid">
          {name1 ? (
            <li>
              {logo1 ? (
                <img src={safe(logo1)} alt={name1} />
              ) : null}
              {!logo1 ? (
                <span data-word={name1} data-own="Northwind">
                  <svg viewBox="-4 0 463 108" aria-hidden="true">
                    <path id={`${uid}-w1`} d="m52 82l-30-73 15 0 21 51 12-51 2 0-17 73zm-56-1l0-2 23 0 0 2zm10 0l15-70-9 0 0-2 12 0-16 72zm52-70l0-2 23 0 0 2zm31 71q-8 0-12-4-4-4-4-11 0-6 3-12 2-5 6-10 3-4 8-7 5-2 11-2 7 0 11 4 4 4 4 11 0 6-2 12-2 5-6 10-4 4-9 6-5 3-10 3zm-1-2q3 0 5-2 2-1 4-4 2-3 4-7 2-4 3-8 1-4 2-8 1-4 1-7 0-3-2-5-1-1-4-1-2 0-4 1-2 2-4 5-3 3-4 7-2 3-3 8-2 4-2 8-1 3-1 7 0 3 1 4 2 2 4 2zm32 1l11-42-8 0 0-2 18 0-10 44zm13-14q1-4 2-8 1-5 3-9 2-4 4-7 2-3 5-5 3-2 6-2 3 0 5 2 2 2 2 5 0 3-2 4-1 2-4 2-3 0-5-1-1-2-1-4 0-3 1-5 2-1 5-1 2 0 4 1 2 1 2 4l-2 0q0-2-1-4-2-1-4-1-3 0-6 2-2 2-4 5-2 3-4 7-2 4-3 8-1 4-2 7zm41 15q-4 0-6-1-2-1-3-3-1-1-1-3 0-1 0-2 1-2 1-3l12-43 10 0-13 48q0 1 0 1 0 1 0 1 0 2 2 2 2 0 3-1 2 0 4-2 1-2 3-5 2-2 3-6l2 0q-2 6-5 9-2 4-5 6-3 2-7 2zm-10-43l0-2 29 0 0 2zm29 42l19-70-8 0 0-2 19 0-19 72zm36 1q-4 0-6-2-3-2-3-5 0-1 1-2 0-1 0-2l6-20q1-4 2-6 0-3-1-4 0-1-2-1-2 0-5 2-2 2-5 6-3 4-5 9-2 5-4 11l-1 0q1-4 3-8 1-5 4-9 2-4 5-8 2-3 5-5 3-2 7-2 4 0 6 2 2 2 3 5 0 3-1 7l-7 25q0 1 0 1 0 1 0 1 0 2 1 2 3 0 6-3 2-3 5-10l2 0q-2 6-5 9-2 4-5 5-3 2-6 2zm62 0q-3 0-6-1-2-1-4-3-2-2-2-6-1-4 0-9l6-26 11 0-7 26q0 3-1 6-1 3-1 5 0 3 1 4 1 2 4 2 4 0 8-3 3-2 6-6 3-5 5-9 1-5 2-9 1-5 1-8 0-3-1-5-1-2-4-2l0-2q2 0 4 1 1 1 2 3 1 1 1 3 0 3-2 5-2 2-5 2-3 0-5-2-2-2-2-5 0-3 2-5 2-2 5-2 3 0 5 2 2 3 2 7 0 3-1 8-1 5-2 10-2 5-5 9-3 4-8 7-4 3-9 3zm-29 0q-4 0-7-2-2-2-3-5 0-3 1-8l9-25q0 0 0-1 0 0 0-1 0-1-2-1-2 0-4 1-1 2-3 5-2 3-4 7l-2 0q2-5 4-9 3-3 6-5 2-2 7-2 4 0 6 2 2 1 2 4 0 1 0 2 0 1-1 2l-7 22q-2 6-2 8 0 3 3 3 3 0 5-2 2-2 4-5 2-4 4-8 2-5 3-11l1 0q-1 5-2 9-1 4-3 8-1 3-4 6-2 3-4 4-3 2-7 2zm67 0q-4 0-6-2-2-2-2-4 0-1 0-2 0-1 1-2l9-33-7 0 0-2 18 0-11 39q0 0 0 1 0 0 0 0 0 1 0 2 1 0 1 0 2 0 4-1 2-1 4-4 1-3 3-8l2 0q-2 6-4 9-2 4-5 5-3 2-7 2zm12-59q-2 0-4-1-1-1-2-3-1-1-1-3 0-2 1-4 1-2 2-3 2-1 4-1 2 0 3 1 2 1 3 3 1 2 1 4 0 2-1 3-1 2-3 3-1 1-3 1zm42 59q-4 0-6-2-2-2-2-5 0-1 0-2 0-1 1-2l6-20q1-4 1-6 1-3 0-4-1-1-2-1-2 0-5 2-2 2-5 6-3 4-5 9-3 6-4 11l-2 0q2-4 3-8 2-5 4-9 3-4 5-8 3-3 6-5 3-2 6-2 4 0 7 2 2 2 2 5 1 3 0 7l-8 25q0 1 0 1 0 1 0 1 0 1 0 1 1 1 2 1 2 0 5-3 3-3 6-10l1 0q-2 6-4 9-3 4-5 5-3 2-7 2zm-35-1l11-42-6 0 0-2 17 0-12 44zm90 1q-4 0-6-2-2-2-2-5 0-1 0-1 0-1 0-2l2-7 3-8 0-6 11-40-8 0 0-2 19 0-18 67q0 1 0 1 0 1 0 2 1 0 2 0 1 0 3-1 2-1 4-4 1-3 4-8l1 0q-2 6-4 9-2 4-5 5-3 2-6 2zm-22 0q-6 0-9-4-3-4-3-12 0-5 2-11 2-5 5-9 4-5 8-7 4-3 8-3 4 0 6 2 1 1 2 4 1 3 1 7 0 2 0 6-1 3-2 7-1 4-3 7-2 4-4 7-2 3-5 4-3 2-6 2zm3-4q2 0 5-2 2-1 4-5 2-3 3-7 2-4 3-8 1-4 1-7 0-3-1-5 0-2-1-4-2-1-3-1-3 0-5 2-2 3-4 6-2 3-3 8-2 4-3 8-1 4-1 8 0 3 1 5 2 2 4 2z" fill="currentColor" />
                  </svg>
                  <span>{name1}</span>
                </span>
              ) : null}
            </li>
          ) : null}
          {name2 ? (
            <li>
              {logo2 ? (
                <img src={safe(logo2)} alt={name2} />
              ) : null}
              {!logo2 ? (
                <span data-word={name2} data-own="Halo">
                  <svg viewBox="4 0 207 108" aria-hidden="true">
                    <path id={`${uid}-w2`} d="m5 16l16 0 0 65-16 0zm34 16q6 0 11 3 5 2 8 7 2 5 2 12l0 27-15 0 0-24q0-6-3-9-3-3-9-3-4 0-6 1-3 2-5 5-1 3-1 7l-5-3q1-7 4-13 3-5 8-7 5-3 11-3zm70 49l-2-17 2-7-2-6 2-18 16 0-3 24 3 24zm4-24q-2 8-5 13-4 6-9 9-5 3-12 3-7 0-12-3-6-3-9-9-3-5-3-13 0-8 3-13 3-6 9-9 5-3 12-3 7 0 12 3 5 3 9 9 4 5 5 13zm-34 0q0 4 2 7 1 3 4 5 3 1 6 1 4 0 7-1 4-2 6-5 3-3 4-7-1-4-4-7-2-3-6-4-3-2-7-2-3 0-6 2-3 1-4 4-2 3-2 7zm51-41l15 0 0 65-15 0zm49 66q-9 0-16-3-7-3-10-9-4-5-4-13 0-8 4-13 3-6 10-9 7-3 16-3 9 0 16 3 7 3 11 9 3 5 3 13 0 8-3 13-4 6-11 9-7 3-16 3zm0-11q5 0 8-2 3-2 5-5 2-3 2-7 0-4-2-7-2-3-5-5-3-2-8-2-4 0-8 2-3 2-5 5-1 3-1 7 0 4 1 7 2 3 5 5 4 2 8 2z" fill="currentColor" />
                  </svg>
                  <span>{name2}</span>
                </span>
              ) : null}
            </li>
          ) : null}
          {name3 ? (
            <li>
              {logo3 ? (
                <img src={safe(logo3)} alt={name3} />
              ) : null}
              {!logo3 ? (
                <span data-word={name3} data-own="Sudsday">
                  <svg viewBox="3 0 415 108" aria-hidden="true">
                    <path id={`${uid}-w3`} d="m33 82q-2 0-4 0-2 0-4 0-1 0-2-1-1 0-2 0-2 0-4 1-2 1-4 1-2 0-4-2-1-1-1-4-1-3-1-6-1-3-1-6-1 0-1-1 0-2 2-4 2-1 4-1 2 0 3 1 1 2 3 4 1 1 3 3 2 2 4 3 3 2 7 2 2 0 5-1 2-1 2-4 0-2-1-4-1-1-3-1-1-1-3-1-5-2-10-4-4-2-8-5-4-2-6-7-3-4-3-10 0-7 4-12 3-5 9-7 5-3 12-3 2 0 4 0 2 1 4 1 1 0 3 1 1 0 3 0 2 0 3-1 2-1 4-1 2 0 3 1 1 1 2 3 1 2 1 3l4 12q0 2 0 3 0 2-1 3-2 2-4 2-2 0-3-1-1-1-2-3-4-5-8-8-4-4-10-4-2 0-4 1-2 1-2 4 0 2 1 4 2 1 4 2 2 1 4 1 4 2 9 4 4 2 7 4 4 3 6 7 2 4 2 10 0 5-2 9-3 4-6 7-4 3-9 4-4 1-9 1zm50 0q-5 0-8-2-3-2-5-6-1-4-1-8l0-16q0-2 0-3-1-1-2-2-1-1-2-2-1 0-1-2 0-2 1-3 1-1 3-2l11-4q2-1 3-1 2-1 4-1 2 0 3 2 1 1 1 3l0 26q0 1 1 3 0 1 1 2 1 1 3 1 1 0 3 0 1-1 2-2l0-15q0-2 0-3 0-1-2-2-1-1-2-2-1 0-1-2 0-2 2-3 1-1 2-2l11-4q2-1 4-1 2-1 4-1 2 0 3 2 1 1 1 3l0 32q0 1 0 2 0 2 1 3 1 1 2 2 1 1 1 3 0 2-1 3-1 1-4 1l-11 0q-3 0-6-3-3-2-3-6-2 2-6 5-3 2-6 4-3 1-6 1zm48-24q0-7 3-14 3-6 8-10 6-4 14-4 4 0 8 2l0-4q0-2-1-3 0-1-1-2-1 0-2-1 0-1 0-3 0-2 1-3 1-1 3-1l10-4q2-1 4-2 2 0 4 0 2 0 3 1 1 1 1 3l0 54q0 2 0 3 0 1 2 3 1 1 1 1 1 1 1 3 0 2-2 3-1 1-3 1l-11 0q-2 0-5-2-2-1-3-4-3 3-7 5-4 2-8 2-5 0-9-2-4-2-6-5-2-4-4-8-1-5-1-9zm22-2q0 1 1 4 0 2 1 4 0 3 2 4 1 2 4 2 2 0 3-1l0-26q-1-1-2-1-1-1-2-1-2 0-3 2-2 1-2 4-1 2-1 5-1 2-1 4zm63-18q-2 0-3 1-1 1-1 3 0 1 1 2 0 1 2 1 1 1 3 1 1 1 3 1 4 1 8 3 4 3 6 6 3 4 3 9 0 6-3 10-3 4-8 6-5 1-11 1-2 0-4 0-3 0-4-1l0 0q-1 0-2-1-1 0-1 0-2 0-3 1-1 1-3 1-2 0-3-1-1-1-2-3 0-2-1-3 0-2 0-3-1-1-1-3 0-2 2-4 1-1 3-1 3 0 5 1 1 1 2 2 2 2 3 3 1 2 3 3 2 1 5 1 2 0 3-1 1-1 1-3 0-3-1-3-2-1-4-2-4 0-8-2-4-1-7-3-3-2-4-5-2-3-2-8 0-6 3-10 4-3 9-5 5-2 10-2 2 0 4 0 1 0 3 1 1 0 2 0 0 1 1 1 1 0 1 0 2 0 3-1 1-1 3-1 2 0 3 2 1 1 1 3 0 2 1 4 0 1 0 2 0 1 0 2 0 2-1 4-1 2-3 2-2 0-4-2-2-1-3-3-2-2-4-4-3-2-6-2zm24 20q0-7 3-14 3-6 8-10 6-4 14-4 4 0 8 2l0-4q0-2 0-3-1-1-2-2-1 0-2-1 0-1 0-3 0-2 1-3 1-1 3-1l10-4q2-1 4-2 2 0 4 0 2 0 3 1 1 1 1 3l0 54q0 2 0 3 0 1 2 3 1 1 1 1 1 1 1 3 0 2-1 3-2 1-4 1l-11 0q-2 0-5-2-2-1-3-4-3 3-7 5-4 2-8 2-5 0-9-2-4-2-6-5-2-4-4-8-1-5-1-9zm23-2q0 1 0 4 0 2 1 4 1 3 2 4 1 2 4 2 2 0 3-1l0-26q-1-1-2-1-1-1-2-1-2 0-3 2-2 1-2 4-1 2-1 5 0 2 0 4zm39 14q0-4 3-7 2-3 5-5 3-2 7-3 4-1 8-1 1 0 2 0 1 0 2 1l0-13q0-1 0-3-1-1-2-1-2 0-2 1-1 1-1 2 0 1 0 1 0 1 0 1 0 5-3 7-3 2-8 2-4 0-6-1-3-2-3-6 0-2 1-3 0-2 1-3 3-4 8-5 4-2 9-3 5-1 9-1 5 0 9 2 5 1 7 4 2 4 2 9l0 22q0 1 1 2 0 0 1 0 1 0 1 0 1-1 2-1 1 0 2 1 0 1 0 3 0 3-2 5-2 3-5 4-3 1-6 1-3 0-7-1-4-2-5-5-3 3-7 5-4 1-8 1-4 0-7-1-4-1-6-4-2-3-2-7zm22-4q0 2 1 3 1 2 3 2 1 0 1 0l0-10q-1 0-2 0-1 0-2 1-1 2-1 4zm54 22q1 0 2-2 2-1 2-3l-19-38q-1-2-3-3-2-1-3-3-2-1-2-3 0-2 2-3 1-1 3-1l26 0q2 0 3 1 2 1 2 3 0 2-1 3-1 1-2 1-1 1-2 1-1 1-1 2 0 1 0 3 1 1 1 2l7 13 6-12q1-2 1-5 0-2-1-2-1-1-2-2-2 0-3-1-1-1-1-3 0-2 2-3 1-1 3-1l14 0q2 0 4 1 1 1 1 3 0 2-1 3 0 0-2 1-2 2-3 4-1 1-2 4l-13 28q-2 3-4 8-2 4-4 8-3 3-7 6-3 2-8 2-5 0-9-2-3-2-5-5-3-3-3-8 0-4 2-7 2-2 6-2 3 0 5 1 1 1 2 3 2 2 2 4 1 2 2 3 1 1 3 1z" fill="currentColor" />
                  </svg>
                  <span>{name3}</span>
                </span>
              ) : null}
            </li>
          ) : null}
          {name4 ? (
            <li>
              {logo4 ? (
                <img src={safe(logo4)} alt={name4} />
              ) : null}
              {!logo4 ? (
                <span data-word={name4} data-own="Brickyard">
                  <svg viewBox="2 0 376 108" aria-hidden="true">
                    <path id={`${uid}-w4`} d="m4 81l0-75 16 0q10 0 15 4 5 4 5 14 0 1 0 3 0 1 0 3-1 5-3 8-2 3-6 4l0 2q5 1 7 4 1 3 2 8 0 2 0 4 0 2 0 3-1 10-5 14-5 4-15 4zm13-12l3 0q3 0 5-1 2-2 2-5 0-1 0-3 0-1 0-3 0-4-2-6-1-2-5-2l-3 0zm0-32l3 0q3 0 5-2 2-2 2-6 0-1 0-3 0-2 0-3 0-3-2-4-2-1-5-1l-3 0zm31 44l0-75 17 0q10 0 15 4 4 4 5 14 0 2 0 5 0 2 0 4 0 2 0 5-1 6-2 9-2 4-6 6l9 28-14 0-7-26-4 0 0 26zm13-37l4 0q3 0 5-2 1-1 1-4 1-2 1-5 0-2 0-5 0-3-1-5 0-3-1-4-2-1-5-1l-4 0zm32 37l0-75 13 0 0 75zm40 1q-10 0-14-4-4-4-4-14 0-4 0-10 0-5 0-11 0-5 0-10 0-6 0-10 0-8 4-13 5-5 14-5 10 0 14 4 5 4 5 14 0 2 0 4 0 1 0 3 0 2 0 4l-13 0q0-2 0-4 0-3 0-5 0-3 0-4 0-3-1-4-2-1-5-1-2 0-4 1-1 1-1 4 0 5-1 11 0 5 0 12 0 6 0 11 1 6 1 11 0 3 1 4 2 1 4 1 3 0 5-1 1-1 1-4 0-2 0-4 0-2 0-5 0-2 0-4l13 0q1 2 1 5 0 3-1 6 0 10-4 14-5 4-15 4zm28-1l0-75 14 0-1 18-2 17 3 0 4-17 7-18 14 0-12 31 13 44-14 0-8-29-5 11 0 18zm56 0l0-18 0 0-13-57 13 0 4 19 2 22 2 0 2-22 4-19 13 0-14 57 0 0 0 18zm30 0l11-75 20 0 10 75-13 0-2-16-11 0-1 16zm17-28l8 0-2-17-1-18-2 0-2 18zm31 28l0-75 17 0q10 0 14 4 5 4 5 14 0 2 0 5 0 2 0 4 0 2 0 5 0 6-2 9-2 4-5 6l8 28-14 0-7-26-3 0 0 26zm13-37l4 0q3 0 5-2 1-1 1-4 0-2 0-5 0-2 0-5 0-3 0-5 0-3-1-4-2-1-5-1l-4 0zm31 37l0-75 19 0q10 0 14 4 5 5 5 14 0 7 0 13 0 6 0 13 0 6 0 13 0 9-5 14-4 4-14 4zm14-12l5 0q3 0 4-1 2-1 2-4 0-5 0-10 0-5 0-11 0-5 0-10 0-5 0-10 0-3-2-4-1-1-4-1l-5 0z" fill="currentColor" />
                  </svg>
                  <span>{name4}</span>
                </span>
              ) : null}
            </li>
          ) : null}
          {name5 ? (
            <li>
              {logo5 ? (
                <img src={safe(logo5)} alt={name5} />
              ) : null}
              {!logo5 ? (
                <span data-word={name5} data-own="Tideline">
                  <svg viewBox="0 0 343 108" aria-hidden="true">
                    <path id={`${uid}-w5`} d="m38 74q0 0 0 1 0 1 0 1l-3 2q-3 1-6 3-4 1-8 1-3 0-5-1-3-1-4-5-2-3-2-9l0-17q0-3 0-5 0-3-2-5-1-1-5-1-1 0-1-2l0-3q0-1 1-1l7 0 0-6q0-2 1-2 2-1 6-3 3-2 6-5 0 0 0 0l0 0q1 0 1 0l0 16 12 0q2 0 2 1l0 5q0 1-2 1l-12 0 0 27q0 4 1 6 1 1 3 1 1 0 3-1 2-1 3-2 1 0 2 0 0 0 1 1zm29 1q1 0 1 2l0 3q0 1-1 1l-27 0q-2 0-2-1l0-3q0-2 1-2l1 0q3 0 5-2 1-3 1-7l0-10q0-2 0-4 0-3-1-4-2-2-4-2-1 0-1-1l0-4q0 0 0-1 0 0 1 0 8-2 12-5 4-3 6-5 0 0 0 0l0 0q1 0 1 0l0 36q0 4 1 7 2 2 6 2zm-14-65q3 0 5 2 2 3 2 5 0 3-2 5-2 2-5 2-2 0-5-2-2-2-2-5 0-2 2-5 3-2 5-2zm65 53q0 4 1 6 1 3 5 4 1 0 1 1l0 3q0 1-2 1-4 0-7 1-3 0-6 1-2 1-4 2-1 0-1 0l0 0q0 0 0 0 0-2 0-4 0-2 1-5-1 2-2 4-2 2-5 4-3 1-8 1-3 0-7-1-4-1-7-4-3-3-5-8-2-5-2-12 0-9 3-15 3-5 8-8 5-2 11-2 8 0 13 4l0-6q0-2-1-5 0-2-1-4-1-2-4-2-1 0-1-1l0-3q0-1 0-1 1 0 1-1 8-2 12-5 4-2 6-4 1 0 1 0l0 0q0 0 0 0zm-13-13q0-5-3-8-3-3-8-3-5 0-7 2-3 2-4 5-1 4-1 8 0 9 4 14 4 6 9 6 3 0 5-1 2-2 3-4 1-2 2-3zm35 14q2 4 5 7 4 3 10 3 3 0 6-2 3-1 6-5 0 0 1 0 0 0 1 0 0 0 3 2 0 0 0 0 0 1-1 2-2 5-7 8-5 3-12 3-8 0-14-3-5-4-9-10-3-6-3-12 0-7 2-12 2-5 6-8 3-2 7-4 4-1 8-1 5 0 9 2 3 1 6 4 2 3 4 6 1 4 1 6 0 1-1 2zm15-14q0-5-3-7-2-3-5-3-4 0-6 3-3 3-3 7 0 2 0 4 1 2 1 4zm45 25q2 0 2 2l0 3q0 1-2 1l-27 0q-2 0-2-1l0-3q0-2 2-2l0 0q4 0 5-2 2-3 2-7l0-36q0-3 0-5-1-2-2-4-1-2-4-2-1 0-1-1l0-4q0 0 1 0 0 0 1-1 6-2 11-4 4-3 6-5 0 0 1 0l0 0q0 0 0 0l0 62q0 4 2 7 2 2 5 2zm31 0q1 0 1 2l0 3q0 1-1 1l-27 0q-2 0-2-1l0-3q0-2 1-2l1 0q3 0 5-2 1-3 1-7l0-10q0-2 0-4 0-3-1-4-2-2-4-2-1 0-1-1l0-4q0 0 0-1 0 0 1 0 8-2 12-5 4-3 6-5 0 0 0 0l0 0q1 0 1 0l0 36q0 4 1 7 2 2 6 2zm-14-65q3 0 5 2 2 3 2 5 0 3-2 5-2 2-5 2-2 0-5-2-2-2-2-5 0-2 2-5 3-2 5-2zm69 40l0 16q0 5 2 7 2 2 5 2l0 0q2 0 2 2l0 3q0 1-2 1l-25 0q-2 0-2-1l0-3q0-2 2-2l1 0q2 0 3-2 1-2 1-7l0-16q0-5-1-7-2-3-6-3-2 0-5 1-2 2-4 3-2 2-3 4l0 18q0 4 2 7 2 2 5 2l0 0q1 0 1 2l0 3q0 1-1 1l-27 0q-2 0-2-1l0-3q0-2 2-2l0 0q4 0 5-2 2-3 2-7l0-12q0-3 0-5-1-2-2-4-1-2-4-2-1 0-1-1l0-4q0 0 1-1 7-1 12-3 5-2 7-4 1 0 1 0l0 0q0 0 0 0 0 0 0 1l-1 12q1-2 3-5 2-3 6-4 3-2 7-2 5 0 9 1 3 2 5 4 1 3 2 6 0 3 0 7zm24 14q2 4 5 7 4 3 10 3 3 0 6-2 3-1 6-5 0 0 1 0 0 0 1 0 0 0 2 2 1 0 1 0 0 1-1 2-2 5-7 8-5 3-12 3-8 0-14-3-6-4-9-10-3-6-3-12 0-7 2-12 2-5 5-8 4-2 8-4 4-1 8-1 5 0 9 2 3 1 6 4 2 3 4 6 1 4 1 6 0 1-1 2zm14-14q0-5-2-7-2-3-5-3-4 0-7 3-2 3-2 7 0 2 0 4 0 2 1 4z" fill="currentColor" />
                  </svg>
                  <span>{name5}</span>
                </span>
              ) : null}
            </li>
          ) : null}
          {name6 ? (
            <li>
              {logo6 ? (
                <img src={safe(logo6)} alt={name6} />
              ) : null}
              {!logo6 ? (
                <span data-word={name6} data-own="Quarry">
                  <svg viewBox="3 0 423 108" aria-hidden="true">
                    <path id={`${uid}-w6`} d="m47 90l-9-8q-1 0-1 0-1 0-2 0-9 0-16-3-7-3-11-9-3-5-3-13 0-8 3-14 4-5 11-8 7-3 17-3 9 0 16 3 7 3 11 8 4 6 4 14 0 9-5 14-4 6-12 9l12 10zm-11-17q4 0 7-1 4-1 7-3 2-2 4-5 1-3 1-6l0-2q0-4-1-6-2-3-4-5-3-2-7-3-3-1-7-1-5 0-8 1-4 1-6 3-3 2-4 5-2 2-2 6l0 2q0 3 2 6 1 3 4 5 2 2 6 3 3 1 8 1zm75 9q-9 0-15-3-6-3-9-8-3-5-3-12l0-26 12 0 0 25q0 7 4 11 4 4 11 4 8 0 12-4 4-4 4-11l0-25 11 0 0 26q0 7-3 12-3 5-9 8-6 3-15 3zm42-1l24-48 13 0 24 48-13 0-4-9-28 0-4 9zm20-18l20 0-6-11q0-1-1-3 0-1-1-3-1-1-1-2-1-1-1-2l0 0q-1 2-2 4 0 1-1 3-1 2-1 3zm56 18l0-48 38 0q5 0 9 2 3 2 5 5 1 4 1 8 0 4-2 8-2 4-7 6l10 19-12 0-9-17-22 0 0 17zm11-26l24 0q3 0 5-2 2-2 2-5 0-2-1-3-1-1-2-2-2-1-4-1l-24 0zm60 26l0-48 39 0q5 0 8 2 4 2 5 5 2 4 2 8 0 4-2 8-3 4-7 6l10 19-13 0-8-17-22 0 0 17zm12-26l24 0q3 0 5-2 1-2 1-5 0-2 0-3-1-1-3-2-1-1-3-1l-24 0zm78 26l0-19-23-29 13 0 16 20 0 0 16-20 13 0-24 29 0 19z" fill="currentColor" />
                  </svg>
                  <span>{name6}</span>
                </span>
              ) : null}
            </li>
          ) : null}
        </ul>
      </div>
    </section>
  );
}
