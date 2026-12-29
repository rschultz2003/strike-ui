// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useId, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-leaves-at { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-leaves-at[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-leaves-at[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-leaves-at { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-leaves-at { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-leaves-at[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-leaves-at[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-leaves-at { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-leaves-at[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-leaves-at[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-leaves-at { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-leaves-at { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-leaves-at[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-leaves-at[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-leaves-at, .tlb-leaves-at *, .tlb-leaves-at *::before, .tlb-leaves-at *::after { box-sizing: border-box; }
.tlb-leaves-at :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-leaves-at :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-leaves-at :where(label) { display: inline; } .tlb-leaves-at :where(table) { box-shadow: none; }
.tlb-leaves-at :where(ul, ol) { list-style: none; }
.tlb-leaves-at :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-leaves-at :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-leaves-at :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-leaves-at :where(img, svg, video) { display: block; max-width: 100%; } .tlb-leaves-at :where(img, video) { height: auto; }
.tlb-leaves-at [hidden] { display: none !important; }
:where(.tlb-leaves-at) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-leaves-at) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-leaves-at) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-leaves-at) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-leaves-at ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-leaves-at .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-leaves-at .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-leaves-at .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-leaves-at .tlb__btn:active { transform: scale(var(--_press)); } .tlb-leaves-at .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-leaves-at .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-leaves-at .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-leaves-at :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-leaves-at :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-leaves-at :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-leaves-at :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-leaves-at :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-leaves-at :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-leaves-at) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-leaves-at) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-leaves-at) .tlb__in { --_side: 14px; } .tlb-leaves-at .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-leaves-at, .tlb-leaves-at *, .tlb-leaves-at *::before, .tlb-leaves-at *::after, .tlb-leaves-at *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-leaves-at.tlb-leaves-at { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-leaves-at :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-leaves-at .tlb__btn { border: 1px solid ButtonText; } }
.tlb.tlb-leaves-at { max-width: 480px; margin-inline: auto; padding: clamp(20px, 3vw, 32px); border-radius: var(--b-round); background: var(--b-pane, var(--b-card)); box-shadow: var(--b-rim, 0 0 #0000), 0 0 0 1px color-mix(in srgb, var(--b-fg) 7%, transparent), 0 1px 2px rgba(10, 20, 28, 0.05), 0 16px 40px -20px rgba(10, 20, 28, 0.24); -webkit-backdrop-filter: var(--b-lens, none); backdrop-filter: var(--b-lens, none); }
.tlb-leaves-at__top { display: flex; align-items: baseline; justify-content: space-between; gap: 16px; } .tlb-leaves-at__top h3 { font-family: var(--b-heading, inherit); font-size: calc(clamp(24px, 6cqi, 30px) * var(--b-scale, 1)); font-weight: 550; line-height: 1.1; letter-spacing: -0.036em; } .tlb-leaves-at__top p { color: var(--_soft); font-size: 17px; font-variant-numeric: tabular-nums; } .tlb-leaves-at__list { margin-top: 8px; } .tlb-leaves-at__list li { display: grid; grid-template-columns: 72px minmax(0, 1fr) auto; align-items: center; gap: 0 12px; min-height: 72px; padding: 8px 0; font-variant-numeric: tabular-nums; } .tlb-leaves-at__list li + li { border-top: 1px solid color-mix(in srgb, var(--b-fg) 11%, transparent); } .tlb-leaves-at__list time { font-size: 20px; font-weight: 600; letter-spacing: -0.024em; } .tlb-leaves-at__list b { display: block; font-size: 18px; font-weight: 500; line-height: 1.3; letter-spacing: -0.016em; text-wrap: balance; } .tlb-leaves-at__list small { display: block; color: var(--_soft); font-size: 16px; } .tlb-leaves-at__list output { color: var(--_soft); font-size: 17px; white-space: nowrap; } .tlb-leaves-at__list li:first-child output { padding: 8px 16px; border-radius: 99px; background: var(--b-accent); color: var(--b-on); font-weight: 600; box-shadow: var(--b-gleam, none); } @media (forced-colors: active) { .tlb-leaves-at__list li:first-child output { border: 1px solid CanvasText; } } @container (max-width: 339.98px) { .tlb-leaves-at__list li { grid-template-columns: minmax(0, 1fr) auto; } .tlb-leaves-at__list time { grid-column: 1; } .tlb-leaves-at__list p { grid-area: 2 / 1; } .tlb-leaves-at__list output { grid-area: 1 / 2 / span 2; } }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-leaves-at:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-leaves-at:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-leaves-at:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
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
    const list = root.querySelector("[data-list]"), set = list.dataset, clock = root.querySelector("[data-clock]"), tag = (n: string, t = "") => Object.assign(document.createElement(n), { textContent: t }) as any, many = Math.max(1, Math.min(8, Number(set.many) || 4));
    const runs = set.rows.split("\n").map((l: string) => l.split("|").map((t) => t.trim())).filter((r: string[]) => r[0]).flatMap(([name = "", from = "", times = ""]: string[]) => (times.match(/\d{1,2}:\d{2}/g) ?? []).map((t) => { const [h = 0, m = 0] = t.split(":").map(Number); return { name, from, at: h * 60 + m }; })) as { name: string; from: string; at: number }[];
    const minute = () => { try { const [h = 0, m = 0] = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: set.zone.trim() || undefined }).format(new Date()).split(":").map(Number); return h * 60 + m; } catch { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); } };
    const say = (at: number) => new Date(2024, 0, 1, 0, at).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }).toLowerCase().replace(/\s/g, ""), wait = (n: number, next: boolean) => (next ? set.tomorrow : n <= 0 ? set.now : n < 60 ? n + " " + set.mins : Math.floor(n / 60) + " h" + (n % 60 ? " " + (n % 60) + " " + set.mins : ""));
    const draw = (first = false) => {
      const now = minute(), next = [...runs.filter((r) => r.at >= now).map((r) => ({ ...r, left: r.at - now, later: false })), ...runs.map((r) => ({ ...r, left: r.at + 1440 - now, later: true }))].sort((a, b) => a.left - b.left).slice(0, many), key = (r: any) => r.name + r.at + r.later, had = new Map<string, any>(([...list.children] as any[]).filter((x) => !x.ghostly).map((x) => [x.dataset.key, x] as [string, any]));
      clock.textContent = say(now);
      const rows = next.map((r) => { const old = had.get(key(r)), words = wait(r.left, r.later); if (old) { const o = old.querySelector("output span"); if (o.textContent !== words) roll(o, words); return old; } const li = tag("li"), p = tag("p"), o = tag("output"); li.dataset.key = key(r); p.append(tag("b", r.name)); if (r.from) p.append(tag("small", r.from)); o.append(tag("span", words)); li.append(tag("time", say(r.at)), p, o); return li; });
      if (first) list.replaceChildren(...rows); else if (rows.some((x, i) => x !== list.children[i])) flow(list, () => list.replaceChildren(...rows));
    };
    draw(true); const t = setInterval(() => draw(), 15e3); signal.addEventListener("abort", () => clearInterval(t)); document.addEventListener("visibilitychange", () => { if (!document.hidden) draw(); }, { signal });
}

export type LeavesAtProps = Omit<ComponentProps<"section">, "children" | "title" | "rows" | "zone" | "many" | "mins" | "now" | "tomorrow"> & {
  /** Title. */
  title?: string;
  /** Name | from | times. One per line. Write times in 24 hours, separated by spaces. */
  rows?: string;
  /** Time zone. Such as Australia/Adelaide. Leave empty for the visitor’s own. Leave empty to hide it. */
  zone?: string;
  /** How many to show. */
  many?: number | string;
  /** Word for minutes. */
  mins?: string;
  /** Text when it’s leaving. */
  now?: string;
  /** Word for the next day. */
  tomorrow?: string;
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function LeavesAt({
  title = "Next departures",
  rows = "City to Glenelg | Gate 2 | 8:10 8:50 9:30 10:10 11:00 12:00 13:00 14:00 15:00 16:10 16:50 17:30 18:30 20:00 22:30\nCity to Port Adelaide | Gate 5 | 7:40 9:00 10:40 12:20 14:00 15:40 17:00 18:20 21:15 23:10",
  zone = "",
  many = "4",
  mins = "min",
  now = "Now",
  tomorrow = "Tomorrow",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: LeavesAtProps) {
  const ref = useRef<HTMLElement>(null);
  const uid = useId();
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [title, rows, zone, many, mins, now, tomorrow]);
  return (
    <section {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-leaves-at", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties}>
      <style href="tlb-leaves-at-6036db1e" precedence="tlb">
        {css}
      </style>
      <div className="tlb-leaves-at__top">
        <h3 id={`${uid}-t`}>{title}</h3>
        <p data-clock=""></p>
      </div>
      <ul className="tlb-leaves-at__list" aria-labelledby={`${uid}-t`} data-list="" data-rows={rows} data-zone={zone} data-many={many} data-mins={mins} data-now={now} data-tomorrow={tomorrow}></ul>
    </section>
  );
}
