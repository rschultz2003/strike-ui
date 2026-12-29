// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useId, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-feedback-tab { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-feedback-tab[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-feedback-tab[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-feedback-tab { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-feedback-tab { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-feedback-tab[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-feedback-tab[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-feedback-tab { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-feedback-tab[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-feedback-tab[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-feedback-tab { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-feedback-tab { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-feedback-tab[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-feedback-tab[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-feedback-tab, .tlb-feedback-tab *, .tlb-feedback-tab *::before, .tlb-feedback-tab *::after { box-sizing: border-box; }
.tlb-feedback-tab :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-feedback-tab :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-feedback-tab :where(label) { display: inline; } .tlb-feedback-tab :where(table) { box-shadow: none; }
.tlb-feedback-tab :where(ul, ol) { list-style: none; }
.tlb-feedback-tab :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-feedback-tab :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-feedback-tab :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-feedback-tab :where(img, svg, video) { display: block; max-width: 100%; } .tlb-feedback-tab :where(img, video) { height: auto; }
.tlb-feedback-tab [hidden] { display: none !important; }
:where(.tlb-feedback-tab) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-feedback-tab) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-feedback-tab) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-feedback-tab) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-feedback-tab ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-feedback-tab .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-feedback-tab .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-feedback-tab .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-feedback-tab .tlb__btn:active { transform: scale(var(--_press)); } .tlb-feedback-tab .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-feedback-tab .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-feedback-tab .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-feedback-tab :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-feedback-tab :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-feedback-tab :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-feedback-tab :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-feedback-tab :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-feedback-tab :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-feedback-tab) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-feedback-tab) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-feedback-tab) .tlb__in { --_side: 14px; } .tlb-feedback-tab .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-feedback-tab, .tlb-feedback-tab *, .tlb-feedback-tab *::before, .tlb-feedback-tab *::after, .tlb-feedback-tab *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-feedback-tab.tlb-feedback-tab { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-feedback-tab :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-feedback-tab .tlb__btn { border: 1px solid ButtonText; } }
.tlb.tlb-feedback-tab { width: min(100%, 380px); margin-inline: auto; padding: 0; background: none; } .tlb-feedback-tab__box { border-radius: 28px; background: var(--b-pane, var(--b-card)); box-shadow: var(--b-rim, 0 0 #0000), 0 0 0 1px color-mix(in srgb, var(--b-fg) 9%, transparent), 0 16px 40px -20px rgba(10, 20, 28, 0.36); overflow: clip; -webkit-backdrop-filter: var(--b-lens, none); backdrop-filter: var(--b-lens, none); } .tlb .tlb-feedback-tab__open { display: flex; align-items: center; gap: 12px; width: 100%; min-height: 56px; padding: 0 20px 0 24px; font-size: 18px; font-weight: 550; text-align: start; } .tlb-feedback-tab__open span { flex: 1; } .tlb-feedback-tab__open svg { transition: transform var(--b-open) var(--b-soft); } .tlb-feedback-tab__open[aria-expanded=true] svg { transform: rotate(45deg); } .tlb .tlb-feedback-tab__open:focus-visible { outline-offset: -4px; border-radius: 28px; }
.tlb-feedback-tab__more { display: grid; grid-template-rows: 0fr; visibility: hidden; --_fade: var(--_leave); transition: grid-template-rows var(--b-open) var(--b-move), visibility 0s var(--b-open); } .tlb-feedback-tab__more > form { min-height: 0; padding-inline: 16px; overflow: clip; opacity: 0; transition: opacity var(--b-tone) ease; } .tlb-feedback-tab__more[data-on] { grid-template-rows: 1fr; visibility: visible; transition: grid-template-rows var(--b-open) var(--b-soft), visibility 0s; } .tlb-feedback-tab__more[data-on] > form { opacity: 1; transition: opacity var(--b-open) ease 60ms; } .tlb-feedback-tab__more p[id] { padding: 4px 8px 0; font-size: 18px; }
.tlb-feedback-tab__kinds { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); gap: 4px; margin-top: 12px; } .tlb-feedback-tab__kinds label { position: relative; display: grid; place-items: center; min-height: 44px; padding: 0 4px; border-radius: 14px; background: color-mix(in srgb, var(--b-fg) 5%, var(--b-card)); font-size: 16px; font-weight: 500; text-align: center; cursor: pointer; transition: background-color var(--b-tone) ease, color var(--b-tone) ease; } .tlb-feedback-tab__kinds input { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: pointer; } .tlb-feedback-tab__kinds label:has(:checked) { background: color-mix(in srgb, var(--b-accent) 18%, var(--b-card)); } .tlb-feedback-tab__kinds label:has(:focus-visible) { outline: none; box-shadow: var(--_reach) !important; } .tlb .tlb-feedback-tab__more textarea { display: block; width: 100%; min-height: 112px; margin-top: 8px; padding: 16px; border: 0; border-radius: 18px; background: color-mix(in srgb, var(--b-fg) 5%, var(--b-card)); font-size: 17px; line-height: 1.45; resize: none; transition: box-shadow var(--b-tone) ease; } .tlb .tlb-feedback-tab__more textarea:focus { outline: none; box-shadow: var(--_typing); } .tlb-feedback-tab__more textarea::placeholder { color: var(--_soft); opacity: 1; } .tlb-feedback-tab__more .tlb__btn { width: 100%; min-height: 52px; margin: 8px 0 16px; } .tlb-feedback-tab__say { padding-inline: 24px; font-size: 17px; } .tlb-feedback-tab__say { display: grid; grid-template-rows: 0fr; transition: grid-template-rows var(--b-open) var(--b-move); } .tlb-feedback-tab__say > span { min-height: 0; overflow: clip; visibility: hidden; --_fade: var(--_leave); opacity: 0; transition: opacity var(--b-tone) ease, visibility 0s var(--b-open); } .tlb-feedback-tab__say > span::before { content: ""; display: block; height: 0px; } .tlb-feedback-tab__say[data-on] { grid-template-rows: 1fr; transition-timing-function: var(--b-soft); } .tlb-feedback-tab__say[data-on] > span { visibility: visible; opacity: 1; transition: opacity var(--b-open) ease 80ms, visibility 0s; } .tlb-feedback-tab__say > span::after { content: ""; display: block; height: 20px; } @media (forced-colors: active) { .tlb-feedback-tab__kinds label:has(:checked) { outline: 2px solid Highlight; } }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-feedback-tab:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-feedback-tab:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-feedback-tab:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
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
    const open = root.querySelector("[data-open]"), more = root.querySelector("[data-more]"), form = root.querySelector("form"), kinds = root.querySelector("[data-kinds]"), words = root.querySelector("textarea"), say = root.querySelector("[data-say]"), go = root.querySelector("[type=submit]");
    kinds.replaceChildren(...kinds.dataset.kinds.split(",").map((t: string) => t.trim()).filter(Boolean).slice(0, 4).map((t: string, i: number) => { const l = document.createElement("label"), box = Object.assign(document.createElement("input"), { type: "radio", name: kinds.dataset.name, value: t, checked: !i }); l.append(box, t); return l; }));
    const turn = (on: boolean) => { more.toggleAttribute("data-on", on); open.setAttribute("aria-expanded", String(on)); if (on) say.removeAttribute("data-on"); };
    open.addEventListener("click", () => { const on = !more.hasAttribute("data-on"); turn(on); if (on && matchMedia("(pointer: fine)").matches && !(window as any).tlbDemo) words.focus({ preventScroll: true }); }, { signal });
    root.addEventListener("keydown", (e: any) => { if (e.key === "Escape" && more.hasAttribute("data-on")) { turn(false); open.focus({ preventScroll: true }); } }, { signal });
    form.addEventListener("submit", async (e: any) => {
      e.preventDefault(); if (!words.value.trim()) return words.focus(); go.disabled = true; let said = ""; const kind = kinds.querySelector("input:checked")?.value ?? "";
      try { const how: any = await deliver(form.dataset.to, form.dataset.title + (kind ? ": " + kind : ""), [["Type", kind], ["Message", words.value.trim()], ["Page", location.href]]); said = handedOver[how] ?? form.dataset.sent; words.value = ""; turn(false); } catch { said = "That did not go through. Please try again."; }
      say.firstElementChild.textContent = said; say.setAttribute("data-on", ""); go.disabled = false;
    }, { signal });
    if ((window as any).tlbDemo === "open") { const t = setTimeout(() => turn(true), 500); signal.addEventListener("abort", () => clearTimeout(t)); }
}

export type FeedbackTabProps = Omit<ComponentProps<"div">, "children" | "button" | "heading" | "kinds" | "hint" | "send" | "to" | "sent"> & {
  /** Button. */
  button?: string;
  /** Heading. */
  heading?: string;
  /** Types. Separated by commas, up to 4. */
  kinds?: string;
  /** Placeholder. */
  hint?: string;
  /** Send button. */
  send?: string;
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

export function FeedbackTab({
  button = "Feedback",
  heading = "What’s on your mind?",
  kinds = "Problem, Idea, Question",
  hint = "Tell us what happened",
  send = "Send",
  to = "hello@example.com",
  sent = "Thanks. We read every one.",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: FeedbackTabProps) {
  const ref = useRef<HTMLDivElement>(null);
  const uid = useId();
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [button, heading, kinds, hint, send, to, sent]);
  return (
    <div {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-feedback-tab", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties}>
      <style href="tlb-feedback-tab-49b9ae5b" precedence="tlb">
        {css}
      </style>
      <div className="tlb-feedback-tab__box">
        <button type="button" className="tlb-feedback-tab__open" aria-expanded="false" aria-controls={`${uid}-m`} data-open="">
          <span>{button}</span>
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
            <path d="M12 5.500v13M5.500 12h13" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <div className="tlb-feedback-tab__more" id={`${uid}-m`} data-more="">
          <form data-to={to} data-sent={sent} data-title={button} noValidate>
            <p id={`${uid}-h`}>{heading}</p>
            <div className="tlb-feedback-tab__kinds" role="radiogroup" aria-labelledby={`${uid}-h`} data-kinds={kinds} data-name={`${uid}-k`}></div>
            <textarea rows={4} maxLength={2000} placeholder={hint} aria-label={hint}></textarea>
            <button type="submit" className="tlb__btn">{send}</button>
          </form>
        </div>
        <p className="tlb-feedback-tab__say" role="status" data-say="">
          <span></span>
        </p>
      </div>
    </div>
  );
}
