// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useId, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-contact-form { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-contact-form[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-contact-form[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-contact-form { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-contact-form { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-contact-form[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-contact-form[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-contact-form { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-contact-form[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-contact-form[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-contact-form { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-contact-form { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-contact-form[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-contact-form[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-contact-form, .tlb-contact-form *, .tlb-contact-form *::before, .tlb-contact-form *::after { box-sizing: border-box; }
.tlb-contact-form :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-contact-form :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-contact-form :where(label) { display: inline; } .tlb-contact-form :where(table) { box-shadow: none; }
.tlb-contact-form :where(ul, ol) { list-style: none; }
.tlb-contact-form :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-contact-form :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-contact-form :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-contact-form :where(img, svg, video) { display: block; max-width: 100%; } .tlb-contact-form :where(img, video) { height: auto; }
.tlb-contact-form [hidden] { display: none !important; }
:where(.tlb-contact-form) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-contact-form) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-contact-form) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-contact-form) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-contact-form ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-contact-form .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-contact-form .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-contact-form .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-contact-form .tlb__btn:active { transform: scale(var(--_press)); } .tlb-contact-form .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-contact-form .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-contact-form .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-contact-form :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-contact-form :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-contact-form :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-contact-form :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-contact-form :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-contact-form :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-contact-form) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-contact-form) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-contact-form) .tlb__in { --_side: 14px; } .tlb-contact-form .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-contact-form, .tlb-contact-form *, .tlb-contact-form *::before, .tlb-contact-form *::after, .tlb-contact-form *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-contact-form.tlb-contact-form { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-contact-form :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-contact-form .tlb__btn { border: 1px solid ButtonText; } }
.tlb-contact-form { --_paper: var(--b-paper, url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1600 900' preserveAspectRatio='xMaxYMin slice' fill='none' stroke='%23000' stroke-opacity='.065'%3E%3Cdefs%3E%3Cpath id='p4' d='M2032 373C1920 632 1727 956 1491 975S1046 702 852 471 437 20 521-182 968-513 1274-540 1899-500 2050-317 2144 115 2032 373'/%3E%3C/defs%3E%3Cuse href='%23p4' fill='%23fff' fill-opacity='0.05' stroke='none'/%3E%3CclipPath id='c4'%3E%3Cuse href='%23p4'/%3E%3C/clipPath%3E%3Cg clip-path='url(%23c4)'%3E%3Cuse href='%23p4' stroke-width='48'/%3E%3Cuse href='%23p4' stroke-width='28'/%3E%3Cuse href='%23p4' stroke-width='12'/%3E%3C/g%3E%3Cdefs%3E%3Cpath id='p3' d='M1894 323C1804 529 1658 786 1466 805S1083 599 934 417 648 59 719-109 1051-402 1290-426 1795-379 1916-229 1984 116 1894 323'/%3E%3C/defs%3E%3Cuse href='%23p3' fill='%23fff' fill-opacity='0.04' stroke='none'/%3E%3CclipPath id='c3'%3E%3Cuse href='%23p3'/%3E%3C/clipPath%3E%3Cg clip-path='url(%23c3)'%3E%3Cuse href='%23p3' stroke-width='48'/%3E%3Cuse href='%23p3' stroke-width='28'/%3E%3Cuse href='%23p3' stroke-width='12'/%3E%3C/g%3E%3Cdefs%3E%3Cpath id='p2' d='M1767 276C1700 429 1591 609 1441 626S1125 495 1018 361 848 93 906-40 1133-284 1308-304 1688-255 1779-139 1835 123 1767 276'/%3E%3C/defs%3E%3Cuse href='%23p2' fill='%23000' fill-opacity='0.36' stroke='none'/%3E%3CclipPath id='c2'%3E%3Cuse href='%23p2'/%3E%3C/clipPath%3E%3Cg clip-path='url(%23c2)'%3E%3Cuse href='%23p2' stroke-width='48'/%3E%3Cuse href='%23p2' stroke-width='28'/%3E%3Cuse href='%23p2' stroke-width='12'/%3E%3C/g%3E%3Cdefs%3E%3Cpath id='p1' d='M1644 231C1599 331 1522 436 1416 450S1181 384 1114 299 1034 116 1076 22 1213-157 1327-172 1580-130 1643-50 1690 131 1644 231'/%3E%3C/defs%3E%3Cuse href='%23p1' fill='%23892413' stroke='none'/%3E%3CclipPath id='c1'%3E%3Cuse href='%23p1'/%3E%3C/clipPath%3E%3Cg clip-path='url(%23c1)'%3E%3Cuse href='%23p1' stroke-width='48'/%3E%3Cuse href='%23p1' stroke-width='28'/%3E%3Cuse href='%23p1' stroke-width='12'/%3E%3C/g%3E%3Cdefs%3E%3Cpath id='p0' d='M1517 184C1494 234 1450 278 1392 286S1260 266 1227 224 1203 128 1227 77 1291-22 1347-30 1476-5 1510 38 1540 134 1517 184'/%3E%3C/defs%3E%3Cuse href='%23p0' fill='%239f3b0c' stroke='none'/%3E%3CclipPath id='c0'%3E%3Cuse href='%23p0'/%3E%3C/clipPath%3E%3Cg clip-path='url(%23c0)'%3E%3Cuse href='%23p0' stroke-width='48'/%3E%3Cuse href='%23p0' stroke-width='28'/%3E%3Cuse href='%23p0' stroke-width='12'/%3E%3C/g%3E%3C/svg%3E") 100% 0/cover no-repeat); --_paint: var(--_paper), var(--b-mix, linear-gradient(transparent, transparent)) var(--_wall); }
@supports (color: oklch(from red l c h)) { .tlb-contact-form { --_m1: oklch(from var(--_wall) calc(l + (0.09 + 0.08 * clamp(0, (0.03 - c) * 999, 1) * clamp(0, (0.7 - l) * 999, 1)) * clamp(0, (0.95 - l) * 999, 1)) calc(c + (0.035 + 0.07 * clamp(0, (0.03 - c) * 999, 1) * clamp(0, (0.7 - l) * 999, 1)) * clamp(0, (0.95 - l) * 999, 1)) calc((1 - clamp(0, (0.03 - c) * 999, 1)) * (h + 20 * clamp(-1, (h - 60) * 999, 1) * clamp(-1, (h - 120) * 999, 1) * clamp(-1, (h - 215) * 999, 1) * clamp(-1, (h - 290) * 999, 1)) + clamp(0, (0.03 - c) * 999, 1) * 42)); --_m2: oklch(from var(--_wall) calc(l + (0.02 - 0.075 * clamp(0, (0.7 - l) * 999, 1) + 0.17 * clamp(0, (0.03 - c) * 999, 1) * clamp(0, (0.7 - l) * 999, 1)) * clamp(0, (0.95 - l) * 999, 1)) calc(c + (0.012 + 0.008 * clamp(0, (0.7 - l) * 999, 1) + 0.03 * clamp(0, (0.03 - c) * 999, 1) * clamp(0, (0.7 - l) * 999, 1)) * clamp(0, (0.95 - l) * 999, 1)) calc((1 - clamp(0, (0.03 - c) * 999, 1)) * (h - 24 * clamp(-1, (h - 120) * 999, 1) * clamp(-1, (h - 215) * 999, 1)) + clamp(0, (0.03 - c) * 999, 1) * 205)); --_paint: var(--_paper), var(--b-mix, radial-gradient(80% 110% at 100% 0%, var(--_m1), color-mix(in srgb, var(--_m1) 72%, transparent) 26%, color-mix(in srgb, var(--_m1) 38%, transparent) 46%, color-mix(in srgb, var(--_m1) 13%, transparent) 64%, transparent 84%), radial-gradient(74% 100% at 0% 104%, var(--_m2), color-mix(in srgb, var(--_m2) 72%, transparent) 26%, color-mix(in srgb, var(--_m2) 38%, transparent) 46%, color-mix(in srgb, var(--_m2) 13%, transparent) 64%, transparent 84%)) var(--_wall); } }
:where(.tlb-contact-form) .tlb__field { display: grid; gap: 8px; } :where(.tlb-contact-form) .tlb__label { font-size: 16px; font-weight: 500; line-height: 1.3; } :where(.tlb-contact-form) .tlb__label small { color: var(--_soft); font-size: inherit; font-weight: 400; }
.tlb-contact-form .tlb__input { width: 100%; min-height: 56px; padding: 12px 16px; border: 0; border-radius: min(var(--b-round), 16px); background: color-mix(in srgb, currentColor 5%, transparent); box-shadow: inset 0 0 0 1px color-mix(in srgb, currentColor 16%, transparent); font-size: 18px; line-height: 1.4; letter-spacing: -0.012em; transition: box-shadow var(--b-tone) ease, background-color var(--b-tone) ease; }
.tlb-contact-form textarea.tlb__input { min-height: 120px; resize: none; field-sizing: content; max-height: 260px; } .tlb-contact-form .tlb__input::placeholder { color: color-mix(in srgb, currentColor 72%, transparent); opacity: 1; }
.tlb-contact-form .tlb__input:focus { outline: none; box-shadow: var(--_typing); }
.tlb-contact-form .tlb__input[aria-invalid="true"] { box-shadow: inset 0 0 0 2px var(--b-bad); } .tlb-contact-form .tlb__error { padding-top: 6px; color: var(--b-bad); font-size: 15px; } @media (forced-colors: active) { .tlb-contact-form .tlb__input { border: 1px solid CanvasText; } }
/*! drawings */
:where(.tlb-contact-form) .tlb__draw { --d-a: var(--b-accent); --d-b: var(--b-two, color-mix(in oklab, var(--b-accent) 46%, #ffffff)); --d-k: color-mix(in oklab, var(--b-accent) 14%, #10151f); --d-p: color-mix(in oklab, #ffffff 95%, var(--b-accent)); display: block; flex: none; width: var(--draw, 96px); aspect-ratio: 1; transition: transform var(--b-open) var(--b-soft); } :where(.tlb-contact-form) .tlb__draw svg { display: block; width: 100%; height: 100%; overflow: visible; }
@supports (color: oklch(from red l c h)) { :where(.tlb-contact-form) .tlb__draw { --d-b: var(--b-two, oklch(from var(--b-accent) max(l, 0.76) min(c, 0.13) calc(h + 165))); } }
:where(.tlb-contact-form) .tlb__draw .a1 { stop-color: color-mix(in oklab, #ffffff 30%, var(--d-a)); stop-color: oklch(from var(--d-a) calc(l + 0.09) calc(c + min(c, 0)) calc(h + 14)); } :where(.tlb-contact-form) .tlb__draw .a2 { stop-color: var(--d-a); } :where(.tlb-contact-form) .tlb__draw .a3 { stop-color: color-mix(in oklab, #000000 20%, var(--d-a)); stop-color: oklch(from var(--d-a) calc(l + -0.13) calc(c + min(c, 0.015)) calc(h + -16)); }
:where(.tlb-contact-form) .tlb__draw .b1 { stop-color: color-mix(in oklab, #ffffff 32%, var(--d-b)); stop-color: oklch(from var(--d-b) calc(l + 0.09) calc(c + min(c, 0)) calc(h + 12)); } :where(.tlb-contact-form) .tlb__draw .b2 { stop-color: var(--d-b); } :where(.tlb-contact-form) .tlb__draw .b3 { stop-color: color-mix(in oklab, #000000 20%, var(--d-b)); stop-color: oklch(from var(--d-b) calc(l + -0.13) calc(c + min(c, 0.015)) calc(h + -14)); }
:where(.tlb-contact-form) .tlb__draw .k1 { stop-color: color-mix(in oklab, #ffffff 22%, var(--d-k)); } :where(.tlb-contact-form) .tlb__draw .k2 { stop-color: var(--d-k); } :where(.tlb-contact-form) .tlb__draw .k3 { stop-color: color-mix(in oklab, #000000 34%, var(--d-k)); }
:where(.tlb-contact-form) .tlb__draw .p1 { stop-color: #ffffff; } :where(.tlb-contact-form) .tlb__draw .p2 { stop-color: color-mix(in oklab, #ffffff 72%, var(--d-p)); } :where(.tlb-contact-form) .tlb__draw .p3 { stop-color: color-mix(in oklab, #7d86a6 24%, var(--d-p)); }
:where(.tlb-contact-form) .tlb__draw .d-over { filter: drop-shadow(0 2.500px 3px rgba(6, 12, 28, 0.3)); } :where(.tlb-contact-form) .tlb__draw .d-pen { stroke-dasharray: 1; }
:where(.tlb-contact-form) .tlb__draw:is([data-drawing="wait"], [data-drawing="go"]) :is(.d-rise, .d-pop, .d-drop, .d-ring, .d-grow, .d-stamp, .d-pen, .d-out, .d-seek, .d-reveal, .d-roll, .d-write, .d-sway, .d-slide, .d-spin) { animation: var(--d-name) calc(var(--long, 700ms) * var(--b-pace, 1)) var(--b-soft) var(--wait, 0s) both; } :where(.tlb-contact-form) .tlb__draw[data-drawing="wait"] * { animation-play-state: paused !important; }
:where(.tlb-contact-form) .tlb__draw .d-rise { --d-name: tlb-d-rise; --long: 700ms; } :where(.tlb-contact-form) .tlb__draw .d-pop { --d-name: tlb-d-pop; --long: 620ms; } :where(.tlb-contact-form) .tlb__draw[data-drawing] .d-pop { animation-timing-function: cubic-bezier(0.3, 1.7, 0.5, 1) !important; } :where(.tlb-contact-form) .tlb__draw .d-drop { --d-name: tlb-d-drop; --long: 900ms; } :where(.tlb-contact-form) .tlb__draw[data-drawing] .d-drop { animation-timing-function: linear !important; } :where(.tlb-contact-form) .tlb__draw .d-ring { --d-name: tlb-d-ring; --long: 1100ms; } :where(.tlb-contact-form) .tlb__draw .d-grow { --d-name: tlb-d-grow; --long: 700ms; } :where(.tlb-contact-form) .tlb__draw .d-stamp { --d-name: tlb-d-stamp; --long: 560ms; } :where(.tlb-contact-form) .tlb__draw[data-drawing] .d-stamp { animation-timing-function: cubic-bezier(0.3, 1.5, 0.5, 1) !important; } :where(.tlb-contact-form) .tlb__draw .d-pen { --d-name: tlb-d-pen; --long: 620ms; } :where(.tlb-contact-form) .tlb__draw[data-drawing] .d-pen { animation-timing-function: var(--b-move) !important; } :where(.tlb-contact-form) .tlb__draw .d-out { --d-name: tlb-d-out; --long: 900ms; } :where(.tlb-contact-form) .tlb__draw .d-seek { --d-name: tlb-d-seek; --long: 1300ms; } :where(.tlb-contact-form) .tlb__draw[data-drawing] .d-seek { animation-timing-function: var(--b-move) !important; } :where(.tlb-contact-form) .tlb__draw .d-reveal { --d-name: tlb-d-reveal; --long: 1200ms; } :where(.tlb-contact-form) .tlb__draw[data-drawing] .d-reveal { animation-timing-function: var(--b-move) !important; } :where(.tlb-contact-form) .tlb__draw .d-roll { --d-name: tlb-d-roll; --long: 1200ms; } :where(.tlb-contact-form) .tlb__draw[data-drawing] .d-roll { animation-timing-function: var(--b-move) !important; } :where(.tlb-contact-form) .tlb__draw .d-write { --d-name: tlb-d-write; --long: 1400ms; } :where(.tlb-contact-form) .tlb__draw[data-drawing] .d-write { animation-timing-function: var(--b-move) !important; } :where(.tlb-contact-form) .tlb__draw .d-sway { --d-name: tlb-d-sway; --long: 1500ms; } :where(.tlb-contact-form) .tlb__draw[data-drawing] .d-sway { animation-timing-function: ease-in-out !important; } :where(.tlb-contact-form) .tlb__draw .d-slide { --d-name: tlb-d-slide; --long: 900ms; } :where(.tlb-contact-form) .tlb__draw .d-spin { --d-name: tlb-d-spin; --long: 1100ms; } :where(.tlb-contact-form) .tlb__draw[data-drawing] .d-spin { animation-timing-function: var(--b-move) !important; }
/* On a painted wall the two colours change places, so it stands out from it. */
:where(.tlb-contact-form) .tlb__draw--wall { --d-a: var(--b-two, color-mix(in oklab, var(--b-accent) 46%, #ffffff)); --d-b: color-mix(in oklab, var(--b-accent) 62%, #ffffff); }
/* By a heading: above it on a phone, in front of it where there is room. */
:where(.tlb-contact-form) .tlb__head:has(> .tlb__draw) { --draw: clamp(104px, 12cqi, 156px); display: grid; column-gap: clamp(20px, 2.6cqi, 36px); } :where(.tlb-contact-form) .tlb__head > .tlb__draw { margin-bottom: 16px; } @container (min-width: 620px) { :where(.tlb-contact-form) .tlb__head:has(> .tlb__draw) { grid-template-columns: auto minmax(0, 1fr); align-items: end; } :where(.tlb-contact-form) .tlb__head > .tlb__draw { grid-row: 1 / span 2; align-self: center; margin-bottom: 0; } :where(.tlb-contact-form) .tlb__head:has(> .tlb__draw) > .tlb__text { align-self: start; } :where(.tlb-contact-form) .tlb__head:has(> .tlb__draw):not(:has(> .tlb__text)) > .tlb__title { align-self: center; } }
@media (hover: hover) and (pointer: fine) { :where(.tlb-contact-form) :is(li, article, a, details, .tlb__drawn):hover > .tlb__draw, :where(.tlb-contact-form) :is(li, article, a):hover > * > .tlb__draw { transform: translateY(-4px) rotate(-3deg) scale(1.04); } }
@media (prefers-reduced-motion: reduce) { :where(.tlb-contact-form) .tlb__draw { transform: none !important; } :where(.tlb-contact-form) .tlb__draw * { animation: none !important; } }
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
/* How to reach you on a wall, the form on a card beside it. */
.tlb-contact-form__grid > div, .tlb-contact-form__grid > form { padding: clamp(24px, 3.4cqi, 48px); border-radius: var(--b-round); } .tlb-contact-form__grid { display: grid; gap: clamp(8px, 1.2cqi, 16px); } .tlb-contact-form__side { display: flex; flex-direction: column; background: var(--_paint); color: var(--_onwall); } .tlb-contact-form__side .tlb__title { font-size: calc(clamp(44px, 7cqi, 80px) * var(--b-scale, 1)); line-height: 0.96; letter-spacing: -0.04em; } .tlb .tlb-contact-form__side .tlb__text { color: inherit; }
.tlb-contact-form__side .tlb__draw { --draw: clamp(112px, 16cqi, 208px); margin-bottom: 20px; }
.tlb-contact-form__ways { display: grid; gap: 4px; margin-top: 32px; font-size: 18px; } .tlb-contact-form__ways li { overflow-wrap: anywhere; } .tlb-contact-form__ways li:first-child { font-size: clamp(26px, 3cqi, 34px); font-weight: 600; letter-spacing: -0.035em; } .tlb-contact-form__ways a { display: inline-flex; align-items: center; min-height: 44px; color: inherit; text-decoration: none; background: linear-gradient(currentColor, currentColor) 0 86% / 0 1.500px no-repeat; transition: background-size var(--b-tone) var(--b-soft); } .tlb .tlb-contact-form__ways a:focus-visible { outline-color: currentColor; } .tlb-contact-form__ways li:not(:first-child) a { background-size: 100% 1px; background-position: 0 80%; } @media (hover: hover) and (pointer: fine) { .tlb-contact-form__ways a:hover { background-size: 100% 1.500px; } }
.tlb-contact-form__form { display: grid; gap: 20px; background: var(--b-pane, var(--b-card)); box-shadow: var(--b-rim, 0 0 #0000), 0 0 0 1px color-mix(in srgb, var(--b-fg) 7%, transparent), 0 1px 2px rgba(10, 20, 28, 0.05), 0 16px 40px -20px rgba(10, 20, 28, 0.24); -webkit-backdrop-filter: var(--b-lens, none); backdrop-filter: var(--b-lens, none); } .tlb .tlb-contact-form__send { width: 100%; min-height: 60px; margin-top: 4px; font-size: 18px; } .tlb-contact-form__form[data-state="busy"] .tlb-contact-form__send span { animation: tlb-contact-form-busy 1000ms ease-in-out infinite alternate; } @keyframes tlb-contact-form-busy { to { opacity: 0.35; } }
.tlb-contact-form__form [role="status"] { font-size: 18px; } .tlb-contact-form__form [role="status"]:empty { display: none; }
@container (min-width: 800px) { .tlb-contact-form__grid { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); } .tlb-contact-form__ways { margin-top: auto; padding-top: 40px; } }
.tlb-contact-form__side > * { --b-card: var(--b-firm); --b-pane: var(--b-firm-pane); --b-under: var(--b-firm-under); --b-thick: var(--b-firm-pane); }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-contact-form:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-contact-form:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-contact-form:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
.tlb-contact-form:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) :where(.tlb-contact-form) .tlb__draw {  transform: none !important; }.tlb-contact-form:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) :where(.tlb-contact-form) .tlb__draw * {  animation: none !important; }
`;

/** Only web, mail and phone addresses, or a place on the same site. */
const safe = (v: string) => (/^(https?:|mailto:|tel:|sms:|data:image\/|[/#?.])/i.test(v.trim()) || !/^[a-z][a-z0-9+.-]*:/i.test(v.trim()) ? v.trim() : "#");

/** The drawings. Name one, or hand over an SVG of your own as text. They take the colours of the page. */
const drawings = {
  "letter": "<svg viewBox=\"0 0 160 160\"><defs><radialGradient id=\"~g\"><stop offset=\"0\" stop-opacity=\".34\"/><stop offset=\".55\" stop-opacity=\".12\"/><stop offset=\"1\" stop-opacity=\"0\"/></radialGradient><linearGradient id=\"~a\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"a1\"/><stop class=\"a2\" offset=\".48\"/><stop class=\"a3\" offset=\"1\"/></linearGradient><linearGradient id=\"~p\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"p1\"/><stop class=\"p2\" offset=\".48\"/><stop class=\"p3\" offset=\"1\"/></linearGradient><linearGradient id=\"~k\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"k1\"/><stop class=\"k2\" offset=\".48\"/><stop class=\"k3\" offset=\"1\"/></linearGradient><linearGradient id=\"~b\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"b1\"/><stop class=\"b2\" offset=\".48\"/><stop class=\"b3\" offset=\"1\"/></linearGradient></defs><ellipse cx=\"80\" cy=\"146\" rx=\"67.2\" ry=\"8\" fill=\"url(#~g)\"/><path d=\"M19 66 74 25a10 10 0 0 1 12 0l55 41v62a14 14 0 0 1-14 14H33a14 14 0 0 1-14-14Z\" fill=\"url(#~a)\"/><path d=\"M19 66 74 25a10 10 0 0 1 12 0l55 41v10H19Z\" fill=\"#000\" fill-opacity=\".24\"/><g class=\"d-out\" style=\"\"><g class=\"d-over\"><rect x=\"35\" y=\"20\" width=\"90\" height=\"100\" rx=\"10\" fill=\"url(#~p)\"/></g><rect x=\"47\" y=\"33\" width=\"34\" height=\"8.5\" rx=\"4.25\" fill=\"url(#~k)\"/><path d=\"M49 54h62M49 68h62\" fill=\"none\" stroke=\"var(--d-k)\" stroke-opacity=\".18\" stroke-width=\"4.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"108\" cy=\"37\" r=\"7.5\" fill=\"url(#~b)\"/></g><g class=\"d-over\"><path d=\"M19 67 71 106a15 15 0 0 0 18 0l52-39v61a14 14 0 0 1-14 14H33a14 14 0 0 1-14-14Z\" fill=\"url(#~a)\"/></g><path d=\"M23.500 138.500 70 100a15 15 0 0 1 20 0l46.500 38.500a14 14 0 0 1-9.500 3.500H33a14 14 0 0 1-9.500-3.500Z\" fill=\"#fff\" fill-opacity=\".2\"/></svg>",
  "asked": "<svg viewBox=\"0 0 160 160\"><defs><radialGradient id=\"~g\"><stop offset=\"0\" stop-opacity=\".34\"/><stop offset=\".55\" stop-opacity=\".12\"/><stop offset=\"1\" stop-opacity=\"0\"/></radialGradient><linearGradient id=\"~p\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"p1\"/><stop class=\"p2\" offset=\".48\"/><stop class=\"p3\" offset=\"1\"/></linearGradient><linearGradient id=\"~k\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"k1\"/><stop class=\"k2\" offset=\".48\"/><stop class=\"k3\" offset=\"1\"/></linearGradient><linearGradient id=\"~a\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"a1\"/><stop class=\"a2\" offset=\".48\"/><stop class=\"a3\" offset=\"1\"/></linearGradient></defs><ellipse cx=\"80\" cy=\"148\" rx=\"62.7\" ry=\"8\" fill=\"url(#~g)\"/><g class=\"d-rise\" style=\"\"><g class=\"d-over\"><path d=\"M24 14h78a16 16 0 0 1 16 16v38a16 16 0 0 1-16 16H48L31.4 97.9a2.600 2.600 0 0 1-4.400-1.900V84h-3a16 16 0 0 1-16-16v-38a16 16 0 0 1 16-16Z\" fill=\"url(#~p)\"/></g><path d=\"M53.500 39.500a10 10 0 1 1 14.300 9.200c-3 1.500-4.300 3.200-4.300 6\" fill=\"none\" stroke=\"var(--d-k)\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"63.5\" cy=\"66.5\" r=\"4.3\" fill=\"url(#~k)\"/></g><g class=\"d-rise\" style=\"--wait: .28s\"><g class=\"d-over\"><path d=\"M64 74h72a16 16 0 0 1 16 16v28a16 16 0 0 1-16 16h-3v12a2.600 2.600 0 0 1-4.400 1.900L114 134H64a16 16 0 0 1-16-16v-28a16 16 0 0 1 16-16Z\" fill=\"url(#~a)\"/></g><path d=\"m87 104.500 9.500 9.800 19.500-20.800\" fill=\"none\" stroke=\"var(--d-p)\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"d-pen\" style=\"--wait: .6s\" pathLength=\"1\"/></g></svg>",
  "notes": "<svg viewBox=\"0 0 160 160\"><defs><radialGradient id=\"~g\"><stop offset=\"0\" stop-opacity=\".34\"/><stop offset=\".55\" stop-opacity=\".12\"/><stop offset=\"1\" stop-opacity=\"0\"/></radialGradient><linearGradient id=\"~a\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"a1\"/><stop class=\"a2\" offset=\".48\"/><stop class=\"a3\" offset=\"1\"/></linearGradient><linearGradient id=\"~p\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"p1\"/><stop class=\"p2\" offset=\".48\"/><stop class=\"p3\" offset=\"1\"/></linearGradient><linearGradient id=\"~b\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"b1\"/><stop class=\"b2\" offset=\".48\"/><stop class=\"b3\" offset=\"1\"/></linearGradient><linearGradient id=\"~k\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"k1\"/><stop class=\"k2\" offset=\".48\"/><stop class=\"k3\" offset=\"1\"/></linearGradient></defs><ellipse cx=\"78\" cy=\"148\" rx=\"62.7\" ry=\"8\" fill=\"url(#~g)\"/><g transform=\"rotate(-5 76 82)\"><g class=\"d-over\"><rect x=\"29\" y=\"24\" width=\"92\" height=\"118\" rx=\"12\" fill=\"url(#~a)\"/></g><rect x=\"33\" y=\"18\" width=\"88\" height=\"117\" rx=\"11\" fill=\"url(#~p)\"/><path d=\"M44 18h10v117H44a11 11 0 0 1-11-11V29a11 11 0 0 1 11-11Z\" fill=\"url(#~b)\"/><path d=\"M27.500 34h11\" fill=\"none\" stroke=\"var(--d-k)\" stroke-width=\"4.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M27.500 52h11\" fill=\"none\" stroke=\"var(--d-k)\" stroke-width=\"4.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M27.500 70h11\" fill=\"none\" stroke=\"var(--d-k)\" stroke-width=\"4.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M27.500 88h11\" fill=\"none\" stroke=\"var(--d-k)\" stroke-width=\"4.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M27.500 106h11\" fill=\"none\" stroke=\"var(--d-k)\" stroke-width=\"4.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M27.500 121h11\" fill=\"none\" stroke=\"var(--d-k)\" stroke-width=\"4.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"65\" y=\"34\" width=\"36\" height=\"9\" rx=\"4.5\" fill=\"url(#~k)\"/><path d=\"M67 60h40M67 76h32M67 92h40\" fill=\"none\" stroke=\"var(--d-k)\" stroke-opacity=\".13\" stroke-width=\"4.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M67 60h40\" fill=\"none\" stroke=\"var(--d-a)\" stroke-width=\"4.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"d-pen\" pathLength=\"1\"/><path d=\"M67 76h32\" fill=\"none\" stroke=\"var(--d-a)\" stroke-width=\"4.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"d-pen\" style=\"--wait: .3s\" pathLength=\"1\"/></g><g class=\"d-write\" style=\"\"><g transform=\"rotate(38 108 103)\"><g class=\"d-over\"><path d=\"M101 87h14l-7 16Z\" fill=\"url(#~p)\"/><path d=\"M105.3 96.8h5.400L108 103Z\" fill=\"var(--d-k)\"/><rect x=\"101\" y=\"41\" width=\"14\" height=\"47\" fill=\"url(#~a)\"/><rect x=\"101\" y=\"41\" width=\"4.7\" height=\"47\" fill=\"#fff\" fill-opacity=\".34\"/><rect x=\"110.7\" y=\"41\" width=\"4.3\" height=\"47\" fill=\"#000\" fill-opacity=\".16\"/><rect x=\"101\" y=\"33\" width=\"14\" height=\"9\" fill=\"url(#~p)\"/><rect x=\"101\" y=\"35.5\" width=\"14\" height=\"1.6\" fill=\"var(--d-k)\" fill-opacity=\".3\"/><rect x=\"101\" y=\"38.7\" width=\"14\" height=\"1.6\" fill=\"var(--d-k)\" fill-opacity=\".3\"/><path d=\"M101 33v-3a7 7 0 0 1 14 0v3Z\" fill=\"url(#~b)\"/></g></g></g></svg>",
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
    // A long word in large letters is made to fit its column. Without this it runs out of it, in a look with wide letters or a word of your own.
    const fitWords = (el: any) => {
      if (!el) return;
      const size = () => { el.style.fontSize = ""; const wide = el.scrollWidth, room = el.clientWidth; if (room && wide > room + 1) el.style.fontSize = Math.floor((parseFloat(getComputedStyle(el).fontSize) * room) / wide) + "px"; };
      size(); document.fonts?.ready.then(size);
      const eye = new ResizeObserver(size); eye.observe(el.parentElement); signal.addEventListener("abort", () => eye.disconnect());
    };
    fitWords(root.querySelector(".tlb__title"));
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
    const form = root.querySelector("form");
    const say = root.querySelector("[data-say]");
    const go = form.querySelector("[type=submit]");
    const parts = () => [...form.children, ...form.querySelectorAll(".tlb__error[id]")];
    const wrong = (x: any) => { const bad = !x.value.trim() || (x.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x.value.trim())); x.setAttribute("aria-invalid", String(bad)); x.nextElementSibling.hidden = !bad; return bad; };
    const all = [...form.querySelectorAll("[required]")];
    // Mistakes show after a try, and go as soon as they are fixed.
    all.forEach((x: any) => x.addEventListener("input", () => { if (x.getAttribute("aria-invalid") === "true") flow(form, () => wrong(x), parts); }, { signal }));
    form.addEventListener("submit", async (e: any) => {
      e.preventDefault();
      if (form.dataset.state) return;
      let bad: any[] = [];
      flow(form, () => { bad = all.filter(wrong); }, parts);
      if (bad.length) return (bad[0] as any).focus();
      form.dataset.state = "busy";
      if (say.textContent) flow(form, () => { say.textContent = ""; });
      const label = go.querySelector("span");
      const words = label.textContent;
      try {
        const how: any = await deliver(form.dataset.to, "Message from " + form.elements.name.value, [["Name", form.elements.name.value], ["Email", form.elements.email.value], ["Message", form.elements.message.value]]);
        form.dataset.state = "sent";
        swap(label, () => { label.textContent = how === "sent" ? "Sent" : "Ready"; });
        flow(form, () => { say.className = ""; say.textContent = handedOver[how] ?? form.dataset.sent; });
        if (how === "sent") form.reset();
        setTimeout(() => { delete form.dataset.state; swap(label, () => { label.textContent = words; }); }, 4000);
      } catch {
        delete form.dataset.state;
        flow(form, () => { say.className = "tlb__error"; say.textContent = "Something went wrong. Try again or call us."; });
      }
    }, { signal });
    // A drawing plays once, the first time it is seen.
    const draws = [...root.querySelectorAll("[data-drawing]")] as any[];
    if (draws.length && "IntersectionObserver" in window && !rests()) {
      const sees = new IntersectionObserver((seen) => seen.forEach((e: any) => { if (e.isIntersecting) { sees.unobserve(e.target); e.target.dataset.drawing = "go"; } }), { threshold: 0.6 });
      draws.forEach((x) => { x.dataset.drawing = "wait"; sees.observe(x); });
      signal.addEventListener("abort", () => sees.disconnect());
    }
}

export type ContactFormProps = Omit<ComponentProps<"section">, "children" | "heading" | "text" | "phone" | "phoneLink" | "email" | "emailLink" | "place" | "draw1" | "button" | "to" | "sent"> & {
  /** Heading. */
  heading?: string;
  /** Subheading. */
  text?: string;
  /** Phone. Leave empty to hide it. */
  phone?: string;
  /** Phone link. */
  phoneLink?: string;
  /** Email. Leave empty to hide it. */
  email?: string;
  /** Email link. */
  emailLink?: string;
  /** Address. Leave empty to hide it. */
  place?: string;
  /** Drawing. Leave empty to hide it. */
  draw1?: DrawingName | (string & {});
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

export function ContactForm({
  heading = "Contact us",
  text = "Send us a message and we’ll reply the same day.",
  phone = "0400 000 000",
  phoneLink = "tel:+61400000000",
  email = "hello@example.com",
  emailLink = "mailto:hello@example.com",
  place = "12 Mill Street, Norwood",
  draw1 = "",
  button = "Send message",
  to = "hello@example.com",
  sent = "Thanks! We’ll reply today.",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: ContactFormProps) {
  const ref = useRef<HTMLElement>(null);
  const uid = useId();
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [heading, text, phone, phoneLink, email, emailLink, place, draw1, button, to, sent]);
  return (
    <section {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-contact-form", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties}>
      <style href="tlb-contact-form-7d13014a" precedence="tlb">
        {css}
      </style>
      <div className="tlb__in tlb-contact-form__grid">
        <div className="tlb-contact-form__side">
          {draw1 ? (
            <span className="tlb__draw" data-drawing="" aria-hidden="true" dangerouslySetInnerHTML={{ __html: drawn(draw1, uid + "draw1") }} />
          ) : null}
          <h2 className="tlb__title">{heading}</h2>
          {text ? (
            <p className="tlb__text">{text}</p>
          ) : null}
          <ul className="tlb-contact-form__ways">
            {phone ? (
              <li>
                <a href={safe(phoneLink)}>{phone}</a>
              </li>
            ) : null}
            {email ? (
              <li>
                <a href={safe(emailLink)}>{email}</a>
              </li>
            ) : null}
            {place ? (
              <li>{place}</li>
            ) : null}
          </ul>
        </div>
        <form className="tlb-contact-form__form" data-to={to} data-sent={sent} noValidate>
          <label className="tlb__field">
            <span className="tlb__label">Your name</span>
            <input className="tlb__input" name="name" autoComplete="name" required aria-describedby={`${uid}-e1`} />
            <span className="tlb__error" id={`${uid}-e1`} hidden>Enter your name.</span>
          </label>
          <label className="tlb__field">
            <span className="tlb__label">Email</span>
            <input className="tlb__input" name="email" type="email" autoComplete="email" required aria-describedby={`${uid}-e2`} />
            <span className="tlb__error" id={`${uid}-e2`} hidden>Enter a valid email address.</span>
          </label>
          <label className="tlb__field">
            <span className="tlb__label">Message</span>
            <textarea className="tlb__input" name="message" rows={2} required aria-describedby={`${uid}-e3`}></textarea>
            <span className="tlb__error" id={`${uid}-e3`} hidden>Enter your message.</span>
          </label>
          <button className="tlb__btn tlb-contact-form__send" type="submit">
            <span>{button}</span>
          </button>
          <p data-say="" role="status"></p>
        </form>
      </div>
    </section>
  );
}
