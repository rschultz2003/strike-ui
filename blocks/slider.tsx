// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useId, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-slider { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-slider[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-slider[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-slider { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-slider { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-slider[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-slider[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-slider { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-slider[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-slider[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-slider { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-slider { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-slider[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-slider[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-slider, .tlb-slider *, .tlb-slider *::before, .tlb-slider *::after { box-sizing: border-box; }
.tlb-slider :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-slider :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-slider :where(label) { display: inline; } .tlb-slider :where(table) { box-shadow: none; }
.tlb-slider :where(ul, ol) { list-style: none; }
.tlb-slider :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-slider :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-slider :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-slider :where(img, svg, video) { display: block; max-width: 100%; } .tlb-slider :where(img, video) { height: auto; }
.tlb-slider [hidden] { display: none !important; }
:where(.tlb-slider) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-slider) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-slider) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-slider) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-slider ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-slider .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-slider .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-slider .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-slider .tlb__btn:active { transform: scale(var(--_press)); } .tlb-slider .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-slider .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-slider .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-slider :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-slider :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-slider :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-slider :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-slider :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-slider :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-slider) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-slider) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-slider) .tlb__in { --_side: 14px; } .tlb-slider .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-slider, .tlb-slider *, .tlb-slider *::before, .tlb-slider *::after, .tlb-slider *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-slider.tlb-slider { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-slider :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-slider .tlb__btn { border: 1px solid ButtonText; } }
.tlb.tlb-slider { max-width: 460px; margin-inline: auto; padding: 0; background: none; } .tlb-slider__top { display: flex; align-items: baseline; justify-content: space-between; gap: 16px; margin-bottom: 8px; } .tlb-slider__top label { font-size: 18px; font-weight: 550; letter-spacing: -0.015em; } .tlb-slider__top small { color: var(--_soft); font-size: 16px; font-variant-numeric: tabular-nums; }
.tlb-slider__box { position: relative; height: 48px; container-type: inline-size; } .tlb-slider__box > i { position: absolute; left: 0; right: 0; top: 18px; height: 12px; border-radius: 99px; background: color-mix(in srgb, var(--b-fg) 15%, transparent); clip-path: inset(0 0 0 calc(var(--k, 68px) + 4px + var(--at, 0.5) * (100% - var(--k, 68px))) round 99px); transform-origin: var(--from, 0%) 50%; transition: transform var(--b-open) var(--b-soft); } .tlb-slider__box > i + i { background: var(--b-accent); clip-path: inset(0 calc(100% + 4px - var(--at, 0.5) * (100% - var(--k, 68px))) 0 0 round 99px); }
.tlb-slider__knob { position: absolute; left: 0; top: 6px; display: grid; place-items: center; width: var(--k, 68px); height: 36px; border-radius: 99px; background-color: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 600; letter-spacing: -0.01em; white-space: nowrap; font-variant-numeric: tabular-nums; pointer-events: none; translate: calc(var(--at, 0.5) * (100cqw - 100%)) 0; transition: transform 240ms var(--b-soft), background-color var(--b-tone) ease; }
.tlb .tlb-slider__box input { appearance: none; -webkit-appearance: none; position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: grab; touch-action: pan-y; } .tlb .tlb-slider__box input::-webkit-slider-thumb { -webkit-appearance: none; width: var(--k, 68px); height: 48px; } .tlb .tlb-slider__box input::-moz-range-thumb { width: var(--k, 68px); height: 48px; border: 0; }
/* Taken hold of: the bar thickens and the handle swells. */ @media (hover: hover) and (pointer: fine) { .tlb-slider__box:hover > i { transform: scaleY(1.33); } } .tlb-slider__box[data-held] > i { transform: scale(var(--lean, 1), 1.66); } .tlb-slider__box[data-held] .tlb-slider__knob { transform: scale(1.1); } .tlb .tlb-slider__box input:active { cursor: grabbing; }
.tlb-slider__box:not([data-held]) > i, .tlb-slider__box[data-glide] > i { transition: transform var(--b-open) var(--b-soft), clip-path 180ms var(--b-soft); } .tlb-slider__box:not([data-held]) .tlb-slider__knob, .tlb-slider__box[data-glide] .tlb-slider__knob { transition: translate 180ms var(--b-soft), transform 240ms var(--b-soft), background-color var(--b-tone) ease; }
.tlb .tlb-slider__box input:focus-visible { outline: none; } .tlb-slider__box:not([data-held]):has(input:focus-visible) .tlb-slider__knob { background-color: color-mix(in srgb, var(--b-accent) 62%, var(--b-fg)); color: var(--b-bg); transform: scale(1.1); } @media (prefers-reduced-motion: reduce) { .tlb-slider__box .tlb-slider__knob, .tlb-slider__box > i { transform: none !important; } } @media (forced-colors: active) { .tlb-slider__box > i, .tlb-slider__knob { border: 1px solid ButtonText; } .tlb-slider__box > i + i { background: Highlight; } }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-slider:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-slider:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-slider:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
.tlb-slider:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) .tlb-slider__box .tlb-slider__knob, .tlb-slider:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) .tlb-slider__box > i {  transform: none !important; }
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
    const box = root.querySelector("[data-box]"), input = box.querySelector("input"), knob = box.querySelector("[data-knob]"), d = box.dataset, min = num(d.min, 0), max = Math.max(min + 1, num(d.max, 100)), say = (v: number) => d.before + v.toLocaleString("en-US") + d.after;
    Object.assign(input, { min, max, step: num(d.step, 1) || 1 }); input.value = String(num(d.value, min));
    root.querySelector("[data-ends]").textContent = say(min) + " to " + say(max);
    const show = () => { const v = Number(input.value); box.style.setProperty("--at", String((v - min) / (max - min))); knob.textContent = say(v); input.setAttribute("aria-valuetext", say(v)); };
    // The handle is as wide as its longest number, so it never changes size on the way.
    const fit = () => { knob.style.width = "max-content"; const wide = Math.max(...[min, max, max - (Number(input.step) || 1)].map((v) => { knob.textContent = say(v); return knob.offsetWidth; })); knob.style.width = ""; box.style.setProperty("--k", Math.max(60, Math.ceil(wide) + 28) + "px"); show(); };
    fit(); document.fonts?.ready.then(() => { if (!signal.aborted) fit(); });
    input.addEventListener("input", () => { show(); tell("changed", { value: Number(input.value) }); }, { signal });
    input.addEventListener("change", () => tell("chosen", { value: Number(input.value) }), { signal });
    // A press on the bar glides there. After that the handle stays exactly under the finger.
    let soon: any;
    input.addEventListener("pointerdown", () => { box.setAttribute("data-held", ""); box.setAttribute("data-glide", ""); clearTimeout(soon); soon = setTimeout(() => box.removeAttribute("data-glide"), 180); }, { signal });
    addEventListener("pointermove", (e: any) => {
      if (!box.hasAttribute("data-held")) return;
      const b = box.getBoundingClientRect(), over = e.clientX < b.left ? e.clientX - b.left : e.clientX > b.right ? e.clientX - b.right : 0;
      box.style.setProperty("--from", over < 0 ? "100%" : "0%");
      box.style.setProperty("--lean", String(1 + far(Math.min(0.05, Math.abs(over) / (Math.abs(over) + 160) * 0.08))));
    }, { signal });
    for (const end of ["pointerup", "pointercancel", "blur"]) addEventListener(end, () => { clearTimeout(soon); box.removeAttribute("data-held"); box.removeAttribute("data-glide"); box.style.setProperty("--lean", "1"); }, { signal });
    signal.addEventListener("abort", () => clearTimeout(soon));
}

export type SliderProps = Omit<ComponentProps<"div">, "children" | "label" | "before" | "after" | "value" | "min" | "max" | "step"> & {
  /** Label. */
  label?: string;
  /** Before the number. Leave empty to hide it. */
  before?: string;
  /** After the number. For example % or km. Leave empty to hide it. */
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

export function Slider({
  label = "Your budget",
  before = "$",
  after = "",
  value = "450",
  min = "100",
  max = "1000",
  step = "10",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: SliderProps) {
  const ref = useRef<HTMLDivElement>(null);
  const uid = useId();
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [label, before, after, value, min, max, step]);
  return (
    <div {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-slider", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties}>
      <style href="tlb-slider-6dbc9f58" precedence="tlb">
        {css}
      </style>
      <div className="tlb-slider__top">
        <label htmlFor={`${uid}-r`}>{label}</label>
        <small aria-hidden="true" data-ends=""></small>
      </div>
      <div className="tlb-slider__box" data-box="" data-before={before} data-after={after} data-value={value} data-min={min} data-max={max} data-step={step}>
        <i></i>
        <i></i>
        <input type="range" id={`${uid}-r`} name={label} />
        <span className="tlb-slider__knob" aria-hidden="true" data-knob=""></span>
      </div>
    </div>
  );
}
