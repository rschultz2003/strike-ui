// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-thank-you { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-thank-you[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-thank-you[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-thank-you { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-thank-you { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-thank-you[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-thank-you[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-thank-you { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-thank-you[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-thank-you[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-thank-you { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-thank-you { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-thank-you[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-thank-you[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-thank-you, .tlb-thank-you *, .tlb-thank-you *::before, .tlb-thank-you *::after { box-sizing: border-box; }
.tlb-thank-you :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-thank-you :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-thank-you :where(label) { display: inline; } .tlb-thank-you :where(table) { box-shadow: none; }
.tlb-thank-you :where(ul, ol) { list-style: none; }
.tlb-thank-you :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-thank-you :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-thank-you :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-thank-you :where(img, svg, video) { display: block; max-width: 100%; } .tlb-thank-you :where(img, video) { height: auto; }
.tlb-thank-you [hidden] { display: none !important; }
:where(.tlb-thank-you) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-thank-you) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-thank-you) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-thank-you) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-thank-you ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-thank-you .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-thank-you .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-thank-you .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-thank-you .tlb__btn:active { transform: scale(var(--_press)); } .tlb-thank-you .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-thank-you .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-thank-you .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-thank-you :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-thank-you :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-thank-you :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-thank-you :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-thank-you :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-thank-you :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-thank-you) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-thank-you) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-thank-you) .tlb__in { --_side: 14px; } .tlb-thank-you .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-thank-you, .tlb-thank-you *, .tlb-thank-you *::before, .tlb-thank-you *::after, .tlb-thank-you *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-thank-you.tlb-thank-you { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-thank-you :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-thank-you .tlb__btn { border: 1px solid ButtonText; } }
.tlb-thank-you__thing { position: relative; display: block; flex: none; width: clamp(112px, 13cqi, 152px); aspect-ratio: 1; background: center / contain no-repeat; isolation: isolate; } .tlb-thank-you__thing::after { content: ""; position: absolute; inset: 0; background: var(--_thing, var(--b-accent)); mix-blend-mode: multiply; -webkit-mask: var(--_tint) center / contain no-repeat; mask: var(--_tint) center / contain no-repeat; } .tlb-thank-you__thing[data-is="done"] { --_tint: url("data:image/webp;base64,UklGRn4DAABXRUJQVlA4WAoAAAAQAAAAfwAAfwAAQUxQSBIDAAARf6AgbQMWzsBfRASS/Wbz9jco0bZt2nbW0bdt26xZRZsxSrZt27ZdTMtNiv42TuxkR8/nnFk4e++z1nrVX4jo/wTQ8Uy7Lbro1kvPXBq2lmE3HilQPnZ7r1Zxyu/wTDeH+l4s4P92rO1DVN7eRtcHcP/111dfFgCwPdF0beEwbz7+2GO3PnoYALbHeqZlcKZP3HbpLbdeeslnAPBMoOZHeJpjHz1+6623XnIQAJZpuRYVzVeP33rbpb8CQHslzVWA9IlHP388B1ALVTwLRvPmQVPCXBXNHDBfFiibWMG94DU2nKCgnskzFlsA6eViO8XSSKpZDIOFVkL+HaGdCtBOpkHDCpFuhYY0kDgXKttJ7NQxX6JOR02iRQcSvmlQ2onvXC0n8n2iZTvfd1oQs9Wp6cDWJPG63xS2FoFrqNHrGq5uuUAbetZrO9cw8J9D1K3Fx4RMCwQSIvrUB22ZTuI7kYhoWO7TgelcNhOX6H+fwUzXss0la53PfKZ7udLIchJ8z9E1mawNXs+ImVd9toeWa+FdE5tAucdAsjb5pUzXus4m+t71DlnvRYWA51xHGhGd5Gpv6dZcwYQ8JzkmExE12c4h63uoGvEscCSl9ywmsQzLKsU8wxyDSt3y0hyy7oaOboXtmRJ9D+CZwLIgV0KZDW1K03KkCVl/hJZmx7wSPf91X7KeBDUNjjQoUUD2Jo6I6T8HOlqc74PRhEw7Xc94TctZAqZ7XWjr8yM4U2Je6XGNx31grXENK1xo51iQ8TzDRc0e74SWYU3gPYftfw+cFRDRtF/BPJ9thw+emj3jwhZwD2Y710u2A1u3QksbNmpUYkK+75TUiP9cJecIdMt1DBagOh3tJJ5VYUKJYYWGe0i0TsMUmWc1tJXplsltD2Rol9wKEp5WiLWTojqpGomvlJosR3UyJlKwshBZQRr3SJhYxbBMYDnpvJcvjZTQXrYBpHVYM9PVpHdBxlKLFNFJGUPahlSvzCqlfUn5gl8rfNyb1Hd7KfcwV4TUGqc/fKQoHbtjNLXWbovXrl83K6TjGANWUDggRgAAAHAGAJ0BKoAAgAA/zebwcz+4MyygiAPwOYlpbuF0kABPbYi8QVHPbEXiCo57Yi8QVHPbEXiCo57Yi8QTYAD+/dwAAAAAAAA=#thing-done-tint"); background-image: url("data:image/avif;base64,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#thing-done"); }
.tlb-thank-you__two { display: grid; gap: clamp(44px, 7cqi, 96px); align-items: center; } .tlb-thank-you__thing { margin: 0 0 20px -12px; transform-origin: 50% 90%; animation: tlb-thank-you-in 900ms 120ms var(--b-soft) backwards; } @keyframes tlb-thank-you-in { from { opacity: 0; transform: translateY(calc(24px * var(--b-far, 1))) rotateY(calc(-70deg * var(--b-far, 1))) scale(calc(1 - 0.2 * var(--b-far, 1))); } } @media (prefers-reduced-motion: reduce) { .tlb-thank-you__thing { animation: none; } }
.tlb-thank-you h1 { max-width: 9em; font-family: var(--b-heading, inherit); font-size: calc(max(min(44px, 12cqi), min(80px, 6.4cqi)) * var(--b-scale, 1)); font-weight: 600; line-height: 0.98; letter-spacing: -0.04em; text-wrap: balance; } .tlb-thank-you__text { max-width: 27em; margin-top: 20px; color: var(--_soft); font-size: clamp(18px, 1.8cqi, 20px); text-wrap: pretty; } .tlb-thank-you__row { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 24px; margin-top: 32px; } .tlb .tlb-thank-you__row a:not(.tlb__btn) { display: inline-flex; align-items: center; min-height: 44px; color: inherit; font-weight: 500; text-decoration-thickness: 1px; text-underline-offset: 6px; }
.tlb-thank-you__next { --_pull: clamp(20px, 3cqi, 32px); border-radius: var(--b-round); background: var(--b-pane, var(--b-card)); box-shadow: var(--b-rim, 0 0 #0000), 0 0 0 1px color-mix(in srgb, var(--b-fg) 7%, transparent), 0 1px 2px rgba(10, 20, 28, 0.05), 0 16px 40px -20px rgba(10, 20, 28, 0.24); -webkit-backdrop-filter: var(--b-lens, none); backdrop-filter: var(--b-lens, none); } .tlb-thank-you__next li { position: relative; display: grid; grid-template-columns: minmax(84px, 104px) minmax(0, 1fr); gap: 4px 20px; padding: clamp(24px, 3cqi, 32px) var(--_pull); } .tlb-thank-you__next li + li::before { content: ""; position: absolute; inset: 0 var(--_pull) auto; height: 1px; background: color-mix(in srgb, var(--b-fg) 11%, transparent); } .tlb-thank-you__next span { color: var(--_ink); font-weight: 550; font-size: 17px; line-height: 1.5; } .tlb-thank-you__next b { font-size: 20px; font-weight: 560; line-height: 1.28; letter-spacing: -0.022em; } .tlb-thank-you__next p { grid-column: 2; color: var(--_soft); font-size: 17px; text-wrap: pretty; }
@container (max-width: 339.98px) { .tlb-thank-you__next li { grid-template-columns: minmax(0, 1fr); } .tlb-thank-you__next p { grid-column: auto; } }
@container (min-width: 860px) { .tlb-thank-you__two { grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); } }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-thank-you:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-thank-you:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-thank-you:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
.tlb-thank-you:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) .tlb-thank-you__thing {  animation: none; }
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
}

export type ThankYouProps = Omit<ComponentProps<"section">, "children" | "heading" | "text" | "when1" | "name1" | "about1" | "when2" | "name2" | "about2" | "when3" | "name3" | "about3" | "button" | "link" | "second" | "secondLink"> & {
  /** Heading. */
  heading?: string;
  /** Subheading. Leave empty to hide it. */
  text?: string;
  /** Step 1: time. */
  when1?: string;
  /** Next step 1. */
  name1?: string;
  /** Step 1: text. Leave empty to hide it. */
  about1?: string;
  /** Step 2: time. */
  when2?: string;
  /** Next step 2. Leave empty to hide it. */
  name2?: string;
  /** Step 2: text. Leave empty to hide it. */
  about2?: string;
  /** Step 3: time. */
  when3?: string;
  /** Next step 3. Leave empty to hide it. */
  name3?: string;
  /** Step 3: text. Leave empty to hide it. */
  about3?: string;
  /** Button. Leave empty to hide it. */
  button?: string;
  /** Button link. */
  link?: string;
  /** Second link. Leave empty to hide it. */
  second?: string;
  /** Second link goes to. */
  secondLink?: string;
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function ThankYou({
  heading = "Thanks, you’re booked in",
  text = "We’ve emailed you the details and a link to change your booking.",
  when1 = "Today",
  name1 = "Meet your cleaner",
  about1 = "We’ll text you their name and photo.",
  when2 = "Thursday",
  name2 = "Your clean, 9:30 am",
  about2 = "They’ll arrive between 9:15 and 9:45.",
  when3 = "Friday",
  name3 = "Leave a review",
  about3 = "If you’re not happy, we’ll come back and fix it.",
  button = "Add to calendar",
  link = "#",
  second = "Back to home page",
  secondLink = "/",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: ThankYouProps) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [heading, text, when1, name1, about1, when2, name2, about2, when3, name3, about3, button, link, second, secondLink]);
  return (
    <section {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-thank-you", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties}>
      <style href="tlb-thank-you-7ee8fd10" precedence="tlb">
        {css}
      </style>
      <div className="tlb__in tlb-thank-you__two">
        <div>
          <i className="tlb-thank-you__thing" data-is="done" aria-hidden="true"></i>
          <h1>{heading}</h1>
          {text ? (
            <p className="tlb-thank-you__text">{text}</p>
          ) : null}
          <div className="tlb-thank-you__row">
            {button ? (
              <a className="tlb__btn" href={safe(link)}>{button}</a>
            ) : null}
            {second ? (
              <a href={safe(secondLink)}>{second}</a>
            ) : null}
          </div>
        </div>
        <ol className="tlb-thank-you__next">
          {name1 ? (
            <li>
              <span>{when1}</span>
              <b>{name1}</b>
              {about1 ? (
                <p>{about1}</p>
              ) : null}
            </li>
          ) : null}
          {name2 ? (
            <li>
              <span>{when2}</span>
              <b>{name2}</b>
              {about2 ? (
                <p>{about2}</p>
              ) : null}
            </li>
          ) : null}
          {name3 ? (
            <li>
              <span>{when3}</span>
              <b>{name3}</b>
              {about3 ? (
                <p>{about3}</p>
              ) : null}
            </li>
          ) : null}
        </ol>
      </div>
    </section>
  );
}
