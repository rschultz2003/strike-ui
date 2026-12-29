// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useId, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-option-picker { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-option-picker[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-option-picker[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-option-picker { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-option-picker { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-option-picker[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-option-picker[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-option-picker { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-option-picker[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-option-picker[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-option-picker { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-option-picker { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-option-picker[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-option-picker[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-option-picker, .tlb-option-picker *, .tlb-option-picker *::before, .tlb-option-picker *::after { box-sizing: border-box; }
.tlb-option-picker :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-option-picker :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-option-picker :where(label) { display: inline; } .tlb-option-picker :where(table) { box-shadow: none; }
.tlb-option-picker :where(ul, ol) { list-style: none; }
.tlb-option-picker :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-option-picker :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-option-picker :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-option-picker :where(img, svg, video) { display: block; max-width: 100%; } .tlb-option-picker :where(img, video) { height: auto; }
.tlb-option-picker [hidden] { display: none !important; }
:where(.tlb-option-picker) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-option-picker) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-option-picker) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-option-picker) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-option-picker ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-option-picker .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-option-picker .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-option-picker .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-option-picker .tlb__btn:active { transform: scale(var(--_press)); } .tlb-option-picker .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-option-picker .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-option-picker .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-option-picker :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-option-picker :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-option-picker :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-option-picker :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-option-picker :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-option-picker :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-option-picker) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-option-picker) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-option-picker) .tlb__in { --_side: 14px; } .tlb-option-picker .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-option-picker, .tlb-option-picker *, .tlb-option-picker *::before, .tlb-option-picker *::after, .tlb-option-picker *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-option-picker.tlb-option-picker { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-option-picker :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-option-picker .tlb__btn { border: 1px solid ButtonText; } }
.tlb.tlb-option-picker { max-width: 440px; margin-inline: auto; padding: clamp(20px, 3vw, 32px); border-radius: var(--b-round); background: var(--b-pane, var(--b-card)); box-shadow: var(--b-rim, 0 0 #0000), 0 0 0 1px color-mix(in srgb, var(--b-fg) 7%, transparent), 0 1px 2px rgba(10, 20, 28, 0.05), 0 16px 40px -20px rgba(10, 20, 28, 0.24); -webkit-backdrop-filter: var(--b-lens, none); backdrop-filter: var(--b-lens, none); }
.tlb-option-picker__card { display: grid; gap: 24px; } .tlb-option-picker__card legend { display: flex; gap: 8px; margin-bottom: 12px; font-size: 17px; } .tlb-option-picker__card legend b { font-weight: 600; } .tlb-option-picker__card legend span { color: var(--_soft); } .tlb-option-picker__set { display: flex; flex-wrap: wrap; gap: 8px; }
.tlb-option-picker__set label { position: relative; display: grid; place-items: center; cursor: pointer; transition: background-color var(--b-tone) ease, color var(--b-tone) ease, transform 140ms var(--b-soft); } .tlb-option-picker__set label::before, .tlb-option-picker__set label::after { pointer-events: none; } .tlb-option-picker__set label:active { transform: scale(var(--_press)); } .tlb-option-picker__set input { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: pointer; } .tlb-option-picker__set label:has(:focus-visible) { outline: none; box-shadow: var(--_reach) !important; }
.tlb-option-picker__dots label { position: relative; flex: none; display: block; width: 48px; height: 48px; border-radius: 99px; cursor: pointer; } .tlb-option-picker__dots label::before { content: ""; position: absolute; inset: 6px; width: auto; height: auto; border-radius: 99px; background: var(--c); box-shadow: inset 0 0 0 1px rgba(10, 20, 28, 0.14), inset 0 1px 1px rgba(255, 255, 255, 0.3); transform: scale(0.92); transition: transform var(--b-open) var(--b-soft); } .tlb-option-picker__dots label:has(:checked)::before { transform: scale(1.2); } .tlb-option-picker__dots label:has(:focus-visible):has(:focus-visible) { box-shadow: none !important; } .tlb-option-picker__dots label:has(:focus-visible)::before { transform: scale(1.36); box-shadow: inset 0 0 0 99px color-mix(in srgb, #ffffff 28%, transparent); }
.tlb-option-picker__sizes label { flex: 1; min-width: 56px; min-height: 52px; border-radius: min(var(--b-round), 14px); background: color-mix(in srgb, var(--b-fg) 5%, var(--b-card)); font-size: 17px; font-weight: 550; } .tlb-option-picker__sizes label:has(:checked) { background: var(--b-accent); color: var(--b-on); box-shadow: var(--b-gleam, none); } .tlb-option-picker__sizes label[data-gone]:not(:has(:checked)) { color: var(--_soft); } .tlb-option-picker__sizes label::after { content: ""; position: absolute; left: 50%; top: 50%; width: 32px; height: 1.500px; background: currentColor; transform: translate(-50%, -50%) rotate(-24deg) scaleX(0); transition: transform var(--b-open) var(--b-soft); } .tlb-option-picker__sizes label[data-gone]::after { transform: translate(-50%, -50%) rotate(-24deg); } @media (forced-colors: active) { .tlb-option-picker__set label:has(:checked) { outline: 3px solid Highlight; } }
.tlb-option-picker__card .tlb__btn { width: 100%; min-height: 56px; font-size: 17px; } .tlb-option-picker__card .tlb__btn[aria-disabled] { opacity: 0.45; pointer-events: none; }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-option-picker:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-option-picker:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-option-picker:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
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
    const set = root.querySelector("[data-set]").dataset, go = root.querySelector("[data-go]"), gone = set.gone.split(",").map((t: string) => t.trim().toLowerCase().replace(/\s+/g, " ")).filter(Boolean);
    const colours = set.colours.split("\n").map((l: string) => l.split(":").map((t) => t.trim())).filter((c: string[]) => c[0]) as string[][], sizes = set.sizes.split(",").map((t: string) => t.trim()).filter(Boolean) as string[];
    const out = (c: string, s: string) => gone.includes([c, s].filter(Boolean).join(" ").toLowerCase());
    let colour = colours[0]?.[0] ?? "", size = sizes.find((s) => !out(colour, s)) ?? sizes[0] ?? "";
    const fill = (name: string, list: string[], on: string, paint?: (l: any, i: number) => void) => root.querySelector("div[data-" + name + "]:not([data-set])")?.replaceChildren(...list.map((words, i) => { const l = document.createElement("label"), r = Object.assign(document.createElement("input"), { type: "radio", name: set.id + "-" + name, value: words, checked: words === on }); l.append(r); if (paint) { paint(l, i); r.setAttribute("aria-label", words); } else l.append(words); return l; }));
    const say = (first = false) => {
      const write = (x: any, words: string) => { if (x.goal === words) return; x.goal = words; if (first) x.textContent = words; else swap(x, () => { x.textContent = words; }); };
      root.querySelectorAll("[data-named]").forEach((x: any) => { const words = x.dataset.named === "size" ? size : colour; write(x, words); });
      root.querySelectorAll(".tlb-option-picker__sizes label").forEach((l: any) => { const no = out(colour, l.textContent); l.toggleAttribute("data-gone", no); l.firstElementChild.setAttribute("aria-label", l.textContent + (no ? ", " + set.out : "")); });
      const no = out(colour, size), words = no ? set.out : set.button;
      write(go, words);
      if (no) { go.setAttribute("aria-disabled", "true"); go.tabIndex = -1; } else { go.removeAttribute("aria-disabled"); go.removeAttribute("tabindex"); }
      const [path = "", hash] = set.link.split("#"), add = [colour && "colour=" + encodeURIComponent(colour), size && "size=" + encodeURIComponent(size)].filter(Boolean).join("&");
      if (path || !hash) go.href = path + (path.includes("?") ? "&" : "?") + add + (hash ? "#" + hash : "");
      if (!first) root.dispatchEvent(new CustomEvent("chosen", { bubbles: true, detail: { colour, size, soldOut: no } }));
    };
    fill("colours", colours.map((c) => c[0]!), colour, (l, i) => l.style.setProperty("--c", colours[i]![1] || "#8a8f94"));
    fill("sizes", sizes, size);
    root.addEventListener("change", (e: any) => { if (e.target.name.endsWith("colours")) colour = e.target.value; else size = e.target.value; say(); }, { signal });
    say(true);
}

export type OptionPickerProps = Omit<ComponentProps<"section">, "children" | "colour" | "colours" | "size" | "sizes" | "gone" | "button" | "out" | "link"> & {
  /** First option name. */
  colour?: string;
  /** Colours. A name, a colon and its colour. One per line. Leave empty to hide it. */
  colours?: string;
  /** Second option name. */
  size?: string;
  /** Sizes. Separated by commas. Leave empty to hide it. */
  sizes?: string;
  /** Sold out. The colour and the size, such as Clay XL. Leave empty to hide it. */
  gone?: string;
  /** Button. */
  button?: string;
  /** Sold out text. */
  out?: string;
  /** Send to. */
  link?: string;
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function OptionPicker({
  colour = "Colour",
  colours = "Moss: #4f6b52\nClay: #b5573c\nSand: #d9c7a5\nInk: #20262e",
  size = "Size",
  sizes = "XS, S, M, L, XL",
  gone = "Clay XL, Clay L, Ink XS",
  button = "Add to cart",
  out = "Sold out",
  link = "#",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: OptionPickerProps) {
  const ref = useRef<HTMLElement>(null);
  const uid = useId();
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [colour, colours, size, sizes, gone, button, out, link]);
  return (
    <section {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-option-picker", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties}>
      <style href="tlb-option-picker-a6871c4b" precedence="tlb">
        {css}
      </style>
      <div className="tlb-option-picker__card" data-set="" data-colours={colours} data-sizes={sizes} data-gone={gone} data-button={button} data-out={out} data-link={safe(link)} data-id={uid}>
        {colours ? (
          <fieldset>
            <legend>
              <b>{colour}</b>
              <span data-named="colour"></span>
            </legend>
            <div className="tlb-option-picker__set tlb-option-picker__dots" data-colours=""></div>
          </fieldset>
        ) : null}
        {sizes ? (
          <fieldset>
            <legend>
              <b>{size}</b>
              <span data-named="size"></span>
            </legend>
            <div className="tlb-option-picker__set tlb-option-picker__sizes" data-sizes=""></div>
          </fieldset>
        ) : null}
        <a className="tlb__btn" href={safe(link)} data-go="">{button}</a>
      </div>
    </section>
  );
}
