// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-news-bar { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-news-bar[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-news-bar[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-news-bar { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-news-bar { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-news-bar[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-news-bar[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-news-bar { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-news-bar[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-news-bar[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-news-bar { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-news-bar { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-news-bar[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-news-bar[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-news-bar, .tlb-news-bar *, .tlb-news-bar *::before, .tlb-news-bar *::after { box-sizing: border-box; }
.tlb-news-bar :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-news-bar :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-news-bar :where(label) { display: inline; } .tlb-news-bar :where(table) { box-shadow: none; }
.tlb-news-bar :where(ul, ol) { list-style: none; }
.tlb-news-bar :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-news-bar :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-news-bar :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-news-bar :where(img, svg, video) { display: block; max-width: 100%; } .tlb-news-bar :where(img, video) { height: auto; }
.tlb-news-bar [hidden] { display: none !important; }
:where(.tlb-news-bar) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-news-bar) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-news-bar) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-news-bar) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-news-bar ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-news-bar .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-news-bar .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-news-bar .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-news-bar .tlb__btn:active { transform: scale(var(--_press)); } .tlb-news-bar .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-news-bar .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-news-bar .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-news-bar :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-news-bar :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-news-bar :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-news-bar :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-news-bar :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-news-bar :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-news-bar) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-news-bar) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-news-bar) .tlb__in { --_side: 14px; } .tlb-news-bar .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-news-bar, .tlb-news-bar *, .tlb-news-bar *::before, .tlb-news-bar *::after, .tlb-news-bar *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-news-bar.tlb-news-bar { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-news-bar :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-news-bar .tlb__btn { border: 1px solid ButtonText; } }
.tlb-news-bar { --_paper: var(--b-paper, url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1600 900' preserveAspectRatio='xMaxYMin slice' fill='none' stroke='%23000' stroke-opacity='.065'%3E%3Cdefs%3E%3Cpath id='p4' d='M2032 373C1920 632 1727 956 1491 975S1046 702 852 471 437 20 521-182 968-513 1274-540 1899-500 2050-317 2144 115 2032 373'/%3E%3C/defs%3E%3Cuse href='%23p4' fill='%23fff' fill-opacity='0.05' stroke='none'/%3E%3CclipPath id='c4'%3E%3Cuse href='%23p4'/%3E%3C/clipPath%3E%3Cg clip-path='url(%23c4)'%3E%3Cuse href='%23p4' stroke-width='48'/%3E%3Cuse href='%23p4' stroke-width='28'/%3E%3Cuse href='%23p4' stroke-width='12'/%3E%3C/g%3E%3Cdefs%3E%3Cpath id='p3' d='M1894 323C1804 529 1658 786 1466 805S1083 599 934 417 648 59 719-109 1051-402 1290-426 1795-379 1916-229 1984 116 1894 323'/%3E%3C/defs%3E%3Cuse href='%23p3' fill='%23fff' fill-opacity='0.04' stroke='none'/%3E%3CclipPath id='c3'%3E%3Cuse href='%23p3'/%3E%3C/clipPath%3E%3Cg clip-path='url(%23c3)'%3E%3Cuse href='%23p3' stroke-width='48'/%3E%3Cuse href='%23p3' stroke-width='28'/%3E%3Cuse href='%23p3' stroke-width='12'/%3E%3C/g%3E%3Cdefs%3E%3Cpath id='p2' d='M1767 276C1700 429 1591 609 1441 626S1125 495 1018 361 848 93 906-40 1133-284 1308-304 1688-255 1779-139 1835 123 1767 276'/%3E%3C/defs%3E%3Cuse href='%23p2' fill='%23000' fill-opacity='0.36' stroke='none'/%3E%3CclipPath id='c2'%3E%3Cuse href='%23p2'/%3E%3C/clipPath%3E%3Cg clip-path='url(%23c2)'%3E%3Cuse href='%23p2' stroke-width='48'/%3E%3Cuse href='%23p2' stroke-width='28'/%3E%3Cuse href='%23p2' stroke-width='12'/%3E%3C/g%3E%3Cdefs%3E%3Cpath id='p1' d='M1644 231C1599 331 1522 436 1416 450S1181 384 1114 299 1034 116 1076 22 1213-157 1327-172 1580-130 1643-50 1690 131 1644 231'/%3E%3C/defs%3E%3Cuse href='%23p1' fill='%23892413' stroke='none'/%3E%3CclipPath id='c1'%3E%3Cuse href='%23p1'/%3E%3C/clipPath%3E%3Cg clip-path='url(%23c1)'%3E%3Cuse href='%23p1' stroke-width='48'/%3E%3Cuse href='%23p1' stroke-width='28'/%3E%3Cuse href='%23p1' stroke-width='12'/%3E%3C/g%3E%3Cdefs%3E%3Cpath id='p0' d='M1517 184C1494 234 1450 278 1392 286S1260 266 1227 224 1203 128 1227 77 1291-22 1347-30 1476-5 1510 38 1540 134 1517 184'/%3E%3C/defs%3E%3Cuse href='%23p0' fill='%239f3b0c' stroke='none'/%3E%3CclipPath id='c0'%3E%3Cuse href='%23p0'/%3E%3C/clipPath%3E%3Cg clip-path='url(%23c0)'%3E%3Cuse href='%23p0' stroke-width='48'/%3E%3Cuse href='%23p0' stroke-width='28'/%3E%3Cuse href='%23p0' stroke-width='12'/%3E%3C/g%3E%3C/svg%3E") 100% 0/cover no-repeat); --_paint: var(--_paper), var(--b-mix, linear-gradient(transparent, transparent)) var(--_wall); }
@supports (color: oklch(from red l c h)) { .tlb-news-bar { --_m1: oklch(from var(--_wall) calc(l + (0.09 + 0.08 * clamp(0, (0.03 - c) * 999, 1) * clamp(0, (0.7 - l) * 999, 1)) * clamp(0, (0.95 - l) * 999, 1)) calc(c + (0.035 + 0.07 * clamp(0, (0.03 - c) * 999, 1) * clamp(0, (0.7 - l) * 999, 1)) * clamp(0, (0.95 - l) * 999, 1)) calc((1 - clamp(0, (0.03 - c) * 999, 1)) * (h + 20 * clamp(-1, (h - 60) * 999, 1) * clamp(-1, (h - 120) * 999, 1) * clamp(-1, (h - 215) * 999, 1) * clamp(-1, (h - 290) * 999, 1)) + clamp(0, (0.03 - c) * 999, 1) * 42)); --_m2: oklch(from var(--_wall) calc(l + (0.02 - 0.075 * clamp(0, (0.7 - l) * 999, 1) + 0.17 * clamp(0, (0.03 - c) * 999, 1) * clamp(0, (0.7 - l) * 999, 1)) * clamp(0, (0.95 - l) * 999, 1)) calc(c + (0.012 + 0.008 * clamp(0, (0.7 - l) * 999, 1) + 0.03 * clamp(0, (0.03 - c) * 999, 1) * clamp(0, (0.7 - l) * 999, 1)) * clamp(0, (0.95 - l) * 999, 1)) calc((1 - clamp(0, (0.03 - c) * 999, 1)) * (h - 24 * clamp(-1, (h - 120) * 999, 1) * clamp(-1, (h - 215) * 999, 1)) + clamp(0, (0.03 - c) * 999, 1) * 205)); --_paint: var(--_paper), var(--b-mix, radial-gradient(80% 110% at 100% 0%, var(--_m1), color-mix(in srgb, var(--_m1) 72%, transparent) 26%, color-mix(in srgb, var(--_m1) 38%, transparent) 46%, color-mix(in srgb, var(--_m1) 13%, transparent) 64%, transparent 84%), radial-gradient(74% 100% at 0% 104%, var(--_m2), color-mix(in srgb, var(--_m2) 72%, transparent) 26%, color-mix(in srgb, var(--_m2) 38%, transparent) 46%, color-mix(in srgb, var(--_m2) 13%, transparent) 64%, transparent 84%)) var(--_wall); } }
.tlb.tlb-news-bar { padding: 0; background: none; } .tlb-news-bar__bar { display: grid; grid-template-columns: 44px minmax(0, 1fr) 44px; align-items: center; min-height: 48px; padding: 0 6px; background: var(--_paint); color: var(--_onwall); }
.tlb-news-bar__view { position: relative; display: grid; height: 48px; overflow: clip; } .tlb-news-bar__view li { grid-area: 1 / 1; display: grid; place-items: center; font-size: 16px; line-height: 1.25; text-align: center; opacity: 0; visibility: hidden; --_fade: var(--_leave); transform: translateY(calc(60% * var(--b-far, 1))); filter: blur(2px); transition: opacity 520ms ease, filter 520ms ease, transform var(--b-open) var(--b-soft), visibility 0s 820ms; } .tlb-news-bar__view li[data-on] { opacity: 1; visibility: visible; transform: none; filter: none; transition: opacity 720ms ease 200ms, filter 720ms ease 200ms, transform calc(1000ms * var(--b-pace, 1)) var(--b-soft), visibility 0s; } .tlb-news-bar__view li[data-off] { transform: translateY(calc(-60% * var(--b-far, 1))); }
.tlb-news-bar__view a { display: inline-flex; align-items: center; min-height: 44px; color: inherit; text-decoration-thickness: 1px; text-underline-offset: 4px; }
.tlb-news-bar__bar > button { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 99px; color: inherit; opacity: 0.8; } .tlb-news-bar__bar > button:focus-visible { outline-color: currentColor; outline-offset: -4px; } .tlb-news-bar [data-stop] svg { grid-area: 1 / 1; transition: opacity var(--b-shut) ease; } .tlb-news-bar [data-stop] svg + svg, .tlb-news-bar[data-still] [data-stop] svg { opacity: 0; } .tlb-news-bar[data-still] [data-stop] svg + svg { opacity: 1; }
.tlb-news-bar__bar > * { --b-card: var(--b-firm); --b-pane: var(--b-firm-pane); --b-under: var(--b-firm-under); --b-thick: var(--b-firm-pane); }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-news-bar:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-news-bar:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-news-bar:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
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
    // Whether to leave out what goes round by itself.
    const rests = () => level() === "minimal";
    const slow = (ms: number) => ms * (parseFloat(getComputedStyle(root).getPropertyValue("--b-pace")) || 1) * (level() === "minimal" ? 0.7 : level() === "advanced" ? 1.25 : 1);
    // An iPhone shows that something is pressed only where somebody listens for touches.
    root.addEventListener("touchstart", () => {}, { passive: true, signal });

    const list = [...root.querySelectorAll("li")] as any[];
    const stop = root.querySelector("[data-stop]");
    const key = "news:" + list.map((x) => x.textContent.trim()).join("|").slice(0, 80);
    const demo = (window as any).tlbDemo;
    try { if (!demo && localStorage.getItem(key)) { root.hidden = true; return; } } catch { /* It shows again when storage is off. */ }
    let at = 0;
    let held = false;
    const turn = () => {
      if (held || list.length < 2 || root.hasAttribute("data-still")) return;
      const now = list[at]!;
      at = (at + 1) % list.length;
      list.forEach((x) => { if (x !== now) x.removeAttribute("data-off"); });
      void list[at]!.offsetHeight;
      now.setAttribute("data-off", ""); now.removeAttribute("data-on");
      list[at]!.setAttribute("data-on", "");
    };
    // One that was waiting above goes back below without being seen.
    root.addEventListener("transitionend", (e: any) => { if (e.propertyName === "visibility" && !e.target.hasAttribute("data-on")) e.target.removeAttribute("data-off"); }, { signal });
    if (rests()) root.setAttribute("data-still", "");
    stop.hidden = list.length < 2;
    const timer = setInterval(turn, Math.max(2, Number(root.dataset.seconds) || 4) * 1000);
    signal.addEventListener("abort", () => clearInterval(timer));
    stop.addEventListener("click", () => { const on = root.toggleAttribute("data-still"); stop.setAttribute("aria-pressed", String(on)); stop.setAttribute("aria-label", on ? "Play messages" : "Pause messages"); if (!on) turn(); }, { signal });
    ["pointerenter", "focusin"].forEach((n) => root.addEventListener(n, () => { held = true; }, { signal }));
    ["pointerleave", "focusout"].forEach((n) => root.addEventListener(n, () => { held = false; }, { signal }));
    root.querySelector("[data-close]").addEventListener("click", () => {
      try { if (!demo) localStorage.setItem(key, "1"); } catch { /* Fine for this visit. */ }
      const tall = root.offsetHeight;
      root.animate([{ height: tall + "px", opacity: 1, overflow: "clip" }, { height: "0px", opacity: 0, overflow: "clip" }], { duration: slow(320), easing: "ease-in-out", fill: "forwards" }).finished.then((a: Animation) => { root.hidden = true; a.cancel(); }, () => {});
    }, { signal });
}

export type NewsBarProps = Omit<ComponentProps<"section">, "children" | "say1" | "link1" | "say2" | "link2" | "say3" | "link3" | "say4" | "link4" | "seconds"> & {
  /** Message 1. */
  say1?: string;
  /** Link for message 1. Leave empty to hide it. */
  link1?: string;
  /** Message 2. Leave empty to hide it. */
  say2?: string;
  /** Link for message 2. Leave empty to hide it. */
  link2?: string;
  /** Message 3. Leave empty to hide it. */
  say3?: string;
  /** Link for message 3. Leave empty to hide it. */
  link3?: string;
  /** Message 4. Leave empty to hide it. */
  say4?: string;
  /** Link for message 4. Leave empty to hide it. */
  link4?: string;
  /** Seconds per message. */
  seconds?: number | string;
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function NewsBar({
  say1 = "Free shipping over $75",
  link1 = "#shipping",
  say2 = "New here? 15% off your first order",
  link2 = "#offer",
  say3 = "Open late on Thursdays",
  link3 = "",
  say4 = "",
  link4 = "",
  seconds = "4",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: NewsBarProps) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [say1, link1, say2, link2, say3, link3, say4, link4, seconds]);
  return (
    <section {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-news-bar", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties} data-seconds={seconds} aria-label="News">
      <style href="tlb-news-bar-e3787646" precedence="tlb">
        {css}
      </style>
      <div className="tlb-news-bar__bar">
        <button type="button" data-stop="" aria-label="Pause messages" aria-pressed="false">
          <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
            <path d="M5.500 3.500v9M10.500 3.500v9" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" />
          </svg>
          <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
            <path d="M5 3.200v9.600L12.800 8Z" fill="currentColor" />
          </svg>
        </button>
        <ul className="tlb-news-bar__view">
          {say1 ? (
            <li data-on="">
              {link1 ? (
                <a href={safe(link1)}>{say1}</a>
              ) : null}
              {!link1 ? (
                <span>{say1}</span>
              ) : null}
            </li>
          ) : null}
          {say2 ? (
            <li>
              {link2 ? (
                <a href={safe(link2)}>{say2}</a>
              ) : null}
              {!link2 ? (
                <span>{say2}</span>
              ) : null}
            </li>
          ) : null}
          {say3 ? (
            <li>
              {link3 ? (
                <a href={safe(link3)}>{say3}</a>
              ) : null}
              {!link3 ? (
                <span>{say3}</span>
              ) : null}
            </li>
          ) : null}
          {say4 ? (
            <li>
              {link4 ? (
                <a href={safe(link4)}>{say4}</a>
              ) : null}
              {!link4 ? (
                <span>{say4}</span>
              ) : null}
            </li>
          ) : null}
        </ul>
        <button type="button" data-close="" aria-label="Close">
          <svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true">
            <path d="m6.500 6.500 11 11M17.500 6.500l-11 11" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </section>
  );
}
