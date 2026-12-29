// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useId, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-video-player { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-video-player[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-video-player[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-video-player { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-video-player { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-video-player[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-video-player[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-video-player { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-video-player[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-video-player[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-video-player { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-video-player { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-video-player[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-video-player[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-video-player, .tlb-video-player *, .tlb-video-player *::before, .tlb-video-player *::after { box-sizing: border-box; }
.tlb-video-player :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-video-player :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-video-player :where(label) { display: inline; } .tlb-video-player :where(table) { box-shadow: none; }
.tlb-video-player :where(ul, ol) { list-style: none; }
.tlb-video-player :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-video-player :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-video-player :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-video-player :where(img, svg, video) { display: block; max-width: 100%; } .tlb-video-player :where(img, video) { height: auto; }
.tlb-video-player [hidden] { display: none !important; }
:where(.tlb-video-player) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-video-player) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-video-player) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-video-player) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-video-player ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-video-player .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-video-player .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-video-player .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-video-player .tlb__btn:active { transform: scale(var(--_press)); } .tlb-video-player .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-video-player .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-video-player .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-video-player :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-video-player :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-video-player :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-video-player :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-video-player :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-video-player :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-video-player) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-video-player) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-video-player) .tlb__in { --_side: 14px; } .tlb-video-player .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-video-player, .tlb-video-player *, .tlb-video-player *::before, .tlb-video-player *::after, .tlb-video-player *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-video-player.tlb-video-player { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-video-player :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-video-player .tlb__btn { border: 1px solid ButtonText; } }
.tlb-video-player__frame { position: relative; aspect-ratio: 16 / 9; border-radius: calc(var(--b-round) * 1.1); background: var(--_deep); color: #ffffff; overflow: clip; isolation: isolate; } .tlb-video-player__still, .tlb-video-player__frame > :is(video, iframe) { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; } .tlb-video-player__frame > video { object-fit: contain; } .tlb .tlb-video-player__still { z-index: 2; display: block; width: 100%; color: inherit; cursor: pointer; transition: opacity var(--b-in) ease, visibility 0s; } .tlb-video-player__still > span:first-child { display: block; height: 100%; } .tlb-video-player__still > span:first-child :is(img, svg) { width: 100%; height: 100%; object-fit: cover; transition: transform var(--b-open) var(--b-soft); } [data-going] > .tlb-video-player__still { opacity: 0; visibility: hidden; --_fade: var(--_leave); transition: opacity var(--b-in) ease, visibility 0s 400ms; } @media (hover: hover) and (pointer: fine) { .tlb-video-player__still:hover > span:first-child :is(img, svg) { transform: scale(1.02); } } .tlb .tlb-video-player__still:focus-visible { outline: none; box-shadow: var(--_reach) !important; border-radius: inherit; }
.tlb-video-player__play { position: absolute; left: clamp(16px, 3cqi, 32px); bottom: clamp(16px, 3cqi, 32px); display: flex; align-items: center; gap: 12px; min-height: 60px; padding: 6px 24px 6px 6px; border-radius: 99px; background: #ffffff; color: #17181b; font-size: 17px; font-weight: 550; letter-spacing: -0.012em; } .tlb-video-player__play i { display: grid; place-items: center; width: 48px; height: 48px; border-radius: 99px; background: #17181b; color: #ffffff; } .tlb-video-player__play i path { fill: currentColor; } .tlb-video-player__play i svg { transform: translateX(1px); } .tlb-video-player__play small { color: #4c4d55; font-size: 16px; font-weight: 400; font-variant-numeric: tabular-nums; }
.tlb-video-player__bar { position: absolute; z-index: 1; inset: auto clamp(8px, 1.6cqi, 16px) clamp(8px, 1.6cqi, 16px); display: flex; align-items: center; gap: 4px; padding: 4px; border-radius: 99px; background: rgba(16, 17, 20, 0.72); color: #ffffff; -webkit-backdrop-filter: blur(14px) saturate(1.5); backdrop-filter: blur(14px) saturate(1.5); font-size: 15px; font-variant-numeric: tabular-nums; transition: opacity var(--b-shut) ease; } .tlb-video-player__bar[data-quiet] { opacity: 0; } .tlb-video-player__bar:focus-within { opacity: 1; } .tlb .tlb-video-player__bar button { display: grid; flex: none; place-items: center; width: 44px; height: 44px; border-radius: 99px; color: inherit; } .tlb .tlb-video-player__bar :is(button, input):focus-visible { outline-color: #ffffff; outline-offset: -2px; } .tlb-video-player__bar button > * { grid-area: 1 / 1; transition: opacity var(--b-tone) ease; } .tlb-video-player__bar button > :last-child:not(:first-child), .tlb-video-player__bar button[data-on] > :first-child:not(:last-child) { opacity: 0; } .tlb-video-player__bar button[data-on] > :last-child:not(:first-child) { opacity: 1; } .tlb-video-player__bar span { flex: none; min-width: 80px; text-align: center; } @media (hover: hover) and (pointer: fine) { .tlb .tlb-video-player__bar button:hover { background: rgba(255, 255, 255, 0.14); } }
.tlb .tlb-video-player__bar input { appearance: none; flex: 1; min-width: 0; height: 44px; margin: 0 4px; background: linear-gradient(#ffffff, #ffffff) 0 50% / var(--done, 0%) 4px no-repeat, linear-gradient(rgba(255, 255, 255, 0.34), rgba(255, 255, 255, 0.34)) 0 50% / 100% 4px no-repeat; cursor: pointer; } .tlb-video-player__bar input::-webkit-slider-thumb { appearance: none; width: 16px; height: 16px; border: 0; border-radius: 99px; background: #ffffff; } .tlb-video-player__bar input::-moz-range-thumb { width: 16px; height: 16px; border: 0; border-radius: 99px; background: #ffffff; }
.tlb-video-player__say { margin-top: 16px; color: var(--_soft); font-size: 16px; } .tlb-video-player__say:empty { display: none; }
@container (max-width: 479.98px) { .tlb-video-player__frame { aspect-ratio: 4 / 3; } .tlb-video-player__bar span { min-width: 44px; } .tlb-video-player__bar span i { display: none; } } .tlb-video-player__bar span i { font-style: normal; }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-video-player:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-video-player:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-video-player:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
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
    const tell = (words: string) => { if (say.textContent !== words) flow(frame.parentElement, () => { say.textContent = words; }); };
    const frame = root.querySelector("[data-film]"), cover = frame.querySelector("button"), bar = root.querySelector("[data-bar]"), say = root.querySelector("[data-say]"), line = bar.querySelector("input"), time = bar.querySelector("[data-time]"), set = frame.dataset;
    const get = (name: string) => bar.querySelector('[data-do="' + name + '"]');
    frame.querySelectorAll(":scope > video, :scope > iframe").forEach((x: any) => x.remove());
    bar.hidden = true; frame.removeAttribute("data-going");
    const link = set.film.trim();
    const tube = /(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/.exec(link), vim = /vimeo\.com\/(?:video\/)?(\d+)/.exec(link);
    const clock = (s: number) => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
    let film: any = null, held = false, frameOf = 0, rest: any;
    const wake = () => { bar.removeAttribute("data-quiet"); clearTimeout(rest); rest = setTimeout(() => { if (film && !film.paused) bar.setAttribute("data-quiet", ""); }, 2600); };
    // The line follows the film on every frame, so it glides instead of stepping.
    const draw = () => {
      if (!film?.isConnected) return;
      const whole = film.duration || 0, part = whole ? film.currentTime / whole : 0;
      if (!held) line.value = String(Math.round(part * 1000));
      bar.style.setProperty("--done", (held ? Number(line.value) / 10 : part * 100).toFixed(2) + "%");
      const words = clock(film.currentTime);
      if (time.dataset.now !== words + whole) { time.dataset.now = words + whole; time.replaceChildren(words, Object.assign(document.createElement("i"), { textContent: whole ? " / " + clock(whole) : "" })); line.setAttribute("aria-valuetext", words + (whole ? " of " + clock(whole) : "")); }
      frameOf = requestAnimationFrame(draw);
    };
    const start = () => {
      tell(link ? "" : "Add a video to play it here.");
      if (!link) return;
      if (tube || vim) {
        const box = document.createElement("iframe");
        box.src = tube ? "https://www.youtube-nocookie.com/embed/" + tube[1] + "?autoplay=1&rel=0&playsinline=1" : "https://player.vimeo.com/video/" + vim![1] + "?autoplay=1&dnt=1";
        box.title = set.name; box.allow = "autoplay; fullscreen; picture-in-picture; encrypted-media"; box.allowFullscreen = true;
        frame.prepend(box); frame.setAttribute("data-going", ""); box.focus({ preventScroll: true });
        return;
      }
      film = document.createElement("video");
      film.src = link; film.playsInline = true; film.setAttribute("aria-label", set.name);
      if (set.captions.trim()) film.append(Object.assign(document.createElement("track"), { kind: "captions", src: set.captions.trim(), default: true, label: "Captions" }));
      film.addEventListener("playing", () => { frame.setAttribute("data-going", ""); bar.hidden = false; }, { signal });
      const state = () => { get("play").toggleAttribute("data-on", !film.paused); get("play").setAttribute("aria-label", film.paused ? "Play" : "Pause"); wake(); };
      film.addEventListener("play", state, { signal }); film.addEventListener("pause", state, { signal });
      film.addEventListener("ended", () => { frame.removeAttribute("data-going"); setTimeout(() => { bar.hidden = true; film.currentTime = 0; }, 420); cover.focus({ preventScroll: true }); }, { signal });
      film.addEventListener("error", () => { film.remove(); film = null; frame.removeAttribute("data-going"); bar.hidden = true; tell("This video can’t be played. Check the link."); }, { signal });
      film.addEventListener("click", () => (film.paused ? film.play() : film.pause()), { signal });
      frame.prepend(film); film.play().catch(() => {}); draw(); get("play").focus({ preventScroll: true });
    };
    cover.addEventListener("click", () => { if (film) film.play(); else start(); }, { signal });
    get("play").addEventListener("click", () => (film.paused ? film.play() : film.pause()), { signal });
    get("sound").addEventListener("click", () => { film.muted = !film.muted; get("sound").toggleAttribute("data-on", film.muted); get("sound").setAttribute("aria-label", film.muted ? "Unmute" : "Mute"); }, { signal });
    get("full").addEventListener("click", () => { if (document.fullscreenElement) document.exitFullscreen(); else if (frame.requestFullscreen) frame.requestFullscreen().catch(() => {}); else film.webkitEnterFullscreen?.(); }, { signal });
    line.addEventListener("input", () => { held = true; if (film.duration) film.currentTime = (Number(line.value) / 1000) * film.duration; wake(); }, { signal });
    line.addEventListener("change", () => { held = false; }, { signal });
    ["pointermove", "pointerdown", "keydown"].forEach((e) => frame.addEventListener(e, wake, { signal }));
    signal.addEventListener("abort", () => { cancelAnimationFrame(frameOf); clearTimeout(rest); film?.pause(); });
}

export type VideoPlayerProps = Omit<ComponentProps<"section">, "children" | "heading" | "text" | "video" | "poster" | "play" | "length" | "name" | "captions"> & {
  /** Heading. Leave empty to hide it. */
  heading?: string;
  /** Subheading. Leave empty to hide it. */
  text?: string;
  /** Video file. Link to an MP4 file, or a link to it on YouTube or Vimeo. */
  video?: string;
  /** Cover image. Wide, 16 by 9, at least 1600 pixels. */
  poster?: string;
  /** Button text. */
  play?: string;
  /** Duration. Leave empty to hide it. */
  length?: string;
  /** Video title. Read out by screen readers. */
  name?: string;
  /** Captions file. Link to a .vtt captions file. Leave empty to hide it. */
  captions?: string;
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function VideoPlayer({
  heading = "See how we clean",
  text = "",
  video = "",
  poster = "",
  play = "Watch video",
  length = "0:12",
  name = "A morning with Ana",
  captions = "",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: VideoPlayerProps) {
  const ref = useRef<HTMLElement>(null);
  const uid = useId();
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [heading, text, video, poster, play, length, name, captions]);
  return (
    <section {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-video-player", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties}>
      <style href="tlb-video-player-255f7310" precedence="tlb">
        {css}
      </style>
      <div className="tlb__in">
        {heading ? (
          <div className="tlb__head">
            <h2 className="tlb__title">{heading}</h2>
            {text ? (
              <p className="tlb__text">{text}</p>
            ) : null}
          </div>
        ) : null}
        <div className="tlb-video-player__frame" data-film={safe(video)} data-name={name} data-captions={safe(captions)}>
          <button type="button" className="tlb-video-player__still">
            <span>
              {poster ? (
                <img src={safe(poster)} alt="" />
              ) : null}
              {!poster ? (
                <span>
                  <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                    <linearGradient id={`${uid}-r-w`} x2="0" y2="1">
                      <stop stopColor="color-mix(in srgb, var(--b-accent) 26%, var(--b-card))" />
                      <stop offset="1" stopColor="color-mix(in srgb, var(--b-accent) 40%, var(--b-card))" />
                    </linearGradient>
                    <filter id={`${uid}-r-s`}>
                      <feGaussianBlur stdDeviation="6"></feGaussianBlur>
                    </filter>
                    <path fill={`url(#${uid}-r-w)`} d="M0 0h600v600H0z" />
                    <path transform="translate(110 90) scale(0.9) matrix(1 .3 -.2 1 0 0)" fill="#ffffff" opacity=".3" filter={`url(#${uid}-r-s)`} d="M0 0h146v166h-146zM158 0h146v166h-146zM0 178h146v166h-146zM158 178h146v166h-146zM0 356h146v166h-146zM158 356h146v166h-146z" />
                  </svg>
                </span>
              ) : null}
            </span>
            <span className="tlb-video-player__play"><i><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M8 5.500v13l10.500-6.500Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></i>{play}{length ? <small>{length}</small> : null}<span className="tlb__sr">: {name}</span></span>
          </button>
          <div className="tlb-video-player__bar" data-bar="" hidden>
            <button type="button" data-do="play" aria-label="Pause">
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <path d="M8 5.500v13l10.500-6.500Z" fill="currentColor" />
              </svg>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <path d="M8.500 6v12M15.500 6v12" stroke="currentColor" strokeWidth="2.600" strokeLinecap="round" />
              </svg>
            </button>
            <span data-time="">0:00</span>
            <input type="range" min="0" max="1000" defaultValue="0" step="1" aria-label="Video position" />
            <button type="button" data-do="sound" aria-label="Mute">
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <path d="M4.500 9.500v5h3l4.500 4v-13l-4.500 4Z" fill="currentColor" />
                <path d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11" fill="none" stroke="currentColor" strokeWidth="1.900" strokeLinecap="round" />
              </svg>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <path d="M4.500 9.500v5h3l4.500 4v-13l-4.500 4Z" fill="currentColor" />
                <path d="m16 9.500 5 5M21 9.500l-5 5" fill="none" stroke="currentColor" strokeWidth="1.900" strokeLinecap="round" />
              </svg>
            </button>
            <button type="button" data-do="full" aria-label="Full screen">
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <path d="M5 9V5h4M19 9V5h-4M5 15v4h4M19 15v4h-4" fill="none" stroke="currentColor" strokeWidth="1.900" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
        <p className="tlb-video-player__say" data-say="" role="status"></p>
      </div>
    </section>
  );
}
