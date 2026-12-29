// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useId, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-opening-hours { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-opening-hours[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-opening-hours[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-opening-hours { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-opening-hours { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-opening-hours[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-opening-hours[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-opening-hours { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-opening-hours[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-opening-hours[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-opening-hours { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-opening-hours { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-opening-hours[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-opening-hours[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-opening-hours, .tlb-opening-hours *, .tlb-opening-hours *::before, .tlb-opening-hours *::after { box-sizing: border-box; }
.tlb-opening-hours :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-opening-hours :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-opening-hours :where(label) { display: inline; } .tlb-opening-hours :where(table) { box-shadow: none; }
.tlb-opening-hours :where(ul, ol) { list-style: none; }
.tlb-opening-hours :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-opening-hours :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-opening-hours :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-opening-hours :where(img, svg, video) { display: block; max-width: 100%; } .tlb-opening-hours :where(img, video) { height: auto; }
.tlb-opening-hours [hidden] { display: none !important; }
:where(.tlb-opening-hours) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-opening-hours) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-opening-hours) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-opening-hours) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-opening-hours ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-opening-hours .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-opening-hours .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-opening-hours .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-opening-hours .tlb__btn:active { transform: scale(var(--_press)); } .tlb-opening-hours .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-opening-hours .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-opening-hours .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-opening-hours :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-opening-hours :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-opening-hours :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-opening-hours :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-opening-hours :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-opening-hours :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-opening-hours) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-opening-hours) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-opening-hours) .tlb__in { --_side: 14px; } .tlb-opening-hours .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-opening-hours, .tlb-opening-hours *, .tlb-opening-hours *::before, .tlb-opening-hours *::after, .tlb-opening-hours *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-opening-hours.tlb-opening-hours { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-opening-hours :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-opening-hours .tlb__btn { border: 1px solid ButtonText; } }
.tlb-opening-hours { --_paper: var(--b-paper, url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1600 900' preserveAspectRatio='xMaxYMin slice' fill='none' stroke='%23000' stroke-opacity='.065'%3E%3Cdefs%3E%3Cpath id='p4' d='M2032 373C1920 632 1727 956 1491 975S1046 702 852 471 437 20 521-182 968-513 1274-540 1899-500 2050-317 2144 115 2032 373'/%3E%3C/defs%3E%3Cuse href='%23p4' fill='%23fff' fill-opacity='0.05' stroke='none'/%3E%3CclipPath id='c4'%3E%3Cuse href='%23p4'/%3E%3C/clipPath%3E%3Cg clip-path='url(%23c4)'%3E%3Cuse href='%23p4' stroke-width='48'/%3E%3Cuse href='%23p4' stroke-width='28'/%3E%3Cuse href='%23p4' stroke-width='12'/%3E%3C/g%3E%3Cdefs%3E%3Cpath id='p3' d='M1894 323C1804 529 1658 786 1466 805S1083 599 934 417 648 59 719-109 1051-402 1290-426 1795-379 1916-229 1984 116 1894 323'/%3E%3C/defs%3E%3Cuse href='%23p3' fill='%23fff' fill-opacity='0.04' stroke='none'/%3E%3CclipPath id='c3'%3E%3Cuse href='%23p3'/%3E%3C/clipPath%3E%3Cg clip-path='url(%23c3)'%3E%3Cuse href='%23p3' stroke-width='48'/%3E%3Cuse href='%23p3' stroke-width='28'/%3E%3Cuse href='%23p3' stroke-width='12'/%3E%3C/g%3E%3Cdefs%3E%3Cpath id='p2' d='M1767 276C1700 429 1591 609 1441 626S1125 495 1018 361 848 93 906-40 1133-284 1308-304 1688-255 1779-139 1835 123 1767 276'/%3E%3C/defs%3E%3Cuse href='%23p2' fill='%23000' fill-opacity='0.36' stroke='none'/%3E%3CclipPath id='c2'%3E%3Cuse href='%23p2'/%3E%3C/clipPath%3E%3Cg clip-path='url(%23c2)'%3E%3Cuse href='%23p2' stroke-width='48'/%3E%3Cuse href='%23p2' stroke-width='28'/%3E%3Cuse href='%23p2' stroke-width='12'/%3E%3C/g%3E%3Cdefs%3E%3Cpath id='p1' d='M1644 231C1599 331 1522 436 1416 450S1181 384 1114 299 1034 116 1076 22 1213-157 1327-172 1580-130 1643-50 1690 131 1644 231'/%3E%3C/defs%3E%3Cuse href='%23p1' fill='%23892413' stroke='none'/%3E%3CclipPath id='c1'%3E%3Cuse href='%23p1'/%3E%3C/clipPath%3E%3Cg clip-path='url(%23c1)'%3E%3Cuse href='%23p1' stroke-width='48'/%3E%3Cuse href='%23p1' stroke-width='28'/%3E%3Cuse href='%23p1' stroke-width='12'/%3E%3C/g%3E%3Cdefs%3E%3Cpath id='p0' d='M1517 184C1494 234 1450 278 1392 286S1260 266 1227 224 1203 128 1227 77 1291-22 1347-30 1476-5 1510 38 1540 134 1517 184'/%3E%3C/defs%3E%3Cuse href='%23p0' fill='%239f3b0c' stroke='none'/%3E%3CclipPath id='c0'%3E%3Cuse href='%23p0'/%3E%3C/clipPath%3E%3Cg clip-path='url(%23c0)'%3E%3Cuse href='%23p0' stroke-width='48'/%3E%3Cuse href='%23p0' stroke-width='28'/%3E%3Cuse href='%23p0' stroke-width='12'/%3E%3C/g%3E%3C/svg%3E") 100% 0/cover no-repeat); --_paint: var(--_paper), var(--b-mix, linear-gradient(transparent, transparent)) var(--_wall); }
@supports (color: oklch(from red l c h)) { .tlb-opening-hours { --_m1: oklch(from var(--_wall) calc(l + (0.09 + 0.08 * clamp(0, (0.03 - c) * 999, 1) * clamp(0, (0.7 - l) * 999, 1)) * clamp(0, (0.95 - l) * 999, 1)) calc(c + (0.035 + 0.07 * clamp(0, (0.03 - c) * 999, 1) * clamp(0, (0.7 - l) * 999, 1)) * clamp(0, (0.95 - l) * 999, 1)) calc((1 - clamp(0, (0.03 - c) * 999, 1)) * (h + 20 * clamp(-1, (h - 60) * 999, 1) * clamp(-1, (h - 120) * 999, 1) * clamp(-1, (h - 215) * 999, 1) * clamp(-1, (h - 290) * 999, 1)) + clamp(0, (0.03 - c) * 999, 1) * 42)); --_m2: oklch(from var(--_wall) calc(l + (0.02 - 0.075 * clamp(0, (0.7 - l) * 999, 1) + 0.17 * clamp(0, (0.03 - c) * 999, 1) * clamp(0, (0.7 - l) * 999, 1)) * clamp(0, (0.95 - l) * 999, 1)) calc(c + (0.012 + 0.008 * clamp(0, (0.7 - l) * 999, 1) + 0.03 * clamp(0, (0.03 - c) * 999, 1) * clamp(0, (0.7 - l) * 999, 1)) * clamp(0, (0.95 - l) * 999, 1)) calc((1 - clamp(0, (0.03 - c) * 999, 1)) * (h - 24 * clamp(-1, (h - 120) * 999, 1) * clamp(-1, (h - 215) * 999, 1)) + clamp(0, (0.03 - c) * 999, 1) * 205)); --_paint: var(--_paper), var(--b-mix, radial-gradient(80% 110% at 100% 0%, var(--_m1), color-mix(in srgb, var(--_m1) 72%, transparent) 26%, color-mix(in srgb, var(--_m1) 38%, transparent) 46%, color-mix(in srgb, var(--_m1) 13%, transparent) 64%, transparent 84%), radial-gradient(74% 100% at 0% 104%, var(--_m2), color-mix(in srgb, var(--_m2) 72%, transparent) 26%, color-mix(in srgb, var(--_m2) 38%, transparent) 46%, color-mix(in srgb, var(--_m2) 13%, transparent) 64%, transparent 84%)) var(--_wall); } }
/*! drawings */
:where(.tlb-opening-hours) .tlb__draw { --d-a: var(--b-accent); --d-b: var(--b-two, color-mix(in oklab, var(--b-accent) 46%, #ffffff)); --d-k: color-mix(in oklab, var(--b-accent) 14%, #10151f); --d-p: color-mix(in oklab, #ffffff 95%, var(--b-accent)); display: block; flex: none; width: var(--draw, 96px); aspect-ratio: 1; transition: transform var(--b-open) var(--b-soft); } :where(.tlb-opening-hours) .tlb__draw svg { display: block; width: 100%; height: 100%; overflow: visible; }
@supports (color: oklch(from red l c h)) { :where(.tlb-opening-hours) .tlb__draw { --d-b: var(--b-two, oklch(from var(--b-accent) max(l, 0.76) min(c, 0.13) calc(h + 165))); } }
:where(.tlb-opening-hours) .tlb__draw .a1 { stop-color: color-mix(in oklab, #ffffff 30%, var(--d-a)); stop-color: oklch(from var(--d-a) calc(l + 0.09) calc(c + min(c, 0)) calc(h + 14)); } :where(.tlb-opening-hours) .tlb__draw .a2 { stop-color: var(--d-a); } :where(.tlb-opening-hours) .tlb__draw .a3 { stop-color: color-mix(in oklab, #000000 20%, var(--d-a)); stop-color: oklch(from var(--d-a) calc(l + -0.13) calc(c + min(c, 0.015)) calc(h + -16)); }
:where(.tlb-opening-hours) .tlb__draw .b1 { stop-color: color-mix(in oklab, #ffffff 32%, var(--d-b)); stop-color: oklch(from var(--d-b) calc(l + 0.09) calc(c + min(c, 0)) calc(h + 12)); } :where(.tlb-opening-hours) .tlb__draw .b2 { stop-color: var(--d-b); } :where(.tlb-opening-hours) .tlb__draw .b3 { stop-color: color-mix(in oklab, #000000 20%, var(--d-b)); stop-color: oklch(from var(--d-b) calc(l + -0.13) calc(c + min(c, 0.015)) calc(h + -14)); }
:where(.tlb-opening-hours) .tlb__draw .k1 { stop-color: color-mix(in oklab, #ffffff 22%, var(--d-k)); } :where(.tlb-opening-hours) .tlb__draw .k2 { stop-color: var(--d-k); } :where(.tlb-opening-hours) .tlb__draw .k3 { stop-color: color-mix(in oklab, #000000 34%, var(--d-k)); }
:where(.tlb-opening-hours) .tlb__draw .p1 { stop-color: #ffffff; } :where(.tlb-opening-hours) .tlb__draw .p2 { stop-color: color-mix(in oklab, #ffffff 72%, var(--d-p)); } :where(.tlb-opening-hours) .tlb__draw .p3 { stop-color: color-mix(in oklab, #7d86a6 24%, var(--d-p)); }
:where(.tlb-opening-hours) .tlb__draw .d-over { filter: drop-shadow(0 2.500px 3px rgba(6, 12, 28, 0.3)); } :where(.tlb-opening-hours) .tlb__draw .d-pen { stroke-dasharray: 1; }
:where(.tlb-opening-hours) .tlb__draw:is([data-drawing="wait"], [data-drawing="go"]) :is(.d-rise, .d-pop, .d-drop, .d-ring, .d-grow, .d-stamp, .d-pen, .d-out, .d-seek, .d-reveal, .d-roll, .d-write, .d-sway, .d-slide, .d-spin) { animation: var(--d-name) calc(var(--long, 700ms) * var(--b-pace, 1)) var(--b-soft) var(--wait, 0s) both; } :where(.tlb-opening-hours) .tlb__draw[data-drawing="wait"] * { animation-play-state: paused !important; }
:where(.tlb-opening-hours) .tlb__draw .d-rise { --d-name: tlb-d-rise; --long: 700ms; } :where(.tlb-opening-hours) .tlb__draw .d-pop { --d-name: tlb-d-pop; --long: 620ms; } :where(.tlb-opening-hours) .tlb__draw[data-drawing] .d-pop { animation-timing-function: cubic-bezier(0.3, 1.7, 0.5, 1) !important; } :where(.tlb-opening-hours) .tlb__draw .d-drop { --d-name: tlb-d-drop; --long: 900ms; } :where(.tlb-opening-hours) .tlb__draw[data-drawing] .d-drop { animation-timing-function: linear !important; } :where(.tlb-opening-hours) .tlb__draw .d-ring { --d-name: tlb-d-ring; --long: 1100ms; } :where(.tlb-opening-hours) .tlb__draw .d-grow { --d-name: tlb-d-grow; --long: 700ms; } :where(.tlb-opening-hours) .tlb__draw .d-stamp { --d-name: tlb-d-stamp; --long: 560ms; } :where(.tlb-opening-hours) .tlb__draw[data-drawing] .d-stamp { animation-timing-function: cubic-bezier(0.3, 1.5, 0.5, 1) !important; } :where(.tlb-opening-hours) .tlb__draw .d-pen { --d-name: tlb-d-pen; --long: 620ms; } :where(.tlb-opening-hours) .tlb__draw[data-drawing] .d-pen { animation-timing-function: var(--b-move) !important; } :where(.tlb-opening-hours) .tlb__draw .d-out { --d-name: tlb-d-out; --long: 900ms; } :where(.tlb-opening-hours) .tlb__draw .d-seek { --d-name: tlb-d-seek; --long: 1300ms; } :where(.tlb-opening-hours) .tlb__draw[data-drawing] .d-seek { animation-timing-function: var(--b-move) !important; } :where(.tlb-opening-hours) .tlb__draw .d-reveal { --d-name: tlb-d-reveal; --long: 1200ms; } :where(.tlb-opening-hours) .tlb__draw[data-drawing] .d-reveal { animation-timing-function: var(--b-move) !important; } :where(.tlb-opening-hours) .tlb__draw .d-roll { --d-name: tlb-d-roll; --long: 1200ms; } :where(.tlb-opening-hours) .tlb__draw[data-drawing] .d-roll { animation-timing-function: var(--b-move) !important; } :where(.tlb-opening-hours) .tlb__draw .d-write { --d-name: tlb-d-write; --long: 1400ms; } :where(.tlb-opening-hours) .tlb__draw[data-drawing] .d-write { animation-timing-function: var(--b-move) !important; } :where(.tlb-opening-hours) .tlb__draw .d-sway { --d-name: tlb-d-sway; --long: 1500ms; } :where(.tlb-opening-hours) .tlb__draw[data-drawing] .d-sway { animation-timing-function: ease-in-out !important; } :where(.tlb-opening-hours) .tlb__draw .d-slide { --d-name: tlb-d-slide; --long: 900ms; } :where(.tlb-opening-hours) .tlb__draw .d-spin { --d-name: tlb-d-spin; --long: 1100ms; } :where(.tlb-opening-hours) .tlb__draw[data-drawing] .d-spin { animation-timing-function: var(--b-move) !important; }
/* On a painted wall the two colours change places, so it stands out from it. */
:where(.tlb-opening-hours) .tlb__draw--wall { --d-a: var(--b-two, color-mix(in oklab, var(--b-accent) 46%, #ffffff)); --d-b: color-mix(in oklab, var(--b-accent) 62%, #ffffff); }
/* By a heading: above it on a phone, in front of it where there is room. */
:where(.tlb-opening-hours) .tlb__head:has(> .tlb__draw) { --draw: clamp(104px, 12cqi, 156px); display: grid; column-gap: clamp(20px, 2.6cqi, 36px); } :where(.tlb-opening-hours) .tlb__head > .tlb__draw { margin-bottom: 16px; } @container (min-width: 620px) { :where(.tlb-opening-hours) .tlb__head:has(> .tlb__draw) { grid-template-columns: auto minmax(0, 1fr); align-items: end; } :where(.tlb-opening-hours) .tlb__head > .tlb__draw { grid-row: 1 / span 2; align-self: center; margin-bottom: 0; } :where(.tlb-opening-hours) .tlb__head:has(> .tlb__draw) > .tlb__text { align-self: start; } :where(.tlb-opening-hours) .tlb__head:has(> .tlb__draw):not(:has(> .tlb__text)) > .tlb__title { align-self: center; } }
@media (hover: hover) and (pointer: fine) { :where(.tlb-opening-hours) :is(li, article, a, details, .tlb__drawn):hover > .tlb__draw, :where(.tlb-opening-hours) :is(li, article, a):hover > * > .tlb__draw { transform: translateY(-4px) rotate(-3deg) scale(1.04); } }
@media (prefers-reduced-motion: reduce) { :where(.tlb-opening-hours) .tlb__draw { transform: none !important; } :where(.tlb-opening-hours) .tlb__draw * { animation: none !important; } }
@keyframes tlb-d-rise { from { opacity: 0; transform: translateY(14px); } }
@keyframes tlb-d-pop { from { opacity: 0; transform: scale(0.5); } }
@keyframes tlb-d-drop { 0% { opacity: 0; transform: translateY(-52px); animation-timing-function: cubic-bezier(0.5, 0, 0.9, 0.6); } 18% { opacity: 1; } 46% { transform: none; animation-timing-function: cubic-bezier(0.1, 0.6, 0.4, 1); } 64% { transform: translateY(-9px); animation-timing-function: cubic-bezier(0.6, 0, 0.9, 0.5); } 82% { transform: none; animation-timing-function: cubic-bezier(0.1, 0.6, 0.4, 1); } 91% { transform: translateY(-2px); animation-timing-function: cubic-bezier(0.6, 0, 0.9, 0.5); } 100% { transform: none; } }
@keyframes tlb-d-ring { 0%, 34% { opacity: 0; transform: scale(0.2); } 62% { opacity: 1; transform: scale(1.7); } }
@keyframes tlb-d-grow { from { transform: scaleY(0.24); } }
@keyframes tlb-d-stamp { from { opacity: 0; transform: scale(1.9) rotate(-20deg); } }
@keyframes tlb-d-pen { from { stroke-dashoffset: 1; } 0%, 1% { stroke-opacity: 0; } 8% { stroke-opacity: 1; } to { stroke-dashoffset: 0; } }
@keyframes tlb-d-out { from { transform: translateY(21px); } }
@keyframes tlb-d-seek { from { transform: translate(var(--x), var(--y)); } 40% { transform: translate(calc(var(--x) * 0.9), 4px); } }
@keyframes tlb-d-reveal { from { clip-path: inset(0 0 100% 0); } to { clip-path: inset(0); } }
@keyframes tlb-d-roll { from { transform: translateY(var(--y)); } }
@keyframes tlb-d-write { 0%, 8% { transform: translate(-41px, -43px); } 36% { transform: translate(-1px, -43px); } 46% { transform: translate(-41px, -27px); } 72% { transform: translate(-9px, -27px); } }
@keyframes tlb-d-sway { 0% { transform: none; } 18% { transform: rotate(var(--r)); } 42% { transform: rotate(calc(var(--r) * -0.62)); } 66% { transform: rotate(calc(var(--r) * 0.3)); } 84% { transform: rotate(calc(var(--r) * -0.12)); } 100% { transform: none; } }
@keyframes tlb-d-slide { from { opacity: 0; transform: translate(var(--x, 0px), var(--y, 0px)); } }
@keyframes tlb-d-spin { from { transform: rotate(var(--r)); } }
/*! end */
.tlb-opening-hours .tlb__in { max-width: 832px; } .tlb-opening-hours__box { border-radius: var(--b-round); overflow: clip; background: var(--b-pane, var(--b-card)); box-shadow: var(--b-rim, 0 0 #0000), 0 0 0 1px color-mix(in srgb, var(--b-fg) 7%, transparent), 0 1px 2px rgba(10, 20, 28, 0.05), 0 16px 40px -20px rgba(10, 20, 28, 0.24); -webkit-backdrop-filter: var(--b-lens, none); backdrop-filter: var(--b-lens, none); }
.tlb-opening-hours__top { padding: clamp(24px, 4.6cqi, 44px); background: var(--_paint); color: var(--_onwall); } .tlb-opening-hours__top { position: relative; } .tlb-opening-hours__top .tlb__draw { --draw: clamp(84px, 17cqi, 136px); float: inline-end; margin-inline-start: 12px; } .tlb-opening-hours__title { font-size: 18px; font-weight: 500; line-height: 1.4; }
.tlb-opening-hours__now { min-height: 1.05em; margin-top: 8px; font-family: var(--b-heading, inherit); font-size: calc(clamp(34px, 7cqi, 56px) * var(--b-scale, 1)); font-weight: 600; line-height: 1.02; letter-spacing: -0.04em; text-wrap: balance; }
.tlb-opening-hours__week { display: grid; padding: clamp(12px, 2.4cqi, 24px) clamp(12px, 3.4cqi, 32px); } .tlb-opening-hours__week li { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 8px clamp(4px, 4cqi, 16px); padding: 12px; border-radius: 16px; color: var(--_soft); font-size: clamp(15px, 5.2cqi, 17px); font-variant-numeric: tabular-nums; } .tlb-opening-hours__week li[data-today] { background: color-mix(in srgb, var(--b-accent) 9%, var(--b-card)); color: var(--b-fg); font-weight: 600; }
.tlb-opening-hours__bar { position: relative; grid-column: 1 / -1; grid-row: 2; height: 8px; border-radius: 99px; background: color-mix(in srgb, var(--b-fg) 6%, var(--b-card)); } .tlb-opening-hours__bar i { position: absolute; inset-block: 0; left: calc(var(--from) * 100%); width: calc(var(--long) * 100%); border-radius: 99px; background: color-mix(in srgb, var(--b-accent) 34%, var(--b-card)); } [data-today] .tlb-opening-hours__bar i { background: var(--b-accent); }
.tlb-opening-hours__bar b { position: absolute; left: calc(var(--at) * 100%); top: -7px; bottom: -7px; width: 4px; margin-left: -2px; border-radius: 9px; background: var(--b-fg); box-shadow: 0 0 0 3px var(--b-card); }
.tlb-opening-hours__foot { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px 24px; padding: 0 clamp(24px, 4.6cqi, 44px) clamp(24px, 4cqi, 36px); color: var(--_soft); font-size: 17px; }
@container (max-width: 339.98px) { .tlb-opening-hours__week li { grid-template-columns: minmax(0, 1fr); gap: 4px; } .tlb-opening-hours__bar { grid-row: 3; margin-top: 4px; } }
@container (min-width: 620px) { .tlb-opening-hours__week li { grid-template-columns: 120px minmax(0, 1fr) 176px; align-items: center; } .tlb-opening-hours__bar { grid-column: auto; grid-row: auto; } .tlb-opening-hours__week li > :last-child { text-align: end; } }
.tlb-opening-hours__top > *, .tlb-opening-hours__bar b > * { --b-card: var(--b-firm); --b-pane: var(--b-firm-pane); --b-under: var(--b-firm-under); --b-thick: var(--b-firm-pane); }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-opening-hours:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-opening-hours:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-opening-hours:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
.tlb-opening-hours:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) :where(.tlb-opening-hours) .tlb__draw {  transform: none !important; }.tlb-opening-hours:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) :where(.tlb-opening-hours) .tlb__draw * {  animation: none !important; }
`;

/** Only web, mail and phone addresses, or a place on the same site. */
const safe = (v: string) => (/^(https?:|mailto:|tel:|sms:|data:image\/|[/#?.])/i.test(v.trim()) || !/^[a-z][a-z0-9+.-]*:/i.test(v.trim()) ? v.trim() : "#");

/** The drawings. Name one, or hand over an SVG of your own as text. They take the colours of the page. */
const drawings = {
  "clock": "<svg viewBox=\"0 0 160 160\"><defs><radialGradient id=\"~g\"><stop offset=\"0\" stop-opacity=\".34\"/><stop offset=\".55\" stop-opacity=\".12\"/><stop offset=\"1\" stop-opacity=\"0\"/></radialGradient><linearGradient id=\"~a\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"a1\"/><stop class=\"a2\" offset=\".48\"/><stop class=\"a3\" offset=\"1\"/></linearGradient><linearGradient id=\"~p\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"p1\"/><stop class=\"p2\" offset=\".48\"/><stop class=\"p3\" offset=\"1\"/></linearGradient><linearGradient id=\"~b\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"b1\"/><stop class=\"b2\" offset=\".48\"/><stop class=\"b3\" offset=\"1\"/></linearGradient></defs><ellipse cx=\"80\" cy=\"148\" rx=\"49.3\" ry=\"8\" fill=\"url(#~g)\"/><g class=\"d-over\"><circle cx=\"80\" cy=\"78\" r=\"62\" fill=\"url(#~a)\"/><circle cx=\"80\" cy=\"78\" r=\"49\" fill=\"url(#~p)\"/></g><path d=\"M80 38v7M80 111v7M40 78h7M113 78h7\" fill=\"none\" stroke=\"var(--d-k)\" stroke-opacity=\".35\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><g class=\"d-spin\" style=\"--r: -60deg; transform-origin: 80px 78px\"><path d=\"M80 78 62 63\" fill=\"none\" stroke=\"var(--d-k)\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g class=\"d-spin\" style=\"--r: -420deg; transform-origin: 80px 78px\"><path d=\"M80 78l22-26\" fill=\"none\" stroke=\"var(--d-k)\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><circle cx=\"80\" cy=\"78\" r=\"6.5\" fill=\"url(#~b)\"/><path d=\"M31 66a51 51 0 0 1 19-31\" fill=\"none\" stroke=\"#fff\" stroke-opacity=\".55\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>",
  "shop": "<svg viewBox=\"0 0 160 160\"><defs><radialGradient id=\"~g\"><stop offset=\"0\" stop-opacity=\".34\"/><stop offset=\".55\" stop-opacity=\".12\"/><stop offset=\"1\" stop-opacity=\"0\"/></radialGradient><linearGradient id=\"~p\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"p1\"/><stop class=\"p2\" offset=\".48\"/><stop class=\"p3\" offset=\"1\"/></linearGradient><linearGradient id=\"~b\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"b1\"/><stop class=\"b2\" offset=\".48\"/><stop class=\"b3\" offset=\"1\"/></linearGradient><linearGradient id=\"~k\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"k1\"/><stop class=\"k2\" offset=\".48\"/><stop class=\"k3\" offset=\"1\"/></linearGradient><linearGradient id=\"~a\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"a1\"/><stop class=\"a2\" offset=\".48\"/><stop class=\"a3\" offset=\"1\"/></linearGradient></defs><ellipse cx=\"80\" cy=\"138\" rx=\"65\" ry=\"8\" fill=\"url(#~g)\"/><g transform=\"translate(80 134) scale(2.3)\"><g class=\"d-over\"><g transform=\"translate(0 0) scale(1)\"><rect x=\"-23\" y=\"-34\" width=\"46\" height=\"34\" rx=\"4\" fill=\"url(#~p)\"/><rect x=\"-23\" y=\"-34\" width=\"46\" height=\"34\" rx=\"4\" fill=\"var(--d-a)\" fill-opacity=\".13\"/><rect x=\"-18\" y=\"-19\" width=\"19\" height=\"13\" rx=\"2.5\" fill=\"url(#~b)\"/><path d=\"M-18 -8.500-7.500 -19h7L-12.500 -6h-3a2.500 2.500 0 0 1-2.500-2.500Z\" fill=\"#fff\" fill-opacity=\".4\"/><rect x=\"6\" y=\"-20\" width=\"12\" height=\"20\" rx=\"2.5\" fill=\"url(#~k)\"/><circle cx=\"15\" cy=\"-9.5\" r=\"1.3\" fill=\"var(--d-a)\"/><g class=\"d-over\"><path d=\"M-24.5 -45h12.250L-14 -32v3a7 7 0 0 1-14 0v-3Z\" fill=\"url(#~a)\"/><path d=\"M-12.25 -45h12.250L0 -32v3a7 7 0 0 1-14 0v-3Z\" fill=\"url(#~p)\"/><path d=\"M0 -45h12.250L14 -32v3a7 7 0 0 1-14 0v-3Z\" fill=\"url(#~a)\"/><path d=\"M12.25 -45h12.250L28 -32v3a7 7 0 0 1-14 0v-3Z\" fill=\"url(#~p)\"/><rect x=\"-25.5\" y=\"-48\" width=\"51\" height=\"5.6\" rx=\"2.8\" fill=\"url(#~a)\"/></g></g></g></g></svg>",
  "phone": "<svg viewBox=\"0 0 160 160\"><defs><radialGradient id=\"~g\"><stop offset=\"0\" stop-opacity=\".34\"/><stop offset=\".55\" stop-opacity=\".12\"/><stop offset=\"1\" stop-opacity=\"0\"/></radialGradient><linearGradient id=\"~k\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"k1\"/><stop class=\"k2\" offset=\".48\"/><stop class=\"k3\" offset=\"1\"/></linearGradient><linearGradient id=\"~p\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"p1\"/><stop class=\"p2\" offset=\".48\"/><stop class=\"p3\" offset=\"1\"/></linearGradient><linearGradient id=\"~a\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"a1\"/><stop class=\"a2\" offset=\".48\"/><stop class=\"a3\" offset=\"1\"/></linearGradient><linearGradient id=\"~b\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"b1\"/><stop class=\"b2\" offset=\".48\"/><stop class=\"b3\" offset=\"1\"/></linearGradient></defs><ellipse cx=\"80\" cy=\"150\" rx=\"40.3\" ry=\"8\" fill=\"url(#~g)\"/><g class=\"d-sway\" style=\"--r: 5deg; transform-origin: 80px 140px\"><g class=\"d-over\"><rect x=\"44\" y=\"12\" width=\"72\" height=\"132\" rx=\"17\" fill=\"url(#~k)\"/><rect x=\"50\" y=\"18\" width=\"60\" height=\"120\" rx=\"12\" fill=\"url(#~p)\"/></g><rect x=\"69\" y=\"22\" width=\"22\" height=\"6\" rx=\"3\" fill=\"url(#~k)\"/><g class=\"d-rise\" style=\"--wait: .2s\"><rect x=\"56\" y=\"44\" width=\"38\" height=\"20\" rx=\"9\" fill=\"var(--d-k)\" fill-opacity=\".12\"/><path d=\"M63 54h22\" fill=\"none\" stroke=\"var(--d-k)\" stroke-opacity=\".4\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g class=\"d-rise\" style=\"--wait: .45s\"><g class=\"d-over\"><rect x=\"64\" y=\"70\" width=\"40\" height=\"26\" rx=\"10\" fill=\"url(#~a)\"/></g><path d=\"M72 79h24M72 87h15\" fill=\"none\" stroke=\"var(--d-p)\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g class=\"d-rise\" style=\"--wait: .7s\"><rect x=\"56\" y=\"102\" width=\"30\" height=\"18\" rx=\"9\" fill=\"url(#~b)\"/></g><rect x=\"68\" y=\"130\" width=\"24\" height=\"3.5\" rx=\"1.75\" fill=\"var(--d-k)\" fill-opacity=\".3\"/></g></svg>",
};
export type DrawingName = keyof typeof drawings;
const drawn = (name: string, id: string) => (name.trim().startsWith("<svg") ? name : drawings[name as DrawingName] ?? "").replaceAll("~", id);

/** What the block does when someone uses it. Works on the markup below, and stops when `signal` aborts. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function behave(root: any, signal: AbortSignal) {
    // Soft movement that works in every browser. A visitor who asks for less motion gets fades: nothing slides, and nothing snaps either.
    const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
    // How much moves: data-motion on the piece, or on anything round it. Minimal, advanced, or nothing for in between.
    const level = () => (still() ? "minimal" : root.closest("[data-motion]")?.dataset.motion);
    // Whether to leave out what goes round by itself.
    const rests = () => level() === "minimal";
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
    const now = root.querySelector("[data-now]");
    const rows = [...root.querySelectorAll("[data-day]")];
    const minutes = (t: string) => { const [h, m] = t.split(":"); return Number(h) * 60 + Number(m || 0); };
    const clock = (m: number) => new Date(2024, 0, 1, Math.floor(m / 60), m % 60).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    const spans: [number, number][][] = rows.map((row: any) => [...row.querySelector("[data-hours]").dataset.hours.matchAll(/(\d{1,2}(?::\d{2})?)\s*(?:-|to|\u2013)\s*(\d{1,2}(?::\d{2})?)/g)].map((x: any) => { const a = minutes(x[1]); const b = minutes(x[2]); return [a, b <= a ? b + 1440 : b] as [number, number]; }));
    // Hours past midnight belong to the day they started on.
    rows.forEach((row: any, i: number) => { const own = spans[i]!; if (own.length) row.querySelector("[data-hours]").textContent = own.map(([a, b]) => clock(a) + " to " + clock(b % 1440)).join(", "); });
    // Every bar runs over the same hours, from the earliest you open to the latest you close.
    const all = spans.flat();
    const first = Math.min(...all.map((s) => s[0])), last = Math.max(...all.map((s) => s[1]));
    const along = (m: number) => String(Math.min(1, Math.max(0, (m - first) / (last - first || 1))));
    const mark = document.createElement("b");
    rows.forEach((row: any, i: number) => row.querySelector(".tlb-opening-hours__bar").replaceChildren(...spans[i]!.map(([a, b]) => {
      const bar = document.createElement("i");
      bar.style.setProperty("--from", along(a));
      bar.style.setProperty("--long", String((b - a) / (last - first || 1)));
      return bar;
    })));
    const tell = () => {
      let there = new Date();
      try { there = new Date(there.toLocaleString("en-US", { timeZone: now.dataset.zone || undefined })); } catch { /* An unknown zone falls back to the visitor’s own. */ }
      const day = there.getDay();
      const at = there.getHours() * 60 + there.getMinutes();
      const of = (d: number) => { const i = rows.findIndex((r: any) => Number(r.dataset.day) === d); return i < 0 ? [] : spans[i]!; };
      const span = of(day).find(([a, b]) => at >= a && at < b) || of((day + 6) % 7).map(([a, b]) => [a - 1440, b - 1440] as [number, number]).find(([a, b]) => at >= a && at < b);
      rows.forEach((r: any) => {
        const today = Number(r.dataset.day) === day;
        r.toggleAttribute("data-today", today);
        if (today && at > first && at < last) r.querySelector(".tlb-opening-hours__bar").append(mark);
      });
      if (at <= first || at >= last) mark.remove();
      mark.style.setProperty("--at", along(at));
      const words = span ? now.dataset.yes + ", until " + clock((span[1] + 1440) % 1440) : now.dataset.no;
      now.dataset.open = span ? "yes" : "no";
      if (now.lastElementChild.textContent !== words) now.lastElementChild.textContent = words;
    };
    tell();
    const timer = setInterval(tell, 30000);
    signal.addEventListener("abort", () => clearInterval(timer));
    // A drawing plays once, the first time it is seen.
    const draws = [...root.querySelectorAll("[data-drawing]")] as any[];
    if (draws.length && "IntersectionObserver" in window && !rests()) {
      const sees = new IntersectionObserver((seen) => seen.forEach((e: any) => { if (e.isIntersecting) { sees.unobserve(e.target); e.target.dataset.drawing = "go"; } }), { threshold: 0.6 });
      draws.forEach((x) => { x.dataset.drawing = "wait"; sees.observe(x); });
      signal.addEventListener("abort", () => sees.disconnect());
    }
}

export type OpeningHoursProps = Omit<ComponentProps<"section">, "children" | "draw1" | "heading" | "openWord" | "closedWord" | "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday" | "sunday" | "zone" | "note" | "button" | "link"> & {
  /** Drawing. Leave empty to hide it. */
  draw1?: DrawingName | (string & {});
  /** Heading. */
  heading?: string;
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
  /** Button. */
  button?: string;
  /** Button link. */
  link?: string;
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function OpeningHours({
  draw1 = "",
  heading = "Opening hours",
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
  button = "Call us",
  link = "tel:+61400000000",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: OpeningHoursProps) {
  const ref = useRef<HTMLElement>(null);
  const uid = useId();
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [draw1, heading, openWord, closedWord, monday, tuesday, wednesday, thursday, friday, saturday, sunday, zone, note, button, link]);
  return (
    <section {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-opening-hours", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties}>
      <style href="tlb-opening-hours-db34bdbd" precedence="tlb">
        {css}
      </style>
      <div className="tlb__in">
        <div className="tlb-opening-hours__box">
          <div className="tlb-opening-hours__top">
            {draw1 ? (
              <span className="tlb__draw tlb__draw--wall" data-drawing="" aria-hidden="true" dangerouslySetInnerHTML={{ __html: drawn(draw1, uid + "draw1") }} />
            ) : null}
            {heading ? (
              <h2 className="tlb-opening-hours__title">{heading}</h2>
            ) : null}
            <p className="tlb-opening-hours__now" data-now="" data-zone={zone} data-yes={openWord} data-no={closedWord} role="status">
              <span></span>
            </p>
          </div>
          <ul className="tlb-opening-hours__week">
            {monday ? (
              <li data-day="1">
                <span>Monday</span>
                <i className="tlb-opening-hours__bar" aria-hidden="true"></i>
                <span data-hours={monday}>{monday}</span>
              </li>
            ) : null}
            {tuesday ? (
              <li data-day="2">
                <span>Tuesday</span>
                <i className="tlb-opening-hours__bar" aria-hidden="true"></i>
                <span data-hours={tuesday}>{tuesday}</span>
              </li>
            ) : null}
            {wednesday ? (
              <li data-day="3">
                <span>Wednesday</span>
                <i className="tlb-opening-hours__bar" aria-hidden="true"></i>
                <span data-hours={wednesday}>{wednesday}</span>
              </li>
            ) : null}
            {thursday ? (
              <li data-day="4">
                <span>Thursday</span>
                <i className="tlb-opening-hours__bar" aria-hidden="true"></i>
                <span data-hours={thursday}>{thursday}</span>
              </li>
            ) : null}
            {friday ? (
              <li data-day="5">
                <span>Friday</span>
                <i className="tlb-opening-hours__bar" aria-hidden="true"></i>
                <span data-hours={friday}>{friday}</span>
              </li>
            ) : null}
            {saturday ? (
              <li data-day="6">
                <span>Saturday</span>
                <i className="tlb-opening-hours__bar" aria-hidden="true"></i>
                <span data-hours={saturday}>{saturday}</span>
              </li>
            ) : null}
            {sunday ? (
              <li data-day="0">
                <span>Sunday</span>
                <i className="tlb-opening-hours__bar" aria-hidden="true"></i>
                <span data-hours={sunday}>{sunday}</span>
              </li>
            ) : null}
          </ul>
          <div className="tlb-opening-hours__foot">
            {note ? (
              <p>{note}</p>
            ) : null}
            {button ? (
              <a className="tlb__btn" href={safe(link)}>{button}</a>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
