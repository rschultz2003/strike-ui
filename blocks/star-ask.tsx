// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useId, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-star-ask { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-star-ask[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-star-ask[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-star-ask { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-star-ask { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-star-ask[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-star-ask[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-star-ask { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-star-ask[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-star-ask[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-star-ask { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-star-ask { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-star-ask[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-star-ask[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-star-ask, .tlb-star-ask *, .tlb-star-ask *::before, .tlb-star-ask *::after { box-sizing: border-box; }
.tlb-star-ask :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-star-ask :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-star-ask :where(label) { display: inline; } .tlb-star-ask :where(table) { box-shadow: none; }
.tlb-star-ask :where(ul, ol) { list-style: none; }
.tlb-star-ask :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-star-ask :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-star-ask :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-star-ask :where(img, svg, video) { display: block; max-width: 100%; } .tlb-star-ask :where(img, video) { height: auto; }
.tlb-star-ask [hidden] { display: none !important; }
:where(.tlb-star-ask) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-star-ask) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-star-ask) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-star-ask) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-star-ask ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-star-ask .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-star-ask .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-star-ask .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-star-ask .tlb__btn:active { transform: scale(var(--_press)); } .tlb-star-ask .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-star-ask .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-star-ask .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-star-ask :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-star-ask :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-star-ask :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-star-ask :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-star-ask :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-star-ask :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-star-ask) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-star-ask) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-star-ask) .tlb__in { --_side: 14px; } .tlb-star-ask .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-star-ask, .tlb-star-ask *, .tlb-star-ask *::before, .tlb-star-ask *::after, .tlb-star-ask *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-star-ask.tlb-star-ask { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-star-ask :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-star-ask .tlb__btn { border: 1px solid ButtonText; } }
:where(.tlb-star-ask) .tlb__field { display: grid; gap: 8px; } :where(.tlb-star-ask) .tlb__label { font-size: 16px; font-weight: 500; line-height: 1.3; } :where(.tlb-star-ask) .tlb__label small { color: var(--_soft); font-size: inherit; font-weight: 400; }
.tlb-star-ask .tlb__input { width: 100%; min-height: 56px; padding: 12px 16px; border: 0; border-radius: min(var(--b-round), 16px); background: color-mix(in srgb, currentColor 5%, transparent); box-shadow: inset 0 0 0 1px color-mix(in srgb, currentColor 16%, transparent); font-size: 18px; line-height: 1.4; letter-spacing: -0.012em; transition: box-shadow var(--b-tone) ease, background-color var(--b-tone) ease; }
.tlb-star-ask textarea.tlb__input { min-height: 120px; resize: none; field-sizing: content; max-height: 260px; } .tlb-star-ask .tlb__input::placeholder { color: color-mix(in srgb, currentColor 72%, transparent); opacity: 1; }
.tlb-star-ask .tlb__input:focus { outline: none; box-shadow: var(--_typing); }
.tlb-star-ask .tlb__input[aria-invalid="true"] { box-shadow: inset 0 0 0 2px var(--b-bad); } .tlb-star-ask .tlb__error { padding-top: 6px; color: var(--b-bad); font-size: 15px; } @media (forced-colors: active) { .tlb-star-ask .tlb__input { border: 1px solid CanvasText; } }
.tlb.tlb-star-ask { max-width: 624px; margin-inline: auto; padding: clamp(20px, 3vw, 32px); border-radius: var(--b-round); background: var(--b-pane, var(--b-card)); box-shadow: var(--b-rim, 0 0 #0000), 0 0 0 1px color-mix(in srgb, var(--b-fg) 7%, transparent), 0 1px 2px rgba(10, 20, 28, 0.05), 0 16px 40px -20px rgba(10, 20, 28, 0.24); -webkit-backdrop-filter: var(--b-lens, none); backdrop-filter: var(--b-lens, none); }
.tlb__field { display: grid; gap: 8px; } .tlb__label { font-size: 16px; font-weight: 500; line-height: 1.3; } .tlb__label small { color: var(--_soft); font-size: inherit; font-weight: 400; }
.tlb .tlb__input { width: 100%; min-height: 56px; padding: 12px 16px; border: 0; border-radius: min(var(--b-round), 16px); background: color-mix(in srgb, currentColor 5%, transparent); box-shadow: inset 0 0 0 1px color-mix(in srgb, currentColor 16%, transparent); font-size: 18px; line-height: 1.4; letter-spacing: -0.012em; transition: box-shadow var(--b-tone) ease, background-color var(--b-tone) ease; }
.tlb textarea.tlb__input { min-height: 120px; resize: none; field-sizing: content; max-height: 260px; } .tlb .tlb__input::placeholder { color: color-mix(in srgb, currentColor 72%, transparent); opacity: 1; }
.tlb .tlb__input:focus { outline: none; box-shadow: var(--_typing); }
.tlb .tlb__input[aria-invalid="true"] { box-shadow: inset 0 0 0 2px var(--b-bad); } .tlb .tlb__error { padding-top: 6px; color: var(--b-bad); font-size: 15px; } @media (forced-colors: active) { .tlb .tlb__input { border: 1px solid CanvasText; } }
.tlb-star-ask__card { position: relative; width: min(100%, 460px); margin-inline: auto; }
.tlb-star-ask h3 { font-family: var(--b-heading, inherit); font-size: calc(clamp(34px, 9cqi, 46px) * var(--b-scale, 1)); font-weight: 550; line-height: 1.02; letter-spacing: -0.04em; } .tlb-star-ask__say { margin-top: 10px; color: var(--_soft); font-size: 18px; }
.tlb-star-ask__stars { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); margin: 24px 0 0 !important; } .tlb-star-ask__stars label { position: relative; display: grid; place-items: center; aspect-ratio: 1; cursor: pointer; } .tlb-star-ask__stars input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
.tlb-star-ask__stars svg { width: 88%; height: auto; transition: transform var(--b-open) var(--b-soft); transition-delay: calc(var(--i) * 55ms); } .tlb-star-ask__stars path { fill: color-mix(in srgb, var(--b-fg) 11%, var(--b-bg)); stroke: color-mix(in srgb, var(--b-fg) 11%, var(--b-bg)); transition: fill var(--b-tone) ease, stroke var(--b-tone) ease; transition-delay: calc(var(--i) * 55ms); }
.tlb-star-ask__stars [data-on] path { fill: var(--b-accent); stroke: var(--b-accent); } .tlb-star-ask__stars label:active svg { transform: scale(var(--_press)); transition-delay: 0ms; } .tlb-star-ask__stars label:has(:focus-visible) { border-radius: min(16px, var(--b-round)); outline: none; box-shadow: var(--_reach) !important; }
.tlb-star-ask__more { display: grid; gap: 16px; padding-top: 24px; } .tlb-star-ask__more .tlb__btn { justify-self: start; } .tlb .tlb-star-ask__post { display: inline-flex; align-items: center; min-height: 44px; margin-top: 10px; color: inherit; font-size: 17px; font-weight: 550; text-underline-offset: 5px; }
.tlb-star-ask__done:empty { display: none; } .tlb-star-ask__done { margin-top: 20px; font-size: 18px; }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-star-ask:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-star-ask:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-star-ask:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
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
    const MOVE = "cubic-bezier(0.77, 0, 0.175, 1)";
    // A copy of something that is leaving. It fades where it stood, out of the way of what comes next.
    const spot = (x: any, box: any) => { const a = x.getBoundingClientRect(), b = box.getBoundingClientRect(); return { x: a.left - b.left + box.scrollLeft, y: a.top - b.top + box.scrollTop, w: a.width, h: a.height, d: getComputedStyle(x).display }; };
    const ghost = (x: any, box: any, was: any, to: Keyframe = {}, ms = 160) => {
      const copy = x.cloneNode(true);
      copy.hidden = false;
      copy.inert = true;
      copy.ghostly = true;
      copy.setAttribute("aria-hidden", "true");
      [copy, ...copy.querySelectorAll("[id], [name]")].forEach((y: any) => { y.removeAttribute("id"); y.removeAttribute("name"); });
      // What had finished arriving does not arrive again in the copy.
      const inside = [...x.querySelectorAll("*")];
      [...copy.querySelectorAll("*")].forEach((y: any, i) => { if (!/infinite/.test(getComputedStyle(inside[i]!).animationIterationCount)) y.style.animation = "none"; });
      copy.style.cssText += ";display:" + was.d + ";position:absolute;margin:0;animation:none;pointer-events:none;left:" + was.x + "px;top:" + was.y + "px;width:" + was.w + "px;height:" + was.h + "px";
      if (getComputedStyle(box).position === "static") box.style.position = "relative";
      box.append(copy);
      copy.scrollTop = x.scrollTop;
      copy.scrollLeft = x.scrollLeft;
      copy.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "none", ...to }], { duration: slow(ms), easing: "ease-out", fill: "forwards" }).finished.then(() => copy.remove(), () => copy.remove());
    };
    // Lets a box take its new height softly.
    const resize = (box: any, from: number) => {
      box.growing?.cancel();
      const to = box.getBoundingClientRect().height;
      const set = { clipPath: "inset(-90px -90px 0px)", ...(/normal|stretch/.test(getComputedStyle(box).alignContent) ? { alignContent: "start" } : {}) };
      if (Math.abs(to - from) > 0.5) box.growing = box.animate([{ height: from + "px", ...set }, { height: to + "px", ...set }], { duration: slow(300), easing: MOVE, fill: "backwards" });
    };
    // Makes a change inside a box, then lets everything glide from where it was to where it now is.
    const flow = (box: any, change: () => void, parts: () => any[] = () => [...box.children], ghosts = true) => {
      if (!box.getClientRects().length) return change();
      const tall = box.getBoundingClientRect().height;
      // Nothing may travel: how it was fades out over how it is.
      if (!far(1)) {
        ghost(box, box.parentElement, spot(box, box.parentElement));
        change();
        resize(box, tall);
        return void box.animate([{ opacity: 0 }, {}], { duration: slow(280), fill: "backwards" });
      }
      const seen = () => parts().filter((x) => !x.ghostly && x.getClientRects().length);
      const before = new Map<any, any>(seen().map((x) => [x, spot(x, box)]));
      change();
      const now = seen();
      now.forEach((x) => x.moving?.cancel());
      resize(box, tall);
      const go = (x: any, frames: Keyframe[], more = {}) => { x.moving = x.animate(frames, { duration: slow(300), easing: MOVE, fill: "backwards", ...more }); };
      const gone = [...before.keys()].filter((x) => !now.includes(x));
      if (ghosts) gone.filter((x) => !gone.some((y) => y !== x && y.contains(x))).forEach((x) => ghost(x, box, before.get(x)));
      const moved = new Map<any, number[]>();
      // Where everything now is, before any of it starts to move: a thing inside another would be measured on its way.
      const after = new Map<any, any>(now.map((x) => [x, spot(x, box)]));
      let n = 0;
      now.forEach((x) => {
        const was = before.get(x);
        const is = after.get(x);
        // Something that comes back a different width is a new picture: the old one fades, the new one arrives.
        const other = was && Math.abs(was.w - is.w) > was.w * 0.2;
        if (other && ghosts) ghost(x, box, was);
        if (!was || other) return go(x, [{ opacity: 0, transform: "translateY(" + far(12) + "px)" }, { opacity: 1, transform: "none" }], { duration: slow(260), easing: SOFT, delay: slow(60 + Math.min(n++, 6) * 30) });
        const by = moved.get([...moved.keys()].reverse().find((y) => y.contains(x))) ?? [0, 0];
        const dx = was.x - is.x - by[0]!, dy = was.y - is.y - by[1]!;
        moved.set(x, [dx + by[0]!, dy + by[1]!]);
        if (Math.abs(dx) + Math.abs(dy) > 0.5) go(x, [{ transform: "translate(" + dx + "px, " + dy + "px)" }, { transform: "none" }]);
      });
    };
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
    const form = root.querySelector("form");
    const at = (name: string) => root.querySelector("[data-" + name + "]");
    const stars = [...root.querySelectorAll("fieldset label")] as any[];
    const say = at("say");
    let given = 0;
    const light = (n: number) => stars.forEach((s, i) => s.toggleAttribute("data-on", i < n));
    form.addEventListener("change", (e: any) => {
      if (e.target.type !== "radio") return;
      given = Number(e.target.value);
      light(given);
      swap(say, () => { say.textContent = form.dataset[given]; });
      if (at("more").hidden) flow(form, () => { at("more").hidden = false; });
      root.dispatchEvent(new CustomEvent("rated", { bubbles: true, detail: { stars: given } }));
    }, { signal });
    form.addEventListener("submit", async (e: any) => {
      e.preventDefault();
      const go = form.querySelector("[type=submit]");
      go.disabled = true;
      try {
        const how: any = await deliver(form.dataset.to, given + " star" + (given === 1 ? "" : "s"), [["Stars", String(given)], ["Words", form.elements.words.value]]);
        flow(form, () => { at("more").hidden = true; at("done").textContent = handedOver[how] ?? form.dataset.sent; if (at("post")) at("post").hidden = false; });
      } catch { flow(form, () => { at("done").textContent = "Something went wrong. Please try again."; }); }
      go.disabled = false;
    }, { signal });
}

export type StarAskProps = Omit<ComponentProps<"section">, "children" | "heading" | "text" | "one" | "two" | "three" | "four" | "five" | "ask" | "button" | "post" | "postLink" | "to" | "sent"> & {
  /** Question. */
  heading?: string;
  /** Subheading. */
  text?: string;
  /** 1 star label. */
  one?: string;
  /** 2 star label. */
  two?: string;
  /** 3 star label. */
  three?: string;
  /** 4 star label. */
  four?: string;
  /** 5 star label. */
  five?: string;
  /** Comment label. */
  ask?: string;
  /** Button. */
  button?: string;
  /** Public review link text. Leave empty to hide it. */
  post?: string;
  /** Public review link. */
  postLink?: string;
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

export function StarAsk({
  heading = "How did we do?",
  text = "Tap a star to rate your visit.",
  one = "Very poor",
  two = "Poor",
  three = "Okay",
  four = "Good",
  five = "Excellent",
  ask = "Tell us more (optional)",
  button = "Send",
  post = "Post it on Google too",
  postLink = "https://search.google.com/local/writereview?placeid=YOUR-PLACE-ID",
  to = "hello@example.com",
  sent = "Thanks for your feedback.",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: StarAskProps) {
  const ref = useRef<HTMLElement>(null);
  const uid = useId();
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [heading, text, one, two, three, four, five, ask, button, post, postLink, to, sent]);
  return (
    <section {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-star-ask", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties}>
      <style href="tlb-star-ask-76329f79" precedence="tlb">
        {css}
      </style>
      <form className="tlb-star-ask__card" data-to={to} data-sent={sent} data-1={one} data-2={two} data-3={three} data-4={four} data-5={five} noValidate>
        <h3 id={`${uid}-t`}>{heading}</h3>
        <p className="tlb-star-ask__say" data-say="" aria-live="polite">{text}</p>
        <fieldset className="tlb-star-ask__stars" aria-labelledby={`${uid}-t`}>
          <label style={{ "--i": "0" } as CSSProperties}>
            <input type="radio" name={`${uid}-stars`} value="1" aria-label="1 star" />
            <svg viewBox="0 0 40 40" aria-hidden="true">
              <path d="M20 4.800l4.700 9.800 10.700 1.400-7.900 7.400 2 10.600L20 28.800 10.500 34l2-10.600L4.600 16l10.700-1.400Z" strokeWidth="3" strokeLinejoin="round" />
            </svg>
          </label>
          <label style={{ "--i": "1" } as CSSProperties}>
            <input type="radio" name={`${uid}-stars`} value="2" aria-label="2 stars" />
            <svg viewBox="0 0 40 40" aria-hidden="true">
              <path d="M20 4.800l4.700 9.800 10.700 1.400-7.900 7.400 2 10.600L20 28.800 10.500 34l2-10.600L4.600 16l10.700-1.400Z" strokeWidth="3" strokeLinejoin="round" />
            </svg>
          </label>
          <label style={{ "--i": "2" } as CSSProperties}>
            <input type="radio" name={`${uid}-stars`} value="3" aria-label="3 stars" />
            <svg viewBox="0 0 40 40" aria-hidden="true">
              <path d="M20 4.800l4.700 9.800 10.700 1.400-7.900 7.400 2 10.600L20 28.800 10.500 34l2-10.600L4.600 16l10.700-1.400Z" strokeWidth="3" strokeLinejoin="round" />
            </svg>
          </label>
          <label style={{ "--i": "3" } as CSSProperties}>
            <input type="radio" name={`${uid}-stars`} value="4" aria-label="4 stars" />
            <svg viewBox="0 0 40 40" aria-hidden="true">
              <path d="M20 4.800l4.700 9.800 10.700 1.400-7.900 7.400 2 10.600L20 28.800 10.500 34l2-10.600L4.600 16l10.700-1.400Z" strokeWidth="3" strokeLinejoin="round" />
            </svg>
          </label>
          <label style={{ "--i": "4" } as CSSProperties}>
            <input type="radio" name={`${uid}-stars`} value="5" aria-label="5 stars" />
            <svg viewBox="0 0 40 40" aria-hidden="true">
              <path d="M20 4.800l4.700 9.800 10.700 1.400-7.900 7.400 2 10.600L20 28.800 10.500 34l2-10.600L4.600 16l10.700-1.400Z" strokeWidth="3" strokeLinejoin="round" />
            </svg>
          </label>
        </fieldset>
        <div className="tlb-star-ask__more" data-more="" hidden>
          <label className="tlb__field">
            <span className="tlb__label">{ask} <small>Optional</small></span>
            <textarea className="tlb__input" name="words" rows={3}></textarea>
          </label>
          <button className="tlb__btn" type="submit">{button}</button>
        </div>
        <p className="tlb-star-ask__done" data-done="" role="status"></p>
        {post ? (
          <a className="tlb-star-ask__post" href={safe(postLink)} target="_blank" rel="noopener" data-post="" hidden>{post}</a>
        ) : null}
      </form>
    </section>
  );
}
