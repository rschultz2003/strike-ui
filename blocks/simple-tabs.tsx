// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useId, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-simple-tabs { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-simple-tabs[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-simple-tabs[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-simple-tabs { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-simple-tabs { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-simple-tabs[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-simple-tabs[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-simple-tabs { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-simple-tabs[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-simple-tabs[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-simple-tabs { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-simple-tabs { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-simple-tabs[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-simple-tabs[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-simple-tabs, .tlb-simple-tabs *, .tlb-simple-tabs *::before, .tlb-simple-tabs *::after { box-sizing: border-box; }
.tlb-simple-tabs :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-simple-tabs :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-simple-tabs :where(label) { display: inline; } .tlb-simple-tabs :where(table) { box-shadow: none; }
.tlb-simple-tabs :where(ul, ol) { list-style: none; }
.tlb-simple-tabs :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-simple-tabs :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-simple-tabs :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-simple-tabs :where(img, svg, video) { display: block; max-width: 100%; } .tlb-simple-tabs :where(img, video) { height: auto; }
.tlb-simple-tabs [hidden] { display: none !important; }
:where(.tlb-simple-tabs) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-simple-tabs) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-simple-tabs) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-simple-tabs) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-simple-tabs ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-simple-tabs .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-simple-tabs .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-simple-tabs .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-simple-tabs .tlb__btn:active { transform: scale(var(--_press)); } .tlb-simple-tabs .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-simple-tabs .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-simple-tabs .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-simple-tabs :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-simple-tabs :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-simple-tabs :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-simple-tabs :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-simple-tabs :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-simple-tabs :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-simple-tabs) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-simple-tabs) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-simple-tabs) .tlb__in { --_side: 14px; } .tlb-simple-tabs .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-simple-tabs, .tlb-simple-tabs *, .tlb-simple-tabs *::before, .tlb-simple-tabs *::after, .tlb-simple-tabs *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-simple-tabs.tlb-simple-tabs { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-simple-tabs :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-simple-tabs .tlb__btn { border: 1px solid ButtonText; } }
.tlb.tlb-simple-tabs { max-width: 560px; margin-inline: auto; padding: clamp(20px, 3vw, 32px); border-radius: var(--b-round); background: var(--b-pane, var(--b-card)); box-shadow: var(--b-rim, 0 0 #0000), 0 0 0 1px color-mix(in srgb, var(--b-fg) 7%, transparent), 0 1px 2px rgba(10, 20, 28, 0.05), 0 16px 40px -20px rgba(10, 20, 28, 0.24); -webkit-backdrop-filter: var(--b-lens, none); backdrop-filter: var(--b-lens, none); }
.tlb-simple-tabs__row { position: relative; display: flex; padding: 4px; border-radius: 99px; background: color-mix(in srgb, var(--b-fg) 6%, var(--b-card)); } .tlb-simple-tabs__mark { position: absolute; left: 0; top: 4px; bottom: 4px; width: var(--w, 33%); border-radius: 99px; background: var(--b-pane, var(--b-card)); box-shadow: var(--b-rim, 0 0 #0000), 0 1px 4px rgba(10, 20, 28, 0.16); transform: translateX(var(--x, 4px)); -webkit-backdrop-filter: var(--b-lens, none); backdrop-filter: var(--b-lens, none); } .tlb-simple-tabs__row[data-ready] .tlb-simple-tabs__mark { transition: transform var(--b-open) var(--b-soft); } .tlb .tlb-simple-tabs__row button { position: relative; flex: 1; min-width: 0; min-height: 44px; padding: 0 12px; border-radius: 99px; color: var(--_soft); font-size: 16px; font-weight: 550; white-space: nowrap; } .tlb .tlb-simple-tabs__row button[aria-selected="true"] { color: inherit; }
.tlb-simple-tabs__room { position: relative; margin-top: 20px; } .tlb-simple-tabs__room p { font-size: 18px; line-height: 1.55; text-wrap: pretty; white-space: pre-line; } .tlb-simple-tabs__room > div:focus-visible { outline: none; box-shadow: var(--_reach) !important; border-radius: 8px; } @media (forced-colors: active) { .tlb-simple-tabs__row [aria-selected="true"] { outline: 2px solid Highlight; } }
@container (max-width: 339.98px) { .tlb .tlb-simple-tabs__row button { padding: 0 4px; font-size: 15px; } }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-simple-tabs:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-simple-tabs:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-simple-tabs:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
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
    // Changes what is in a box: the old things leave one way while the new ones come in from the other. 0 only fades.
    const slide = (box: any, change: () => void, way = 0, by = 44) => {
      if (!box.getClientRects().length) return change();
      const seen = () => [...box.children].filter((x: any) => !x.ghostly && x.getClientRects().length) as any[];
      const tall = box.getBoundingClientRect().height;
      const old = seen().map((x) => ({ copy: x.cloneNode(true), was: spot(x, box) }));
      change();
      resize(box, tall);
      old.forEach(({ copy, was }) => ghost(copy, box, was, way ? { transform: "translateX(" + -way * far(by) + "px)" } : {}));
      seen().forEach((x) => { x.moving?.cancel(); x.moving = x.animate([{ opacity: 0, transform: way ? "translateX(" + way * far(by) + "px)" : "translateY(" + far(10) + "px)" }, { opacity: 1, transform: "none" }], { duration: slow(280), delay: slow(50), easing: SOFT, fill: "backwards" }); });
    };
    const row = root.querySelector("[data-row]"), room = root.querySelector("[data-room]"), tabs = [...row.querySelectorAll("button")] as any[], panels = [...room.children] as any[];
    let on = 0;
    const mark = () => { const t = tabs[on]; row.style.setProperty("--x", t.offsetLeft + "px"); row.style.setProperty("--w", t.offsetWidth + "px"); };
    const go = (to: number, focus = false) => {
      if (to === on || !tabs[to]) return;
      const way = to > on ? 1 : -1;
      on = to;
      tabs.forEach((t, i) => { t.setAttribute("aria-selected", String(i === on)); t.tabIndex = i === on ? 0 : -1; });
      mark();
      slide(room, () => panels.forEach((p, i) => { p.hidden = i !== on; }), way);
      if (focus) tabs[on].focus();
    };
    tabs.forEach((t, i) => t.addEventListener("click", () => go(i), { signal }));
    row.addEventListener("keydown", (e: any) => { const to = ({ ArrowRight: (on + 1) % tabs.length, ArrowLeft: (on + tabs.length - 1) % tabs.length, Home: 0, End: tabs.length - 1 } as any)[e.key]; if (to === undefined) return; e.preventDefault(); go(to, true); }, { signal });
    mark();
    requestAnimationFrame(() => row.setAttribute("data-ready", ""));
    const eye = new ResizeObserver(mark);
    eye.observe(row);
    signal.addEventListener("abort", () => eye.disconnect());
}

export type SimpleTabsProps = Omit<ComponentProps<"section">, "children" | "tab1" | "words1" | "tab2" | "words2" | "tab3" | "words3" | "tab4" | "words4"> & {
  /** Tab 1. */
  tab1?: string;
  /** Tab text. */
  words1?: string;
  /** Tab 2. */
  tab2?: string;
  /** Tab text. */
  words2?: string;
  /** Tab 3. Leave empty to hide it. */
  tab3?: string;
  /** Tab text. Leave empty to hide it. */
  words3?: string;
  /** Tab 4. Leave empty to hide it. */
  tab4?: string;
  /** Tab text. Leave empty to hide it. */
  words4?: string;
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function SimpleTabs({
  tab1 = "Details",
  words1 = "Solid oak with a natural oil finish.",
  tab2 = "Size",
  words2 = "120 cm wide, 60 cm deep and 74 cm high.",
  tab3 = "Care",
  words3 = "Wipe with a dry cloth. Oil once a year.",
  tab4 = "",
  words4 = "",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: SimpleTabsProps) {
  const ref = useRef<HTMLElement>(null);
  const uid = useId();
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [tab1, words1, tab2, words2, tab3, words3, tab4, words4]);
  return (
    <section {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-simple-tabs", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties}>
      <style href="tlb-simple-tabs-598bee01" precedence="tlb">
        {css}
      </style>
      <div className="tlb-simple-tabs__row" role="tablist" data-row="">
        <span className="tlb-simple-tabs__mark" aria-hidden="true"></span>
        {tab1 ? (
          <button type="button" role="tab" id={`${uid}-t1`} aria-controls={`${uid}-p1`} aria-selected="true">{tab1}</button>
        ) : null}
        {tab2 ? (
          <button type="button" role="tab" id={`${uid}-t2`} aria-controls={`${uid}-p2`} aria-selected="false" tabIndex={-1}>{tab2}</button>
        ) : null}
        {tab3 ? (
          <button type="button" role="tab" id={`${uid}-t3`} aria-controls={`${uid}-p3`} aria-selected="false" tabIndex={-1}>{tab3}</button>
        ) : null}
        {tab4 ? (
          <button type="button" role="tab" id={`${uid}-t4`} aria-controls={`${uid}-p4`} aria-selected="false" tabIndex={-1}>{tab4}</button>
        ) : null}
      </div>
      <div className="tlb-simple-tabs__room" data-room="">
        {tab1 ? (
          <div role="tabpanel" id={`${uid}-p1`} aria-labelledby={`${uid}-t1`} tabIndex={0}>
            <p>{words1}</p>
          </div>
        ) : null}
        {tab2 ? (
          <div role="tabpanel" id={`${uid}-p2`} aria-labelledby={`${uid}-t2`} tabIndex={0} hidden>
            <p>{words2}</p>
          </div>
        ) : null}
        {tab3 ? (
          <div role="tabpanel" id={`${uid}-p3`} aria-labelledby={`${uid}-t3`} tabIndex={0} hidden>
            <p>{words3}</p>
          </div>
        ) : null}
        {tab4 ? (
          <div role="tabpanel" id={`${uid}-p4`} aria-labelledby={`${uid}-t4`} tabIndex={0} hidden>
            <p>{words4}</p>
          </div>
        ) : null}
      </div>
    </section>
  );
}
