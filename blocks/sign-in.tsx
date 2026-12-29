// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useId, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-sign-in { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-sign-in[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-sign-in[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-sign-in { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-sign-in { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-sign-in[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-sign-in[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-sign-in { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-sign-in[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-sign-in[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-sign-in { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-sign-in { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-sign-in[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-sign-in[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-sign-in, .tlb-sign-in *, .tlb-sign-in *::before, .tlb-sign-in *::after { box-sizing: border-box; }
.tlb-sign-in :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-sign-in :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-sign-in :where(label) { display: inline; } .tlb-sign-in :where(table) { box-shadow: none; }
.tlb-sign-in :where(ul, ol) { list-style: none; }
.tlb-sign-in :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-sign-in :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-sign-in :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-sign-in :where(img, svg, video) { display: block; max-width: 100%; } .tlb-sign-in :where(img, video) { height: auto; }
.tlb-sign-in [hidden] { display: none !important; }
:where(.tlb-sign-in) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-sign-in) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-sign-in) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-sign-in) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-sign-in ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-sign-in .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-sign-in .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-sign-in .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-sign-in .tlb__btn:active { transform: scale(var(--_press)); } .tlb-sign-in .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-sign-in .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-sign-in .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-sign-in :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-sign-in :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-sign-in :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-sign-in :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-sign-in :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-sign-in :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-sign-in) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-sign-in) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-sign-in) .tlb__in { --_side: 14px; } .tlb-sign-in .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-sign-in, .tlb-sign-in *, .tlb-sign-in *::before, .tlb-sign-in *::after, .tlb-sign-in *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-sign-in.tlb-sign-in { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-sign-in :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-sign-in .tlb__btn { border: 1px solid ButtonText; } }
:where(.tlb-sign-in) .tlb__field { display: grid; gap: 8px; } :where(.tlb-sign-in) .tlb__label { font-size: 16px; font-weight: 500; line-height: 1.3; } :where(.tlb-sign-in) .tlb__label small { color: var(--_soft); font-size: inherit; font-weight: 400; }
.tlb-sign-in .tlb__input { width: 100%; min-height: 56px; padding: 12px 16px; border: 0; border-radius: min(var(--b-round), 16px); background: color-mix(in srgb, currentColor 5%, transparent); box-shadow: inset 0 0 0 1px color-mix(in srgb, currentColor 16%, transparent); font-size: 18px; line-height: 1.4; letter-spacing: -0.012em; transition: box-shadow var(--b-tone) ease, background-color var(--b-tone) ease; }
.tlb-sign-in textarea.tlb__input { min-height: 120px; resize: none; field-sizing: content; max-height: 260px; } .tlb-sign-in .tlb__input::placeholder { color: color-mix(in srgb, currentColor 72%, transparent); opacity: 1; }
.tlb-sign-in .tlb__input:focus { outline: none; box-shadow: var(--_typing); }
.tlb-sign-in .tlb__input[aria-invalid="true"] { box-shadow: inset 0 0 0 2px var(--b-bad); } .tlb-sign-in .tlb__error { padding-top: 6px; color: var(--b-bad); font-size: 15px; } @media (forced-colors: active) { .tlb-sign-in .tlb__input { border: 1px solid CanvasText; } }
.tlb-sign-in__two { display: grid; gap: 32px; } .tlb-sign-in__door { aspect-ratio: 16 / 9; border-radius: var(--b-round); overflow: clip; } .tlb-sign-in__door :is(img, span, svg) { display: block; width: 100%; height: 100%; object-fit: cover; transition: transform 1100ms var(--b-soft); } .tlb-sign-in[data-state="in"] .tlb-sign-in__door > * { transform: scale(calc(1 + 0.08 * var(--b-far, 1))); }
.tlb-sign-in__two { padding: clamp(8px, 1cqi, 12px); border-radius: calc(var(--b-round) * 1.2); background: var(--b-pane, var(--b-card)); box-shadow: var(--b-rim, 0 0 #0000), 0 0 0 1px color-mix(in srgb, var(--b-fg) 7%, transparent), 0 1px 2px rgba(10, 20, 28, 0.05), 0 16px 40px -20px rgba(10, 20, 28, 0.24); -webkit-backdrop-filter: var(--b-lens, none); backdrop-filter: var(--b-lens, none); } .tlb-sign-in__card { display: grid; align-content: center; gap: 20px; width: 100%; max-width: 480px; margin-inline: auto; padding: clamp(12px, 2.4cqi, 32px) clamp(8px, 2.4cqi, 32px) clamp(20px, 2.4cqi, 32px); } .tlb-sign-in__card h2 { font-family: var(--b-heading, inherit); font-size: calc(clamp(38px, 4.8cqi, 54px) * var(--b-scale, 1)); font-weight: 600; line-height: 0.98; letter-spacing: -0.04em; } .tlb-sign-in__card h2 + p { margin-top: 12px; color: var(--_soft); font-size: 18px; }
.tlb-sign-in__top { display: flex; justify-content: space-between; gap: 12px; } .tlb-sign-in__card a:not(.tlb__btn) { color: inherit; text-underline-offset: 4px; } .tlb-sign-in__top a { padding-block: 10px; margin-block: -10px; font-size: 15px; }
.tlb-sign-in__pass { position: relative; display: grid; } .tlb .tlb-sign-in__pass .tlb__input { padding-inline-end: 60px; } .tlb .tlb-sign-in__show { position: absolute; right: 0; top: 0; height: 100%; min-width: 48px; padding-right: 16px; font-size: 16px; text-align: end; }
.tlb-sign-in__hint { padding-top: 6px; color: var(--b-warn); font-size: 15px; } .tlb-sign-in__card [role="status"] { font-size: 18px; } .tlb-sign-in__card [role="status"]:empty { display: none; } .tlb-sign-in__card[data-state="busy"] .tlb__btn span { animation: tlb-sign-in-busy 1000ms ease-in-out infinite alternate; } @keyframes tlb-sign-in-busy { to { opacity: 0.35; } }
.tlb-sign-in__join { color: var(--_soft); font-size: 17px; }
@container (min-width: 760px) { .tlb-sign-in__two { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(8px, 1cqi, 12px); align-items: stretch; } .tlb-sign-in__door { order: 2; aspect-ratio: auto; min-height: 580px; } }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-sign-in:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-sign-in:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-sign-in:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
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
    const form = root.querySelector("form");
    const { email, password } = form.elements;
    const show = root.querySelector(".tlb-sign-in__show");
    const caps = root.querySelector(".tlb-sign-in__hint");
    const say = root.querySelector("[data-say]");
    const parts = () => [...form.children, ...form.querySelectorAll(".tlb__error[id], .tlb-sign-in__hint")];
    const wrong = (x: any) => {
      const bad = x === email ? !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x.value.trim()) : !x.value;
      x.setAttribute("aria-invalid", String(bad));
      root.querySelector("#" + CSS.escape(x.getAttribute("aria-describedby").split(" ")[0])).hidden = !bad;
      return bad;
    };
    [email, password].forEach((x: any) => x.addEventListener("input", () => { if (x.getAttribute("aria-invalid") === "true") flow(form, () => wrong(x), parts); }, { signal }));
    show.addEventListener("click", () => {
      const seen = password.type === "password";
      password.type = seen ? "text" : "password";
      swap(show, () => { show.textContent = seen ? "Hide" : "Show"; });
      show.setAttribute("aria-label", seen ? "Hide password" : "Show password");
      show.setAttribute("aria-pressed", String(seen));
    }, { signal });
    ["keydown", "keyup"].forEach((k) => password.addEventListener(k, (e: any) => { const off = !e.getModifierState?.("CapsLock"); if (caps.hidden !== off) flow(form, () => { caps.hidden = off; }, parts); }, { signal }));
    // Your own code can answer: root.dispatchEvent(new CustomEvent("signin:no", { detail: "Wrong password" })) or "signin:yes".
    const settle = (state: string, words = "") => { form.dataset.state = state; root.dataset.state = state; if (say.textContent !== words) flow(form, () => { say.className = state === "no" ? "tlb__error" : ""; say.textContent = words; }, parts); };
    root.addEventListener("signin:no", (e: any) => { settle("no", e.detail || "Incorrect email or password."); password.focus(); }, { signal });
    root.addEventListener("signin:yes", () => settle("in", "You’re logged in."), { signal });
    form.addEventListener("submit", (e: any) => {
      delete form.dataset.state;
      delete root.dataset.state;
      let bad: any[] = [];
      flow(form, () => { bad = [email, password].filter(wrong); }, parts);
      if (bad.length) { e.preventDefault(); void form.offsetWidth; form.dataset.state = "no"; root.dataset.state = "no"; return bad[0].focus(); }
      const demo = (window as any).tlbDemo;
      if (form.getAttribute("action") && !demo) return settle("busy");
      e.preventDefault();
      settle("busy");
      if (demo) return void setTimeout(() => settle("in", "You’re logged in."), 900);
      root.dispatchEvent(new CustomEvent("signin", { bubbles: true, detail: { email: email.value.trim(), password: password.value } }));
    }, { signal });
}

export type SignInProps = Omit<ComponentProps<"section">, "children" | "photo" | "heading" | "text" | "button" | "action" | "forgot" | "forgotLink" | "join" | "joinButton" | "joinLink"> & {
  /** Picture. Portrait works best. Leave empty to hide it. */
  photo?: string;
  /** Heading. */
  heading?: string;
  /** Subheading. */
  text?: string;
  /** Button. */
  button?: string;
  /** Send to. The address of your own sign-in, such as /login. Leave empty to handle the signin event in your code. */
  action?: string;
  /** Forgotten password link. Leave empty to hide it. */
  forgot?: string;
  /** Forgotten password address. */
  forgotLink?: string;
  /** Sign-up text. Leave empty to hide it. */
  join?: string;
  /** Sign-up link text. */
  joinButton?: string;
  /** Sign-up link. */
  joinLink?: string;
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function SignIn({
  photo = "",
  heading = "Welcome back",
  text = "Log in to see today’s jobs.",
  button = "Log in",
  action = "",
  forgot = "Forgot password?",
  forgotLink = "#",
  join = "Don’t have an account?",
  joinButton = "Sign up",
  joinLink = "#",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: SignInProps) {
  const ref = useRef<HTMLElement>(null);
  const uid = useId();
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [photo, heading, text, button, action, forgot, forgotLink, join, joinButton, joinLink]);
  return (
    <section {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-sign-in", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties}>
      <style href="tlb-sign-in-e4c92e6e" precedence="tlb">
        {css}
      </style>
      <div className="tlb__in">
        <div className="tlb-sign-in__two">
          <div className="tlb-sign-in__door" aria-hidden="true">
            {photo ? (
              <img src={safe(photo)} alt="" />
            ) : null}
            {!photo ? (
              <span>
                <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                  <linearGradient id={`${uid}-r-w`} x2="0" y2="1">
                    <stop stopColor="color-mix(in srgb, var(--b-accent) 26%, var(--b-card))" />
                    <stop offset="1" stopColor="color-mix(in srgb, var(--b-accent) 40%, var(--b-card))" />
                  </linearGradient>
                  <filter id={`${uid}-r-s`}>
                    <feGaussianBlur stdDeviation="6"></feGaussianBlur>
                  </filter>
                  <path fill={`url(#${uid}-r-w)`} d="M0 0h600v600H0z" />
                  <path transform="translate(210 -40) matrix(1 .3 -.2 1 0 0)" fill="#ffffff" opacity=".3" filter={`url(#${uid}-r-s)`} d="M0 0h146v166h-146zM158 0h146v166h-146zM0 178h146v166h-146zM158 178h146v166h-146zM0 356h146v166h-146zM158 356h146v166h-146z" />
                </svg>
              </span>
            ) : null}
          </div>
          <form className="tlb-sign-in__card" action={safe(action)} method="post" noValidate>
            <div>
              <h2>{heading}</h2>
              {text ? (
                <p>{text}</p>
              ) : null}
            </div>
            <div className="tlb__field">
              <label className="tlb__label" htmlFor={`${uid}-email`}>Email</label>
              <input className="tlb__input" id={`${uid}-email`} name="email" type="email" autoComplete="username" required aria-describedby={`${uid}-e1`} />
              <span className="tlb__error" id={`${uid}-e1`} hidden>Enter your email.</span>
            </div>
            <div className="tlb__field">
              <div className="tlb-sign-in__top">
                <label className="tlb__label" htmlFor={`${uid}-pass`}>Password</label>
                {forgot ? (
                  <a href={safe(forgotLink)}>{forgot}</a>
                ) : null}
              </div>
              <div className="tlb-sign-in__pass">
                <input className="tlb__input" id={`${uid}-pass`} name="password" type="password" autoComplete="current-password" required aria-describedby={`${uid}-e2 ${uid}-caps`} />
                <button type="button" className="tlb-sign-in__show" aria-pressed="false" aria-label="Show password">Show</button>
              </div>
              <span className="tlb-sign-in__hint" id={`${uid}-caps`} hidden>Caps lock is on.</span>
              <span className="tlb__error" id={`${uid}-e2`} hidden>Enter your password.</span>
            </div>
            <button className="tlb__btn" type="submit">
              <span>{button}</span>
            </button>
            <p data-say="" role="status"></p>
            {join ? (
              <p className="tlb-sign-in__join">{join} <a href={safe(joinLink)}>{joinButton}</a></p>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}
