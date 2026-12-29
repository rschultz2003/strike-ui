// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useId, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-score-ten { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-score-ten[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-score-ten[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-score-ten { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-score-ten { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-score-ten[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-score-ten[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-score-ten { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-score-ten[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-score-ten[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-score-ten { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-score-ten { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-score-ten[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-score-ten[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-score-ten, .tlb-score-ten *, .tlb-score-ten *::before, .tlb-score-ten *::after { box-sizing: border-box; }
.tlb-score-ten :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-score-ten :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-score-ten :where(label) { display: inline; } .tlb-score-ten :where(table) { box-shadow: none; }
.tlb-score-ten :where(ul, ol) { list-style: none; }
.tlb-score-ten :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-score-ten :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-score-ten :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-score-ten :where(img, svg, video) { display: block; max-width: 100%; } .tlb-score-ten :where(img, video) { height: auto; }
.tlb-score-ten [hidden] { display: none !important; }
:where(.tlb-score-ten) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-score-ten) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-score-ten) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-score-ten) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-score-ten ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-score-ten .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-score-ten .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-score-ten .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-score-ten .tlb__btn:active { transform: scale(var(--_press)); } .tlb-score-ten .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-score-ten .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-score-ten .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-score-ten :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-score-ten :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-score-ten :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-score-ten :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-score-ten :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-score-ten :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-score-ten) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-score-ten) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-score-ten) .tlb__in { --_side: 14px; } .tlb-score-ten .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-score-ten, .tlb-score-ten *, .tlb-score-ten *::before, .tlb-score-ten *::after, .tlb-score-ten *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-score-ten.tlb-score-ten { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-score-ten :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-score-ten .tlb__btn { border: 1px solid ButtonText; } }
.tlb.tlb-score-ten { max-width: 640px; margin-inline: auto; padding: clamp(20px, 3vw, 32px); border-radius: var(--b-round); background: var(--b-pane, var(--b-card)); box-shadow: var(--b-rim, 0 0 #0000), 0 0 0 1px color-mix(in srgb, var(--b-fg) 7%, transparent), 0 1px 2px rgba(10, 20, 28, 0.05), 0 16px 40px -20px rgba(10, 20, 28, 0.24); -webkit-backdrop-filter: var(--b-lens, none); backdrop-filter: var(--b-lens, none); }
.tlb-score-ten legend { font-family: var(--b-heading, inherit); font-size: calc(clamp(24px, 6cqi, 30px) * var(--b-scale, 1)); font-weight: 550; line-height: 1.1; letter-spacing: -0.036em; text-wrap: balance; } .tlb-score-ten__row { display: grid; grid-template-columns: repeat(11, minmax(0, 1fr)); gap: 4px; margin-top: 20px; } .tlb-score-ten__row label { position: relative; display: grid; place-items: center; height: 56px; border-radius: min(var(--b-round), 14px); background: color-mix(in srgb, var(--b-fg) 5%, var(--b-card)); font-size: 18px; font-weight: 600; font-variant-numeric: tabular-nums; cursor: pointer; transition: background-color var(--b-tone) ease, color var(--b-tone) ease, transform 140ms var(--b-soft); } .tlb-score-ten__row label:active { transform: scale(var(--_small)); } .tlb-score-ten__row input { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: pointer; } .tlb-score-ten__row label:has(:checked) { background: var(--b-accent); color: var(--b-on); box-shadow: var(--b-gleam, none); } .tlb-score-ten__row label:has(:focus-visible) { outline: none; box-shadow: var(--_reach) !important; } @media (hover: hover) and (pointer: fine) { .tlb-score-ten__row label:not(:has(:checked)):hover { background: color-mix(in srgb, var(--b-accent) 15%, var(--b-card)); } } @media (forced-colors: active) { .tlb-score-ten__row label:has(:checked) { outline: 3px solid Highlight; } }
.tlb-score-ten__ends { display: flex; justify-content: space-between; gap: 16px; margin-top: 8px; color: var(--_soft); font-size: 16px; }
.tlb-score-ten__more { display: grid; grid-template-rows: 0fr; visibility: hidden; --_fade: var(--_leave); transition: grid-template-rows var(--b-open) var(--b-move), visibility 0s var(--b-open); } .tlb-score-ten__more > div { min-height: 0; overflow: clip; opacity: 0; transition: opacity var(--b-tone) ease; } .tlb-score-ten__more[data-on] { grid-template-rows: 1fr; visibility: visible; transition: grid-template-rows var(--b-open) var(--b-soft), visibility 0s; } .tlb-score-ten__more[data-on] > div { opacity: 1; transition: opacity var(--b-open) ease 60ms; } .tlb-score-ten__more label { display: block; padding-top: 24px; font-size: 19px; font-weight: 550; line-height: 1.3; letter-spacing: -0.02em; } .tlb .tlb-score-ten__more textarea { display: block; width: 100%; min-height: 96px; margin-top: 12px; padding: 16px 20px; border: 0; border-radius: min(var(--b-round), 18px); background: color-mix(in srgb, var(--b-fg) 5%, var(--b-card)); font-size: 18px; line-height: 1.45; resize: none; transition: box-shadow var(--b-tone) ease; } .tlb .tlb-score-ten__more textarea:focus { outline: none; box-shadow: var(--_typing); } .tlb-score-ten__more .tlb__btn { width: 100%; min-height: 56px; margin-top: 12px; font-size: 17px; }
.tlb-score-ten__done { font-size: 18px; } .tlb-score-ten__done { display: grid; grid-template-rows: 0fr; transition: grid-template-rows var(--b-open) var(--b-move); } .tlb-score-ten__done > span { min-height: 0; overflow: clip; visibility: hidden; --_fade: var(--_leave); opacity: 0; transition: opacity var(--b-tone) ease, visibility 0s var(--b-open); } .tlb-score-ten__done > span::before { content: ""; display: block; height: 16px; } .tlb-score-ten__done[data-on] { grid-template-rows: 1fr; transition-timing-function: var(--b-soft); } .tlb-score-ten__done[data-on] > span { visibility: visible; opacity: 1; transition: opacity var(--b-open) ease 80ms, visibility 0s; }
@container (max-width: 519.98px) { .tlb-score-ten__row { grid-template-columns: repeat(30, minmax(0, 1fr)); gap: 6px 0; } .tlb-score-ten__row label { grid-column: span 5; height: 52px; margin: 0 2px; } .tlb-score-ten__row label:nth-child(n + 7) { grid-column: span 6; } }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-score-ten:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-score-ten:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-score-ten:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
`;

/** What the block does when someone uses it. Works on the markup below, and stops when `signal` aborts. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function behave(root: any, signal: AbortSignal) {
    // Soft movement that works in every browser. A visitor who asks for less motion gets fades: nothing slides, and nothing snaps either.
    const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
    // How much moves: data-motion on the piece, or on anything round it. Minimal, advanced, or nothing for in between.
    const level = () => (still() ? "minimal" : root.closest("[data-motion]")?.dataset.motion);
    const slow = (ms: number) => ms * (parseFloat(getComputedStyle(root).getPropertyValue("--b-pace")) || 1) * (level() === "minimal" ? 0.7 : level() === "advanced" ? 1.25 : 1);
    const far = (n: number) => (level() === "minimal" ? 0 : level() === "advanced" ? n * 1.6 : n);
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
    // Changes words in place: the old ones leave first, then the new ones arrive, and the width follows.
    const swap = (x: any, change: () => void) => {
      x.swapping?.();
      if (!x.getClientRects().length) return change();
      // Its own size, not the space it takes up: on something that lies at an angle those are not the same.
      const own = () => { const s = getComputedStyle(x), r = x.getBoundingClientRect(); return { width: parseFloat(s.width) || r.width, height: parseFloat(s.height) || r.height }; };
      const was = own();
      const out = x.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(" + far(-5) + "px)" }], { duration: slow(110), easing: "ease-out", fill: "forwards" });
      const next = () => {
        if (!x.swapping) return;
        x.swapping = null;
        change();
        out.cancel();
        const is = own();
        // One line grows sideways without wrapping on the way. More than one grows down.
        const size = (r: typeof is) => (Math.abs(is.height - was.height) < 2 ? { width: r.width + "px", whiteSpace: "nowrap" } : { height: r.height + "px" });
        x.animate([{ opacity: 0, transform: "translateY(" + far(6) + "px)", ...size(was) }, { opacity: 1, transform: "none", ...size(is) }], { duration: slow(220), easing: SOFT, fill: "backwards" });
      };
      x.swapping = next;
      out.finished.then(next, () => {});
    };
    // "to" is an email address, a mobile number, or the address of a form service such as Formspree.
    const deliver = async (to: string, subject: string, answers: string[][]) => {
      const lines = answers.filter((a) => a[1]).map((a) => a[0] + ": " + a[1]).join("\n");
      if ((window as any).tlbDemo) return new Promise((done) => setTimeout(() => done("sent"), 900));
      if (/^[^\s@/]+@[^\s@/]+$/.test(to)) { location.href = "mailto:" + to + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines); return "mail"; }
      if (/^\+?[\d\s()-]{6,}$/.test(to)) { location.href = "sms:" + to.replace(/[^\d+]/g, "") + "?&body=" + encodeURIComponent(subject + "\n" + lines); return "text"; }
      if (!/^(https:\/\/|\/)/.test(to)) throw new Error("Nowhere to send this yet");
      const body = new FormData();
      answers.forEach(([name = "", value = ""]) => body.append(name, value));
      const reply = await fetch(to, { method: "POST", body, headers: { accept: "application/json" } });
      if (!reply.ok) throw new Error("The form service said no");
      return "sent";
    };
    const handedOver: Record<string, string> = { mail: "Your email app is open with everything filled in. Press send there.", text: "Your messages app is open with everything filled in. Press send there." };
    const form = root.querySelector("form"), set = form.dataset, more = root.querySelector("[data-more]"), why = root.querySelector("[data-why]"), words = root.querySelector("textarea"), done = root.querySelector("[data-done]"), go = root.querySelector("[type=submit]");
    let score = -1;
    form.addEventListener("change", (e: any) => {
      if (e.target.type !== "radio") return;
      score = Number(e.target.value); const next = score < 7 ? set.low : score < 9 ? set.mid : set.high;
      if (why.textContent !== next) { if (more.hasAttribute("data-on")) swap(why, () => { why.textContent = next; }); else why.textContent = next; }
      more.setAttribute("data-on", ""); root.dispatchEvent(new CustomEvent("scored", { bubbles: true, detail: { score } }));
    }, { signal });
    form.addEventListener("submit", async (e: any) => {
      e.preventDefault(); go.disabled = true; let said = "";
      try { const how: any = await deliver(set.to, set.title + " " + score, [["Out of ten", String(score)], [why.textContent, words.value.trim()]]); said = handedOver[how] ?? set.sent; more.removeAttribute("data-on"); } catch { said = "That did not go through. Please try again."; }
      done.firstElementChild.textContent = said; done.setAttribute("data-on", ""); go.disabled = false;
    }, { signal });
}

export type ScoreTenProps = Omit<ComponentProps<"section">, "children" | "heading" | "low" | "high" | "whyLow" | "whyMid" | "whyHigh" | "button" | "to" | "sent"> & {
  /** Question. */
  heading?: string;
  /** Label for 0. */
  low?: string;
  /** Label for 10. */
  high?: string;
  /** After 0 to 6. */
  whyLow?: string;
  /** After 7 or 8. */
  whyMid?: string;
  /** After 9 or 10. */
  whyHigh?: string;
  /** Button. */
  button?: string;
  /** Send to. An email address, a mobile number, or a form address from a service such as Formspree. */
  to?: string;
  /** Confirmation message. */
  sent?: string;
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function ScoreTen({
  heading = "How likely are you to recommend us?",
  low = "Not likely",
  high = "Very likely",
  whyLow = "What went wrong?",
  whyMid = "What could we do better?",
  whyHigh = "What did you like most?",
  button = "Send",
  to = "hello@example.com",
  sent = "Thanks for your feedback.",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: ScoreTenProps) {
  const ref = useRef<HTMLElement>(null);
  const uid = useId();
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [heading, low, high, whyLow, whyMid, whyHigh, button, to, sent]);
  return (
    <section {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-score-ten", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties}>
      <style href="tlb-score-ten-6879baab" precedence="tlb">
        {css}
      </style>
      <form data-to={to} data-sent={sent} data-low={whyLow} data-mid={whyMid} data-high={whyHigh} data-title={heading} noValidate>
        <fieldset>
          <legend>{heading}</legend>
          <div className="tlb-score-ten__row">
            <label><input type="radio" name={`${uid}-score`} value="0" />0</label>
            <label><input type="radio" name={`${uid}-score`} value="1" />1</label>
            <label><input type="radio" name={`${uid}-score`} value="2" />2</label>
            <label><input type="radio" name={`${uid}-score`} value="3" />3</label>
            <label><input type="radio" name={`${uid}-score`} value="4" />4</label>
            <label><input type="radio" name={`${uid}-score`} value="5" />5</label>
            <label><input type="radio" name={`${uid}-score`} value="6" />6</label>
            <label><input type="radio" name={`${uid}-score`} value="7" />7</label>
            <label><input type="radio" name={`${uid}-score`} value="8" />8</label>
            <label><input type="radio" name={`${uid}-score`} value="9" />9</label>
            <label><input type="radio" name={`${uid}-score`} value="10" />10</label>
          </div>
          <div className="tlb-score-ten__ends">
            <span>{low}</span>
            <span>{high}</span>
          </div>
        </fieldset>
        <div className="tlb-score-ten__more" data-more="">
          <div>
            <label htmlFor={`${uid}-w`}>
              <span data-why="">{whyHigh}</span>
            </label>
            <textarea id={`${uid}-w`} rows={3} maxLength={600}></textarea>
            <button type="submit" className="tlb__btn">{button}</button>
          </div>
        </div>
        <p className="tlb-score-ten__done" role="status" data-done="">
          <span></span>
        </p>
      </form>
    </section>
  );
}
