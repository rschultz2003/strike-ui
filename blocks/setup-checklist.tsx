// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useId, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-setup-checklist { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-setup-checklist[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-setup-checklist[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-setup-checklist { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-setup-checklist { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-setup-checklist[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-setup-checklist[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-setup-checklist { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-setup-checklist[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-setup-checklist[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-setup-checklist { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-setup-checklist { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-setup-checklist[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-setup-checklist[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-setup-checklist, .tlb-setup-checklist *, .tlb-setup-checklist *::before, .tlb-setup-checklist *::after { box-sizing: border-box; }
.tlb-setup-checklist :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-setup-checklist :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-setup-checklist :where(label) { display: inline; } .tlb-setup-checklist :where(table) { box-shadow: none; }
.tlb-setup-checklist :where(ul, ol) { list-style: none; }
.tlb-setup-checklist :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-setup-checklist :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-setup-checklist :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-setup-checklist :where(img, svg, video) { display: block; max-width: 100%; } .tlb-setup-checklist :where(img, video) { height: auto; }
.tlb-setup-checklist [hidden] { display: none !important; }
:where(.tlb-setup-checklist) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-setup-checklist) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-setup-checklist) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-setup-checklist) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-setup-checklist ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-setup-checklist .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-setup-checklist .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-setup-checklist .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-setup-checklist .tlb__btn:active { transform: scale(var(--_press)); } .tlb-setup-checklist .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-setup-checklist .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-setup-checklist .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-setup-checklist :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-setup-checklist :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-setup-checklist :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-setup-checklist :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-setup-checklist :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-setup-checklist :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-setup-checklist) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-setup-checklist) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-setup-checklist) .tlb__in { --_side: 14px; } .tlb-setup-checklist .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-setup-checklist, .tlb-setup-checklist *, .tlb-setup-checklist *::before, .tlb-setup-checklist *::after, .tlb-setup-checklist *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-setup-checklist.tlb-setup-checklist { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-setup-checklist :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-setup-checklist .tlb__btn { border: 1px solid ButtonText; } }
.tlb.tlb-setup-checklist { padding: clamp(20px, 3vw, 32px); border-radius: var(--b-round); background: var(--b-pane, var(--b-card)); box-shadow: var(--b-rim, 0 0 #0000), 0 0 0 1px color-mix(in srgb, var(--b-fg) 7%, transparent), 0 1px 2px rgba(10, 20, 28, 0.05), 0 16px 40px -20px rgba(10, 20, 28, 0.24); -webkit-backdrop-filter: var(--b-lens, none); backdrop-filter: var(--b-lens, none); }
.tlb-setup-checklist__card { width: 100%; } .tlb-setup-checklist__top { display: flex; align-items: baseline; justify-content: space-between; gap: 16px; } .tlb-setup-checklist__top h3 { font-family: var(--b-heading, inherit); font-size: calc(clamp(24px, 6cqi, 30px) * var(--b-scale, 1)); font-weight: 550; line-height: 1.1; letter-spacing: -0.036em; } .tlb-setup-checklist__top p { color: var(--_soft); font-size: 17px; text-align: end; }
.tlb-setup-checklist__far { height: 2px; margin-top: 16px; background: color-mix(in srgb, var(--b-fg) 14%, var(--b-bg)); overflow: clip; } .tlb-setup-checklist__far i { --_fade: transform; display: block; height: 100%; background: var(--b-accent); transform: scaleX(var(--full, 0)); transform-origin: left; transition: transform var(--b-open) var(--b-soft); }
.tlb-setup-checklist__step { position: relative; display: grid; grid-template-columns: 26px minmax(0, 1fr) auto; align-items: center; column-gap: 16px; padding-block: 16px; border-top: 1px solid color-mix(in srgb, var(--b-fg) 11%, transparent); } .tlb-setup-checklist__step:first-child { border-top: 0; }
.tlb-setup-checklist__step input { position: absolute; inset: 0 50px 0 0; width: calc(100% - 50px); height: 100%; margin: 0; opacity: 0; cursor: pointer; } .tlb-setup-checklist__box { display: grid; place-items: center; width: 26px; height: 26px; border-radius: 99px; box-shadow: inset 0 0 0 1.500px color-mix(in srgb, var(--b-fg) 50%, var(--b-bg)); color: var(--b-on); transition: box-shadow 160ms var(--b-soft); } .tlb-setup-checklist__box path { stroke-dasharray: 22; stroke-dashoffset: 22; transition: stroke-dashoffset var(--b-open) 40ms var(--b-soft); } .tlb-setup-checklist__step:has(:checked) .tlb-setup-checklist__box { box-shadow: inset 0 0 0 13px var(--b-accent); } .tlb-setup-checklist__step:has(:checked) .tlb-setup-checklist__box path { stroke-dashoffset: 0; } .tlb-setup-checklist__step:has(input:focus-visible) .tlb-setup-checklist__box { outline: none; box-shadow: var(--_reach) !important; }
.tlb-setup-checklist__step b { --_fade: transform, color; position: relative; justify-self: start; font-size: 19px; font-weight: 500; line-height: 1.35; letter-spacing: -0.015em; transition: color var(--b-tone) ease; } .tlb-setup-checklist__step b::after { content: ""; position: absolute; left: 0; right: 0; top: 54%; height: 1.500px; background: currentColor; transform: scaleX(0); transform-origin: left; transition: transform var(--b-open) var(--b-soft); } .tlb-setup-checklist__step:has(:checked) b { color: var(--_soft); } .tlb-setup-checklist__step:has(:checked) b::after { transform: none; } .tlb-setup-checklist__step small { display: block; color: var(--_soft); font-size: 16px; }
.tlb-setup-checklist__step a { position: relative; display: grid; align-items: center; justify-items: end; width: 44px; height: 44px; border-radius: 99px; color: inherit; transition: opacity var(--b-shut) ease, transform var(--b-shut) var(--b-soft), visibility 0s; } .tlb-setup-checklist__step:has(:checked) a { visibility: hidden; --_fade: var(--_leave); opacity: 0; transform: translateX(calc(-10px * var(--b-far, 1))); transition: opacity var(--b-shut) ease, transform var(--b-shut) var(--b-soft), visibility 0s 200ms; }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-setup-checklist:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-setup-checklist:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-setup-checklist:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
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
    // One thing becomes another in the same place: the old one thins out as the new one comes into focus over it.
    const breathe = (x: any, change: () => void) => {
      if (!x.getClientRects().length) return change();
      x.breath?.remove();
      const was = x.cloneNode(true);
      was.setAttribute("aria-hidden", "true");
      was.style.cssText += ";position:absolute;margin:0;pointer-events:none;left:" + x.offsetLeft + "px;top:" + x.offsetTop + "px;width:" + x.offsetWidth + "px";
      x.after(was);
      x.breath = was;
      change();
      was.animate([{ opacity: 1, filter: "blur(0px)" }, { opacity: 0, filter: "blur(2px)" }], { duration: slow(150), easing: "ease-out", fill: "forwards" }).finished.then(() => was.remove(), () => was.remove());
      x.animate([{ opacity: 0, filter: "blur(2px)", transform: "translateY(" + far(0.07) + "em)" }, { opacity: 1, filter: "blur(0px)", transform: "none" }], { duration: slow(260), delay: slow(40), easing: SOFT, fill: "backwards" });
    };
    const reel = (x: any, words: string, how: { still(): boolean; pace?: number; spin?: boolean }) => {
      const was: string = x.reel ? x.reel.words : x.textContent;
      if (was === words) return;
      const land = () => { cancelAnimationFrame(x.reel?.frame); x.reel = null; x.textContent = words; x.removeAttribute("aria-busy"); };
      if (how.still() || !was.trim() || !x.getClientRects().length) return land();
      // Not a span: many pages have rules for a span inside a heading or a price, and those would dress the digits too.
      const span = (css: string, text = "") => { const e = document.createElement("bdi"); e.style.cssText = css; e.textContent = text; e.dataset.roll = ""; return e; };
      // What there is in a text, piece by piece, each with a name that says where it belongs.
      const parts = (text: string) => {
        const out: { key: string; text: string; digit: boolean; up: number }[] = [];
        let n = 0;
        for (const [t] of text.matchAll(/\d+(?:[.,]\d+)*|[^\d]+/g)) {
          if (!/\d/.test(t)) { out.push({ key: n + t, text: t, digit: false, up: 0 }); continue; }
          n++;
          const whole = t.replace(/[.,]\d{1,2}$/, "").length;
          [...t].forEach((c, i) => out.push({ key: n + "#" + (i - whole) + (/\d/.test(c) ? "" : c), text: c, digit: /\d/.test(c), up: Number(t.replace(/[.,](?=\d{3})/g, "").replace(",", ".")) }));
        }
        return out;
      };
      let it = x.reel;
      const make = (p: any, open: number) => {
        // A line of its own height, so the digit before and the one after are out of sight however close the lines of this text are.
        const el = span("display:inline-grid;grid-template-columns:100%;justify-items:center;line-height:1.3;padding-block:.12em;margin-block:" + ((it.line - 1.3) / 2 - 0.12) + "em;-webkit-mask-image:linear-gradient(#0000,#000 .2em,#000 calc(100% - .2em),#0000);mask-image:linear-gradient(#0000,#000 .2em,#000 calc(100% - .2em),#0000)");
        const a = span("grid-area:1/1", p.text), b = span("grid-area:1/1");
        el.append(a, b);
        return { el, a, b, digit: p.digit, text: p.text, at: Number(p.text) || 0, v: 0, to: Number(p.text) || 0, open, ov: 0, full: 1, up: p.up };
      };
      if (!it) {
        it = x.reel = { cols: new Map(), room: span("display:inline-flex;align-items:baseline;white-space:pre"), widths: new Map(), frame: 0, last: 0, line: parseFloat(getComputedStyle(x).lineHeight) / parseFloat(getComputedStyle(x).fontSize) || 1.3 };
        for (const p of parts(was)) { const c = make(p, 1); it.cols.set(p.key, c); it.room.append(c.el); }
        x.setAttribute("aria-busy", "true");
        x.replaceChildren(it.room);
      }
      it.words = words;
      const wide = (t: string) => {
        if (!it.widths.has(t)) { const m = span("position:absolute;visibility:hidden;white-space:pre", t); it.room.append(m); it.widths.set(t, m.getBoundingClientRect().width / (it.room.getBoundingClientRect().height / it.room.offsetHeight || 1)); m.remove(); }
        return it.widths.get(t);
      };
      const next = parts(words), keys = new Set(next.map((p) => p.key));
      let before: any = null;
      for (const p of next) {
        let c = it.cols.get(p.key);
        if (!c) { c = make(p.digit ? { ...p, text: "0" } : p, 0); it.cols.set(p.key, c); if (before) before.el.after(c.el); else it.room.prepend(c.el); }
        if (p.digit) { const d = Number(p.text), more = how.spin && before?.digit ? 10 : 0, now = Math.round(c.at), here = ((now % 10) + 10) % 10; c.to = now + (p.up >= c.up ? ((d - here + 10) % 10) + more : -((here - d + 10) % 10)); c.up = p.up; }
        c.full = 1;
        before = c;
      }
      it.cols.forEach((c: any, key: string) => { if (!keys.has(key)) c.full = 0; });
      // Lands without a bounce. The places further left take a little longer, so they follow one another.
      const pull = (at: number, v: number, to: number, w: number, dt: number) => { const d = at - to, e = Math.exp(-w * dt), k = (v + w * d) * dt; return [to + (d + k) * e, (v - w * k) * e] as const; };
      const step = (t: number) => {
        const dt = it.last ? Math.min(0.034, (t - it.last) / 1000) : 0.008;
        it.last = t;
        let busy = false, i = it.cols.size;
        it.cols.forEach((c: any, key: string) => {
          const w = (12.5 - Math.min(5, --i) * 0.7) / (how.pace ?? 1);
          [c.open, c.ov] = pull(c.open, c.ov, c.full, w * 1.2, dt);
          if (c.digit) [c.at, c.v] = pull(c.at, c.v, c.to, w, dt);
          if (Math.abs(c.open - c.full) > 0.004 || Math.abs(c.at - c.to) > 0.004) busy = true;
          else if (!c.full) { c.el.remove(); it.cols.delete(key); return; }
          let size = 0;
          if (c.digit) {
            const low = Math.floor(c.at + 0.002), f = Math.max(0, c.at - low), one = String(((low % 10) + 10) % 10), two = String((((low + 1) % 10) + 10) % 10);
            if (c.a.textContent !== one) c.a.textContent = one;
            if (c.b.textContent !== two) c.b.textContent = two;
            c.a.style.transform = "translateY(" + -f * 100 + "%)";
            c.b.style.transform = "translateY(" + (1 - f) * 100 + "%)";
            size = wide(one) * (1 - f) + wide(two) * f;
          } else size = wide(c.text);
          c.el.style.width = size * c.open + "px";
          c.el.style.opacity = String(Math.min(1, c.open));
        });
        if (busy && x.isConnected) it.frame = requestAnimationFrame(step); else { words = it.words; land(); }
      };
      if (!it.frame) step(performance.now());
    };
    // A number that changes rolls to its new value, one place at a time, like a counter. With less motion the old one fades into the new one.
    const roll = (x: any, words: string, pace = 1, spin = false) => {
      const was = x.reel?.words ?? x.textContent;
      if (was === words) return;
      if (far(1) && /\d/.test(was) && /\d/.test(words)) return reel(x, words, { still, pace: slow(pace), spin });
      if (x.reel) { x.textContent = x.reel.words; cancelAnimationFrame(x.reel.frame); x.reel = null; x.removeAttribute("aria-busy"); }
      breathe(x, () => { x.textContent = words; });
    };
    const card = root.querySelector("[data-card]");
    const boxes = [...root.querySelectorAll("input")];
    const key = "checklist:" + card.dataset.name;
    const demo = (window as any).tlbDemo;
    try { const kept = demo ? null : JSON.parse(localStorage.getItem(key) ?? "null"); if (Array.isArray(kept)) boxes.forEach((b: any, i) => { b.checked = Boolean(kept[i]); }); } catch { /* Starts fresh when storage is off. */ }
    const tell = (first = false) => {
      const done = boxes.filter((b: any) => b.checked).length;
      card.style.setProperty("--full", String(done / (boxes.length || 1)));
      card.toggleAttribute("data-all", done === boxes.length);
      const say = root.querySelector("[data-say]"), words = done === boxes.length ? card.dataset.done : done + " of " + boxes.length + " done";
      if (first) say.textContent = words; else roll(say, words);
    };
    root.addEventListener("change", () => { tell(); try { if (!demo) localStorage.setItem(key, JSON.stringify(boxes.map((b: any) => b.checked))); } catch { /* It still works for this visit. */ } }, { signal });
    tell(true);
}

export type SetupChecklistProps = Omit<ComponentProps<"section">, "children" | "title" | "done" | "step1" | "about1" | "link1" | "step2" | "about2" | "link2" | "step3" | "about3" | "link3" | "step4" | "about4" | "link4" | "step5" | "about5" | "link5"> & {
  /** Title. */
  title?: string;
  /** Completed text. */
  done?: string;
  /** Step 1. */
  step1?: string;
  /** Step 1: description. Leave empty to hide it. */
  about1?: string;
  /** Step 1: link. */
  link1?: string;
  /** Step 2. */
  step2?: string;
  /** Step 2: description. Leave empty to hide it. */
  about2?: string;
  /** Step 2: link. */
  link2?: string;
  /** Step 3. Leave empty to hide it. */
  step3?: string;
  /** Step 3: description. Leave empty to hide it. */
  about3?: string;
  /** Step 3: link. */
  link3?: string;
  /** Step 4. Leave empty to hide it. */
  step4?: string;
  /** Step 4: description. Leave empty to hide it. */
  about4?: string;
  /** Step 4: link. */
  link4?: string;
  /** Step 5. Leave empty to hide it. */
  step5?: string;
  /** Step 5: description. Leave empty to hide it. */
  about5?: string;
  /** Step 5: link. */
  link5?: string;
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function SetupChecklist({
  title = "Get started",
  done = "You’re ready to go.",
  step1 = "Add your logo",
  about1 = "Shown on your quotes and invoices.",
  link1 = "#",
  step2 = "Connect your bank",
  about2 = "Match payments to invoices automatically.",
  link2 = "#",
  step3 = "Invite your team",
  about3 = "We’ll email them an invite.",
  link3 = "#",
  step4 = "Send your first invoice",
  about4 = "Send a test to yourself first.",
  link4 = "#",
  step5 = "",
  about5 = "",
  link5 = "#",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: SetupChecklistProps) {
  const ref = useRef<HTMLElement>(null);
  const uid = useId();
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [title, done, step1, about1, link1, step2, about2, link2, step3, about3, link3, step4, about4, link4, step5, about5, link5]);
  return (
    <section {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-setup-checklist", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties}>
      <style href="tlb-setup-checklist-defef3c4" precedence="tlb">
        {css}
      </style>
      <div className="tlb-setup-checklist__card" data-card="" data-name={title} data-done={done}>
        <div className="tlb-setup-checklist__top">
          <h3>{title}</h3>
          <p data-say="" role="status"></p>
        </div>
        <div className="tlb-setup-checklist__far" aria-hidden="true">
          <i></i>
        </div>
        <ul>
          {step1 ? (
            <li className="tlb-setup-checklist__step">
              <input type="checkbox" id={`${uid}-1`} defaultChecked />
              <span className="tlb-setup-checklist__box" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                  <path d="m5.500 12.500 4.200 4.200L18.500 7.500" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <label htmlFor={`${uid}-1`}>
                <b>{step1}</b>
                {about1 ? (
                  <small>{about1}</small>
                ) : null}
              </label>
              <a href={safe(link1)} aria-label={`Go: ${step1}`}>
                <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                  <path d="M9 5.500 15.500 12 9 18.500" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </li>
          ) : null}
          {step2 ? (
            <li className="tlb-setup-checklist__step">
              <input type="checkbox" id={`${uid}-2`} />
              <span className="tlb-setup-checklist__box" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                  <path d="m5.500 12.500 4.200 4.200L18.500 7.500" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <label htmlFor={`${uid}-2`}>
                <b>{step2}</b>
                {about2 ? (
                  <small>{about2}</small>
                ) : null}
              </label>
              <a href={safe(link2)} aria-label={`Go: ${step2}`}>
                <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                  <path d="M9 5.500 15.500 12 9 18.500" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </li>
          ) : null}
          {step3 ? (
            <li className="tlb-setup-checklist__step">
              <input type="checkbox" id={`${uid}-3`} />
              <span className="tlb-setup-checklist__box" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                  <path d="m5.500 12.500 4.200 4.200L18.500 7.500" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <label htmlFor={`${uid}-3`}>
                <b>{step3}</b>
                {about3 ? (
                  <small>{about3}</small>
                ) : null}
              </label>
              <a href={safe(link3)} aria-label={`Go: ${step3}`}>
                <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                  <path d="M9 5.500 15.500 12 9 18.500" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </li>
          ) : null}
          {step4 ? (
            <li className="tlb-setup-checklist__step">
              <input type="checkbox" id={`${uid}-4`} />
              <span className="tlb-setup-checklist__box" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                  <path d="m5.500 12.500 4.200 4.200L18.500 7.500" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <label htmlFor={`${uid}-4`}>
                <b>{step4}</b>
                {about4 ? (
                  <small>{about4}</small>
                ) : null}
              </label>
              <a href={safe(link4)} aria-label={`Go: ${step4}`}>
                <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                  <path d="M9 5.500 15.500 12 9 18.500" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </li>
          ) : null}
          {step5 ? (
            <li className="tlb-setup-checklist__step">
              <input type="checkbox" id={`${uid}-5`} />
              <span className="tlb-setup-checklist__box" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                  <path d="m5.500 12.500 4.200 4.200L18.500 7.500" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <label htmlFor={`${uid}-5`}>
                <b>{step5}</b>
                {about5 ? (
                  <small>{about5}</small>
                ) : null}
              </label>
              <a href={safe(link5)} aria-label={`Go: ${step5}`}>
                <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                  <path d="M9 5.500 15.500 12 9 18.500" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </li>
          ) : null}
        </ul>
      </div>
    </section>
  );
}
