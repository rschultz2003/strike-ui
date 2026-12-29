// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useId, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-search-select { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-search-select[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-search-select[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-search-select { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-search-select { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-search-select[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-search-select[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-search-select { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-search-select[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-search-select[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-search-select { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-search-select { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-search-select[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-search-select[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-search-select, .tlb-search-select *, .tlb-search-select *::before, .tlb-search-select *::after { box-sizing: border-box; }
.tlb-search-select :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-search-select :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-search-select :where(label) { display: inline; } .tlb-search-select :where(table) { box-shadow: none; }
.tlb-search-select :where(ul, ol) { list-style: none; }
.tlb-search-select :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-search-select :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-search-select :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-search-select :where(img, svg, video) { display: block; max-width: 100%; } .tlb-search-select :where(img, video) { height: auto; }
.tlb-search-select [hidden] { display: none !important; }
:where(.tlb-search-select) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-search-select) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-search-select) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-search-select) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-search-select ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-search-select .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-search-select .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-search-select .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-search-select .tlb__btn:active { transform: scale(var(--_press)); } .tlb-search-select .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-search-select .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-search-select .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-search-select :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-search-select :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-search-select :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-search-select :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-search-select :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-search-select :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-search-select) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-search-select) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-search-select) .tlb__in { --_side: 14px; } .tlb-search-select .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-search-select, .tlb-search-select *, .tlb-search-select *::before, .tlb-search-select *::after, .tlb-search-select *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-search-select.tlb-search-select { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-search-select :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-search-select .tlb__btn { border: 1px solid ButtonText; } }
:where(.tlb-search-select) .tlb__field { display: grid; gap: 8px; } :where(.tlb-search-select) .tlb__label { font-size: 16px; font-weight: 500; line-height: 1.3; } :where(.tlb-search-select) .tlb__label small { color: var(--_soft); font-size: inherit; font-weight: 400; }
.tlb-search-select .tlb__input { width: 100%; min-height: 56px; padding: 12px 16px; border: 0; border-radius: min(var(--b-round), 16px); background: color-mix(in srgb, currentColor 5%, transparent); box-shadow: inset 0 0 0 1px color-mix(in srgb, currentColor 16%, transparent); font-size: 18px; line-height: 1.4; letter-spacing: -0.012em; transition: box-shadow var(--b-tone) ease, background-color var(--b-tone) ease; }
.tlb-search-select textarea.tlb__input { min-height: 120px; resize: none; field-sizing: content; max-height: 260px; } .tlb-search-select .tlb__input::placeholder { color: color-mix(in srgb, currentColor 72%, transparent); opacity: 1; }
.tlb-search-select .tlb__input:focus { outline: none; box-shadow: var(--_typing); }
.tlb-search-select .tlb__input[aria-invalid="true"] { box-shadow: inset 0 0 0 2px var(--b-bad); } .tlb-search-select .tlb__error { padding-top: 6px; color: var(--b-bad); font-size: 15px; } @media (forced-colors: active) { .tlb-search-select .tlb__input { border: 1px solid CanvasText; } }
.tlb__field { display: grid; gap: 8px; } .tlb__label { font-size: 16px; font-weight: 500; line-height: 1.3; } .tlb__label small { color: var(--_soft); font-size: inherit; font-weight: 400; }
.tlb .tlb__input { width: 100%; min-height: 56px; padding: 12px 16px; border: 0; border-radius: min(var(--b-round), 16px); background: color-mix(in srgb, currentColor 5%, transparent); box-shadow: inset 0 0 0 1px color-mix(in srgb, currentColor 16%, transparent); font-size: 18px; line-height: 1.4; letter-spacing: -0.012em; transition: box-shadow var(--b-tone) ease, background-color var(--b-tone) ease; }
.tlb textarea.tlb__input { min-height: 120px; resize: none; field-sizing: content; max-height: 260px; } .tlb .tlb__input::placeholder { color: color-mix(in srgb, currentColor 72%, transparent); opacity: 1; }
.tlb .tlb__input:focus { outline: none; box-shadow: var(--_typing); }
.tlb .tlb__input[aria-invalid="true"] { box-shadow: inset 0 0 0 2px var(--b-bad); } .tlb .tlb__error { padding-top: 6px; color: var(--b-bad); font-size: 15px; } @media (forced-colors: active) { .tlb .tlb__input { border: 1px solid CanvasText; } }
.tlb.tlb-search-select { width: min(100%, 400px); margin-inline: auto; padding: 0; background: none; } .tlb-search-select__box { position: relative; } .tlb .tlb-search-select__box input { padding-inline-end: 56px; background: var(--b-pane, var(--b-card)); -webkit-backdrop-filter: var(--b-lens, none); backdrop-filter: var(--b-lens, none); } .tlb-search-select__box > button { position: absolute; top: 4px; right: 4px; display: grid; place-items: center; width: 48px; height: 48px; color: var(--_soft); } .tlb-search-select__box > button svg { grid-area: 1 / 1; transition: transform var(--b-open) var(--b-soft), opacity var(--b-shut) ease; } .tlb-search-select__box[data-on] > button svg:first-child { transform: rotate(180deg); } .tlb-search-select__box > button svg:last-child, .tlb-search-select__box[data-has]:not([data-on]) > button svg:first-child { opacity: 0; } .tlb-search-select__box[data-has]:not([data-on]) > button svg:last-child { opacity: 1; }
.tlb-search-select__list { max-height: 308px; margin-top: 8px; padding: 8px; border-radius: min(var(--b-round), 24px); background: var(--b-pane, var(--b-card)); box-shadow: var(--b-rim, 0 0 #0000), var(--_lift); overflow: hidden auto; overscroll-behavior: contain; transform-origin: 50% -20px; transition: opacity var(--b-shut) ease, transform var(--b-open) var(--b-sheet), visibility 0s; -webkit-backdrop-filter: var(--b-lens, none); backdrop-filter: var(--b-lens, none); } .tlb-search-select__list[data-shut] { visibility: hidden; --_fade: var(--_leave); opacity: 0; transform: translateY(calc(-8px * var(--b-far, 1))) scale(calc(1 - 0.03 * var(--b-far, 1))); transition: opacity var(--b-shut) ease, transform var(--b-shut) ease, visibility 0s var(--b-shut); } .tlb.tlb-search-select:has([aria-expanded="true"]) { z-index: 30; } .tlb-search-select:not([data-room]) .tlb-search-select__list { position: absolute; top: calc(100% + 8px); inset-inline: 0; margin: 0; } .tlb-search-select:not([data-room])[data-up] .tlb-search-select__list { top: auto; bottom: calc(100% + 8px); transform-origin: calc(100% - 36px) calc(100% + 20px); }
.tlb-search-select__list [role=option] { display: flex; align-items: baseline; justify-content: space-between; gap: 16px; padding: 12px 16px; border-radius: min(var(--b-round), 16px); font-size: 17px; line-height: 1.4; cursor: pointer; transition: background-color 90ms ease; } .tlb-search-select__list [role=option] small { color: var(--_soft); font-size: 16px; text-align: end; } .tlb-search-select__list [data-at] { background: color-mix(in srgb, var(--b-accent) 12%, var(--b-card)); } .tlb-search-select__list [aria-selected=true] > span { color: var(--_ink); font-weight: 600; } .tlb-search-select__list mark { background: none; color: inherit; font-weight: 650; } .tlb-search-select__list > p { padding: 12px 16px; color: var(--_soft); font-size: 17px; } @media (forced-colors: active) { .tlb-search-select__list { border: 1px solid CanvasText; } .tlb-search-select__list [data-at] { outline: 2px solid Highlight; outline-offset: -2px; } }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-search-select:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-search-select:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-search-select:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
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

    const box = root.querySelector("[data-box]"), field = box.querySelector("input"), value = box.querySelector("[data-value]"), list = root.querySelector("[data-list]"), say = root.querySelector("[data-say]"), side = box.querySelector("[data-side]");
    const all = (list.dataset.choices.split("\n").map((l: string) => l.split("|").map((t) => t.trim())) as string[][]).filter((r) => r[0]).slice(0, 200), low = (t: string) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    // On a page it floats over what is below it, or above when there is more room there. In a preview it gets a place of its own.
    root.toggleAttribute("data-room", Boolean((window as any).tlbDemo));
    const aim = () => { const b = root.getBoundingClientRect(), under = innerHeight - b.bottom; root.toggleAttribute("data-up", under < list.offsetHeight + 16 && b.top > under); };
    let at = -1, chosen = "";
    const rows = () => [...list.querySelectorAll("[role=option]")] as any[], isOpen = () => !list.hasAttribute("data-shut");
    const mark = (to: number, move = true) => { const r = rows(); at = r.length ? (to + r.length) % r.length : -1; r.forEach((x, i) => x.toggleAttribute("data-at", i === at)); const x = r[at]; field.setAttribute("aria-activedescendant", x?.id ?? ""); if (x && move) { const a = x.offsetTop - list.offsetTop; if (a < list.scrollTop) list.scrollTop = a - 8; else if (a + x.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = a + x.offsetHeight - list.clientHeight + 8; } };
    const fill = (find = "") => {
      const w = low(find.trim()), fit = all.filter((r) => low(r.join(" ")).includes(w));
      list.replaceChildren(...fit.map(([name = "", about = ""], i) => {
        const x = document.createElement("div"), t = document.createElement("span"), k = w ? low(name).indexOf(w) : -1; x.id = field.id + "-" + i; x.setAttribute("role", "option"); x.setAttribute("aria-selected", String(name === chosen)); x.dataset.name = name;
        if (k >= 0) t.append(name.slice(0, k), Object.assign(document.createElement("mark"), { textContent: name.slice(k, k + w.length) }), name.slice(k + w.length)); else t.textContent = name;
        x.append(t); if (about) x.append(Object.assign(document.createElement("small"), { textContent: about })); return x;
      }));
      if (!fit.length) list.append(Object.assign(document.createElement("p"), { textContent: list.dataset.none }));
      say.textContent = fit.length ? fit.length + (fit.length === 1 ? " result" : " results") : list.dataset.none; mark(w ? 0 : Math.max(0, fit.findIndex((r) => r[0] === chosen)), false);
    };
    const turn = (on: boolean) => { if (on === isOpen()) return; if (on) { fill(field.value === chosen ? "" : field.value); aim(); } list.toggleAttribute("data-shut", !on); box.toggleAttribute("data-on", on); field.setAttribute("aria-expanded", String(on)); if (on) { list.scrollTop = 0; mark(at); } else { field.value = chosen; field.removeAttribute("aria-activedescendant"); } };
    const choose = (name: string) => { chosen = name; value.value = name; field.value = name; box.toggleAttribute("data-has", Boolean(name)); turn(false); root.dispatchEvent(new CustomEvent("chosen", { bubbles: true, detail: { name } })); };
    field.addEventListener("input", () => { if (!isOpen()) { const v = field.value; turn(true); field.value = v; } fill(field.value); }, { signal });
    field.addEventListener("click", () => { turn(true); field.select(); }, { signal });
    field.addEventListener("keydown", (e: any) => {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); if (!isOpen()) turn(true); else mark(at + (e.key === "ArrowDown" ? 1 : -1)); }
      else if (e.key === "Enter" && isOpen()) { e.preventDefault(); const x = rows()[at]; if (x) choose(x.dataset.name); }
      else if (e.key === "Escape" && isOpen()) { e.stopPropagation(); turn(false); }
    }, { signal });
    side.addEventListener("click", () => { if (!isOpen() && chosen) { choose(""); return field.focus(); } turn(!isOpen()); if (isOpen()) field.focus(); }, { signal });
    list.addEventListener("pointermove", (e: any) => { const x = e.target.closest("[role=option]"), i = rows().indexOf(x); if (x && i !== at) mark(i, false); }, { signal });
    list.addEventListener("click", (e: any) => { const x = e.target.closest("[role=option]"); if (x) choose(x.dataset.name); }, { signal });
    addEventListener("pointerdown", (e: any) => { if (isOpen() && !root.contains(e.target)) turn(false); }, { signal });
    field.addEventListener("blur", () => setTimeout(() => { if (!root.contains(document.activeElement) && isOpen() && !root.matches(":active, :has(:active)")) turn(false); }, 120), { signal });
    fill(); if ((window as any).tlbDemo === "open") { const t = setTimeout(() => turn(true), 500); signal.addEventListener("abort", () => clearTimeout(t)); }
}

export type SearchSelectProps = Omit<ComponentProps<"div">, "children" | "label" | "choices" | "hint" | "none" | "field"> & {
  /** Label. */
  label?: string;
  /** Name | description. One per line, up to 200. The description is optional. */
  choices?: string;
  /** Placeholder. */
  hint?: string;
  /** No results message. */
  none?: string;
  /** Field name. */
  field?: string;
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function SearchSelect({
  label = "Assign to",
  choices = "Ana Ruiz | Kitchens\nBen Okafor | Bathrooms\nCleo Martin | Painting\nDev Patel | Electrical\nElla Novak | Garden\nFinn Walsh | Plumbing\nGrace Lim | Tiling\nHugo Berg | Roofing",
  hint = "Search the team",
  none = "Nobody by that name",
  field = "assigned_to",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: SearchSelectProps) {
  const ref = useRef<HTMLDivElement>(null);
  const uid = useId();
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [label, choices, hint, none, field]);
  return (
    <div {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-search-select", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties}>
      <style href="tlb-search-select-d1a7d5ce" precedence="tlb">
        {css}
      </style>
      <div className="tlb__field">
        <label className="tlb__label" htmlFor={`${uid}-i`}>{label}</label>
        <div className="tlb-search-select__box" data-box="">
          <input className="tlb__input" id={`${uid}-i`} type="text" role="combobox" autoComplete="off" spellCheck="false" placeholder={hint} aria-expanded="false" aria-autocomplete="list" aria-controls={`${uid}-l`} />
          <button type="button" tabIndex={-1} aria-label="Open or clear" data-side="">
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <path d="m6 9.500 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path d="m6.500 6.500 11 11M17.500 6.500l-11 11" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <input type="hidden" name={field} data-value="" />
        </div>
      </div>
      <div className="tlb-search-select__list" id={`${uid}-l`} role="listbox" aria-label={label} data-list="" data-shut="" data-choices={choices} data-none={none}></div>
      <p className="tlb__sr" role="status" data-say=""></p>
    </div>
  );
}
