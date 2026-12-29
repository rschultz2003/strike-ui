// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useId, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-profile-menu { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-profile-menu[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-profile-menu[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-profile-menu { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-profile-menu { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-profile-menu[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-profile-menu[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-profile-menu { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-profile-menu[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-profile-menu[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-profile-menu { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-profile-menu { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-profile-menu[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-profile-menu[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-profile-menu, .tlb-profile-menu *, .tlb-profile-menu *::before, .tlb-profile-menu *::after { box-sizing: border-box; }
.tlb-profile-menu :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-profile-menu :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-profile-menu :where(label) { display: inline; } .tlb-profile-menu :where(table) { box-shadow: none; }
.tlb-profile-menu :where(ul, ol) { list-style: none; }
.tlb-profile-menu :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-profile-menu :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-profile-menu :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-profile-menu :where(img, svg, video) { display: block; max-width: 100%; } .tlb-profile-menu :where(img, video) { height: auto; }
.tlb-profile-menu [hidden] { display: none !important; }
:where(.tlb-profile-menu) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-profile-menu) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-profile-menu) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-profile-menu) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-profile-menu ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-profile-menu .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-profile-menu .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-profile-menu .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-profile-menu .tlb__btn:active { transform: scale(var(--_press)); } .tlb-profile-menu .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-profile-menu .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-profile-menu .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-profile-menu :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-profile-menu :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-profile-menu :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-profile-menu :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-profile-menu :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-profile-menu :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-profile-menu) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-profile-menu) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-profile-menu) .tlb__in { --_side: 14px; } .tlb-profile-menu .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-profile-menu, .tlb-profile-menu *, .tlb-profile-menu *::before, .tlb-profile-menu *::after, .tlb-profile-menu *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-profile-menu.tlb-profile-menu { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-profile-menu :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-profile-menu .tlb__btn { border: 1px solid ButtonText; } }
.tlb.tlb-profile-menu { width: min(100%, 296px); min-height: 60px; margin-inline: auto; padding: 0; background: none; }
.tlb .tlb-profile-menu__open { display: flex; align-items: center; gap: 12px; margin-inline-start: auto; padding: 4px 12px 4px 4px; border-radius: 99px; background: var(--b-pane, var(--b-card)); box-shadow: var(--b-rim, 0 0 #0000), 0 0 0 1px color-mix(in srgb, var(--b-fg) 9%, transparent), 0 8px 20px -14px rgba(10, 20, 28, 0.4); font-size: 17px; font-weight: 550; -webkit-backdrop-filter: var(--b-lens, none); backdrop-filter: var(--b-lens, none); } .tlb-profile-menu__face { flex: none; display: grid; place-items: center; width: 44px; height: 44px; border-radius: 99px; background: var(--_wall); color: var(--_onwall); font-size: 17px; font-weight: 600; overflow: clip; } .tlb-profile-menu__face img { width: 100%; height: 100%; object-fit: cover; } .tlb-profile-menu__open > svg { color: var(--_soft); transition: transform var(--b-open) var(--b-soft); } .tlb-profile-menu__open[aria-expanded="true"] > svg { transform: rotate(180deg); }
.tlb-profile-menu__menu { margin-top: 8px; padding: 8px; border-radius: min(var(--b-round), 24px); background: var(--b-pane, var(--b-card)); box-shadow: var(--b-rim, 0 0 #0000), var(--_lift); transform-origin: calc(100% - 28px) -20px; transition: opacity var(--b-shut) ease, transform var(--b-open) var(--b-sheet), visibility 0s; -webkit-backdrop-filter: var(--b-lens, none); backdrop-filter: var(--b-lens, none); } .tlb-profile-menu__menu[data-shut] { visibility: hidden; --_fade: var(--_leave); opacity: 0; transform: translateY(calc(-8px * var(--b-far, 1))) scale(calc(1 - 0.05 * var(--b-far, 1))); transition: opacity var(--b-shut) ease, transform var(--b-shut) ease, visibility 0s var(--b-shut); } .tlb-profile-menu__who { padding: 12px 16px 16px; } .tlb-profile-menu__who b { display: block; font-size: 18px; font-weight: 600; letter-spacing: -0.015em; } .tlb-profile-menu__who span { color: var(--_soft); font-size: 16px; overflow-wrap: anywhere; } .tlb.tlb-profile-menu:has([aria-expanded="true"]) { z-index: 30; } .tlb-profile-menu:not([data-room]) .tlb-profile-menu__menu { position: absolute; top: calc(100% + 8px); inset-inline: 0; margin: 0; } .tlb-profile-menu:not([data-room])[data-up] .tlb-profile-menu__menu { top: auto; bottom: calc(100% + 8px); transform-origin: calc(100% - 36px) calc(100% + 20px); }
.tlb .tlb-profile-menu__menu a { display: flex; align-items: center; gap: 12px; min-height: 48px; padding: 8px 16px; border-radius: min(var(--b-round), 16px); color: inherit; font-size: 17px; text-decoration: none; transition: background-color var(--b-tone) ease; } .tlb-profile-menu__menu a svg { flex: none; color: var(--_ink); } @media (hover: hover) and (pointer: fine) { .tlb .tlb-profile-menu__menu a:hover { background: color-mix(in srgb, var(--b-accent) 9%, var(--b-card)); } } .tlb-profile-menu__out { margin-top: 8px; padding-top: 8px; border-top: 1px solid color-mix(in srgb, var(--b-fg) 11%, transparent); }
.tlb-profile-menu__face > * { --b-card: var(--b-firm); --b-pane: var(--b-firm-pane); --b-under: var(--b-firm-under); --b-thick: var(--b-firm-pane); }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-profile-menu:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-profile-menu:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-profile-menu:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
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

    const go = root.querySelector("[data-open]"), menu = root.querySelector("[data-menu]"), first = root.querySelector("[data-first]"), letters = root.querySelector("[data-letters]"), links = [...menu.querySelectorAll("a")] as any[], words = first.dataset.name.trim().split(/\s+/);
    first.textContent = words[0];
    if (letters) letters.textContent = (words[0]!.slice(0, 1) + (words.length > 1 ? words[words.length - 1]!.slice(0, 1) : "")).toUpperCase();
    // On a page it floats over what is below it, or above when there is more room there. In a preview it gets a place of its own.
    root.toggleAttribute("data-room", Boolean((window as any).tlbDemo));
    const aim = () => { const b = root.getBoundingClientRect(), under = innerHeight - b.bottom; root.toggleAttribute("data-up", under < menu.offsetHeight + 16 && b.top > under); };
    const turn = (on: boolean) => { if (on) aim(); menu.toggleAttribute("data-shut", !on); go.setAttribute("aria-expanded", String(on)); }, open = () => !menu.hasAttribute("data-shut");
    go.addEventListener("click", () => turn(!open()), { signal });
    root.addEventListener("keydown", (e: any) => {
      if (e.key === "Escape" && open()) { turn(false); return go.focus(); }
      const at = links.indexOf(document.activeElement), to = ({ ArrowDown: at + 1, ArrowUp: at < 0 ? links.length - 1 : at - 1, Home: 0, End: links.length - 1 } as Record<string, number>)[e.key];
      if (to === undefined || (at < 0 && e.target !== go)) return;
      e.preventDefault();
      if (!open()) turn(true);
      requestAnimationFrame(() => links[(to + links.length) % links.length].focus());
    }, { signal });
    addEventListener("pointerdown", (e: any) => { if (open() && !root.contains(e.target)) turn(false); }, { signal });
    root.addEventListener("focusout", (e: any) => { if (e.relatedTarget && !root.contains(e.relatedTarget)) turn(false); }, { signal });
    if ((window as any).tlbDemo === "open") { const t = setTimeout(() => turn(true), 500); signal.addEventListener("abort", () => clearTimeout(t)); }
}

export type ProfileMenuProps = Omit<ComponentProps<"nav">, "children" | "name" | "mail" | "face" | "item1" | "item1Link" | "item2" | "item2Link" | "item3" | "item3Link" | "item4" | "item4Link" | "out" | "outLink"> & {
  /** Name. */
  name?: string;
  /** Email. */
  mail?: string;
  /** Photo. Leave empty to hide it. */
  face?: string;
  /** Link 1. */
  item1?: string;
  /** Link 1 goes to. */
  item1Link?: string;
  /** Link 2. Leave empty to hide it. */
  item2?: string;
  /** Link 2 goes to. */
  item2Link?: string;
  /** Link 3. Leave empty to hide it. */
  item3?: string;
  /** Link 3 goes to. */
  item3Link?: string;
  /** Link 4. Leave empty to hide it. */
  item4?: string;
  /** Link 4 goes to. */
  item4Link?: string;
  /** Log out text. */
  out?: string;
  /** Log out link. */
  outLink?: string;
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function ProfileMenu({
  name = "Ana Marsh",
  mail = "ana@example.com",
  face = "",
  item1 = "Your profile",
  item1Link = "#",
  item2 = "Settings",
  item2Link = "#",
  item3 = "Billing",
  item3Link = "#",
  item4 = "Help",
  item4Link = "#",
  out = "Log out",
  outLink = "#",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: ProfileMenuProps) {
  const ref = useRef<HTMLElement>(null);
  const uid = useId();
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [name, mail, face, item1, item1Link, item2, item2Link, item3, item3Link, item4, item4Link, out, outLink]);
  return (
    <nav {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-profile-menu", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties} aria-label={name}>
      <style href="tlb-profile-menu-7e9e7734" precedence="tlb">
        {css}
      </style>
      <button type="button" className="tlb-profile-menu__open" aria-expanded="false" aria-controls={`${uid}-m`} data-open="">
        <span className="tlb-profile-menu__face" aria-hidden="true">
          {face ? (
            <img src={safe(face)} alt="" />
          ) : null}
          {!face ? (
            <span data-letters=""></span>
          ) : null}
        </span>
        <span data-first="" data-name={name}>{name}</span>
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path d="m6 9.500 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <div className="tlb-profile-menu__menu" id={`${uid}-m`} data-menu="" data-shut="">
        <p className="tlb-profile-menu__who">
          <b>{name}</b>
          <span>{mail}</span>
        </p>
        <ul>
          {item1 ? (
            <li>
              <a href={safe(item1Link)}><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M9.500 11.500a3.200 3.200 0 1 0 0-6.400 3.200 3.200 0 0 0 0 6.400ZM3.800 19c.3-3.200 2.500-5 5.700-5s5.400 1.800 5.700 5M16 11.300a2.700 2.700 0 1 0-.8-5.300M17.300 14.200c1.800.6 2.900 2.200 3.100 4.800" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>{item1}</a>
            </li>
          ) : null}
          {item2 ? (
            <li>
              <a href={safe(item2Link)}><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 15.200a3.200 3.200 0 1 0 0-6.400 3.200 3.200 0 0 0 0 6.400ZM12 3.800v2.400M12 17.800v2.400M3.800 12h2.400M17.800 12h2.400M6.200 6.200l1.700 1.700M16.100 16.100l1.700 1.700M17.800 6.200l-1.700 1.700M7.900 16.100l-1.700 1.700" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>{item2}</a>
            </li>
          ) : null}
          {item3 ? (
            <li>
              <a href={safe(item3Link)}><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M7 3.800h6.500L18 8.300v11.900H7ZM13.500 3.800v4.500H18M10 12.500h5M10 16h5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>{item3}</a>
            </li>
          ) : null}
          {item4 ? (
            <li>
              <a href={safe(item4Link)}><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4.500 6.500h15v10.500h-8l-4 3.500V17h-3Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>{item4}</a>
            </li>
          ) : null}
        </ul>
        <p className="tlb-profile-menu__out">
          <a href={safe(outLink)}><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M13.500 5H6v14h7.500M10.500 12H20M16.500 8.500 20 12l-3.500 3.500" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round" /></svg>{out}</a>
        </p>
      </div>
    </nav>
  );
}
