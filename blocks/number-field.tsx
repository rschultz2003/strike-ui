// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useId, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-number-field { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-number-field[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-number-field[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-number-field { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-number-field { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-number-field[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-number-field[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-number-field { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-number-field[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-number-field[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-number-field { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-number-field { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-number-field[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-number-field[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-number-field, .tlb-number-field *, .tlb-number-field *::before, .tlb-number-field *::after { box-sizing: border-box; }
.tlb-number-field :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-number-field :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-number-field :where(label) { display: inline; } .tlb-number-field :where(table) { box-shadow: none; }
.tlb-number-field :where(ul, ol) { list-style: none; }
.tlb-number-field :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-number-field :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-number-field :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-number-field :where(img, svg, video) { display: block; max-width: 100%; } .tlb-number-field :where(img, video) { height: auto; }
.tlb-number-field [hidden] { display: none !important; }
:where(.tlb-number-field) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-number-field) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-number-field) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-number-field) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-number-field ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-number-field .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-number-field .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-number-field .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-number-field .tlb__btn:active { transform: scale(var(--_press)); } .tlb-number-field .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-number-field .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-number-field .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-number-field :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-number-field :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-number-field :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-number-field :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-number-field :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-number-field :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-number-field) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-number-field) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-number-field) .tlb__in { --_side: 14px; } .tlb-number-field .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-number-field, .tlb-number-field *, .tlb-number-field *::before, .tlb-number-field *::after, .tlb-number-field *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-number-field.tlb-number-field { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-number-field :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-number-field .tlb__btn { border: 1px solid ButtonText; } }
.tlb.tlb-number-field { max-width: 300px; margin-inline: auto; padding: 0; background: none; } .tlb-number-field__name { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; padding-inline-end: 12px; font-size: 18px; font-weight: 550; letter-spacing: -0.015em; cursor: ew-resize; touch-action: pan-y; -webkit-user-select: none; user-select: none; } .tlb-number-field__name svg { color: var(--_soft); transition: transform var(--b-open) var(--b-soft), color var(--b-tone) ease; } .tlb-number-field__name:active svg, .tlb-number-field__name[data-held] svg { transform: scaleX(1.3); color: var(--_ink); } @media (hover: hover) and (pointer: fine) { .tlb-number-field__name:hover svg { transform: scaleX(1.15); color: var(--b-fg); } }
.tlb-number-field__box { display: grid; grid-template-columns: 48px minmax(0, 1fr) 48px; align-items: center; padding: 4px; border-radius: min(var(--b-round), 18px); background-color: color-mix(in srgb, var(--b-fg) 9%, transparent); transition: background-color var(--b-tone) ease; } .tlb-number-field__box:has(input:focus) { background-color: color-mix(in srgb, var(--b-accent) 16%, var(--b-under, var(--b-bg))); }
.tlb .tlb-number-field__box button { display: grid; place-items: center; width: 48px; height: 48px; border-radius: min(calc(var(--b-round) - 4px), 14px); background-color: transparent; -webkit-user-select: none; user-select: none; -webkit-touch-callout: none; } .tlb .tlb-number-field__box button:disabled { opacity: 0.36; cursor: default; } @media (hover: hover) and (pointer: fine) { .tlb .tlb-number-field__box button:hover:not(:disabled) { background-color: color-mix(in srgb, var(--b-fg) 8%, transparent); } } .tlb .tlb-number-field__box button { transition: scale 240ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease, opacity var(--b-tone) ease; } .tlb .tlb-number-field__box button:active:not(:disabled) { scale: var(--_small); transition-duration: 120ms, var(--b-tone), var(--b-tone), var(--b-tone), var(--b-tone); } .tlb .tlb-number-field__box button:focus-visible { outline: none; box-shadow: var(--_reach); } @media (forced-colors: active) { .tlb .tlb-number-field__box button:focus-visible { outline: 2px solid Highlight; outline-offset: 2px; } } .tlb .tlb-number-field__box button:active:not(:disabled) { background-color: var(--b-card); }
.tlb-number-field__mid { display: flex; align-items: baseline; justify-content: center; gap: 4px; min-width: 0; font-size: 22px; font-weight: 600; letter-spacing: -0.02em; translate: calc(var(--lean, 0) * 1px) 0; transition: translate var(--b-open) var(--b-soft); } .tlb .tlb-number-field__mid input { width: calc(var(--w, 2) * 1ch + 4px); min-width: 1.500ch; max-width: 100%; height: 48px; padding: 0; border: 0; background: none; font: inherit; letter-spacing: inherit; text-align: center; font-variant-numeric: tabular-nums; } .tlb .tlb-number-field__mid input:focus-visible { outline: none; box-shadow: none; } .tlb-number-field__mid small { color: var(--_soft); font-size: 17px; font-weight: 500; }
@media (forced-colors: active) { .tlb-number-field__box { border: 1px solid ButtonText; } }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-number-field:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-number-field:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-number-field:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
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
    const num = (v: string, or: number) => { const n = parseFloat(String(v).replace(/[^\d.-]/g, "")); return Number.isFinite(n) ? n : or; };
    const box = root.querySelector("[data-box]"), input = box.querySelector("input"), mid = box.querySelector("[data-mid]"), name = root.querySelector("[data-name]"), d = box.dataset, min = num(d.min, 0), max = Math.max(min, num(d.max, 100)), step = Math.abs(num(d.step, 1)) || 1, places = (String(step).split(".")[1] ?? "").length;
    let value = min;
    const lean = (by: number) => { mid.style.setProperty("--lean", String(far(by))); };
    const nudge = (way: number) => { lean(way * 6); setTimeout(() => lean(0), 110); };
    const set = (to: number, said = true) => {
      const was = value;
      value = Math.min(max, Math.max(min, Number((min + Math.round((to - min) / step) * step).toFixed(places))));
      input.value = value.toFixed(places); mid.style.setProperty("--w", String(input.value.length));
      input.setAttribute("aria-valuenow", String(value)); input.setAttribute("aria-valuemin", String(min)); input.setAttribute("aria-valuemax", String(max));
      box.querySelector('[data-by="-1"]').disabled = value <= min; box.querySelector('[data-by="1"]').disabled = value >= max;
      if (said && value !== was) tell("changed", { value });
      return value !== was;
    };
    set(num(d.value, min), false);
    const by = (n: number) => { if (!set(value + n * step)) nudge(Math.sign(n)); };
    input.addEventListener("input", () => mid.style.setProperty("--w", String(Math.max(1, input.value.length))), { signal });
    input.addEventListener("change", () => set(num(input.value, value)), { signal });
    input.addEventListener("keydown", (e: any) => { const n = ({ ArrowUp: 1, ArrowDown: -1, PageUp: 10, PageDown: -10 } as Record<string, number>)[e.key]; if (n) { e.preventDefault(); value = num(input.value, value); by(n); } else if (e.key === "Home" || e.key === "End") { e.preventDefault(); set(e.key === "Home" ? min : max); } }, { signal });
    // Held down it goes on by itself, and faster the longer it is held.
    let again: any;
    const stop = () => { clearTimeout(again); again = 0; };
    box.addEventListener("pointerdown", (e: any) => { const b = e.target.closest("[data-by]"); if (!b || e.button) return; const way = Number(b.dataset.by); let ms = 380; const go = () => { by(way); ms = Math.max(40, ms === 380 ? 150 : ms * 0.9); again = b.disabled ? 0 : setTimeout(go, ms); }; by(way); again = setTimeout(go, ms); }, { signal });
    // A screen reader presses without a pointer.
    box.addEventListener("click", (e: any) => { const b = e.target.closest("[data-by]"); if (b && !e.detail) by(Number(b.dataset.by)); }, { signal });
    let from: { x: number; value: number; moved: boolean } | null = null;
    name.addEventListener("pointerdown", (e: any) => { if (e.button) return; from = { x: e.clientX, value, moved: false }; }, { signal });
    addEventListener("pointermove", (e: any) => {
      if (!from) return;
      const far = e.clientX - from.x;
      if (!from.moved) { if (Math.abs(far) < 4) return; from.moved = true; name.setPointerCapture(e.pointerId); name.setAttribute("data-held", ""); }
      const to = from.value + Math.round(far / Math.max(3, Math.min(10, 320 / ((max - min) / step)))) * step;
      set(to); lean(to > max || to < min ? Math.sign(far) * Math.min(12, Math.sqrt(Math.abs(to - value) / step) * 2) : 0);
    }, { signal });
    for (const end of ["pointerup", "pointercancel", "blur"]) addEventListener(end, () => { stop(); if (from?.moved) { name.addEventListener("click", (e: any) => e.preventDefault(), { once: true, signal }); lean(0); } from = null; name.removeAttribute("data-held"); }, { signal });
    signal.addEventListener("abort", stop);
}

export type NumberFieldProps = Omit<ComponentProps<"div">, "children" | "label" | "after" | "value" | "min" | "max" | "step"> & {
  /** Label. */
  label?: string;
  /** After the number. For example cm or %. Leave empty to hide it. */
  after?: string;
  /** Starts at. */
  value?: number | string;
  /** Lowest. */
  min?: number | string;
  /** Highest. */
  max?: number | string;
  /** Steps of. */
  step?: number | string;
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function NumberField({
  label = "Guests",
  after = "",
  value = "24",
  min = "1",
  max = "120",
  step = "1",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: NumberFieldProps) {
  const ref = useRef<HTMLDivElement>(null);
  const uid = useId();
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [label, after, value, min, max, step]);
  return (
    <div {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-number-field", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties}>
      <style href="tlb-number-field-c94d6ec7" precedence="tlb">
        {css}
      </style>
      <label className="tlb-number-field__name" htmlFor={`${uid}-n`} data-name="">{label}<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="m8.500 8-4 4 4 4M15.500 8l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></label>
      <div className="tlb-number-field__box" data-box="" data-value={value} data-min={min} data-max={max} data-step={step}>
        <button type="button" aria-label="Less" tabIndex={-1} data-by="-1">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M6 12h12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <span className="tlb-number-field__mid" data-mid="">
          <input id={`${uid}-n`} name={label} type="text" inputMode="decimal" autoComplete="off" role="spinbutton" />
          {after ? (
            <small>{after}</small>
          ) : null}
        </span>
        <button type="button" aria-label="More" tabIndex={-1} data-by="1">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M12 6v12M6 12h12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}
