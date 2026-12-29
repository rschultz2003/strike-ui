// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-kpi-row { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-kpi-row[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-kpi-row[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-kpi-row { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-kpi-row { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-kpi-row[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-kpi-row[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-kpi-row { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-kpi-row[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-kpi-row[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-kpi-row { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-kpi-row { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-kpi-row[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-kpi-row[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-kpi-row, .tlb-kpi-row *, .tlb-kpi-row *::before, .tlb-kpi-row *::after { box-sizing: border-box; }
.tlb-kpi-row :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-kpi-row :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-kpi-row :where(label) { display: inline; } .tlb-kpi-row :where(table) { box-shadow: none; }
.tlb-kpi-row :where(ul, ol) { list-style: none; }
.tlb-kpi-row :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-kpi-row :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-kpi-row :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-kpi-row :where(img, svg, video) { display: block; max-width: 100%; } .tlb-kpi-row :where(img, video) { height: auto; }
.tlb-kpi-row [hidden] { display: none !important; }
:where(.tlb-kpi-row) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-kpi-row) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-kpi-row) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-kpi-row) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-kpi-row ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-kpi-row .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-kpi-row .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-kpi-row .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-kpi-row .tlb__btn:active { transform: scale(var(--_press)); } .tlb-kpi-row .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-kpi-row .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-kpi-row .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-kpi-row :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-kpi-row :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-kpi-row :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-kpi-row :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-kpi-row :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-kpi-row :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-kpi-row) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-kpi-row) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-kpi-row) .tlb__in { --_side: 14px; } .tlb-kpi-row .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-kpi-row, .tlb-kpi-row *, .tlb-kpi-row *::before, .tlb-kpi-row *::after, .tlb-kpi-row *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-kpi-row.tlb-kpi-row { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-kpi-row :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-kpi-row .tlb__btn { border: 1px solid ButtonText; } }
.tlb.tlb-kpi-row { padding: 0; background: none; }
.tlb-kpi-row__row { display: grid; gap: 12px; } .tlb-kpi-row__one { display: grid; align-content: start; min-width: 0; padding: 20px 20px 0; border-radius: min(var(--b-round), 24px); background: var(--b-pane, var(--b-card)); box-shadow: var(--b-rim, 0 0 #0000), 0 0 0 1px color-mix(in srgb, var(--b-fg) 7%, transparent), 0 1px 2px rgba(10, 20, 28, 0.05), 0 16px 40px -20px rgba(10, 20, 28, 0.24); overflow: clip; -webkit-backdrop-filter: var(--b-lens, none); backdrop-filter: var(--b-lens, none); } .tlb-kpi-row__one dt { color: var(--_soft); font-size: 16px; } .tlb-kpi-row__one dd > b { display: block; margin-top: 4px; font-family: var(--b-heading, inherit); font-size: calc(clamp(30px, 4.4cqi, 40px) * var(--b-scale, 1)); font-weight: 600; line-height: 1.1; letter-spacing: -0.04em; font-variant-numeric: tabular-nums; white-space: nowrap; } .tlb-kpi-row__one dd > small { display: block; min-height: 24px; margin-top: 4px; font-size: 16px; font-weight: 550; color: var(--b-bad); font-variant-numeric: tabular-nums; } .tlb-kpi-row__one dd > small[data-good] { color: var(--_ok); }
.tlb-kpi-row__one svg { width: calc(100% + 40px); max-width: none; height: 64px; margin: 12px -20px 0; } .tlb-kpi-row__one path { vector-effect: non-scaling-stroke; }
@container (max-width: 379.98px) { .tlb-kpi-row__row { grid-template-columns: repeat(1, minmax(0, 1fr)); } }
@container (min-width: 380px) and (max-width: 859.98px) { .tlb-kpi-row__row { grid-template-columns: repeat(2, minmax(0, 1fr)); } .tlb-kpi-row__row > .tlb-kpi-row__one:nth-last-child(1):nth-child(odd) { grid-column: span 2; } }
@container (min-width: 860px) { .tlb-kpi-row__row { grid-template-columns: repeat(12, minmax(0, 1fr)); } .tlb-kpi-row__row > .tlb-kpi-row__one { grid-column: span 3; } .tlb-kpi-row__row > .tlb-kpi-row__one:nth-last-child(3):nth-child(4n + 1), .tlb-kpi-row__row > .tlb-kpi-row__one:nth-last-child(3):nth-child(4n + 1) ~ .tlb-kpi-row__one { grid-column: span 4; } .tlb-kpi-row__row > .tlb-kpi-row__one:nth-last-child(6):nth-child(4n + 1), .tlb-kpi-row__row > .tlb-kpi-row__one:nth-last-child(6):nth-child(4n + 1) ~ .tlb-kpi-row__one { grid-column: span 4; } .tlb-kpi-row__row > .tlb-kpi-row__one:nth-last-child(5):nth-child(4n + 1), .tlb-kpi-row__row > .tlb-kpi-row__one:nth-last-child(5):nth-child(4n + 1) ~ .tlb-kpi-row__one { grid-column: span 4; } .tlb-kpi-row__row > .tlb-kpi-row__one ~ .tlb-kpi-row__one:nth-last-child(2):nth-child(4n), .tlb-kpi-row__row > .tlb-kpi-row__one ~ .tlb-kpi-row__one:nth-last-child(2):nth-child(4n) ~ .tlb-kpi-row__one { grid-column: span 6; } .tlb-kpi-row__row > .tlb-kpi-row__one:nth-last-child(2):nth-child(1), .tlb-kpi-row__row > .tlb-kpi-row__one:nth-last-child(2):nth-child(1) ~ .tlb-kpi-row__one { grid-column: span 6; } .tlb-kpi-row__row > .tlb-kpi-row__one:nth-last-child(1):nth-child(1) { grid-column: span 12; } }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-kpi-row:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-kpi-row:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-kpi-row:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
`;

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

    const read = (t: string) => (t.match(/-?\d[\d.]*/g) ?? []).map(Number).filter(Number.isFinite);
    const steep = (p: number[][]) => {
      const d = p.slice(1).map((q, i) => (q[1]! - p[i]![1]!) / (q[0]! - p[i]![0]! || 1));
      return p.map((_, i) => (i === 0 ? d[0]! : i === p.length - 1 ? d[i - 1]! : d[i - 1]! * d[i]! <= 0 ? 0 : (2 * d[i - 1]! * d[i]!) / (d[i - 1]! + d[i]!)));
    };
    const curve = (p: number[][]) => {
      if (p.length < 2) return "";
      const m = steep(p);
      return p.map((q, i) => { if (!i) return "M" + q[0]!.toFixed(1) + " " + q[1]!.toFixed(1); const a = p[i - 1]!; const h = (q[0]! - a[0]!) / 3; return "C" + [a[0]! + h, a[1]! + m[i - 1]! * h, q[0]! - h, q[1]! - m[i]! * h, q[0]!, q[1]!].map((v) => v.toFixed(1)).join(" "); }).join("");
    };
    root.querySelectorAll("[data-way]").forEach((s: any) => { s.querySelector("span")?.remove(); const down = /^\s*[-\u2212]/.test(s.textContent), good = down === /down/i.test(s.dataset.way); s.toggleAttribute("data-good", good); if (s.textContent.trim()) s.append(Object.assign(document.createElement("span"), { className: "tlb__sr", textContent: good ? ", better" : ", worse" })); });
    root.querySelectorAll("[data-line]").forEach((svg: any) => {
      const v = read(svg.dataset.line), high = Math.max(...v), low = Math.min(...v);
      if (v.length < 2) return svg.remove();
      const line = curve(v.map((n, i) => [(i / (v.length - 1)) * 200, 54 - ((n - low) / (high - low || 1)) * 44]));
      svg.innerHTML = '<path d="' + line + 'V64H0Z" fill="var(--b-accent)" fill-opacity="0.08"/><path d="' + line + '" fill="none" stroke="var(--b-accent)" stroke-width="2.500" stroke-linecap="round"/>';
    });
}

export type KpiRowProps = Omit<ComponentProps<"section">, "children" | "name1" | "value1" | "change1" | "good1" | "line1" | "name2" | "value2" | "change2" | "good2" | "line2" | "name3" | "value3" | "change3" | "good3" | "line3" | "name4" | "value4" | "change4" | "good4" | "line4"> & {
  /** Number 1: name. */
  name1?: string;
  /** Number 1. */
  value1?: string;
  /** Number 1: change. Leave empty to hide it. */
  change1?: string;
  /** Number 1: good direction. up or down */
  good1?: string;
  /** Number 1: daily values. Leave empty to hide it. */
  line1?: string;
  /** Number 2: name. */
  name2?: string;
  /** Number 2. */
  value2?: string;
  /** Number 2: change. Leave empty to hide it. */
  change2?: string;
  /** Number 2: good direction. up or down */
  good2?: string;
  /** Number 2: daily values. Leave empty to hide it. */
  line2?: string;
  /** Number 3: name. Leave empty to hide it. */
  name3?: string;
  /** Number 3. */
  value3?: string;
  /** Number 3: change. Leave empty to hide it. */
  change3?: string;
  /** Number 3: good direction. up or down */
  good3?: string;
  /** Number 3: daily values. Leave empty to hide it. */
  line3?: string;
  /** Number 4: name. Leave empty to hide it. */
  name4?: string;
  /** Number 4. */
  value4?: string;
  /** Number 4: change. Leave empty to hide it. */
  change4?: string;
  /** Number 4: good direction. up or down */
  good4?: string;
  /** Number 4: daily values. Leave empty to hide it. */
  line4?: string;
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function KpiRow({
  name1 = "Revenue",
  value1 = "$48,210",
  change1 = "+12.4%",
  good1 = "up",
  line1 = "32, 38, 35, 44, 41, 52, 49, 61, 58, 66, 63, 74",
  name2 = "New customers",
  value2 = "184",
  change2 = "+8.1%",
  good2 = "up",
  line2 = "12, 14, 11, 15, 18, 16, 21, 20, 17, 22, 24, 23",
  name3 = "Refunds",
  value3 = "6",
  change3 = "-3",
  good3 = "down",
  line3 = "9, 7, 8, 6, 7, 5, 6, 4, 5, 3, 4, 3",
  name4 = "Reply time",
  value4 = "4 min",
  change4 = "-1 min",
  good4 = "down",
  line4 = "9, 8, 8, 7, 7, 6, 7, 5, 5, 4, 5, 4",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: KpiRowProps) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [name1, value1, change1, good1, line1, name2, value2, change2, good2, line2, name3, value3, change3, good3, line3, name4, value4, change4, good4, line4]);
  return (
    <section {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-kpi-row", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties}>
      <style href="tlb-kpi-row-cc46b93f" precedence="tlb">
        {css}
      </style>
      <dl className="tlb-kpi-row__row">
        {name1 ? (
          <div className="tlb-kpi-row__one">
            <dt>{name1}</dt>
            <dd>
              <b>{value1}</b>
              <small data-way={good1}>{change1}</small>
              <svg viewBox="0 0 200 64" preserveAspectRatio="none" aria-hidden="true" data-line={line1}></svg>
            </dd>
          </div>
        ) : null}
        {name2 ? (
          <div className="tlb-kpi-row__one">
            <dt>{name2}</dt>
            <dd>
              <b>{value2}</b>
              <small data-way={good2}>{change2}</small>
              <svg viewBox="0 0 200 64" preserveAspectRatio="none" aria-hidden="true" data-line={line2}></svg>
            </dd>
          </div>
        ) : null}
        {name3 ? (
          <div className="tlb-kpi-row__one">
            <dt>{name3}</dt>
            <dd>
              <b>{value3}</b>
              <small data-way={good3}>{change3}</small>
              <svg viewBox="0 0 200 64" preserveAspectRatio="none" aria-hidden="true" data-line={line3}></svg>
            </dd>
          </div>
        ) : null}
        {name4 ? (
          <div className="tlb-kpi-row__one">
            <dt>{name4}</dt>
            <dd>
              <b>{value4}</b>
              <small data-way={good4}>{change4}</small>
              <svg viewBox="0 0 200 64" preserveAspectRatio="none" aria-hidden="true" data-line={line4}></svg>
            </dd>
          </div>
        ) : null}
      </dl>
    </section>
  );
}
