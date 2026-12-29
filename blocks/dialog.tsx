// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useId, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-dialog { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-dialog[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-dialog[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-dialog { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-dialog { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-dialog[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-dialog[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-dialog { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-dialog[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-dialog[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-dialog { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-dialog { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-dialog[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-dialog[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-dialog, .tlb-dialog *, .tlb-dialog *::before, .tlb-dialog *::after { box-sizing: border-box; }
.tlb-dialog :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-dialog :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-dialog :where(label) { display: inline; } .tlb-dialog :where(table) { box-shadow: none; }
.tlb-dialog :where(ul, ol) { list-style: none; }
.tlb-dialog :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-dialog :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-dialog :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-dialog :where(img, svg, video) { display: block; max-width: 100%; } .tlb-dialog :where(img, video) { height: auto; }
.tlb-dialog [hidden] { display: none !important; }
:where(.tlb-dialog) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-dialog) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-dialog) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-dialog) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-dialog ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-dialog .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-dialog .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-dialog .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-dialog .tlb__btn:active { transform: scale(var(--_press)); } .tlb-dialog .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-dialog .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-dialog .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-dialog :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-dialog :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-dialog :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-dialog :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-dialog :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-dialog :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-dialog) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-dialog) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-dialog) .tlb__in { --_side: 14px; } .tlb-dialog .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-dialog, .tlb-dialog *, .tlb-dialog *::before, .tlb-dialog *::after, .tlb-dialog *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-dialog.tlb-dialog { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-dialog :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-dialog .tlb__btn { border: 1px solid ButtonText; } }
.tlb.tlb-dialog { container-type: normal; display: grid; justify-items: center; padding: 0; background: none; } .tlb :is(.tlb-dialog__ask, .tlb-dialog__foot button) { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 52px; padding: 0 28px; border-radius: var(--b-pill); background-color: var(--b-accent); color: var(--b-on); font-size: 17px; font-weight: 550; line-height: 1.2; letter-spacing: -0.012em; text-align: center; text-decoration: none; cursor: pointer; -webkit-user-select: none; user-select: none; } .tlb :is(.tlb-dialog__ask, .tlb-dialog__foot button)[data-quiet] { background-color: color-mix(in srgb, var(--b-fg) 9%, transparent); color: var(--b-fg); } .tlb :is(.tlb-dialog__ask, .tlb-dialog__foot button):disabled { cursor: default; opacity: 0.5; }
@media (hover: hover) and (pointer: fine) { .tlb :is(.tlb-dialog__ask, .tlb-dialog__foot button):hover:not(:disabled) { background-color: color-mix(in srgb, var(--b-accent) 88%, var(--b-on)); } .tlb :is(.tlb-dialog__ask, .tlb-dialog__foot button)[data-quiet]:hover:not(:disabled) { background-color: color-mix(in srgb, var(--b-fg) 14%, transparent); } }
.tlb :is(.tlb-dialog__ask, .tlb-dialog__foot button) { transition: scale 240ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease, opacity var(--b-tone) ease; } .tlb :is(.tlb-dialog__ask, .tlb-dialog__foot button):active:not(:disabled) { scale: var(--_press); transition-duration: 120ms, var(--b-tone), var(--b-tone), var(--b-tone), var(--b-tone); } .tlb :is(.tlb-dialog__ask, .tlb-dialog__foot button):focus-visible { outline: none; box-shadow: var(--_reach); } @media (forced-colors: active) { .tlb :is(.tlb-dialog__ask, .tlb-dialog__foot button):focus-visible { outline: 2px solid Highlight; outline-offset: 2px; } }
.tlb-dialog dialog { position: fixed; inset: 0; width: min(440px, calc(100vw - 32px)); height: fit-content; max-width: none; max-height: calc(100dvh - 32px); margin: auto; padding: 0; border: 0; border-radius: min(var(--b-round), 30px); background: var(--b-pane, var(--b-card)); color: var(--b-fg); overflow: hidden auto; overscroll-behavior: contain; -webkit-backdrop-filter: var(--b-lens, none); backdrop-filter: var(--b-lens, none); box-shadow: var(--b-rim, none); } .tlb-dialog dialog::backdrop { background: rgba(8, 16, 24, 0.46); opacity: 0; transition: opacity var(--b-out, 260ms) ease; } .tlb-dialog dialog[data-on]::backdrop { opacity: 1; transition-duration: var(--b-open, 300ms); }
.tlb-dialog__in { position: relative; padding: 28px 28px 24px; } .tlb-dialog__in h2 { padding-inline-end: 36px; font-family: var(--b-heading, inherit); font-size: calc(26px * var(--b-scale, 1)); font-weight: 600; line-height: 1.15; letter-spacing: -0.03em; text-wrap: balance; } .tlb .tlb-dialog__in h2:focus { outline: none; } .tlb-dialog__in p { margin-top: 10px; color: var(--_soft); font-size: 18px; line-height: 1.5; } .tlb-dialog__foot { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 24px; } .tlb .tlb-dialog__foot button { flex: 1 1 140px; padding-inline: 16px; }
.tlb .tlb-dialog__in > [data-close] { position: absolute; right: 14px; top: 16px; display: grid; place-items: center; width: 48px; height: 48px; border-radius: 99px; background-color: transparent; } .tlb .tlb-dialog__in > [data-close] { transition: scale 240ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease, opacity var(--b-tone) ease; } .tlb .tlb-dialog__in > [data-close]:active:not(:disabled) { scale: var(--_small); transition-duration: 120ms, var(--b-tone), var(--b-tone), var(--b-tone), var(--b-tone); } .tlb .tlb-dialog__in > [data-close]:focus-visible { outline: none; box-shadow: var(--_reach); } @media (forced-colors: active) { .tlb .tlb-dialog__in > [data-close]:focus-visible { outline: 2px solid Highlight; outline-offset: 2px; } } @media (hover: hover) and (pointer: fine) { .tlb .tlb-dialog__in > [data-close]:hover { background-color: color-mix(in srgb, var(--b-fg) 7%, var(--b-card)); } }
/* The button's own face, over the dialog while it grows. */ .tlb-dialog__face { position: absolute; z-index: 2; inset: 0; display: grid; place-items: center; background: var(--b-accent); color: var(--b-on); font-size: 17px; font-weight: 550; letter-spacing: -0.012em; opacity: 0; pointer-events: none; box-shadow: var(--b-gleam, none); } @media (forced-colors: active) { .tlb-dialog dialog { border: 1px solid CanvasText; } }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-dialog:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-dialog:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-dialog:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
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
    const tell = (name: string, detail: object) => root.dispatchEvent(new CustomEvent(name, { bubbles: true, detail }));
    const spring = (put: (at: number) => void, stiff = 240, calm = 31) => {
      let at = 0, v = 0, frame = 0;
      const stop = () => { cancelAnimationFrame(frame); frame = 0; }, set = (n: number) => { stop(); at = n; v = 0; put(n); };
      const go = (to: number, speed = v, then = () => {}) => {
        stop(); v = speed; let last = performance.now();
        const pace = slow(1);
        const step = (now: number) => {
          let left = Math.min(32, now - last) / 1000 / pace; last = now;
          for (; left > 0; left -= 0.004) { v += ((to - at) * stiff - v * calm) * 0.004; at += v * 0.004; }
          if (Math.abs(to - at) < 0.0015 && Math.abs(v) < 0.03) { set(to); return then(); }
          put(at); frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
      };
      signal.addEventListener("abort", stop);
      return { go, set, stop, at: () => at };
    };
    const ask = root.querySelector("[data-ask]"), box = root.querySelector("dialog"), inside = root.querySelector("[data-in]"), face = root.querySelector("[data-face]");
    // One number, 0 is the button and 1 is the dialog, on a spring. So it can turn round half way.
    let on = false, a = { x: 0, y: 0, w: 0, h: 0 }, w = 0, h = 0, round = 0;
    const one = (n: number) => Math.max(0, Math.min(1, n)), mix = (from: number, to: number, n: number) => from + (to - from) * n;
    const measure = () => { const b = ask.getBoundingClientRect(); a = { x: b.left + b.width / 2 - innerWidth / 2, y: b.top + b.height / 2 - innerHeight / 2, w: b.width, h: b.height }; w = box.offsetWidth; h = box.offsetHeight; round = parseFloat(getComputedStyle(box).borderTopLeftRadius) || 0; };
    const put = (n: number) => {
      const less = !far(1);
      box.style.clipPath = less || n === 1 ? "none" : "inset(" + Math.max(0, mix((h - a.h) / 2, 0, n)) + "px " + Math.max(0, mix((w - a.w) / 2, 0, n)) + "px round " + Math.max(0, mix(a.h / 2, round, n)) + "px)";
      box.style.transform = less || n === 1 ? "none" : "translate(" + mix(a.x, 0, n) + "px, " + mix(a.y, 0, n) + "px)";
      box.style.opacity = String(less ? one(n) : one(n * 12)); face.style.opacity = String(less ? 0 : one(1 - n * 2.4)); inside.style.opacity = String(less ? 1 : one((n - 0.5) / 0.4)); ask.style.opacity = String(less ? 1 : one(1 - n * 6));
    };
    const run = spring(put, 180, 26);
    const open = () => { if (on) return; on = true; if (!box.open) { box.style.opacity = "0"; ask.style.transition = "none"; box.showModal(); measure(); run.set(0); } box.setAttribute("data-on", ""); inside.querySelector("h2").focus({ preventScroll: true }); run.go(1); tell("opened", {}); };
    const shut = () => { if (!on) return; on = false; measure(); box.removeAttribute("data-on"); run.go(0, undefined, () => { box.close(); ask.style.opacity = ask.style.transition = ""; ask.focus({ preventScroll: true }); }); };
    ask.addEventListener("click", open, { signal });
    box.addEventListener("cancel", (e: any) => { e.preventDefault(); shut(); }, { signal });
    box.addEventListener("click", (e: any) => { if (e.target === box || e.target.closest("[data-close]")) shut(); else if (e.target.closest("[data-yes]")) { tell("agreed", {}); shut(); } }, { signal });
    if ((window as any).tlbDemo === "open") { const t = setTimeout(open, 400); signal.addEventListener("abort", () => clearTimeout(t)); }
    signal.addEventListener("abort", () => { on = false; ask.style.opacity = ask.style.transition = ""; box.removeAttribute("data-on"); if (box.open) box.close(); });
}

export type DialogProps = Omit<ComponentProps<"div">, "children" | "open" | "title" | "text" | "yes" | "no"> & {
  /** Button. */
  open?: string;
  /** Heading. */
  title?: string;
  /** Text. */
  text?: string;
  /** Main button. */
  yes?: string;
  /** Second button. Leave empty to hide it. */
  no?: string;
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function Dialog({
  open = "Invite someone",
  title = "Invite someone to Hill Street",
  text = "They’ll be able to see bookings and add notes. You can change that at any time.",
  yes = "Send the invite",
  no = "Not now",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: DialogProps) {
  const ref = useRef<HTMLDivElement>(null);
  const uid = useId();
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [open, title, text, yes, no]);
  return (
    <div {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-dialog", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties}>
      <style href="tlb-dialog-127c133c" precedence="tlb">
        {css}
      </style>
      <button type="button" className="tlb-dialog__ask" aria-haspopup="dialog" data-ask="">{open}</button>
      <dialog aria-labelledby={`${uid}-t`}>
        <div className="tlb-dialog__in" data-in="">
          <h2 id={`${uid}-t`} tabIndex={-1}>{title}</h2>
          <button type="button" aria-label="Close" data-close="">
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <path d="m7 7 10 10M17 7 7 17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          {text ? (
            <p>{text}</p>
          ) : null}
          <div className="tlb-dialog__foot">
            <button type="button" data-yes="">{yes}</button>
            {no ? (
              <button type="button" data-quiet="" data-close="">{no}</button>
            ) : null}
          </div>
        </div>
        <span className="tlb-dialog__face" aria-hidden="true" data-face="">{open}</span>
      </dialog>
    </div>
  );
}
