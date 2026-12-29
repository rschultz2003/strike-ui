// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-hours-fold { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-hours-fold[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-hours-fold[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-hours-fold { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-hours-fold { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-hours-fold[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-hours-fold[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-hours-fold { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-hours-fold[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-hours-fold[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-hours-fold { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-hours-fold { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-hours-fold[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-hours-fold[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-hours-fold, .tlb-hours-fold *, .tlb-hours-fold *::before, .tlb-hours-fold *::after { box-sizing: border-box; }
.tlb-hours-fold :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-hours-fold :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-hours-fold :where(label) { display: inline; } .tlb-hours-fold :where(table) { box-shadow: none; }
.tlb-hours-fold :where(ul, ol) { list-style: none; }
.tlb-hours-fold :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-hours-fold :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-hours-fold :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-hours-fold :where(img, svg, video) { display: block; max-width: 100%; } .tlb-hours-fold :where(img, video) { height: auto; }
.tlb-hours-fold [hidden] { display: none !important; }
:where(.tlb-hours-fold) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-hours-fold) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-hours-fold) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-hours-fold) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-hours-fold ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-hours-fold .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-hours-fold .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-hours-fold .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-hours-fold .tlb__btn:active { transform: scale(var(--_press)); } .tlb-hours-fold .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-hours-fold .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-hours-fold .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-hours-fold :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-hours-fold :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-hours-fold :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-hours-fold :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-hours-fold :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-hours-fold :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-hours-fold) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-hours-fold) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-hours-fold) .tlb__in { --_side: 14px; } .tlb-hours-fold .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-hours-fold, .tlb-hours-fold *, .tlb-hours-fold *::before, .tlb-hours-fold *::after, .tlb-hours-fold *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-hours-fold.tlb-hours-fold { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-hours-fold :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-hours-fold .tlb__btn { border: 1px solid ButtonText; } }
.tlb.tlb-hours-fold { padding: 0; background: none; } .tlb-hours-fold details { width: 100%; padding: 0 clamp(16px, 5cqi, 24px); border-radius: min(26px, var(--b-round)); background: var(--b-pane, var(--b-card)); box-shadow: var(--b-rim, 0 0 #0000), 0 0 0 1px color-mix(in srgb, var(--b-fg) 7%, transparent), 0 1px 2px rgba(10, 20, 28, 0.05), 0 16px 40px -20px rgba(10, 20, 28, 0.24); -webkit-backdrop-filter: var(--b-lens, none); backdrop-filter: var(--b-lens, none); } .tlb-hours-fold summary { display: flex; align-items: center; gap: 12px; min-height: 64px; font-size: 20px; font-weight: 560; letter-spacing: -0.022em; line-height: 1.25; list-style: none; cursor: pointer; } .tlb-hours-fold summary::-webkit-details-marker { display: none; } .tlb-hours-fold summary > i { flex: none; width: 12px; height: 12px; border-radius: 99px; background: var(--b-bad); } .tlb-hours-fold [data-open="yes"] > i { background: var(--b-ok); } .tlb-hours-fold summary > span { flex: 1; min-width: 0; } .tlb-hours-fold summary svg { flex: none; transition: transform var(--b-open) var(--b-soft); } .tlb-hours-fold details[open]:not([data-shut]) summary svg { transform: rotate(180deg); }
.tlb-hours-fold__fold { overflow: clip; } .tlb-hours-fold__week { padding-bottom: 12px; } .tlb-hours-fold__week li { display: flex; align-items: baseline; justify-content: space-between; gap: 16px; padding-block: 10px; border-top: 1px solid color-mix(in srgb, var(--b-fg) 14%, var(--b-bg)); color: var(--_soft); font-size: 17px; line-height: 1.35; font-variant-numeric: tabular-nums; } .tlb-hours-fold__week li > :last-child { text-align: end; } .tlb-hours-fold__week li[data-today] { color: var(--b-fg); font-weight: 600; } .tlb-hours-fold__note { padding-bottom: 12px; color: var(--_soft); font-size: 16px; }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-hours-fold:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-hours-fold:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-hours-fold:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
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
    // Opens and closes a details element to its true height. Others in the same group close with it.
    const fold = (d: any, group: any[] = []) => {
      const summary = d.querySelector("summary");
      d.removeAttribute("name");
      d.turn = (on: boolean) => {
        const from = d.getBoundingClientRect().height;
        d.toggleAttribute("data-shut", !on);
        if (on) d.open = true;
        d.moving?.cancel();
        const edge = getComputedStyle(d);
        const shut = summary.getBoundingClientRect().height + parseFloat(edge.paddingTop) + parseFloat(edge.paddingBottom) + parseFloat(edge.borderTopWidth) + parseFloat(edge.borderBottomWidth);
        const to = on ? d.getBoundingClientRect().height : shut;
        d.moving = d.animate([{ height: from + "px", overflow: "clip" }, { height: to + "px", overflow: "clip" }], { duration: slow(on ? 340 : 270), easing: "ease-in-out", fill: "backwards" });
        [...d.children].filter((x) => x !== summary).forEach((x: any) => { const o = getComputedStyle(x).opacity; x.fading?.cancel(); x.fading = x.animate([{ opacity: on && from <= shut + 1 ? 0 : o }, { opacity: on ? 1 : 0 }], { duration: slow(on ? 260 : 160), easing: "ease-out", fill: "both" }); });
        d.moving.onfinish = () => { if (!on) { d.open = false; d.removeAttribute("data-shut"); } [...d.children].forEach((x: any) => x.fading?.cancel()); };
      };
      summary.addEventListener("click", (e: any) => {
        e.preventDefault();
        const on = !d.open || d.hasAttribute("data-shut");
        if (on) group.forEach((x) => { if (x !== d && x.open && !x.hasAttribute("data-shut")) x.turn(false); });
        d.turn(on);
      }, { signal });
    };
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
    const now = root.querySelector("[data-now]"), words = root.querySelector("[data-words]"), rows = [...root.querySelectorAll("[data-day]")] as any[], box = root.querySelector("details");
    fold(box);
    const minutes = (t: string) => { const [h, m] = t.split(":"); return Number(h) * 60 + Number(m || 0); };
    const clock = (m: number) => new Date(2024, 0, 1, Math.floor(m / 60), m % 60).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    const spans: [number, number][][] = rows.map((row) => [...row.querySelector("[data-hours]").dataset.hours.matchAll(/(\d{1,2}(?::\d{2})?)\s*(?:-|to|\u2013)\s*(\d{1,2}(?::\d{2})?)/g)].map((x: any) => { const a = minutes(x[1]), b = minutes(x[2]); return [a, b <= a ? b + 1440 : b] as [number, number]; }));
    // Hours past midnight belong to the day they started on.
    rows.forEach((row, i) => { if (spans[i]!.length) row.querySelector("[data-hours]").textContent = spans[i]!.map(([a, b]) => clock(a) + " to " + clock(b % 1440)).join(", "); });
    let first = true;
    const tell = () => {
      let there = new Date();
      try { there = new Date(there.toLocaleString("en-US", { timeZone: now.dataset.zone || undefined })); } catch { /* An unknown zone falls back to the visitor’s own. */ }
      const day = there.getDay(), at = there.getHours() * 60 + there.getMinutes();
      const of = (d: number) => { const i = rows.findIndex((r) => Number(r.dataset.day) === d); return i < 0 ? [] : spans[i]!; };
      const span = of(day).find(([a, b]) => at >= a && at < b) || of((day + 6) % 7).map(([a, b]) => [a - 1440, b - 1440] as [number, number]).find(([a, b]) => at >= a && at < b);
      const next = span ? null : of(day).find(([a]) => a > at);
      const say = span ? now.dataset.yes + ", until " + clock((span[1] + 1440) % 1440) : now.dataset.no + (next ? ", opens at " + clock(next[0]) : "");
      rows.forEach((r) => r.toggleAttribute("data-today", Number(r.dataset.day) === day));
      now.dataset.open = span ? "yes" : "no";
      if (words.textContent !== say) { if (first) words.textContent = say; else swap(words, () => { words.textContent = say; }); }
      first = false;
    };
    tell();
    const timer = setInterval(tell, 30000);
    signal.addEventListener("abort", () => clearInterval(timer));
}

export type HoursFoldProps = Omit<ComponentProps<"section">, "children" | "openWord" | "closedWord" | "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday" | "sunday" | "zone" | "note"> & {
  /** When open. */
  openWord?: string;
  /** When closed. */
  closedWord?: string;
  /** Monday. Write 8:00-17:00, or two with a comma: 9:00-12:00, 13:00-17:00. Anything else, such as Closed, is shown as written. */
  monday?: string;
  /** Tuesday. */
  tuesday?: string;
  /** Wednesday. */
  wednesday?: string;
  /** Thursday. */
  thursday?: string;
  /** Friday. */
  friday?: string;
  /** Saturday. */
  saturday?: string;
  /** Sunday. */
  sunday?: string;
  /** Time zone. For example, Australia/Adelaide. Leave empty to use the visitor’s. */
  zone?: string;
  /** Text under the hours. */
  note?: string;
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function HoursFold({
  openWord = "Open now",
  closedWord = "Closed now",
  monday = "8:00-17:00",
  tuesday = "8:00-17:00",
  wednesday = "8:00-17:00",
  thursday = "8:00-19:00",
  friday = "8:00-17:00",
  saturday = "9:00-13:00",
  sunday = "Closed",
  zone = "",
  note = "Public holidays: call first.",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: HoursFoldProps) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [openWord, closedWord, monday, tuesday, wednesday, thursday, friday, saturday, sunday, zone, note]);
  return (
    <section {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-hours-fold", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties}>
      <style href="tlb-hours-fold-6970b591" precedence="tlb">
        {css}
      </style>
      <details>
        <summary data-now="" data-zone={zone} data-yes={openWord} data-no={closedWord}>
          <i></i>
          <span data-words="">{closedWord}</span>
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
            <path d="m6 9.500 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </summary>
        <div className="tlb-hours-fold__fold">
          <ul className="tlb-hours-fold__week">
            {monday ? (
              <li data-day="1">
                <span>Monday</span>
                <span data-hours={monday}>{monday}</span>
              </li>
            ) : null}
            {tuesday ? (
              <li data-day="2">
                <span>Tuesday</span>
                <span data-hours={tuesday}>{tuesday}</span>
              </li>
            ) : null}
            {wednesday ? (
              <li data-day="3">
                <span>Wednesday</span>
                <span data-hours={wednesday}>{wednesday}</span>
              </li>
            ) : null}
            {thursday ? (
              <li data-day="4">
                <span>Thursday</span>
                <span data-hours={thursday}>{thursday}</span>
              </li>
            ) : null}
            {friday ? (
              <li data-day="5">
                <span>Friday</span>
                <span data-hours={friday}>{friday}</span>
              </li>
            ) : null}
            {saturday ? (
              <li data-day="6">
                <span>Saturday</span>
                <span data-hours={saturday}>{saturday}</span>
              </li>
            ) : null}
            {sunday ? (
              <li data-day="0">
                <span>Sunday</span>
                <span data-hours={sunday}>{sunday}</span>
              </li>
            ) : null}
          </ul>
          {note ? (
            <p className="tlb-hours-fold__note">{note}</p>
          ) : null}
        </div>
      </details>
    </section>
  );
}
