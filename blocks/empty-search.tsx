// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-empty-search { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-empty-search[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-empty-search[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-empty-search { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-empty-search { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-empty-search[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-empty-search[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-empty-search { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-empty-search[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-empty-search[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-empty-search { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-empty-search { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-empty-search[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-empty-search[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-empty-search, .tlb-empty-search *, .tlb-empty-search *::before, .tlb-empty-search *::after { box-sizing: border-box; }
.tlb-empty-search :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-empty-search :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-empty-search :where(label) { display: inline; } .tlb-empty-search :where(table) { box-shadow: none; }
.tlb-empty-search :where(ul, ol) { list-style: none; }
.tlb-empty-search :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-empty-search :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-empty-search :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-empty-search :where(img, svg, video) { display: block; max-width: 100%; } .tlb-empty-search :where(img, video) { height: auto; }
.tlb-empty-search [hidden] { display: none !important; }
:where(.tlb-empty-search) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-empty-search) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-empty-search) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-empty-search) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-empty-search ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-empty-search .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-empty-search .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-empty-search .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-empty-search .tlb__btn:active { transform: scale(var(--_press)); } .tlb-empty-search .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-empty-search .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-empty-search .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-empty-search :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-empty-search :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-empty-search :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-empty-search :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-empty-search :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-empty-search :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-empty-search) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-empty-search) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-empty-search) .tlb__in { --_side: 14px; } .tlb-empty-search .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-empty-search, .tlb-empty-search *, .tlb-empty-search *::before, .tlb-empty-search *::after, .tlb-empty-search *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-empty-search.tlb-empty-search { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-empty-search :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-empty-search .tlb__btn { border: 1px solid ButtonText; } }
.tlb.tlb-empty-search { max-width: 480px; margin-inline: auto; padding: clamp(20px, 3vw, 32px); border-radius: var(--b-round); background: var(--b-pane, var(--b-card)); box-shadow: var(--b-rim, 0 0 #0000), 0 0 0 1px color-mix(in srgb, var(--b-fg) 7%, transparent), 0 1px 2px rgba(10, 20, 28, 0.05), 0 16px 40px -20px rgba(10, 20, 28, 0.24); -webkit-backdrop-filter: var(--b-lens, none); backdrop-filter: var(--b-lens, none); }
.tlb-empty-search__thing { position: relative; display: block; flex: none; width: 136px; aspect-ratio: 1; background: center / contain no-repeat; isolation: isolate; } .tlb-empty-search__thing::after { content: ""; position: absolute; inset: 0; background: var(--_thing, var(--b-accent)); mix-blend-mode: multiply; -webkit-mask: var(--_tint) center / contain no-repeat; mask: var(--_tint) center / contain no-repeat; } .tlb-empty-search__thing[data-is="glass"] { --_tint: url("data:image/webp;base64,UklGRiIDAABXRUJQVlA4WAoAAAAQAAAAfwAAfwAAQUxQSLYCAAARf6CgbRs2VgDdSxcRoc7CbR7PAShh23bIjr5mbKNz2baNZc7ZhqeTrZOVsbNtm2NrZ9s19kycw6pn8VdX/f/X27nmiuj/BMh/E07e9MI7L22ZniyWgc8GhL4yojjm18C/377zzj8BLEwUwXIfbr907eqRzZu/gnUJdXmfgt9dX/lGwGJtjSuJ6h39EsYo+4Tot/+B21lV+SBG6K2EpkeEe9evvh0UoK+iPKHezKYiMvlSEOal9DwIebWFhK/wQ+inpmNgvJ+RwqV+iJfU8hpma4m6J4T2WsqNeRL905BTSgYGgJeK0bHGIKvjNMB4iXsmpL+OB0Y6llQZr+qoAjZI/McMshoGAtSz0LjGyGnYCNxOWZCfjA0aPgR2ic284SUUPAD6W5FqgKyCCqCOnftGfQU1QNrObmOCu8YBeAk7HQNgl7uJwCmxXAW87y4PLLX1ECDlbCNQYutDI+tsN9Df1m6jjrPTQM5WqVHf2WNAfVsdjQ7F1NgHBjg77UKqgZKiqgTKnO0GGlgrV7ER6O9kqbM8MMHaIxUTgaVOypx1DGCXtXIVUgPvW6sAJrirBFK2qoH+7h4CtW35QAN3PwANLA0EqOtuN1BmKW/UdlcKvG/ptJF219gHMnZ+BLyEOykHcnbKgVui8Adgl5XGPlCmYRlA2sYygJyGxj7Qz8aPRi0N8hB4P2GhGridUHEaoG28jQAbRGVHH3g1EeuRkdMhDwD6xsljZpQsM25nYlQYp0RrJcCpZKSzmDk1pw3WJSIsD4zbKTWNq4CAdakCC3zMEtG7G3jvb14dkRCRQRcDQjOKpBy48TW8d/TICz7hM0RzaQC8/MI/RPVSquQJAO+df/6N0FuUf0bc9aK98W8xTibVScfXI51MSTHu9wvcXpOU4px06JsAvtvWTYq38eCpQ5rK/yEHVlA4IEYAAABwBgCdASqAAIAAP83m8HM/uDMsoIgD8DmJaW7hdJAAT22IvEFRz2xF4gqOe2IvEFRz2xF4gqOe2IvEE2AA/v3cAAAAAAAA#thing-glass-tint"); background-image: url("data:image/avif;base64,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#thing-glass"); }
.tlb-empty-search__card { display: grid; justify-items: center; text-align: center; } .tlb-empty-search__thing { transform-origin: 40% 40%; animation: tlb-empty-search-look 5.200s cubic-bezier(0.6, 0, 0.3, 1) infinite; } @keyframes tlb-empty-search-look { 0%, 12%, 100% { transform: translateX(calc(-20px * var(--b-far, 1))) rotate(calc(-5deg * var(--b-far, 1))); } 38%, 58% { transform: translateX(calc(20px * var(--b-far, 1))) rotate(calc(7deg * var(--b-far, 1))); } } .tlb-empty-search__card h3 { font-family: var(--b-heading, inherit); font-size: calc(clamp(24px, 6cqi, 30px) * var(--b-scale, 1)); font-weight: 550; line-height: 1.1; letter-spacing: -0.036em; margin-top: 16px; text-wrap: balance; overflow-wrap: anywhere; } .tlb-empty-search__card p { margin-top: 8px; color: var(--_soft); font-size: 17px; line-height: 1.4; } .tlb-empty-search__list { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-top: 20px; } .tlb-empty-search__list a { display: inline-flex; align-items: center; min-height: 48px; padding: 0 20px; border-radius: 99px; background: color-mix(in srgb, var(--b-accent) 10%, var(--b-card)); color: var(--_ink); font-size: 17px; font-weight: 550; text-decoration: none; transition: background-color var(--b-tone) ease, transform 140ms var(--b-soft); } .tlb-empty-search__list a:active { transform: scale(var(--_press)); } @media (hover: hover) and (pointer: fine) { .tlb-empty-search__list a:hover { background: color-mix(in srgb, var(--b-accent) 18%, var(--b-card)); } } @media (prefers-reduced-motion: reduce) { .tlb-empty-search__thing { animation: none; } }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-empty-search:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-empty-search:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-empty-search:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
.tlb-empty-search:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) .tlb-empty-search__thing {  animation: none; }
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

    const card = root.querySelector("[data-word]"), ideas = root.querySelector("[data-ideas]");
    let asked = ""; if (!(window as any).tlbDemo) try { asked = new URLSearchParams(location.search).get("q") ?? ""; } catch { /* Then the word from the settings stays. */ }
    root.querySelector("[data-say]").textContent = (asked.trim() || card.dataset.word).slice(0, 60);
    ideas?.replaceChildren(...(ideas.dataset.ideas.split("\n").map((l: string) => l.split("|").map((t) => t.trim())) as string[][]).filter((i) => i[0]).slice(0, 4).map(([name = "", to = "#"]) => Object.assign(document.createElement("a"), { textContent: name, href: to })));
}

export type EmptySearchProps = Omit<ComponentProps<"section">, "children" | "before" | "word" | "text" | "ideas"> & {
  /** Text before the search. */
  before?: string;
  /** Search term. Used when the address has no ?q= in it. */
  word?: string;
  /** Text underneath. */
  text?: string;
  /** Name | address. One per line, four at most. Leave empty to hide it. */
  ideas?: string;
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function EmptySearch({
  before = "No results for",
  word = "purple sofa",
  text = "Check your spelling or try one of these.",
  ideas = "Sofas | #\nPurple products | #\nContact us | #",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: EmptySearchProps) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [before, word, text, ideas]);
  return (
    <section {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-empty-search", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties}>
      <style href="tlb-empty-search-413fbb5f" precedence="tlb">
        {css}
      </style>
      <div className="tlb-empty-search__card" data-word={word}>
        <i className="tlb-empty-search__thing" data-is="glass" aria-hidden="true"></i>
        <h3>{before} “<span data-say="">{word}</span>”</h3>
        <p>{text}</p>
        {ideas ? (
          <div className="tlb-empty-search__list" data-ideas={ideas}></div>
        ) : null}
      </div>
    </section>
  );
}
