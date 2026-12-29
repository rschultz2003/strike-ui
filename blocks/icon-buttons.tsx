// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-icon-buttons { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-icon-buttons[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-icon-buttons[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-icon-buttons { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-icon-buttons { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-icon-buttons[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-icon-buttons[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-icon-buttons { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-icon-buttons[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-icon-buttons[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-icon-buttons { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-icon-buttons { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-icon-buttons[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-icon-buttons[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-icon-buttons, .tlb-icon-buttons *, .tlb-icon-buttons *::before, .tlb-icon-buttons *::after { box-sizing: border-box; }
.tlb-icon-buttons :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-icon-buttons :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-icon-buttons :where(label) { display: inline; } .tlb-icon-buttons :where(table) { box-shadow: none; }
.tlb-icon-buttons :where(ul, ol) { list-style: none; }
.tlb-icon-buttons :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-icon-buttons :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-icon-buttons :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-icon-buttons :where(img, svg, video) { display: block; max-width: 100%; } .tlb-icon-buttons :where(img, video) { height: auto; }
.tlb-icon-buttons [hidden] { display: none !important; }
:where(.tlb-icon-buttons) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-icon-buttons) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-icon-buttons) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-icon-buttons) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-icon-buttons ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-icon-buttons .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-icon-buttons .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-icon-buttons .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-icon-buttons .tlb__btn:active { transform: scale(var(--_press)); } .tlb-icon-buttons .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-icon-buttons .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-icon-buttons .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-icon-buttons :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-icon-buttons :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-icon-buttons :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-icon-buttons :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-icon-buttons :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-icon-buttons :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-icon-buttons) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-icon-buttons) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-icon-buttons) .tlb__in { --_side: 14px; } .tlb-icon-buttons .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-icon-buttons, .tlb-icon-buttons *, .tlb-icon-buttons *::before, .tlb-icon-buttons *::after, .tlb-icon-buttons *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-icon-buttons.tlb-icon-buttons { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-icon-buttons :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-icon-buttons .tlb__btn { border: 1px solid ButtonText; } }
.tlb.tlb-icon-buttons { max-width: 480px; margin-inline: auto; padding: 0; background: none; } .tlb.tlb-icon-buttons { container-type: normal; display: grid; justify-items: center; padding-top: 48px; } .tlb-icon-buttons__row { position: relative; display: flex; gap: 4px; padding: 6px; border-radius: var(--b-pill); background: var(--b-pane, var(--b-card)); box-shadow: var(--b-rim, 0 0 #0000), var(--_lift); -webkit-backdrop-filter: var(--b-lens, none); backdrop-filter: var(--b-lens, none); }
.tlb .tlb-icon-buttons__row button { position: relative; display: grid; place-items: center; width: 48px; height: 48px; border-radius: var(--b-pill); background-color: transparent; color: var(--b-fg); } .tlb .tlb-icon-buttons__row button { transition: scale 240ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease, opacity var(--b-tone) ease; } .tlb .tlb-icon-buttons__row button:active:not(:disabled) { scale: var(--_small); transition-duration: 120ms, var(--b-tone), var(--b-tone), var(--b-tone), var(--b-tone); }
@media (hover: hover) and (pointer: fine) { .tlb .tlb-icon-buttons__row button:hover { background-color: color-mix(in srgb, var(--b-fg) 7%, var(--b-card)); } }
.tlb-icon-buttons__row path { fill: transparent; transition: fill var(--b-tone) ease; } .tlb .tlb-icon-buttons__row [aria-pressed="true"] { color: var(--_ink); } .tlb-icon-buttons__row [aria-pressed="true"] path { fill: currentColor; } .tlb-icon-buttons__row button.tlb-icon-buttons__beat svg { animation: tlb-icon-buttons-beat 420ms var(--b-soft) backwards; } @keyframes tlb-icon-buttons-beat { 0% { transform: scale(0.7); } 45% { transform: scale(1.22); } 100% { transform: scale(1); } }
.tlb-icon-buttons__tip { position: absolute; left: 0; bottom: calc(100% + 10px); padding: 6px 12px; border-radius: min(var(--b-round), 12px); background: var(--b-fg); color: var(--b-bg); font-size: 15px; font-weight: 500; line-height: 1.4; white-space: nowrap; pointer-events: none; opacity: 0; scale: 0.94; transform-origin: 50% 100%; transition: translate 240ms var(--b-soft), opacity 120ms ease, scale var(--b-shut) var(--b-soft); box-shadow: var(--b-gleam, none); } .tlb-icon-buttons__tip[data-on] { opacity: 1; scale: 1; }
@media (prefers-reduced-motion: reduce) { .tlb-icon-buttons__row button.tlb-icon-buttons__beat svg { animation: none; } } @media (forced-colors: active) { .tlb-icon-buttons__row, .tlb-icon-buttons__tip { border: 1px solid CanvasText; } .tlb .tlb-icon-buttons__row button:focus-visible { outline: 2px solid Highlight; } }
.tlb-icon-buttons__tip > * { --b-card: var(--b-firm); --b-pane: var(--b-firm-pane); --b-under: var(--b-firm-under); --b-thick: var(--b-firm-pane); }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-icon-buttons:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-icon-buttons:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-icon-buttons:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
.tlb-icon-buttons:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) .tlb-icon-buttons__row button.tlb-icon-buttons__beat svg {  animation: none; }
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
    const PATHS: Record<string, string> = {"heart":"M12 19.500S4 15 4 9.300A4.200 4.200 0 0 1 12 7.400a4.200 4.200 0 0 1 8 1.900c0 5.700-8 10.200-8 10.200Z","chat":"M4.500 6.500h15v10.500h-8l-4 3.500V17h-3Z","upload":"M12 16V5M7.500 9 12 4.500 16.500 9M5 15.500v4h14v-4","download":"M12 5v11M7.500 12l4.500 4.500 4.500-4.500M5 19.500h14","star":"M12 3.800l2.500 5.200 5.700.7-4.200 3.900 1.100 5.600L12 16.400l-5.100 2.800L8 13.600 3.800 9.700 9.500 9Z","bell":"M6.500 16.500V11a5.500 5.500 0 0 1 11 0v5.500l1.500 1.500H5ZM10.300 20.200a2 2 0 0 0 3.400 0","calendar":"M5 6.500h14v13H5ZM5 10.500h14M8.500 4v4M15.500 4v4","pin":"M12 20.500s6.500-5.600 6.500-10.500a6.500 6.500 0 1 0-13 0c0 4.900 6.500 10.500 6.500 10.500ZM12 12.300a2.300 2.300 0 1 0 0-4.600 2.300 2.300 0 0 0 0 4.600Z","mail":"M4.500 6.500h15v11h-15ZM4.800 7l7.200 6 7.200-6","phone":"M7.200 4.200h2.100a1 1 0 0 1 1 .8l.6 2.900a1 1 0 0 1-.3.9L9.200 10.200a12 12 0 0 0 4.700 4.700l1.400-1.400a1 1 0 0 1 .9-.3l2.900.6a1 1 0 0 1 .8 1v2.100a2.100 2.100 0 0 1-2.200 2.100A14.700 14.700 0 0 1 5.100 6.400a2.100 2.100 0 0 1 2.100-2.200Z","search":"M10.800 17.600a6.800 6.800 0 1 0 0-13.600 6.800 6.800 0 0 0 0 13.600ZM16 16l4.200 4.200","gear":"M12 15.200a3.200 3.200 0 1 0 0-6.400 3.200 3.200 0 0 0 0 6.400ZM12 3.800v2.400M12 17.800v2.400M3.800 12h2.400M17.800 12h2.400M6.200 6.200l1.700 1.700M16.100 16.100l1.700 1.700M17.800 6.200l-1.700 1.700M7.900 16.100l-1.700 1.700","plus":"M12 5.500v13M5.500 12h13","file":"M7 3.800h6.500L18 8.300v11.900H7ZM13.500 3.800v4.500H18M10 12.500h5M10 16h5","bag":"M6 8.500h12l1 10.200a1.700 1.700 0 0 1-1.700 1.800H6.700A1.700 1.700 0 0 1 5 18.700ZM8.800 11V7a3.200 3.200 0 0 1 6.400 0v4","lock":"M6.500 11h11v8.500h-11ZM8.800 11V8.200a3.200 3.200 0 0 1 6.400 0V11","people":"M9.500 11.500a3.200 3.200 0 1 0 0-6.400 3.200 3.200 0 0 0 0 6.400ZM3.800 19c.3-3.200 2.500-5 5.700-5s5.400 1.800 5.700 5M16 11.300a2.700 2.700 0 1 0-.8-5.300M17.300 14.200c1.800.6 2.900 2.200 3.100 4.800","tag":"M4 12.800V5.500A1.500 1.500 0 0 1 5.500 4h7.300a2 2 0 0 1 1.400.600l5.700 5.700a2 2 0 0 1 0 2.800l-6.500 6.500a2 2 0 0 1-2.800 0L4.600 14.200a2 2 0 0 1-.600-1.400ZM8.500 8.500h.010","home":"M4 11.300 12 4.500l8 6.800M6.300 9.600v8.900a1 1 0 0 0 1 1h9.400a1 1 0 0 0 1-1V9.600M10 19.500v-5h4v5","close":"m6.500 6.500 11 11M17.500 6.500l-11 11"};
    const row = root.querySelector("[data-row]"), tip = document.createElement("span");
    tip.className = "tlb-icon-buttons__tip"; tip.setAttribute("aria-hidden", "true");
    row.replaceChildren(...row.dataset.items.split("\n").map((l: string) => l.split("|").map((t) => t.trim())).filter((r: string[]) => r[1]).slice(0, 7).map(([icon = "", name = ""]: string[]) => {
      const b = document.createElement("button"), stays = name.endsWith("*"), words = name.replace(/\s*\*$/, "");
      b.type = "button"; b.dataset.name = words; b.setAttribute("aria-label", words); if (stays) b.setAttribute("aria-pressed", "false");
      b.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      b.querySelector("path")!.setAttribute("d", PATHS[icon] ?? PATHS.star!);
      return b;
    }), tip);
    let wait: any, quiet = 0;
    // The first one waits a moment. Once it shows, the next is there at once, and slides across.
    const show = (b: any) => {
      const was = tip.hasAttribute("data-on");
      tip.textContent = b.dataset.name;
      const half = tip.offsetWidth / 2, middle = b.offsetLeft + b.offsetWidth / 2, box = root.getBoundingClientRect(), at = row.getBoundingClientRect(), x = Math.max(box.left - at.left, Math.min(box.right - at.left - half * 2, middle - half));
      if (!was) tip.style.transition = "none";
      tip.style.translate = x + "px 0";
      if (!was) { void tip.offsetWidth; tip.style.transition = ""; }
      tip.setAttribute("data-on", "");
    };
    const hide = () => { clearTimeout(wait); if (tip.hasAttribute("data-on")) quiet = Date.now(); tip.removeAttribute("data-on"); };
    const ask = (b: any, ms: number) => { clearTimeout(wait); if (tip.hasAttribute("data-on") || Date.now() - quiet < 400) return show(b); wait = setTimeout(() => show(b), ms); };
    row.addEventListener("pointerover", (e: any) => { const b = e.target.closest("button"); if (b && e.pointerType !== "touch") ask(b, 320); }, { signal });
    row.addEventListener("pointerleave", hide, { signal });
    row.addEventListener("focusin", (e: any) => { if (e.target.matches(":focus-visible")) ask(e.target, 0); }, { signal });
    row.addEventListener("focusout", hide, { signal });
    root.addEventListener("keydown", (e: any) => { if (e.key === "Escape") hide(); }, { signal });
    row.addEventListener("click", (e: any) => {
      const b = e.target.closest("button"); if (!b) return;
      const on = b.hasAttribute("aria-pressed") ? b.getAttribute("aria-pressed") !== "true" : undefined;
      if (on !== undefined) { b.setAttribute("aria-pressed", String(on)); b.classList.remove("tlb-icon-buttons__beat"); void b.offsetWidth; if (on) b.classList.add("tlb-icon-buttons__beat"); }
      tell("pressed", { name: b.dataset.name, on });
    }, { signal });
    if ((window as any).tlbDemo === "open") wait = setTimeout(() => show(row.querySelectorAll("button")[2] ?? row.querySelector("button")), 700);
    signal.addEventListener("abort", () => clearTimeout(wait));
}

export type IconButtonsProps = Omit<ComponentProps<"div">, "children" | "items"> & {
  /** Icon | name. One per line, up to seven. Icons: heart, chat, upload, download, star, bell, calendar, pin, mail, phone, search, gear, plus, file, bag, lock, people, tag, home, close. End a name with * for a button that stays on. */
  items?: string;
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function IconButtons({
  items = "heart | Save *\nchat | Reply\nupload | Share\ncalendar | Add to calendar\nbell | Remind me *",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: IconButtonsProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [items]);
  return (
    <div {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-icon-buttons", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties} data-floats="">
      <style href="tlb-icon-buttons-7159c648" precedence="tlb">
        {css}
      </style>
      <div className="tlb-icon-buttons__row" role="group" aria-label="Actions" data-row="" data-items={items}></div>
    </div>
  );
}
