// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useId, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-select { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-select[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-select[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-select { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-select { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-select[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-select[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-select { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-select[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-select[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-select { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-select { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-select[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-select[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-select, .tlb-select *, .tlb-select *::before, .tlb-select *::after { box-sizing: border-box; }
.tlb-select :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-select :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-select :where(label) { display: inline; } .tlb-select :where(table) { box-shadow: none; }
.tlb-select :where(ul, ol) { list-style: none; }
.tlb-select :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-select :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-select :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-select :where(img, svg, video) { display: block; max-width: 100%; } .tlb-select :where(img, video) { height: auto; }
.tlb-select [hidden] { display: none !important; }
:where(.tlb-select) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-select) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-select) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-select) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-select ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-select .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-select .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-select .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-select .tlb__btn:active { transform: scale(var(--_press)); } .tlb-select .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-select .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-select .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-select :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-select :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-select :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-select :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-select :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-select :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-select) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-select) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-select) .tlb__in { --_side: 14px; } .tlb-select .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-select, .tlb-select *, .tlb-select *::before, .tlb-select *::after, .tlb-select *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-select.tlb-select { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-select :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-select .tlb__btn { border: 1px solid ButtonText; } }
.tlb.tlb-select { container-type: normal; width: min(100%, 400px); margin-inline: auto; padding: 0; background: none; } .tlb-select__name { display: block; margin-bottom: 8px; font-size: 18px; font-weight: 550; letter-spacing: -0.015em; }
.tlb .tlb-select__ask { display: flex; align-items: center; justify-content: space-between; gap: 12px; width: 100%; min-height: 56px; padding: 8px 16px 8px 20px; border-radius: min(var(--b-round), 18px); background-color: color-mix(in srgb, var(--b-fg) 9%, transparent); font-size: 18px; line-height: 1.35; letter-spacing: -0.012em; text-align: start; } .tlb-select__ask[data-empty] [data-words] { color: color-mix(in srgb, var(--b-fg) 74%, var(--b-bg)); } .tlb-select__ask svg { flex: none; color: var(--_soft); transition: transform var(--b-open) var(--b-soft); } .tlb-select__ask[aria-expanded="true"] svg { transform: rotate(180deg); } .tlb .tlb-select__ask[aria-expanded="true"] { background-color: color-mix(in srgb, var(--b-accent) 16%, var(--b-under, var(--b-bg))); } @media (hover: hover) and (pointer: fine) { .tlb .tlb-select__ask:hover:not([aria-expanded="true"]) { background-color: color-mix(in srgb, var(--b-fg) 13%, transparent); } }
.tlb .tlb-select__ask { transition: scale 240ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease, opacity var(--b-tone) ease; } .tlb .tlb-select__ask:active:not(:disabled) { scale: var(--_wide); transition-duration: 120ms, var(--b-tone), var(--b-tone), var(--b-tone), var(--b-tone); } .tlb .tlb-select__ask:focus-visible { outline: none; box-shadow: var(--_reach); } @media (forced-colors: active) { .tlb .tlb-select__ask:focus-visible { outline: 2px solid Highlight; outline-offset: 2px; } }
.tlb-select__pop { position: relative; width: 100%; margin-top: 8px; padding: 8px; border-radius: min(var(--b-round), 22px); background: var(--b-pane, var(--b-card)); color: var(--b-fg); box-shadow: var(--b-rim, 0 0 #0000), var(--_lift); transform-origin: 50% -12px; visibility: hidden; --_fade: var(--_leave); opacity: 0; transform: translateY(calc(-8px * var(--b-far, 1))) scale(calc(1 - 0.05 * var(--b-far, 1))); transition: opacity var(--b-shut) ease, transform var(--b-shut) ease, visibility 0s var(--b-shut); -webkit-backdrop-filter: var(--b-lens, none); backdrop-filter: var(--b-lens, none); } .tlb-select__pop[data-on] { visibility: visible; opacity: 1; transform: none; transition: opacity var(--b-shut) ease, transform var(--b-open) var(--b-sheet), visibility 0s; }
.tlb.tlb-select:has([data-on]) { z-index: 30; } .tlb-select:not([data-room]) .tlb-select__pop { position: absolute; top: 100%; left: 0; } .tlb-select:not([data-room])[data-up] .tlb-select__pop { top: auto; bottom: calc(100% + 8px); transform-origin: 50% calc(100% + 12px); } @media (forced-colors: active) { .tlb-select__pop { border: 1px solid CanvasText; } } .tlb-select__pop { max-height: 330px; overflow: hidden auto; overscroll-behavior: contain; } .tlb-select:not([data-room]) .tlb-select__pop[data-pop] { left: 0; } .tlb-select__pop [data-glide] { position: absolute; left: 8px; right: 8px; top: 0; height: 44px; border-radius: min(calc(var(--b-round) - 6px), 16px); background: color-mix(in srgb, var(--b-accent) 13%, var(--b-card)); opacity: 0; pointer-events: none; transition: translate 200ms var(--b-soft), opacity 120ms ease; } .tlb .tlb-select__pop [role=option] { position: relative; display: flex; align-items: center; justify-content: space-between; gap: 16px; width: 100%; min-height: 46px; padding: 10px 12px; border-radius: min(calc(var(--b-round) - 6px), 16px); color: inherit; font-size: 17px; line-height: 1.4; text-align: start; text-decoration: none; cursor: pointer; } .tlb .tlb-select__pop [role=option]:active { background-color: color-mix(in srgb, var(--b-accent) 12%, transparent); } .tlb .tlb-select__pop [role=option]:focus-visible { outline: none; } @media (forced-colors: active) { .tlb .tlb-select__pop [role=option]:is(:focus-visible, :hover) { outline: 2px solid Highlight; outline-offset: -2px; } } .tlb-select__pop [role=option] b { flex: 1; font-weight: inherit; } .tlb-select__pop [aria-selected="true"] b { color: var(--_ink); font-weight: 600; } .tlb-select__pop [role=option] small { color: var(--_soft); font-size: 16px; } .tlb-select__pop [role=option] svg { flex: none; margin-inline-start: -8px; color: var(--_ink); opacity: 0; transform: scale(0.6); transition: opacity var(--b-tone) ease, transform var(--b-open) var(--b-soft); } .tlb-select__pop [aria-selected="true"] svg { opacity: 1; transform: none; } @media (prefers-reduced-motion: reduce) { .tlb-select__pop [role=option] svg { transform: none; } } @media (forced-colors: active) { .tlb-select__ask { border: 1px solid ButtonText; } }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-select:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-select:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-select:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
.tlb-select:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) .tlb-select__pop [role=option] svg {  transform: none; }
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
    const demo = (window as any).tlbDemo;
    root.toggleAttribute("data-room", Boolean(demo));
    const popper = (ask: any, pop: any, opened: (keyboard: boolean) => void = () => {}) => {
      const isOn = () => pop.hasAttribute("data-on");
      const aim = () => { const b = root.getBoundingClientRect(), under = innerHeight - b.bottom; root.toggleAttribute("data-up", under < pop.offsetHeight + 24 && b.top > under); };
      const turn = (on: boolean, back = false, keyboard = false) => { if (on === isOn()) return; if (on) aim(); pop.toggleAttribute("data-on", on); ask.setAttribute("aria-expanded", String(on)); if (on) opened(keyboard); else if (back) ask.focus({ preventScroll: true }); };
      ask.addEventListener("click", (e: any) => turn(!isOn(), false, !e.detail), { signal });
      addEventListener("pointerdown", (e: any) => { if (isOn() && !pop.contains(e.target) && !ask.contains(e.target)) turn(false); }, { signal });
      root.addEventListener("keydown", (e: any) => { if (e.key === "Escape" && isOn()) { e.stopPropagation(); turn(false, true); } }, { signal });
      root.addEventListener("focusout", (e: any) => { if (e.relatedTarget && !root.contains(e.relatedTarget)) turn(false); }, { signal });
      if (demo === "open") { const t = setTimeout(() => turn(true), 500); signal.addEventListener("abort", () => clearTimeout(t)); }
      return turn;
    };
    const glide = (box: any, line: string) => {
      const bar = box.querySelector("[data-glide]");
      let on = false;
      const to = (x: any) => { if (!x || !box.contains(x)) { on = false; bar.style.opacity = "0"; return; } if (!on) { bar.style.transition = "opacity 120ms ease"; bar.style.translate = "0 " + x.offsetTop + "px"; void bar.offsetHeight; bar.style.transition = ""; } bar.style.height = x.offsetHeight + "px"; bar.style.translate = "0 " + x.offsetTop + "px"; bar.style.opacity = "1"; on = true; };
      box.addEventListener("pointermove", (e: any) => { if (e.pointerType !== "touch") { const x = e.target.closest(line); if (x && x !== document.activeElement) x.focus({ preventScroll: true }); } }, { signal });
      box.addEventListener("pointerleave", () => { if (box.contains(document.activeElement)) (document.activeElement as any).blur(); to(null); }, { signal });
      box.addEventListener("focusin", (e: any) => to(e.target.closest(line)), { signal });
      box.addEventListener("focusout", (e: any) => { if (!e.relatedTarget || !box.contains(e.relatedTarget)) to(null); }, { signal });
    };
    const keys = (box: any, lines: () => any[]) => box.addEventListener("keydown", (e: any) => {
      const all = lines(), at = all.indexOf(document.activeElement), to = e.key === "ArrowDown" ? at + 1 : e.key === "ArrowUp" ? at - 1 : e.key === "Home" ? 0 : e.key === "End" ? all.length - 1 : e.key.length === 1 && /\S/.test(e.key) ? [...all.keys()].map((n) => (at + 1 + n) % all.length).find((n) => all[n].textContent.trim().toLowerCase().startsWith(e.key.toLowerCase())) : undefined;
      if (to === undefined) return;
      e.preventDefault();
      all[(to + all.length) % all.length]?.focus();
    }, { signal });
    const ask = root.querySelector("[data-ask]"), words = root.querySelector("[data-words]"), pop = root.querySelector("[data-pop]"), value = root.querySelector("[data-value]"), rows = pop.dataset.choices.split("\n").map((l: string) => l.split("|").map((t) => t.trim())).filter((r: string[]) => r[0]).slice(0, 20) as string[][];
    let on = Math.min(rows.length, Math.max(0, Math.round(Number(pop.dataset.onFirst)) || 0)) - 1;
    pop.replaceChildren(pop.querySelector("[data-glide]"), ...rows.map(([name = "", about = ""]) => { const x = document.createElement("div"); x.setAttribute("role", "option"); x.tabIndex = -1; x.append(Object.assign(document.createElement("b"), { textContent: name })); if (about) x.append(Object.assign(document.createElement("small"), { textContent: about })); x.insertAdjacentHTML("beforeend", '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="m5.500 12.500 4.200 4.200L18.500 7.500" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg>'); return x; }));
    const lines = () => [...pop.querySelectorAll("[role=option]")] as any[];
    const show = () => { lines().forEach((x, i) => x.setAttribute("aria-selected", String(i === on))); value.value = rows[on]?.[0] ?? ""; words.textContent = value.value || ask.dataset.hint; ask.toggleAttribute("data-empty", !value.value); };
    show();
    // A finger does not need a line marked before it has touched one.
    const turn = popper(ask, pop, (keyboard) => { const x = lines()[Math.max(0, on)]; if (x) pop.scrollTop = Math.max(0, x.offsetTop - 120); if (keyboard) requestAnimationFrame(() => x?.focus({ preventScroll: true })); });
    glide(pop, "[role=option]"); keys(pop, lines);
    pop.addEventListener("focusin", (e: any) => { if (e.target.matches(":focus-visible")) e.target.scrollIntoView({ block: "nearest" }); }, { signal });
    const choose = (x: any) => { const at = lines().indexOf(x); if (at < 0) return; on = at; show(); turn(false, true); tell("changed", { picked: value.value }); };
    pop.addEventListener("click", (e: any) => choose(e.target.closest("[role=option]")), { signal });
    pop.addEventListener("keydown", (e: any) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(document.activeElement); } }, { signal });
    ask.addEventListener("keydown", (e: any) => { if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); turn(true, false, true); } }, { signal });
}

export type SelectProps = Omit<ComponentProps<"div">, "children" | "label" | "hint" | "choices" | "on"> & {
  /** Label. */
  label?: string;
  /** Before a choice. */
  hint?: string;
  /** Choice | small print. One per line, up to twenty. */
  choices?: string;
  /** Default option. 0 for none. */
  on?: number | string;
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function Select({
  label = "Service",
  hint = "Choose a service",
  choices = "Regular clean | from $89\nDeep clean | from $189\nEnd of lease | from $320\nWindows | from $60\nCarpets | from $75",
  on = "0",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: SelectProps) {
  const ref = useRef<HTMLDivElement>(null);
  const uid = useId();
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [label, hint, choices, on]);
  return (
    <div {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-select", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties} data-floats="">
      <style href="tlb-select-2eaa9d7c" precedence="tlb">
        {css}
      </style>
      <span className="tlb-select__name" id={`${uid}-n`}>{label}</span>
      <button type="button" className="tlb-select__ask" id={`${uid}-b`} aria-haspopup="listbox" aria-expanded="false" aria-labelledby={`${uid}-n ${uid}-b`} data-ask="" data-empty="" data-hint={hint}>
        <span data-words="">{hint}</span>
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path d="m7 10 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <div className="tlb-select__pop" role="listbox" aria-labelledby={`${uid}-n`} data-pop="" data-choices={choices} data-on-first={on}>
        <i data-glide="" role="none"></i>
      </div>
      <input type="hidden" name={label} data-value="" />
    </div>
  );
}
