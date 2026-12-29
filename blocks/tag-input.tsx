// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useId, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-tag-input { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-tag-input[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-tag-input[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-tag-input { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-tag-input { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-tag-input[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-tag-input[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-tag-input { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-tag-input[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-tag-input[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-tag-input { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-tag-input { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-tag-input[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-tag-input[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-tag-input, .tlb-tag-input *, .tlb-tag-input *::before, .tlb-tag-input *::after { box-sizing: border-box; }
.tlb-tag-input :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-tag-input :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-tag-input :where(label) { display: inline; } .tlb-tag-input :where(table) { box-shadow: none; }
.tlb-tag-input :where(ul, ol) { list-style: none; }
.tlb-tag-input :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-tag-input :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-tag-input :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-tag-input :where(img, svg, video) { display: block; max-width: 100%; } .tlb-tag-input :where(img, video) { height: auto; }
.tlb-tag-input [hidden] { display: none !important; }
:where(.tlb-tag-input) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-tag-input) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-tag-input) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-tag-input) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-tag-input ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-tag-input .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-tag-input .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-tag-input .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-tag-input .tlb__btn:active { transform: scale(var(--_press)); } .tlb-tag-input .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-tag-input .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-tag-input .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-tag-input :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-tag-input :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-tag-input :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-tag-input :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-tag-input :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-tag-input :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-tag-input) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-tag-input) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-tag-input) .tlb__in { --_side: 14px; } .tlb-tag-input .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-tag-input, .tlb-tag-input *, .tlb-tag-input *::before, .tlb-tag-input *::after, .tlb-tag-input *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-tag-input.tlb-tag-input { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-tag-input :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-tag-input .tlb__btn { border: 1px solid ButtonText; } }
.tlb.tlb-tag-input { width: min(100%, 480px); margin-inline: auto; padding: 0; background: none; } .tlb-tag-input > label { display: block; margin-bottom: 8px; font-size: 16px; font-weight: 500; } .tlb-tag-input__box { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; min-height: 60px; padding: 8px; border-radius: min(var(--b-round), 20px); background: var(--b-pane, var(--b-card)); box-shadow: var(--b-rim, 0 0 #0000), inset 0 0 0 1px color-mix(in srgb, var(--b-fg) 16%, transparent); cursor: text; transition: box-shadow var(--b-tone) ease; -webkit-backdrop-filter: var(--b-lens, none); backdrop-filter: var(--b-lens, none); } .tlb-tag-input__box:focus-within { box-shadow: var(--_typing); } .tlb .tlb-tag-input__box :is(input, textarea):focus-visible { box-shadow: none; }
.tlb .tlb-tag-input__box button { display: inline-flex; align-items: center; gap: 4px; max-width: 100%; min-height: 44px; padding: 0 12px 0 16px; border-radius: min(var(--b-round), 14px); background: color-mix(in srgb, var(--b-accent) 14%, var(--b-card)); font-size: 17px; font-weight: 500; text-align: start; overflow-wrap: anywhere; } .tlb-tag-input__box button svg { flex: none; width: 20px; height: 20px; color: var(--_ink); } .tlb .tlb-tag-input__box input { flex: 1 1 128px; height: 44px; padding: 0 12px; border: 0; background: none; font-size: 17px; } .tlb .tlb-tag-input__box input:focus { outline: none; } .tlb-tag-input__box input::placeholder { color: var(--_soft); opacity: 1; } .tlb .tlb-tag-input__box button:focus-visible { outline-offset: 0; }
.tlb-tag-input__ideas { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; } .tlb .tlb-tag-input__ideas button { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 16px 0 12px; border-radius: 99px; color: var(--_soft); font-size: 16px; } .tlb-tag-input__ideas button svg { width: 18px; height: 18px; } @media (hover: hover) and (pointer: fine) { .tlb .tlb-tag-input__ideas button:hover { background: color-mix(in srgb, var(--b-fg) 6%, transparent); color: inherit; } } .tlb-tag-input__ideas:empty { display: none; } @media (forced-colors: active) { .tlb-tag-input__box, .tlb-tag-input__box button { border: 1px solid CanvasText; } }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-tag-input:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-tag-input:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-tag-input:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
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
    const box = root.querySelector("[data-box]"), field = box.querySelector("input"), ideas = root.querySelector("[data-ideas]"), value = root.querySelector("[data-value]"), say = root.querySelector("[data-say]"), pics = root.querySelector("[data-icons]").children, most = Math.max(1, Number(box.dataset.most) || 8), split = (t: string) => t.split(/[,\n]/).map((x) => x.trim()).filter(Boolean);
    const tags = () => [...box.querySelectorAll("[data-tag]")].filter((x: any) => !x.ghostly) as any[], has = (t: string) => tags().some((x) => x.dataset.tag.toLowerCase() === t.toLowerCase());
    const make = (t: string, kind: string) => { const b = document.createElement("button"); b.type = "button"; b.dataset[kind] = t; if (kind === "tag") { b.setAttribute("aria-label", "Remove " + t); b.append(t, pics[0].cloneNode(true)); } else b.append(pics[1].cloneNode(true), t); return b; };
    const tell = (words: string) => { const all = tags().map((x) => x.dataset.tag); value.value = all.join(", "); say.textContent = words; field.hidden = all.length >= most; root.dispatchEvent(new CustomEvent("tags", { bubbles: true, detail: { tags: all } })); };
    const add = (t: string) => { const w = t.trim().replace(/,+$/, "").trim(); field.value = ""; if (!w || has(w) || tags().length >= most) return; const idea = [...ideas.children].find((x: any) => x.dataset.idea?.toLowerCase() === w.toLowerCase()) as any; flow(box, () => box.insertBefore(make(w, "tag"), field)); if (idea) flow(ideas, () => idea.remove()); tell(w + " added"); };
    const drop = (x: any, focus = true) => { const w = x.dataset.tag; flow(box, () => { x.remove(); field.hidden = false; }); if (split(ideas.dataset.ideas).some((i) => i.toLowerCase() === w.toLowerCase())) flow(ideas, () => ideas.append(make(w, "idea"))); tell(w + " removed"); if (focus) field.focus({ preventScroll: true }); };
    box.querySelectorAll("[data-tag]").forEach((x: any) => x.remove());
    split(box.dataset.tags).slice(0, most).forEach((t) => box.insertBefore(make(t, "tag"), field)); ideas.replaceChildren(...split(ideas.dataset.ideas).filter((t) => !has(t)).slice(0, 12).map((t) => make(t, "idea")));
    value.value = tags().map((x) => x.dataset.tag).join(", "); field.hidden = tags().length >= most;
    field.addEventListener("keydown", (e: any) => { if (e.key === "Enter" || e.key === ",") { e.preventDefault(); add(field.value); } else if (e.key === "Backspace" && !field.value) { const x = tags().pop(); if (x) drop(x); } }, { signal });
    field.addEventListener("input", () => { if (field.value.includes(",")) add(field.value); }, { signal });
    field.addEventListener("blur", () => add(field.value), { signal });
    box.addEventListener("click", (e: any) => { const x = e.target.closest("[data-tag]"); if (x) drop(x, e.detail === 0); else if (e.target === box) field.focus(); }, { signal });
    ideas.addEventListener("click", (e: any) => { const x = e.target.closest("[data-idea]"); if (x) add(x.dataset.idea); }, { signal });
}

export type TagInputProps = Omit<ComponentProps<"div">, "children" | "label" | "tags" | "ideas" | "hint" | "most" | "field"> & {
  /** Label. */
  label?: string;
  /** Tags at the start. Separated by commas. Leave empty to hide it. */
  tags?: string;
  /** Suggested tags. Separated by commas, up to 12. Leave empty to hide it. */
  ideas?: string;
  /** Placeholder. */
  hint?: string;
  /** Most tags allowed. */
  most?: number | string;
  /** Field name. */
  field?: string;
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function TagInput({
  label = "Tags",
  tags = "Kitchen, Urgent",
  ideas = "Quote sent, Norwood, Repeat customer, Warranty",
  hint = "Add a tag",
  most = "8",
  field = "tags",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: TagInputProps) {
  const ref = useRef<HTMLDivElement>(null);
  const uid = useId();
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [label, tags, ideas, hint, most, field]);
  return (
    <div {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-tag-input", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties}>
      <style href="tlb-tag-input-0eccad3d" precedence="tlb">
        {css}
      </style>
      <label htmlFor={`${uid}-i`}>{label}</label>
      <div className="tlb-tag-input__box" data-box="" data-tags={tags} data-most={most}>
        <input id={`${uid}-i`} type="text" autoComplete="off" maxLength={40} placeholder={hint} enterKeyHint="done" />
      </div>
      <div className="tlb-tag-input__ideas" data-ideas={ideas}></div>
      <input type="hidden" name={field} data-value="" />
      <p className="tlb__sr" role="status" data-say=""></p>
      <span hidden data-icons="">
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path d="m6.500 6.500 11 11M17.500 6.500l-11 11" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path d="M12 5.500v13M5.500 12h13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </div>
  );
}
