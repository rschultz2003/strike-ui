// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useId, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-hero-split { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-hero-split[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-hero-split[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-hero-split { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-hero-split { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-hero-split[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-hero-split[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-hero-split { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-hero-split[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-hero-split[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-hero-split { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-hero-split { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-hero-split[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-hero-split[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-hero-split, .tlb-hero-split *, .tlb-hero-split *::before, .tlb-hero-split *::after { box-sizing: border-box; }
.tlb-hero-split :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-hero-split :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-hero-split :where(label) { display: inline; } .tlb-hero-split :where(table) { box-shadow: none; }
.tlb-hero-split :where(ul, ol) { list-style: none; }
.tlb-hero-split :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-hero-split :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-hero-split :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-hero-split :where(img, svg, video) { display: block; max-width: 100%; } .tlb-hero-split :where(img, video) { height: auto; }
.tlb-hero-split [hidden] { display: none !important; }
:where(.tlb-hero-split) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-hero-split) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-hero-split) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-hero-split) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-hero-split ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-hero-split .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-hero-split .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-hero-split .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-hero-split .tlb__btn:active { transform: scale(var(--_press)); } .tlb-hero-split .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-hero-split .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-hero-split .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-hero-split :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-hero-split :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-hero-split :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-hero-split :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-hero-split :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-hero-split :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-hero-split) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-hero-split) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-hero-split) .tlb__in { --_side: 14px; } .tlb-hero-split .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-hero-split, .tlb-hero-split *, .tlb-hero-split *::before, .tlb-hero-split *::after, .tlb-hero-split *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-hero-split.tlb-hero-split { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-hero-split :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-hero-split .tlb__btn { border: 1px solid ButtonText; } }
.tlb-hero-split { --_paper: var(--b-paper, url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1600 900' preserveAspectRatio='xMaxYMin slice' fill='none' stroke='%23000' stroke-opacity='.065'%3E%3Cdefs%3E%3Cpath id='p4' d='M2032 373C1920 632 1727 956 1491 975S1046 702 852 471 437 20 521-182 968-513 1274-540 1899-500 2050-317 2144 115 2032 373'/%3E%3C/defs%3E%3Cuse href='%23p4' fill='%23fff' fill-opacity='0.05' stroke='none'/%3E%3CclipPath id='c4'%3E%3Cuse href='%23p4'/%3E%3C/clipPath%3E%3Cg clip-path='url(%23c4)'%3E%3Cuse href='%23p4' stroke-width='48'/%3E%3Cuse href='%23p4' stroke-width='28'/%3E%3Cuse href='%23p4' stroke-width='12'/%3E%3C/g%3E%3Cdefs%3E%3Cpath id='p3' d='M1894 323C1804 529 1658 786 1466 805S1083 599 934 417 648 59 719-109 1051-402 1290-426 1795-379 1916-229 1984 116 1894 323'/%3E%3C/defs%3E%3Cuse href='%23p3' fill='%23fff' fill-opacity='0.04' stroke='none'/%3E%3CclipPath id='c3'%3E%3Cuse href='%23p3'/%3E%3C/clipPath%3E%3Cg clip-path='url(%23c3)'%3E%3Cuse href='%23p3' stroke-width='48'/%3E%3Cuse href='%23p3' stroke-width='28'/%3E%3Cuse href='%23p3' stroke-width='12'/%3E%3C/g%3E%3Cdefs%3E%3Cpath id='p2' d='M1767 276C1700 429 1591 609 1441 626S1125 495 1018 361 848 93 906-40 1133-284 1308-304 1688-255 1779-139 1835 123 1767 276'/%3E%3C/defs%3E%3Cuse href='%23p2' fill='%23000' fill-opacity='0.36' stroke='none'/%3E%3CclipPath id='c2'%3E%3Cuse href='%23p2'/%3E%3C/clipPath%3E%3Cg clip-path='url(%23c2)'%3E%3Cuse href='%23p2' stroke-width='48'/%3E%3Cuse href='%23p2' stroke-width='28'/%3E%3Cuse href='%23p2' stroke-width='12'/%3E%3C/g%3E%3Cdefs%3E%3Cpath id='p1' d='M1644 231C1599 331 1522 436 1416 450S1181 384 1114 299 1034 116 1076 22 1213-157 1327-172 1580-130 1643-50 1690 131 1644 231'/%3E%3C/defs%3E%3Cuse href='%23p1' fill='%23892413' stroke='none'/%3E%3CclipPath id='c1'%3E%3Cuse href='%23p1'/%3E%3C/clipPath%3E%3Cg clip-path='url(%23c1)'%3E%3Cuse href='%23p1' stroke-width='48'/%3E%3Cuse href='%23p1' stroke-width='28'/%3E%3Cuse href='%23p1' stroke-width='12'/%3E%3C/g%3E%3Cdefs%3E%3Cpath id='p0' d='M1517 184C1494 234 1450 278 1392 286S1260 266 1227 224 1203 128 1227 77 1291-22 1347-30 1476-5 1510 38 1540 134 1517 184'/%3E%3C/defs%3E%3Cuse href='%23p0' fill='%239f3b0c' stroke='none'/%3E%3CclipPath id='c0'%3E%3Cuse href='%23p0'/%3E%3C/clipPath%3E%3Cg clip-path='url(%23c0)'%3E%3Cuse href='%23p0' stroke-width='48'/%3E%3Cuse href='%23p0' stroke-width='28'/%3E%3Cuse href='%23p0' stroke-width='12'/%3E%3C/g%3E%3C/svg%3E") 100% 0/cover no-repeat); --_paint: var(--_paper), var(--b-mix, linear-gradient(transparent, transparent)) var(--_wall); }
@supports (color: oklch(from red l c h)) { .tlb-hero-split { --_m1: oklch(from var(--_wall) calc(l + (0.09 + 0.08 * clamp(0, (0.03 - c) * 999, 1) * clamp(0, (0.7 - l) * 999, 1)) * clamp(0, (0.95 - l) * 999, 1)) calc(c + (0.035 + 0.07 * clamp(0, (0.03 - c) * 999, 1) * clamp(0, (0.7 - l) * 999, 1)) * clamp(0, (0.95 - l) * 999, 1)) calc((1 - clamp(0, (0.03 - c) * 999, 1)) * (h + 20 * clamp(-1, (h - 60) * 999, 1) * clamp(-1, (h - 120) * 999, 1) * clamp(-1, (h - 215) * 999, 1) * clamp(-1, (h - 290) * 999, 1)) + clamp(0, (0.03 - c) * 999, 1) * 42)); --_m2: oklch(from var(--_wall) calc(l + (0.02 - 0.075 * clamp(0, (0.7 - l) * 999, 1) + 0.17 * clamp(0, (0.03 - c) * 999, 1) * clamp(0, (0.7 - l) * 999, 1)) * clamp(0, (0.95 - l) * 999, 1)) calc(c + (0.012 + 0.008 * clamp(0, (0.7 - l) * 999, 1) + 0.03 * clamp(0, (0.03 - c) * 999, 1) * clamp(0, (0.7 - l) * 999, 1)) * clamp(0, (0.95 - l) * 999, 1)) calc((1 - clamp(0, (0.03 - c) * 999, 1)) * (h - 24 * clamp(-1, (h - 120) * 999, 1) * clamp(-1, (h - 215) * 999, 1)) + clamp(0, (0.03 - c) * 999, 1) * 205)); --_paint: var(--_paper), var(--b-mix, radial-gradient(80% 110% at 100% 0%, var(--_m1), color-mix(in srgb, var(--_m1) 72%, transparent) 26%, color-mix(in srgb, var(--_m1) 38%, transparent) 46%, color-mix(in srgb, var(--_m1) 13%, transparent) 64%, transparent 84%), radial-gradient(74% 100% at 0% 104%, var(--_m2), color-mix(in srgb, var(--_m2) 72%, transparent) 26%, color-mix(in srgb, var(--_m2) 38%, transparent) 46%, color-mix(in srgb, var(--_m2) 13%, transparent) 64%, transparent 84%)) var(--_wall); } }
.tlb.tlb-hero-split { padding: 0; background: var(--_paint); color: var(--_onwall); overflow: clip; }
.tlb-hero-split__in { position: relative; z-index: 2; display: flex; flex-direction: column; min-height: calc(clamp(560px, 60cqi, 780px) + var(--b-over, 0px)); padding-block: calc(clamp(40px, 6.4cqi, 96px) + var(--b-over, 0px)) clamp(28px, 3.4cqi, 44px); }
.tlb-hero-split h1 { margin: 0; font-family: var(--b-heading, inherit); font-size: calc(max(min(46px, 12cqi), min(96px, 7.1cqi)) * var(--b-scale, 1)); font-weight: 600; line-height: 0.98; letter-spacing: -0.04em; text-wrap: balance; }
.tlb-hero-split__text { max-width: 24em; margin-top: clamp(20px, 2.2cqi, 28px); color: color-mix(in srgb, var(--_onwall) 96%, var(--_wall)); font-size: clamp(18px, 1.9cqi, 22px); line-height: 1.45; text-wrap: pretty; }
.tlb-hero-split__row { display: flex; flex-wrap: wrap; gap: 10px; margin-top: clamp(28px, 3cqi, 40px); } .tlb-hero-split__row .tlb__btn { min-height: 54px; padding-inline: 28px; font-size: 17px; } .tlb-hero-split__row .tlb__btn:not([data-quiet]) { background: var(--_onwall); color: color-mix(in srgb, var(--_wall) 94%, #000000); } .tlb-hero-split__row .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 13%, transparent); -webkit-backdrop-filter: blur(14px) saturate(1.5); backdrop-filter: blur(14px) saturate(1.5); box-shadow: inset 0 1px 0 color-mix(in srgb, currentColor 30%, transparent), inset 0 0 0 1px color-mix(in srgb, currentColor 9%, transparent); } .tlb-hero-split:has(img) .tlb-hero-split__row .tlb__btn[data-quiet] { background: color-mix(in srgb, var(--_wall) 48%, transparent); }
/* A dark shade was picked from the photo, so the words on it are white, whatever the colours of the page. */
.tlb.tlb-hero-split:has(i[style]) { --_onwall: #ffffff; } .tlb-hero-split:has(i[style]) .tlb-hero-split__row .tlb__btn:not([data-quiet]) { color: #10242e; } .tlb-hero-split:has(i[style]) .tlb-hero-split__row .tlb__btn[data-quiet] { background: rgba(6, 18, 30, 0.34); } .tlb-hero-split:has(i[style]) :is(.tlb-hero-split__text, .tlb-hero-split__facts) { color: rgba(255, 255, 255, 0.94); }
@media (hover: hover) and (pointer: fine) { .tlb-hero-split__row .tlb__btn:not([data-quiet]):hover { background: color-mix(in srgb, var(--_onwall) 88%, var(--_wall)); } .tlb-hero-split__row .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 22%, transparent); } }
.tlb .tlb-hero-split__in a:focus-visible { outline-color: currentColor; }
.tlb-hero-split__facts { display: flex; flex-direction: column; gap: 2px; margin-top: auto; padding-top: 48px; color: color-mix(in srgb, var(--_onwall) 96%, var(--_wall)); font-size: 16px; }
.tlb-hero-split__room { position: absolute; inset: 0; z-index: 1; } .tlb-hero-split__room > * { position: absolute; } .tlb-hero-split__room img { inset: 0; width: 100%; height: 100%; max-width: none; object-fit: cover; object-position: 88% 50%; } .tlb-hero-split__room img[data-phone] { display: none; } .tlb-hero-split__room img ~ i { --wash: var(--_wall); inset: 0; background: linear-gradient(color-mix(in srgb, var(--wash) 50%, transparent), transparent 180px), linear-gradient(90deg, color-mix(in srgb, var(--wash) 88%, transparent), color-mix(in srgb, var(--wash) 74%, transparent) 26%, transparent 76%); } .tlb-hero-split__room i:has(+ i) { opacity: 0; }
.tlb-hero-split__room svg { right: 0; bottom: 0; width: auto; height: 100%; max-width: none; aspect-ratio: 1000 / 800; overflow: visible; backface-visibility: hidden; --_fade: var(--_leave); }
.tlb-hero-split__sun { color: var(--_sun); filter: blur(5px); animation: tlb-hero-split-day 30s ease-in-out infinite alternate; } .tlb-hero-split__leaf { color: var(--_wall); filter: blur(7px); transform-origin: 104% 10%; animation: tlb-hero-split-leaf 12s ease-in-out infinite alternate; } @media (prefers-reduced-motion: no-preference) { .tlb-hero-split[data-away] svg { animation-play-state: paused; } }
@keyframes tlb-hero-split-day { from { transform: translate3d(1.4%, -0.8%, 0); } to { transform: translate3d(-1.6%, 1.2%, 0); } }
@keyframes tlb-hero-split-leaf { from { transform: translate3d(0, 0, 0) rotate(-1deg); } to { transform: translate3d(0, 0.8%, 0) rotate(1.3deg); } }
@container (min-width: 900px) { .tlb-hero-split h1 { max-width: 52cqi; } .tlb-hero-split__text { max-width: 34cqi; } .tlb-hero-split:has(img) h1 { max-width: 42cqi; font-size: calc(min(86px, 5.8cqi) * var(--b-scale, 1)); } .tlb-hero-split:has(img) .tlb-hero-split__text { max-width: 30cqi; } }
@container (max-width: 899.98px) { .tlb-hero-split__in { min-height: 0; padding-bottom: 0; } .tlb-hero-split__facts { padding-top: 28px; } .tlb-hero-split__room { position: relative; inset: auto; height: 98cqi; max-height: 520px; margin-top: 6px; } .tlb-hero-split__room svg { right: -12%; } .tlb-hero-split:has(img) .tlb-hero-split__room { margin-top: 32px; } .tlb-hero-split__room img ~ i { display: none; } }
/* An upright photo fills a phone, with the words on its calm top and the buttons at its foot. */
@container (max-width: 599.98px) { .tlb-hero-split:has([data-phone]) .tlb-hero-split__in { min-height: calc(min(720px, 172cqi) + var(--b-over, 0px)); padding-top: calc(32px + var(--b-over, 0px)); padding-bottom: 20px; } .tlb-hero-split:has([data-phone]) .tlb-hero-split__row { margin-top: auto; } .tlb-hero-split:has([data-phone]) .tlb-hero-split__facts { display: none; } .tlb-hero-split:has([data-phone]) .tlb-hero-split__room { position: absolute; inset: 0; height: auto; max-height: none; margin: 0; } .tlb-hero-split__room:has([data-phone]) img { display: none; } .tlb-hero-split__room:has([data-phone]) img[data-phone] { display: block; object-position: 50% 100%; } .tlb-hero-split__room:has([data-phone]) img ~ i { display: block; background: linear-gradient(color-mix(in srgb, var(--wash) 84%, transparent), color-mix(in srgb, var(--wash) 78%, transparent) 36%, transparent 62%); } }
@container (min-width: 600px) and (max-width: 899.98px) { .tlb-hero-split__room { height: 74cqi; max-height: none; margin-top: -192px; } .tlb-hero-split__room svg { right: 0; } }
.tlb.tlb-hero-split > * { --b-card: var(--b-firm); --b-pane: var(--b-firm-pane); --b-under: var(--b-firm-under); --b-thick: var(--b-firm-pane); }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-hero-split:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-hero-split:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-hero-split:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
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
    // A long word in large letters is made to fit its column. Without this it runs out of it, in a look with wide letters or a word of your own.
    const fitWords = (el: any) => {
      if (!el) return;
      const size = () => { el.style.fontSize = ""; const wide = el.scrollWidth, room = el.clientWidth; if (room && wide > room + 1) el.style.fontSize = Math.floor((parseFloat(getComputedStyle(el).fontSize) * room) / wide) + "px"; };
      size(); document.fonts?.ready.then(size);
      const eye = new ResizeObserver(size); eye.observe(el.parentElement); signal.addEventListener("abort", () => eye.disconnect());
    };
    fitWords(root.querySelector("h1"));
    // The light rests while nobody can see it.
    const eye = new IntersectionObserver((seen) => root.toggleAttribute("data-away", !seen[seen.length - 1]!.isIntersecting));
    eye.observe(root);
    signal.addEventListener("abort", () => eye.disconnect());
}

export type HeroSplitProps = Omit<ComponentProps<"section">, "children" | "heading" | "text" | "button" | "link" | "second" | "secondLink" | "photo" | "photoPhone" | "wash" | "photoText" | "proof" | "news"> & {
  /** Headline. */
  heading?: string;
  /** Subheading. */
  text?: string;
  /** Main button. */
  button?: string;
  /** Main button link. */
  link?: string;
  /** Second button. Leave empty to hide it. */
  second?: string;
  /** Second button link. */
  secondLink?: string;
  /** Photo. At least 1600 pixels wide, with empty space on the left for the text. */
  photo?: string;
  /** Photo for phones. Portrait, with empty space at the top for the text. Without it the photo stands under them. Leave empty to hide it. */
  photoPhone?: string;
  /** Text background colour. A dark shade of the wall in the photo, such as #a63a20. Leave empty to use your own colour. Leave empty to hide it. */
  wash?: string;
  /** Photo description (alt text). */
  photoText?: string;
  /** Small text 1. Only claim what’s true. Leave empty to hide it. */
  proof?: string;
  /** Small text 2. Leave empty to hide it. */
  news?: string;
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function HeroSplit({
  heading = "Home cleaning in Adelaide",
  text = "Police-checked cleaners at a fixed price. Book online in two minutes.",
  button = "Book a clean",
  link = "#book",
  second = "See prices",
  secondLink = "#prices",
  photo = "",
  photoPhone = "",
  wash = "",
  photoText = "Morning sun through a window, on a wall above fresh towels and a vase",
  proof = "The same cleaner every visit",
  news = "Next available: Thursday 9:30 am",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: HeroSplitProps) {
  const ref = useRef<HTMLElement>(null);
  const uid = useId();
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [heading, text, button, link, second, secondLink, photo, photoPhone, wash, photoText, proof, news]);
  return (
    <section {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-hero-split", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties}>
      <style href="tlb-hero-split-14843f63" precedence="tlb">
        {css}
      </style>
      <div className="tlb__in tlb-hero-split__in">
        <h1>{heading}</h1>
        {text ? (
          <p className="tlb-hero-split__text">{text}</p>
        ) : null}
        <div className="tlb-hero-split__row">
          {button ? (
            <a className="tlb__btn" href={safe(link)}>{button}</a>
          ) : null}
          {second ? (
            <a className="tlb__btn" data-quiet="" href={safe(secondLink)}>{second}</a>
          ) : null}
        </div>
        <div className="tlb-hero-split__facts">
          {proof ? (
            <p>{proof}</p>
          ) : null}
          {news ? (
            <p>{news}</p>
          ) : null}
        </div>
      </div>
      <div className="tlb-hero-split__room">
        {photo ? (
          <img src={safe(photo)} alt={photoText} />
        ) : null}
        {photoPhone ? (
          <img src={safe(photoPhone)} alt="" data-phone="" />
        ) : null}
        {photo ? (
          <i></i>
        ) : null}
        {wash ? (
          <i style={{ "--wash": wash } as CSSProperties}></i>
        ) : null}
        {!photo ? (
          <svg className="tlb-hero-split__sun" viewBox="0 0 1000 800" role="img" aria-label={photoText}>
            <defs>
              <linearGradient id={`${uid}-beam`} x1="0" y1="0" x2="0.4" y2="1">
                <stop stopColor="currentColor" stopOpacity=".96" />
                <stop offset="1" stopColor="currentColor" stopOpacity=".62" />
              </linearGradient>
              <radialGradient id={`${uid}-glow`}>
                <stop stopColor="currentColor" stopOpacity=".26" />
                <stop offset="1" stopColor="currentColor" stopOpacity="0" />
              </radialGradient>
            </defs>
            <ellipse cx="730" cy="290" rx="440" ry="430" fill={`url(#${uid}-glow)`} />
            <g transform="matrix(1 0.3 -0.2 1 596 -34)" fill={`url(#${uid}-beam)`}>
              <rect x="0" y="0" width="196" height="242" />
              <rect x="216" y="0" width="196" height="242" />
              <rect x="0" y="262" width="196" height="242" />
              <rect x="216" y="262" width="196" height="242" />
            </g>
          </svg>
        ) : null}
        {!photo ? (
          <svg className="tlb-hero-split__leaf" viewBox="0 0 1000 800" aria-hidden="true">
            <path d="M976 66C1011 109 981 171 936 208C902 152 931 91 976 66ZM936 86C891 105 837 66 807 23C864 5 917 43 936 86ZM896 107C927 140 908 196 877 233C845 189 863 134 896 107ZM856 130C806 152 752 109 726 58C788 39 841 82 856 130ZM815 155C842 183 828 232 803 264C775 228 789 180 815 155ZM774 183C739 199 695 169 670 136C715 120 758 150 774 183ZM733 214C766 232 768 283 756 322C718 296 716 245 733 214ZM691 247C652 278 596 251 563 211C613 181 667 208 691 247ZM648 285C683 308 678 362 657 401C619 369 624 316 648 285ZM604 326C581 349 541 336 515 313C546 290 585 302 604 326ZM560 372C566 412 523 445 481 457C479 408 522 376 560 372Z" fill="currentColor" />
            <path d="M1030 40C880 110 730 190 560 372" fill="none" stroke="currentColor" strokeWidth="10" strokeLinecap="round" />
            <path d="M995 309C1014 346 984 391 949 416C930 370 960 326 995 309ZM954 327C914 350 863 319 834 280C884 257 934 288 954 327ZM914 351C946 373 940 423 919 458C885 428 891 379 914 351ZM876 382C850 406 810 391 785 365C817 341 857 356 876 382ZM837 421C868 437 867 481 851 514C818 490 819 447 837 421ZM799 467C775 486 736 471 711 450C742 430 781 444 799 467ZM760 520C771 553 740 586 705 599C697 558 728 527 760 520Z" fill="currentColor" />
            <path d="M1030 300C930 320 850 390 760 520" fill="none" stroke="currentColor" strokeWidth="10" strokeLinecap="round" />
          </svg>
        ) : null}
      </div>
    </section>
  );
}
