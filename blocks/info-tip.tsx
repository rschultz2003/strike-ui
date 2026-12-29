// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useId, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-info-tip { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-info-tip[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-info-tip[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-info-tip { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-info-tip { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-info-tip[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-info-tip[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-info-tip { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-info-tip[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-info-tip[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-info-tip { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-info-tip { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-info-tip[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-info-tip[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-info-tip, .tlb-info-tip *, .tlb-info-tip *::before, .tlb-info-tip *::after { box-sizing: border-box; }
.tlb-info-tip :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-info-tip :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-info-tip :where(label) { display: inline; } .tlb-info-tip :where(table) { box-shadow: none; }
.tlb-info-tip :where(ul, ol) { list-style: none; }
.tlb-info-tip :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-info-tip :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-info-tip :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-info-tip :where(img, svg, video) { display: block; max-width: 100%; } .tlb-info-tip :where(img, video) { height: auto; }
.tlb-info-tip [hidden] { display: none !important; }
:where(.tlb-info-tip) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-info-tip) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-info-tip) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-info-tip) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-info-tip ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-info-tip .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-info-tip .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-info-tip .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-info-tip .tlb__btn:active { transform: scale(var(--_press)); } .tlb-info-tip .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-info-tip .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-info-tip .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-info-tip :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-info-tip :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-info-tip :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-info-tip :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-info-tip :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-info-tip :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-info-tip) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-info-tip) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-info-tip) .tlb__in { --_side: 14px; } .tlb-info-tip .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-info-tip, .tlb-info-tip *, .tlb-info-tip *::before, .tlb-info-tip *::after, .tlb-info-tip *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-info-tip.tlb-info-tip { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-info-tip :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-info-tip .tlb__btn { border: 1px solid ButtonText; } }
.tlb.tlb-info-tip { max-width: 560px; margin-inline: auto; padding: 0; background: none; } .tlb-info-tip__text { font-size: clamp(20px, 4.4cqi, 24px); line-height: 1.55; letter-spacing: -0.015em; text-wrap: pretty; } .tlb .tlb-info-tip__text button { display: inline; padding: 8px 1px; border-radius: 4px; color: inherit; font: inherit; font-weight: 600; letter-spacing: inherit; text-align: inherit; text-decoration: underline dotted 2px; text-decoration-color: var(--b-accent); text-underline-offset: 5px; cursor: help; } .tlb .tlb-info-tip__text button[aria-expanded="true"] { text-decoration-style: solid; }
.tlb-info-tip__card { position: absolute; z-index: 5; left: 0; top: 0; width: min(300px, 100%); padding: 16px 20px; border-radius: min(var(--b-round), 20px); background: var(--b-fg); color: var(--b-bg); font-size: 17px; line-height: 1.42; text-wrap: pretty; box-shadow: var(--b-gleam, 0 0 #0000), 0 20px 44px -16px rgba(10, 20, 28, 0.5); visibility: hidden; --_fade: var(--_leave); opacity: 0; transform: translateY(calc(6px * var(--b-far, 1) * var(--way, 1))); transition: opacity var(--b-tone) ease, transform var(--b-open) var(--b-soft), visibility 0s 200ms; } .tlb-info-tip__card[data-on] { visibility: visible; opacity: 1; transform: none; transition: opacity var(--b-tone) ease, transform var(--b-open) var(--b-soft), visibility 0s; } .tlb-info-tip__card::after { content: ""; position: absolute; left: var(--at, 40px); top: 100%; width: 14px; height: 14px; margin: -8px -7px; border-radius: 3px; background: inherit; transform: rotate(45deg); } .tlb-info-tip__card[data-under]::after { top: 0; margin-block: -6px 0; }
.tlb-info-tip__card > * { --b-card: var(--b-firm); --b-pane: var(--b-firm-pane); --b-under: var(--b-firm-under); --b-thick: var(--b-firm-pane); }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-info-tip:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-info-tip:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-info-tip:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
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

    const box = root.matches("[data-means]") ? root : root.querySelector("[data-means]"), text = root.querySelector("[data-text]"), card = root.querySelector("[data-tip]");
    const means = new Map<string, string>(box.dataset.means.split("\n").map((l: string) => { const [w = "", ...m] = l.split("|"); return [w.trim().toLowerCase(), m.join("|").trim()]; }));
    let on: any = null, shut = 0 as any, next = 0 as any;
    const show = (b: any) => {
      clearTimeout(shut); if (on === b) return; clearTimeout(next);
      const up = on && card.hasAttribute("data-on");
      on?.setAttribute("aria-expanded", "false"); on?.removeAttribute("aria-describedby"); on = b;
      if (!b) { card.removeAttribute("data-on"); return; }
      b.setAttribute("aria-expanded", "true"); b.setAttribute("aria-describedby", card.id);
      // From one word to the next: the card goes, and comes back at the other. It never flies across.
      if (up) { card.removeAttribute("data-on"); next = setTimeout(() => place(b), 170); } else place(b);
    };
    const place = (b: any) => {
      card.textContent = b.means;
      // Over the word where there is room, under it where there is not, and never past the edge.
      const r = b.getClientRects()[0]!, o = box.getBoundingClientRect(), w = card.offsetWidth, h = card.offsetHeight, mid = r.left + r.width / 2, left = Math.max(Math.min(8 - o.left, 0), Math.min(Math.max(o.width, innerWidth - 8 - o.left) - w, mid - o.left - w / 2)), under = r.top - h - 16 < 0;
      card.style.left = Math.max(o.left < 8 ? 0 : 8 - o.left, Math.min(left, innerWidth - 8 - o.left - w)) + "px"; card.style.top = (under ? r.bottom - o.top + 12 : r.top - o.top - h - 12) + "px";
      card.style.setProperty("--at", Math.max(20, Math.min(w - 20, mid - o.left - parseFloat(card.style.left))) + "px"); card.style.setProperty("--way", under ? "-1" : "1"); card.toggleAttribute("data-under", under); void card.offsetWidth; card.setAttribute("data-on", "");
    };
    const later = () => { clearTimeout(shut); shut = setTimeout(() => show(null), 160); };
    const said = text.textContent;
    text.replaceChildren(...said.split(/(\[[^\]]+\])/).map((t: string) => {
      const word = /^\[(.+)\]$/.exec(t)?.[1], m = word && means.get(word.toLowerCase()); if (!word || !m) return document.createTextNode(word ?? t);
      const b = Object.assign(document.createElement("button"), { type: "button", textContent: word, means: m }) as any; b.setAttribute("aria-expanded", "false");
      b.addEventListener("click", () => show(b), { signal }); b.addEventListener("focus", () => { if (b.matches(":focus-visible")) show(b); }, { signal }); b.addEventListener("blur", later, { signal });
      b.addEventListener("pointerenter", (e: any) => { if (e.pointerType === "mouse") show(b); }, { signal }); b.addEventListener("pointerleave", (e: any) => { if (e.pointerType === "mouse") later(); }, { signal });
      return b;
    }));
    card.addEventListener("pointerenter", () => clearTimeout(shut), { signal }); card.addEventListener("pointerleave", later, { signal });
    root.addEventListener("keydown", (e: any) => { if (e.key === "Escape" && on) { e.stopPropagation(); show(null); } }, { signal });
    document.addEventListener("pointerdown", (e: any) => { if (on && !box.contains(e.target)) show(null); }, { signal });
    // Set out as it came, for a page that starts it a second time.
    signal.addEventListener("abort", () => { clearTimeout(shut); clearTimeout(next); text.replaceChildren(said); });
}

export type InfoTipProps = Omit<ComponentProps<"section">, "children" | "text" | "means"> & {
  /** Text, with [words] in brackets. */
  text?: string;
  /** Word | explanation. One per line. */
  means?: string;
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function InfoTip({
  text = "Your rate is [fixed] for three years, then follows the [cash rate]. There’s no [break fee] if you leave early.",
  means = "fixed | Your interest rate stays the same for the whole term.\ncash rate | The interest rate set by the Reserve Bank of Australia.\nbreak fee | A fee some lenders charge if you end a fixed loan early.",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: InfoTipProps) {
  const ref = useRef<HTMLElement>(null);
  const uid = useId();
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [text, means]);
  return (
    <section {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-info-tip", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties} data-means={means}>
      <style href="tlb-info-tip-720dd2cb" precedence="tlb">
        {css}
      </style>
      <p className="tlb-info-tip__text" data-text="">{text}</p>
      <div className="tlb-info-tip__card" data-tip="" role="tooltip" id={`${uid}-t`}></div>
    </section>
  );
}
