// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useId, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-text-field { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-text-field[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-text-field[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-text-field { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-text-field { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-text-field[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-text-field[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-text-field { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-text-field[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-text-field[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-text-field { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-text-field { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-text-field[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-text-field[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-text-field, .tlb-text-field *, .tlb-text-field *::before, .tlb-text-field *::after { box-sizing: border-box; }
.tlb-text-field :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-text-field :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-text-field :where(label) { display: inline; } .tlb-text-field :where(table) { box-shadow: none; }
.tlb-text-field :where(ul, ol) { list-style: none; }
.tlb-text-field :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-text-field :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-text-field :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-text-field :where(img, svg, video) { display: block; max-width: 100%; } .tlb-text-field :where(img, video) { height: auto; }
.tlb-text-field [hidden] { display: none !important; }
:where(.tlb-text-field) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-text-field) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-text-field) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-text-field) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-text-field ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-text-field .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-text-field .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-text-field .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-text-field .tlb__btn:active { transform: scale(var(--_press)); } .tlb-text-field .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-text-field .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-text-field .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-text-field :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-text-field :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-text-field :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-text-field :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-text-field :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-text-field :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-text-field) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-text-field) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-text-field) .tlb__in { --_side: 14px; } .tlb-text-field .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-text-field, .tlb-text-field *, .tlb-text-field *::before, .tlb-text-field *::after, .tlb-text-field *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-text-field.tlb-text-field { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-text-field :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-text-field .tlb__btn { border: 1px solid ButtonText; } }
.tlb.tlb-text-field { max-width: 420px; margin-inline: auto; padding: 0; background: none; } .tlb-text-field__box { position: relative; border-radius: min(var(--b-round), 18px); background-color: color-mix(in srgb, var(--b-fg) 9%, transparent); transition: background-color var(--b-tone) ease; } .tlb-text-field__box:has(input:focus) { background-color: color-mix(in srgb, var(--b-accent) 16%, var(--b-under, var(--b-bg))); } .tlb-text-field__box:has([aria-invalid="true"]) { background-color: color-mix(in srgb, var(--b-bad) 14%, var(--b-under, var(--b-bg))); }
.tlb .tlb-text-field__box input { width: 100%; height: 64px; padding: 24px 52px 6px 20px; border: 0; border-radius: inherit; background: none; color: inherit; font-size: 18px; line-height: 1.4; letter-spacing: -0.012em; } .tlb .tlb-text-field__box input:focus-visible { outline: none; box-shadow: none; } .tlb .tlb-text-field__box input::placeholder { opacity: 0; } .tlb .tlb-text-field__box input:-webkit-autofill { -webkit-text-fill-color: var(--b-fg); box-shadow: inset 0 0 0 64px color-mix(in srgb, var(--b-accent) 12%, var(--b-bg)); }
.tlb-text-field__box label { position: absolute; left: 20px; right: 52px; top: 20px; overflow: hidden; color: color-mix(in srgb, var(--b-fg) 76%, var(--b-bg)); font-size: 18px; line-height: 24px; letter-spacing: -0.012em; white-space: nowrap; text-overflow: ellipsis; pointer-events: none; transform-origin: 0 0; transition: transform var(--b-shut) var(--b-soft), color var(--b-tone) ease; } .tlb-text-field__box:has(input:is(:focus, :not(:placeholder-shown), :-webkit-autofill)) label { transform: translateY(-11px) scale(0.78); } .tlb-text-field__box:has([aria-invalid="true"]) label { color: color-mix(in srgb, var(--b-bad) 76%, var(--b-fg)); }
.tlb .tlb-text-field__box button { position: absolute; right: 8px; top: 10px; display: grid; place-items: center; width: 44px; height: 44px; border-radius: 99px; background-color: transparent; color: var(--_soft); opacity: 0; visibility: hidden; --_fade: var(--_leave); } .tlb .tlb-text-field__box button { transition: scale 240ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease, opacity var(--b-tone) ease; } .tlb .tlb-text-field__box button:active:not(:disabled) { scale: var(--_small); transition-duration: 120ms, var(--b-tone), var(--b-tone), var(--b-tone), var(--b-tone); } .tlb .tlb-text-field__box button:focus-visible { outline: none; box-shadow: var(--_reach); } @media (forced-colors: active) { .tlb .tlb-text-field__box button:focus-visible { outline: 2px solid Highlight; outline-offset: 2px; } } .tlb .tlb-text-field__box:has(input:focus:not(:placeholder-shown)) button, .tlb .tlb-text-field__box button:is(:active, :focus-visible) { opacity: 1; visibility: visible; } @media (hover: hover) and (pointer: fine) { .tlb .tlb-text-field__box button:hover { color: var(--b-fg); } }
.tlb-text-field__good { position: absolute; right: 19px; top: 21px; color: var(--_ok); pointer-events: none; } .tlb .tlb-text-field__good [data-tick] { stroke-dasharray: 1; stroke-dashoffset: 1; opacity: 0; transition: stroke-dashoffset var(--b-shut) ease, opacity 100ms ease; } .tlb .tlb-text-field__box[data-good]:not(:has(input:focus)) [data-tick] { stroke-dashoffset: 0; opacity: 1; transition: stroke-dashoffset var(--b-open) var(--b-soft) 60ms, opacity 60ms ease; }
.tlb-text-field__help { padding: 8px 20px 0; color: var(--_soft); font-size: 16px; line-height: 1.4; } .tlb-text-field__wrong { display: grid; grid-template-rows: 0fr; transition: grid-template-rows var(--b-open) var(--b-move); } .tlb-text-field__wrong > span { min-height: 0; overflow: clip; visibility: hidden; --_fade: var(--_leave); opacity: 0; transition: opacity var(--b-tone) ease, visibility 0s var(--b-open); } .tlb-text-field__wrong > span::before { content: ""; display: block; height: 8px; } .tlb-text-field__wrong[data-on] { grid-template-rows: 1fr; transition-timing-function: var(--b-soft); } .tlb-text-field__wrong[data-on] > span { visibility: visible; opacity: 1; transition: opacity var(--b-open) ease 80ms, visibility 0s; } .tlb-text-field__wrong > span { padding-inline: 20px; color: color-mix(in srgb, var(--b-bad) 82%, var(--b-fg)); font-size: 16px; line-height: 1.4; } @media (prefers-reduced-motion: reduce) { .tlb-text-field__box label { transform: translateY(-11px) scale(0.78); } } @media (forced-colors: active) { .tlb-text-field__box { border: 1px solid ButtonText; } }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-text-field:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-text-field:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-text-field:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
.tlb-text-field:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) .tlb-text-field__box label {  transform: translateY(-11px) scale(0.78); }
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
    const tell = (name: string, detail: object) => root.dispatchEvent(new CustomEvent(name, { bubbles: true, detail }));
    const box = root.querySelector("[data-box]"), input = box.querySelector("input"), wrong = root.querySelector("[data-wrong]"), say = root.querySelector("[data-say]"), kind = box.dataset.kind.trim().toLowerCase();
    const how = ({ email: ["email", "email", /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/], phone: ["tel", "tel", /^\+?[\d\s().-]{8,18}$/], web: ["url", "url", /^(https?:\/\/)?[^\s.]+(\.[^\s.]+)+$/] } as Record<string, [string, string, RegExp]>)[kind];
    if (how) { input.type = how[0]; input.inputMode = how[0]; input.autocomplete = how[1]; input.spellcheck = false; input.autocapitalize = "off"; }
    const fits = () => !how || how[2].test(input.value.trim());
    // It waits until somebody has finished. Once something is wrong it says so as soon as that is put right.
    const judge = (done: boolean) => {
      const empty = !input.value.trim(), ok = fits(), bad = !empty && !ok && (done || input.getAttribute("aria-invalid") === "true");
      input.setAttribute("aria-invalid", String(bad)); wrong.toggleAttribute("data-on", bad && Boolean(wrong.dataset.words)); if (bad) say.textContent = wrong.dataset.words;
      box.toggleAttribute("data-good", !empty && ok && Boolean(how));
    };
    input.addEventListener("input", () => { judge(false); tell("changed", { text: input.value, right: fits() }); }, { signal });
    input.addEventListener("change", () => judge(true), { signal });
    wrong.addEventListener("transitionend", () => { if (!wrong.hasAttribute("data-on")) say.textContent = ""; }, { signal });
    root.querySelector("[data-clear]").addEventListener("pointerdown", (e: any) => e.preventDefault(), { signal });
    root.querySelector("[data-clear]").addEventListener("click", () => { input.value = ""; input.dispatchEvent(new Event("input", { bubbles: true })); input.focus(); }, { signal });
}

export type TextFieldProps = Omit<ComponentProps<"div">, "children" | "label" | "help" | "kind" | "wrong"> & {
  /** Label. */
  label?: string;
  /** Help under it. Leave empty to hide it. */
  help?: string;
  /** What it is. email, phone, web or text. */
  kind?: string;
  /** If it’s wrong. Leave empty to hide it. */
  wrong?: string;
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function TextField({
  label = "Email address",
  help = "We’ll send the quote here.",
  kind = "email",
  wrong = "Check the email address. It should look like name@example.com.",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: TextFieldProps) {
  const ref = useRef<HTMLDivElement>(null);
  const uid = useId();
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [label, help, kind, wrong]);
  return (
    <div {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-text-field", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties}>
      <style href="tlb-text-field-09d039b1" precedence="tlb">
        {css}
      </style>
      <div className="tlb-text-field__box" data-box="" data-kind={kind}>
        <input id={`${uid}-t`} name={label} type="text" placeholder=" " aria-describedby={`${uid}-h ${uid}-w`} />
        <label htmlFor={`${uid}-t`}>{label}</label>
        <button type="button" aria-label="Clear" tabIndex={-1} data-clear="">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d="m7.500 7.500 9 9M16.500 7.500l-9 9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <span className="tlb-text-field__good" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path data-tick="" pathLength="1" d="m5.500 12.500 4.200 4.200L18.500 7.500" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
      <div className="tlb-text-field__wrong" data-wrong="" data-words={wrong}>
        <span id={`${uid}-w`} role="alert" data-say=""></span>
      </div>
      {help ? (
        <p className="tlb-text-field__help" id={`${uid}-h`}>{help}</p>
      ) : null}
    </div>
  );
}
