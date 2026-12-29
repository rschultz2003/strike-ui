// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-arrives-by { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-arrives-by[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-arrives-by[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-arrives-by { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-arrives-by { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-arrives-by[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-arrives-by[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-arrives-by { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-arrives-by[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-arrives-by[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-arrives-by { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-arrives-by { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-arrives-by[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-arrives-by[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-arrives-by, .tlb-arrives-by *, .tlb-arrives-by *::before, .tlb-arrives-by *::after { box-sizing: border-box; }
.tlb-arrives-by :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-arrives-by :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-arrives-by :where(label) { display: inline; } .tlb-arrives-by :where(table) { box-shadow: none; }
.tlb-arrives-by :where(ul, ol) { list-style: none; }
.tlb-arrives-by :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-arrives-by :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-arrives-by :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-arrives-by :where(img, svg, video) { display: block; max-width: 100%; } .tlb-arrives-by :where(img, video) { height: auto; }
.tlb-arrives-by [hidden] { display: none !important; }
:where(.tlb-arrives-by) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-arrives-by) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-arrives-by) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-arrives-by) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-arrives-by ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-arrives-by .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-arrives-by .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-arrives-by .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-arrives-by .tlb__btn:active { transform: scale(var(--_press)); } .tlb-arrives-by .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-arrives-by .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-arrives-by .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-arrives-by :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-arrives-by :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-arrives-by :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-arrives-by :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-arrives-by :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-arrives-by :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-arrives-by) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-arrives-by) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-arrives-by) .tlb__in { --_side: 14px; } .tlb-arrives-by .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-arrives-by, .tlb-arrives-by *, .tlb-arrives-by *::before, .tlb-arrives-by *::after, .tlb-arrives-by *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-arrives-by.tlb-arrives-by { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-arrives-by :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-arrives-by .tlb__btn { border: 1px solid ButtonText; } }
.tlb.tlb-arrives-by { max-width: 560px; margin-inline: auto; padding: clamp(20px, 3vw, 32px); border-radius: var(--b-round); background: var(--b-pane, var(--b-card)); box-shadow: var(--b-rim, 0 0 #0000), 0 0 0 1px color-mix(in srgb, var(--b-fg) 7%, transparent), 0 1px 2px rgba(10, 20, 28, 0.05), 0 16px 40px -20px rgba(10, 20, 28, 0.24); -webkit-backdrop-filter: var(--b-lens, none); backdrop-filter: var(--b-lens, none); }
.tlb-arrives-by__thing { position: relative; display: block; flex: none; width: clamp(96px, 26cqi, 136px); aspect-ratio: 1; background: center / contain no-repeat; isolation: isolate; } .tlb-arrives-by__thing::after { content: ""; position: absolute; inset: 0; background: var(--_thing, var(--b-accent)); mix-blend-mode: multiply; -webkit-mask: var(--_tint) center / contain no-repeat; mask: var(--_tint) center / contain no-repeat; } .tlb-arrives-by__thing[data-is="parcel"] { --_tint: url("data:image/webp;base64,UklGRnIBAABXRUJQVlA4WAoAAAAQAAAAfwAAfwAAQUxQSAYBAAARf6AgbQMWTsFfRASY126y2Amg3Latajm4uzSLX8I18TKJQXR3b/obHJL/AydDdUnu0V3f+76DnLafoGNE9H8C6F/0gaqkIKToLWY+GGxxRlFOWexEKdFYrHUizD4HizmEGTjL4lU6YUZvsnhoI0zllMW1cMIs0ViccyPMPgeL464EGTjLcqcLQcZtsdzhTJDKKct5TgTZrLGcSZiBKotX6QQazeKVjWAcn1YLCOzKB429cALtVo80k+ANpJq+V5PgY2AvhvdsEXyBngzv0fAeLEIE0L3puzN9t0Ik0IkQY2DHpm/D8s0LsXAZBjZh+sZMX5YDjbIXHGBEJdvciEWBpW1gf2cDVlA4IEYAAABwBgCdASqAAIAAP83m8HM/uDMsoIgD8DmJaW7hdJAAT22IvEFRz2xF4gqOe2IvEFRz2xF4gqOe2IvEE2AA/v3cAAAAAAAA#thing-parcel-tint"); background-image: url("data:image/avif;base64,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#thing-parcel"); }
.tlb-arrives-by__card { width: 100%; } .tlb-arrives-by__head { display: flex; justify-content: space-between; align-items: center; gap: 12px; } .tlb-arrives-by__thing { margin: -12px -8px -12px 0; } .tlb-arrives-by__top { font-size: 17px; color: var(--_soft); } .tlb-arrives-by__date { font-family: var(--b-heading, inherit); font-size: calc(clamp(24px, 6cqi, 30px) * var(--b-scale, 1)); font-weight: 550; line-height: 1.1; letter-spacing: -0.036em; margin-top: 4px; font-size: calc(clamp(30px, 8cqi, 40px) * var(--b-scale, 1)); font-weight: 600; text-wrap: balance; } .tlb-arrives-by__left { margin-top: 12px; color: var(--_ink); font-size: 17px; font-weight: 550; font-variant-numeric: tabular-nums; }
.tlb-arrives-by__days { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); margin-top: 24px; } .tlb-arrives-by__days span { position: relative; display: grid; justify-items: center; align-content: center; gap: 4px; height: 72px; color: var(--_soft); font-size: 15px; line-height: 1.1; font-variant-numeric: tabular-nums; } .tlb-arrives-by__days b { color: var(--b-fg); font-size: clamp(17px, 4.6cqi, 21px); font-weight: 600; letter-spacing: -0.02em; } .tlb-arrives-by__days [data-shut] b { color: var(--_soft); font-weight: 400; }
.tlb-arrives-by__days [data-goes]::before, .tlb-arrives-by__days [data-here]::before { content: ""; position: absolute; z-index: -1; inset: 0 2px; border-radius: 20px; background: color-mix(in srgb, var(--b-accent) 14%, var(--b-card)); } .tlb-arrives-by__days { isolation: isolate; } .tlb-arrives-by__days [data-here], .tlb-arrives-by__days [data-here] b { color: var(--b-on); } .tlb-arrives-by__days [data-here]::before { background: var(--b-accent); } .tlb-arrives-by__days [data-here="from"]::before { right: 0; border-start-end-radius: 0; border-end-end-radius: 0; } .tlb-arrives-by__days [data-here="mid"]::before { inset-inline: 0; border-radius: 0; } .tlb-arrives-by__days [data-here="to"]::before { left: 0; border-start-start-radius: 0; border-end-start-radius: 0; }
.tlb-arrives-by__key { display: flex; flex-wrap: wrap; gap: 4px 24px; margin-top: 16px !important; font-size: 16px; } .tlb-arrives-by__key li { display: flex; align-items: center; gap: 8px; } .tlb-arrives-by__key li::before { content: ""; width: 12px; height: 12px; border-radius: 4px; background: color-mix(in srgb, var(--b-accent) 30%, var(--b-card)); } .tlb-arrives-by__key li:last-child::before { background: var(--b-accent); } .tlb-arrives-by__key b { font-weight: 600; font-variant-numeric: tabular-nums; }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-arrives-by:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-arrives-by:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-arrives-by:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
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
    const set = root.querySelector("[data-set]").dataset, q = (n: string) => root.querySelector("[data-" + n + "]"), row = q("row");
    const NAMES = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"], sends = (set.days.toLowerCase().match(/sun|mon|tue|wed|thu|fri|sat/g) ?? ["mon", "tue", "wed", "thu", "fri"]).map((d: string) => NAMES.indexOf(d)) as number[];
    const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
    const off = new Set(set.off.split(",").map((t: string) => { const m = t.toLowerCase().match(/(\d{1,2})\s*([a-z]{3})|([a-z]{3})[a-z]*\s*(\d{1,2})/); return m ? MONTHS.indexOf((m[2] ?? m[3])!) + "-" + Number(m[1] ?? m[4]) : ""; }).filter(Boolean));
    const shut = (d: Date) => off.has(d.getMonth() + "-" + d.getDate());
    const next = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
    const after = (d: Date, n: number) => { let x = d; for (let i = 0, k = 0; i < n && k < 60; k++) { x = next(x); if (x.getDay() % 6 && !shut(x)) i++; } return x; };
    const say = (d: Date, long = false) => d.toLocaleDateString([], long ? { weekday: "long", day: "numeric", month: "long" } : { weekday: "short", day: "numeric", month: "short" });
    const near = (d: Date, now: Date) => { const n = Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() - new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()) / 864e5); return n === 0 ? "Today" : n === 1 ? "Tomorrow" : say(d); };
    const put = (x: any, words: string) => { if (x.textContent === words) return; if (x.textContent) swap(x, () => { x.textContent = words; }); else x.textContent = words; };
    const work = () => {
      const now = new Date(), [h = 14, m = 0] = (set.cutoff.match(/\d+/g) ?? []).map(Number), end = new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, m);
      const today = now < end && sends.includes(now.getDay()) && !shut(now);
      let leaves = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      if (!today) for (let k = 0; k < 60; k++) { leaves = next(leaves); if (sends.includes(leaves.getDay()) && !shut(leaves)) break; }
      const fast = Math.max(0, Number(set.fast) || 0), slow = Math.max(fast, Number(set.slow) || 0), a = after(leaves, fast), b = after(leaves, slow), left = Math.ceil((end.getTime() - now.getTime()) / 6e4);
      put(q("by"), say(b, true));
      put(q("left"), today ? set.soon + " " + (left >= 60 ? Math.floor(left / 60) + " h " : "") + (left % 60) + " min" : set.later + " " + (near(leaves, now) === "Tomorrow" ? "tomorrow" : leaves.toLocaleDateString([], { weekday: "long" })));
      put(q("sent"), near(leaves, now).replace(/^To/, "to"));
      put(q("there"), fast === slow ? near(b, now).replace(/^To/, "to") : (new Intl.DateTimeFormat([], { day: "numeric", month: "short" }) as any).formatRange(a, b).replace(/\s*\u2013\s*/g, " to "));
      // The days from today on, a week at least, with the day it leaves and the days it can be there.
      const days = [new Date(now.getFullYear(), now.getMonth(), now.getDate())], at = (x: Date) => x.getTime(), key = [at(days[0]!), at(leaves), at(a), at(b)].join();
      if (row.dataset.key === key) return;
      row.dataset.key = key;
      while (days.length < 7 || at(days[days.length - 1]!) < at(b)) days.push(next(days[days.length - 1]!));
      row.replaceChildren(...days.slice(-Math.min(days.length, 9)).map((d) => {
        const cell = document.createElement("span"), big = document.createElement("b"), here = at(d) >= at(a) && at(d) <= at(b);
        big.textContent = String(d.getDate()); cell.append(d.toLocaleDateString([], { weekday: "short" }).slice(0, 3), big);
        if (here) cell.dataset.here = at(a) === at(b) ? "only" : at(d) === at(a) ? "from" : at(d) === at(b) ? "to" : "mid";
        else if (at(d) === at(leaves)) cell.dataset.goes = "";
        else if (shut(d) || !(d.getDay() % 6)) cell.dataset.shut = "";
        return cell;
      }));
    };
    work();
    const tick = setInterval(work, 20000);
    signal.addEventListener("abort", () => clearInterval(tick));
}

export type ArrivesByProps = Omit<ComponentProps<"section">, "children" | "title" | "cutoff" | "days" | "fast" | "slow" | "off" | "soon" | "later" | "goes" | "here"> & {
  /** Text before the date. */
  title?: string;
  /** Dispatch cut-off time. 24 hour time. */
  cutoff?: string;
  /** Dispatch days. */
  days?: string;
  /** Fastest delivery, business days. */
  fast?: number | string;
  /** Slowest delivery, business days. */
  slow?: number | string;
  /** Public holidays. Public holidays, separated by commas. Leave empty to hide it. */
  off?: string;
  /** Text before the countdown. */
  soon?: string;
  /** Text after the cut-off. The day comes after it. */
  later?: string;
  /** Dispatch day label. */
  goes?: string;
  /** Delivery day label. */
  here?: string;
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function ArrivesBy({
  title = "Get it by",
  cutoff = "14:00",
  days = "Mon, Tue, Wed, Thu, Fri",
  fast = "1",
  slow = "3",
  off = "25 Dec, 26 Dec, 1 Jan",
  soon = "Order within",
  later = "Order now and it ships on",
  goes = "Ships",
  here = "Delivered",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: ArrivesByProps) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [title, cutoff, days, fast, slow, off, soon, later, goes, here]);
  return (
    <section {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-arrives-by", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties}>
      <style href="tlb-arrives-by-fb947029" precedence="tlb">
        {css}
      </style>
      <div className="tlb-arrives-by__card" data-set="" data-cutoff={cutoff} data-days={days} data-fast={fast} data-slow={slow} data-off={off} data-soon={soon} data-later={later}>
        <div className="tlb-arrives-by__head">
          <div>
            <p className="tlb-arrives-by__top">{title}</p>
            <h3 className="tlb-arrives-by__date" data-by=""></h3>
            <p className="tlb-arrives-by__left" data-left=""></p>
          </div>
          <i className="tlb-arrives-by__thing" data-is="parcel" aria-hidden="true"></i>
        </div>
        <div className="tlb-arrives-by__days" data-row="" aria-hidden="true"></div>
        <ul className="tlb-arrives-by__key">
          <li>
            <span>{goes} <b data-sent=""></b></span>
          </li>
          <li>
            <span>{here} <b data-there=""></b></span>
          </li>
        </ul>
      </div>
    </section>
  );
}
