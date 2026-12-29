// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useId, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-contact-ring { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-contact-ring[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-contact-ring[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-contact-ring { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-contact-ring { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-contact-ring[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-contact-ring[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-contact-ring { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-contact-ring[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-contact-ring[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-contact-ring { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-contact-ring { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-contact-ring[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-contact-ring[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-contact-ring, .tlb-contact-ring *, .tlb-contact-ring *::before, .tlb-contact-ring *::after { box-sizing: border-box; }
.tlb-contact-ring :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-contact-ring :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-contact-ring :where(label) { display: inline; } .tlb-contact-ring :where(table) { box-shadow: none; }
.tlb-contact-ring :where(ul, ol) { list-style: none; }
.tlb-contact-ring :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-contact-ring :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-contact-ring :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-contact-ring :where(img, svg, video) { display: block; max-width: 100%; } .tlb-contact-ring :where(img, video) { height: auto; }
.tlb-contact-ring [hidden] { display: none !important; }
:where(.tlb-contact-ring) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-contact-ring) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-contact-ring) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-contact-ring) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-contact-ring ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-contact-ring .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-contact-ring .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-contact-ring .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-contact-ring .tlb__btn:active { transform: scale(var(--_press)); } .tlb-contact-ring .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-contact-ring .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-contact-ring .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-contact-ring :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-contact-ring :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-contact-ring :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-contact-ring :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-contact-ring :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-contact-ring :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-contact-ring) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-contact-ring) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-contact-ring) .tlb__in { --_side: 14px; } .tlb-contact-ring .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-contact-ring, .tlb-contact-ring *, .tlb-contact-ring *::before, .tlb-contact-ring *::after, .tlb-contact-ring *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-contact-ring.tlb-contact-ring { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-contact-ring :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-contact-ring .tlb__btn { border: 1px solid ButtonText; } }
.tlb-contact-ring { --_paper: var(--b-paper, url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1600 900' preserveAspectRatio='xMaxYMin slice' fill='none' stroke='%23000' stroke-opacity='.065'%3E%3Cdefs%3E%3Cpath id='p4' d='M2032 373C1920 632 1727 956 1491 975S1046 702 852 471 437 20 521-182 968-513 1274-540 1899-500 2050-317 2144 115 2032 373'/%3E%3C/defs%3E%3Cuse href='%23p4' fill='%23fff' fill-opacity='0.05' stroke='none'/%3E%3CclipPath id='c4'%3E%3Cuse href='%23p4'/%3E%3C/clipPath%3E%3Cg clip-path='url(%23c4)'%3E%3Cuse href='%23p4' stroke-width='48'/%3E%3Cuse href='%23p4' stroke-width='28'/%3E%3Cuse href='%23p4' stroke-width='12'/%3E%3C/g%3E%3Cdefs%3E%3Cpath id='p3' d='M1894 323C1804 529 1658 786 1466 805S1083 599 934 417 648 59 719-109 1051-402 1290-426 1795-379 1916-229 1984 116 1894 323'/%3E%3C/defs%3E%3Cuse href='%23p3' fill='%23fff' fill-opacity='0.04' stroke='none'/%3E%3CclipPath id='c3'%3E%3Cuse href='%23p3'/%3E%3C/clipPath%3E%3Cg clip-path='url(%23c3)'%3E%3Cuse href='%23p3' stroke-width='48'/%3E%3Cuse href='%23p3' stroke-width='28'/%3E%3Cuse href='%23p3' stroke-width='12'/%3E%3C/g%3E%3Cdefs%3E%3Cpath id='p2' d='M1767 276C1700 429 1591 609 1441 626S1125 495 1018 361 848 93 906-40 1133-284 1308-304 1688-255 1779-139 1835 123 1767 276'/%3E%3C/defs%3E%3Cuse href='%23p2' fill='%23000' fill-opacity='0.36' stroke='none'/%3E%3CclipPath id='c2'%3E%3Cuse href='%23p2'/%3E%3C/clipPath%3E%3Cg clip-path='url(%23c2)'%3E%3Cuse href='%23p2' stroke-width='48'/%3E%3Cuse href='%23p2' stroke-width='28'/%3E%3Cuse href='%23p2' stroke-width='12'/%3E%3C/g%3E%3Cdefs%3E%3Cpath id='p1' d='M1644 231C1599 331 1522 436 1416 450S1181 384 1114 299 1034 116 1076 22 1213-157 1327-172 1580-130 1643-50 1690 131 1644 231'/%3E%3C/defs%3E%3Cuse href='%23p1' fill='%23892413' stroke='none'/%3E%3CclipPath id='c1'%3E%3Cuse href='%23p1'/%3E%3C/clipPath%3E%3Cg clip-path='url(%23c1)'%3E%3Cuse href='%23p1' stroke-width='48'/%3E%3Cuse href='%23p1' stroke-width='28'/%3E%3Cuse href='%23p1' stroke-width='12'/%3E%3C/g%3E%3Cdefs%3E%3Cpath id='p0' d='M1517 184C1494 234 1450 278 1392 286S1260 266 1227 224 1203 128 1227 77 1291-22 1347-30 1476-5 1510 38 1540 134 1517 184'/%3E%3C/defs%3E%3Cuse href='%23p0' fill='%239f3b0c' stroke='none'/%3E%3CclipPath id='c0'%3E%3Cuse href='%23p0'/%3E%3C/clipPath%3E%3Cg clip-path='url(%23c0)'%3E%3Cuse href='%23p0' stroke-width='48'/%3E%3Cuse href='%23p0' stroke-width='28'/%3E%3Cuse href='%23p0' stroke-width='12'/%3E%3C/g%3E%3C/svg%3E") 100% 0/cover no-repeat); --_paint: var(--_paper), var(--b-mix, linear-gradient(transparent, transparent)) var(--_wall); }
@supports (color: oklch(from red l c h)) { .tlb-contact-ring { --_m1: oklch(from var(--_wall) calc(l + (0.09 + 0.08 * clamp(0, (0.03 - c) * 999, 1) * clamp(0, (0.7 - l) * 999, 1)) * clamp(0, (0.95 - l) * 999, 1)) calc(c + (0.035 + 0.07 * clamp(0, (0.03 - c) * 999, 1) * clamp(0, (0.7 - l) * 999, 1)) * clamp(0, (0.95 - l) * 999, 1)) calc((1 - clamp(0, (0.03 - c) * 999, 1)) * (h + 20 * clamp(-1, (h - 60) * 999, 1) * clamp(-1, (h - 120) * 999, 1) * clamp(-1, (h - 215) * 999, 1) * clamp(-1, (h - 290) * 999, 1)) + clamp(0, (0.03 - c) * 999, 1) * 42)); --_m2: oklch(from var(--_wall) calc(l + (0.02 - 0.075 * clamp(0, (0.7 - l) * 999, 1) + 0.17 * clamp(0, (0.03 - c) * 999, 1) * clamp(0, (0.7 - l) * 999, 1)) * clamp(0, (0.95 - l) * 999, 1)) calc(c + (0.012 + 0.008 * clamp(0, (0.7 - l) * 999, 1) + 0.03 * clamp(0, (0.03 - c) * 999, 1) * clamp(0, (0.7 - l) * 999, 1)) * clamp(0, (0.95 - l) * 999, 1)) calc((1 - clamp(0, (0.03 - c) * 999, 1)) * (h - 24 * clamp(-1, (h - 120) * 999, 1) * clamp(-1, (h - 215) * 999, 1)) + clamp(0, (0.03 - c) * 999, 1) * 205)); --_paint: var(--_paper), var(--b-mix, radial-gradient(80% 110% at 100% 0%, var(--_m1), color-mix(in srgb, var(--_m1) 72%, transparent) 26%, color-mix(in srgb, var(--_m1) 38%, transparent) 46%, color-mix(in srgb, var(--_m1) 13%, transparent) 64%, transparent 84%), radial-gradient(74% 100% at 0% 104%, var(--_m2), color-mix(in srgb, var(--_m2) 72%, transparent) 26%, color-mix(in srgb, var(--_m2) 38%, transparent) 46%, color-mix(in srgb, var(--_m2) 13%, transparent) 64%, transparent 84%)) var(--_wall); } }
.tlb.tlb-contact-ring { background: var(--_paint); color: var(--_onwall); --_soft: color-mix(in srgb, var(--_onwall) 96%, var(--_wall)); } .tlb-contact-ring__in { display: grid; grid-template-columns: minmax(0, 1fr); gap: 36px clamp(40px, 6cqi, 88px); align-items: end; } .tlb-contact-ring .tlb__title { font-size: calc(max(min(40px, 11cqi), min(76px, 6cqi)) * var(--b-scale, 1)); line-height: 0.98; letter-spacing: -0.04em; }
.tlb-contact-ring__form { display: flex; gap: 8px; padding: 6px; border-radius: 99px; background: color-mix(in srgb, currentColor 13%, transparent); box-shadow: inset 0 0 0 1px color-mix(in srgb, currentColor 52%, transparent); transition: box-shadow var(--b-tone) ease; } .tlb-contact-ring__form:focus-within { box-shadow: var(--_typing); } .tlb .tlb-contact-ring__form :is(input, textarea):focus-visible { box-shadow: none; } .tlb .tlb-contact-ring__form input { flex: 1; min-width: 0; min-height: 56px; padding: 0 8px 0 24px; border: 0; background: none; font-size: 20px; letter-spacing: -0.012em; outline: none; font-variant-numeric: tabular-nums; } .tlb-contact-ring__form input::placeholder { color: var(--_soft); opacity: 1; } .tlb .tlb-contact-ring__form .tlb__btn { flex: none; min-height: 56px; background: var(--_onwall); color: color-mix(in srgb, var(--_wall) 94%, #000000); font-size: 17px; } .tlb .tlb-contact-ring__form .tlb__btn:focus-visible { outline-color: currentColor; } .tlb-contact-ring__say { min-height: 26px; margin-top: 12px; padding-inline-start: 24px; font-size: 17px; }
@container (min-width: 860px) { .tlb-contact-ring__in { grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); } }
.tlb.tlb-contact-ring > * { --b-card: var(--b-firm); --b-pane: var(--b-firm-pane); --b-under: var(--b-firm-under); --b-thick: var(--b-firm-pane); }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-contact-ring:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-contact-ring:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-contact-ring:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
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
    // "to" is an email address, a mobile number, or the address of a form service such as Formspree.
    const deliver = async (to: string, subject: string, answers: string[][]) => {
      const lines = answers.filter((a) => a[1]).map((a) => a[0] + ": " + a[1]).join("\n");
      if ((window as any).tlbDemo) return new Promise((done) => setTimeout(() => done("sent"), 900));
      if (/^[^\s@/]+@[^\s@/]+$/.test(to)) { location.href = "mailto:" + to + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines); return "mail"; }
      if (/^\+?[\d\s()-]{6,}$/.test(to)) { location.href = "sms:" + to.replace(/[^\d+]/g, "") + "?&body=" + encodeURIComponent(subject + "\n" + lines); return "text"; }
      if (!/^(https:\/\/|\/)/.test(to)) throw new Error("Nowhere to send this yet");
      const body = new FormData();
      answers.forEach(([name = "", value = ""]) => body.append(name, value));
      const reply = await fetch(to, { method: "POST", body, headers: { accept: "application/json" } });
      if (!reply.ok) throw new Error("The form service said no");
      return "sent";
    };
    const handedOver: Record<string, string> = { mail: "Your email app is open with everything filled in. Press send there.", text: "Your messages app is open with everything filled in. Press send there." };
    const form = root.querySelector("form"), note = root.querySelector("[data-say]"), box = form.elements.phone;
    const tell = (words: string) => { if (note.textContent === words) return; if (note.textContent) swap(note, () => { note.textContent = words; }); else note.textContent = words; };
    form.addEventListener("submit", async (e: any) => {
      e.preventDefault();
      const bad = box.value.replace(/\D/g, "").length < 6;
      box.setAttribute("aria-invalid", String(bad));
      if (bad) { tell("Enter a valid phone number."); return box.focus(); }
      const go = form.querySelector("button");
      go.disabled = true;
      try { const how: any = await deliver(form.dataset.to, "Call back request", [["Phone", box.value.trim()]]); tell(handedOver[how] ?? form.dataset.sent); box.value = ""; }
      catch { tell("Something went wrong. Please try again."); }
      go.disabled = false;
    }, { signal });
}

export type ContactRingProps = Omit<ComponentProps<"section">, "children" | "heading" | "text" | "hint" | "button" | "to" | "sent"> & {
  /** Heading. */
  heading?: string;
  /** Subheading. Leave empty to hide it. */
  text?: string;
  /** Placeholder. */
  hint?: string;
  /** Button. */
  button?: string;
  /** Send to. An email address, a mobile number, or a form address from a service such as Formspree. */
  to?: string;
  /** Confirmation message. */
  sent?: string;
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function ContactRing({
  heading = "Request a call back",
  text = "We’ll call you within the hour, 8 am to 6 pm.",
  hint = "Your phone number",
  button = "Call me",
  to = "hello@example.com",
  sent = "Thanks! We’ll call you today.",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: ContactRingProps) {
  const ref = useRef<HTMLElement>(null);
  const uid = useId();
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [heading, text, hint, button, to, sent]);
  return (
    <section {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-contact-ring", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties}>
      <style href="tlb-contact-ring-7b56f5cb" precedence="tlb">
        {css}
      </style>
      <div className="tlb__in tlb-contact-ring__in">
        <div>
          <h2 className="tlb__title">{heading}</h2>
          {text ? (
            <p className="tlb__text">{text}</p>
          ) : null}
        </div>
        <div>
          <form className="tlb-contact-ring__form" data-to={to} data-sent={sent} noValidate>
            <label className="tlb__sr" htmlFor={`${uid}-phone`}>Your phone number</label>
            <input id={`${uid}-phone`} name="phone" type="tel" placeholder={hint} autoComplete="tel" />
            <button className="tlb__btn" type="submit">{button}</button>
          </form>
          <p className="tlb-contact-ring__say" data-say="" role="status"></p>
        </div>
      </div>
    </section>
  );
}
