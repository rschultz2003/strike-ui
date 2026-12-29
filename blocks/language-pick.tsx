// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useId, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-language-pick { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-language-pick[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-language-pick[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-language-pick { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-language-pick { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-language-pick[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-language-pick[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-language-pick { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-language-pick[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-language-pick[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-language-pick { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-language-pick { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-language-pick[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-language-pick[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-language-pick, .tlb-language-pick *, .tlb-language-pick *::before, .tlb-language-pick *::after { box-sizing: border-box; }
.tlb-language-pick :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-language-pick :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-language-pick :where(label) { display: inline; } .tlb-language-pick :where(table) { box-shadow: none; }
.tlb-language-pick :where(ul, ol) { list-style: none; }
.tlb-language-pick :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-language-pick :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-language-pick :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-language-pick :where(img, svg, video) { display: block; max-width: 100%; } .tlb-language-pick :where(img, video) { height: auto; }
.tlb-language-pick [hidden] { display: none !important; }
:where(.tlb-language-pick) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-language-pick) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-language-pick) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-language-pick) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-language-pick ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-language-pick .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-language-pick .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-language-pick .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-language-pick .tlb__btn:active { transform: scale(var(--_press)); } .tlb-language-pick .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-language-pick .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-language-pick .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-language-pick :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-language-pick :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-language-pick :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-language-pick :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-language-pick :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-language-pick :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-language-pick) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-language-pick) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-language-pick) .tlb__in { --_side: 14px; } .tlb-language-pick .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-language-pick, .tlb-language-pick *, .tlb-language-pick *::before, .tlb-language-pick *::after, .tlb-language-pick *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-language-pick.tlb-language-pick { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-language-pick :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-language-pick .tlb__btn { border: 1px solid ButtonText; } }
.tlb.tlb-language-pick { width: 100%; max-width: 240px; margin-inline: auto; padding: 0; background: none; } .tlb-language-pick__box { border-radius: 28px; background: var(--b-pane, var(--b-card)); box-shadow: var(--b-rim, 0 0 #0000), 0 0 0 1px color-mix(in srgb, var(--b-fg) 11%, transparent), 0 10px 24px -16px rgba(10, 20, 28, 0.3); overflow: clip; -webkit-backdrop-filter: var(--b-lens, none); backdrop-filter: var(--b-lens, none); } .tlb .tlb-language-pick__btn { display: flex; align-items: center; gap: 12px; width: 100%; min-height: 56px; padding: 0 16px 0 20px; font-size: 17px; font-weight: 550; text-align: start; } .tlb .tlb-language-pick__btn:focus-visible { outline-offset: -4px; border-radius: 28px; } .tlb-language-pick__btn > span { flex: 1; min-width: 0; } .tlb-language-pick__btn > svg { flex: none; transition: transform var(--b-open) var(--b-move); } .tlb-language-pick__btn > svg:last-child { color: var(--_soft); } .tlb-language-pick__btn[aria-expanded="true"] > svg:last-child { transform: rotate(180deg); }
.tlb-language-pick__more { display: grid; grid-template-rows: 0fr; visibility: hidden; --_fade: var(--_leave); transition: grid-template-rows var(--b-open) var(--b-move), visibility 0s var(--b-open); } .tlb-language-pick__more > div { min-height: 0; overflow: clip; opacity: 0; transition: opacity var(--b-tone) ease; } .tlb-language-pick__more[data-on] { grid-template-rows: 1fr; visibility: visible; transition: grid-template-rows var(--b-open) var(--b-soft), visibility 0s; } .tlb-language-pick__more[data-on] > div { opacity: 1; } .tlb-language-pick__list { margin: 0; padding: 0 8px 8px; list-style: none; } .tlb .tlb-language-pick__list a { display: flex; align-items: center; min-height: 48px; padding: 0 12px; border-radius: 20px; color: inherit; font-size: 17px; text-decoration: none; transition: background-color var(--b-tone) ease; } .tlb .tlb-language-pick__list a:hover { background: color-mix(in srgb, var(--b-fg) 7%, var(--b-card)); } .tlb .tlb-language-pick__list a:focus-visible { outline-offset: -2px; }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-language-pick:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-language-pick:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-language-pick:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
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
    const box = root.matches("[data-set]") ? root : root.querySelector("[data-set]"), q = (n: string) => box.querySelector("[data-" + n + "]"), open = q("open"), more = q("more"), demo = (window as any).tlbDemo;
    const all = (box.dataset.languages.split("\n").map((l: string) => l.split("|").map((t) => t.trim())) as string[][]).filter((l) => l[0]);
    let on = Math.max(0, all.findIndex((l) => l[1] === box.dataset.now));
    const turn = (to: boolean, back = false) => { more.toggleAttribute("data-on", to); open.setAttribute("aria-expanded", String(to)); if (back) open.focus({ preventScroll: true }); };
    const name = () => { q("name").textContent = all[on]?.[0] ?? ""; q("name").lang = all[on]?.[1] ?? ""; };
    // The one you are reading is on the button already, so the list holds the others.
    const draw = () => q("list").replaceChildren(...all.flatMap(([word = "", code = "", to = "#"], i) => { if (i === on) return []; const li = document.createElement("li"), a = Object.assign(document.createElement("a"), { textContent: word, href: to, lang: code, hreflang: code }); a.addEventListener("click", (e) => { try { if (!demo) localStorage.setItem("language", code); } catch { /* The page itself is in the right language anyway. */ } root.dispatchEvent(new CustomEvent("language", { bubbles: true, detail: { language: code } })); if (to !== "#" && !demo) return; e.preventDefault(); on = i; swap(q("name"), name); turn(false, true); setTimeout(draw, slow(300)); }, { signal }); li.append(a); return [li]; }));
    name(); draw();
    open.addEventListener("click", () => turn(!more.hasAttribute("data-on")), { signal });
    box.addEventListener("keydown", (e: any) => { if (e.key === "Escape" && more.hasAttribute("data-on")) { e.stopPropagation(); turn(false, true); } }, { signal });
    document.addEventListener("pointerdown", (e: any) => { if (!box.contains(e.target)) turn(false); }, { signal });
    box.addEventListener("focusout", (e: any) => { if (e.relatedTarget && !box.contains(e.relatedTarget)) turn(false); }, { signal });
}

export type LanguagePickProps = Omit<ComponentProps<"div">, "children" | "label" | "languages" | "now"> & {
  /** Label (screen readers). */
  label?: string;
  /** Language | code | link. One per line, in its own words. The short code is the two letters a browser uses. */
  languages?: string;
  /** Current language. Its short code. */
  now?: string;
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function LanguagePick({
  label = "Language",
  languages = "English | en | #\nDeutsch | de | #\nFrançais | fr | #\nEspañol | es | #\n日本語 | ja | #",
  now = "en",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: LanguagePickProps) {
  const ref = useRef<HTMLDivElement>(null);
  const uid = useId();
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [label, languages, now]);
  return (
    <div {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-language-pick", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties} data-set="" data-languages={languages} data-now={now}>
      <style href="tlb-language-pick-7fe15d2d" precedence="tlb">
        {css}
      </style>
      <nav className="tlb-language-pick__box" aria-label={label}>
        <button type="button" className="tlb-language-pick__btn" aria-expanded="false" aria-controls={`${uid}-l`} data-open="">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M12 20.500a8.500 8.500 0 1 0 0-17 8.500 8.500 0 0 0 0 17ZM3.500 12h17M12 3.500c2.400 2.300 3.600 5.100 3.600 8.500s-1.200 6.200-3.600 8.500c-2.400-2.300-3.600-5.100-3.600-8.500S9.600 5.800 12 3.500Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          </svg>
          <span data-name=""></span>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="m6 9.500 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <div className="tlb-language-pick__more" data-more="" id={`${uid}-l`}>
          <div>
            <ul className="tlb-language-pick__list" data-list=""></ul>
          </div>
        </div>
      </nav>
    </div>
  );
}
