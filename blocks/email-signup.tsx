// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useId, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-email-signup { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-email-signup[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-email-signup[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-email-signup { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-email-signup { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-email-signup[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-email-signup[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-email-signup { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-email-signup[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-email-signup[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-email-signup { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-email-signup { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-email-signup[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-email-signup[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-email-signup, .tlb-email-signup *, .tlb-email-signup *::before, .tlb-email-signup *::after { box-sizing: border-box; }
.tlb-email-signup :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-email-signup :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-email-signup :where(label) { display: inline; } .tlb-email-signup :where(table) { box-shadow: none; }
.tlb-email-signup :where(ul, ol) { list-style: none; }
.tlb-email-signup :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-email-signup :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-email-signup :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-email-signup :where(img, svg, video) { display: block; max-width: 100%; } .tlb-email-signup :where(img, video) { height: auto; }
.tlb-email-signup [hidden] { display: none !important; }
:where(.tlb-email-signup) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-email-signup) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-email-signup) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-email-signup) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-email-signup ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-email-signup .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-email-signup .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-email-signup .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-email-signup .tlb__btn:active { transform: scale(var(--_press)); } .tlb-email-signup .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-email-signup .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-email-signup .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-email-signup :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-email-signup :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-email-signup :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-email-signup :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-email-signup :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-email-signup :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-email-signup) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-email-signup) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-email-signup) .tlb__in { --_side: 14px; } .tlb-email-signup .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-email-signup, .tlb-email-signup *, .tlb-email-signup *::before, .tlb-email-signup *::after, .tlb-email-signup *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-email-signup.tlb-email-signup { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-email-signup :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-email-signup .tlb__btn { border: 1px solid ButtonText; } }
.tlb-email-signup { --_paper: var(--b-paper, url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1600 900' preserveAspectRatio='xMaxYMin slice' fill='none' stroke='%23000' stroke-opacity='.065'%3E%3Cdefs%3E%3Cpath id='p4' d='M2032 373C1920 632 1727 956 1491 975S1046 702 852 471 437 20 521-182 968-513 1274-540 1899-500 2050-317 2144 115 2032 373'/%3E%3C/defs%3E%3Cuse href='%23p4' fill='%23fff' fill-opacity='0.05' stroke='none'/%3E%3CclipPath id='c4'%3E%3Cuse href='%23p4'/%3E%3C/clipPath%3E%3Cg clip-path='url(%23c4)'%3E%3Cuse href='%23p4' stroke-width='48'/%3E%3Cuse href='%23p4' stroke-width='28'/%3E%3Cuse href='%23p4' stroke-width='12'/%3E%3C/g%3E%3Cdefs%3E%3Cpath id='p3' d='M1894 323C1804 529 1658 786 1466 805S1083 599 934 417 648 59 719-109 1051-402 1290-426 1795-379 1916-229 1984 116 1894 323'/%3E%3C/defs%3E%3Cuse href='%23p3' fill='%23fff' fill-opacity='0.04' stroke='none'/%3E%3CclipPath id='c3'%3E%3Cuse href='%23p3'/%3E%3C/clipPath%3E%3Cg clip-path='url(%23c3)'%3E%3Cuse href='%23p3' stroke-width='48'/%3E%3Cuse href='%23p3' stroke-width='28'/%3E%3Cuse href='%23p3' stroke-width='12'/%3E%3C/g%3E%3Cdefs%3E%3Cpath id='p2' d='M1767 276C1700 429 1591 609 1441 626S1125 495 1018 361 848 93 906-40 1133-284 1308-304 1688-255 1779-139 1835 123 1767 276'/%3E%3C/defs%3E%3Cuse href='%23p2' fill='%23000' fill-opacity='0.36' stroke='none'/%3E%3CclipPath id='c2'%3E%3Cuse href='%23p2'/%3E%3C/clipPath%3E%3Cg clip-path='url(%23c2)'%3E%3Cuse href='%23p2' stroke-width='48'/%3E%3Cuse href='%23p2' stroke-width='28'/%3E%3Cuse href='%23p2' stroke-width='12'/%3E%3C/g%3E%3Cdefs%3E%3Cpath id='p1' d='M1644 231C1599 331 1522 436 1416 450S1181 384 1114 299 1034 116 1076 22 1213-157 1327-172 1580-130 1643-50 1690 131 1644 231'/%3E%3C/defs%3E%3Cuse href='%23p1' fill='%23892413' stroke='none'/%3E%3CclipPath id='c1'%3E%3Cuse href='%23p1'/%3E%3C/clipPath%3E%3Cg clip-path='url(%23c1)'%3E%3Cuse href='%23p1' stroke-width='48'/%3E%3Cuse href='%23p1' stroke-width='28'/%3E%3Cuse href='%23p1' stroke-width='12'/%3E%3C/g%3E%3Cdefs%3E%3Cpath id='p0' d='M1517 184C1494 234 1450 278 1392 286S1260 266 1227 224 1203 128 1227 77 1291-22 1347-30 1476-5 1510 38 1540 134 1517 184'/%3E%3C/defs%3E%3Cuse href='%23p0' fill='%239f3b0c' stroke='none'/%3E%3CclipPath id='c0'%3E%3Cuse href='%23p0'/%3E%3C/clipPath%3E%3Cg clip-path='url(%23c0)'%3E%3Cuse href='%23p0' stroke-width='48'/%3E%3Cuse href='%23p0' stroke-width='28'/%3E%3Cuse href='%23p0' stroke-width='12'/%3E%3C/g%3E%3C/svg%3E") 100% 0/cover no-repeat); --_paint: var(--_paper), var(--b-mix, linear-gradient(transparent, transparent)) var(--_wall); }
@supports (color: oklch(from red l c h)) { .tlb-email-signup { --_m1: oklch(from var(--_wall) calc(l + (0.09 + 0.08 * clamp(0, (0.03 - c) * 999, 1) * clamp(0, (0.7 - l) * 999, 1)) * clamp(0, (0.95 - l) * 999, 1)) calc(c + (0.035 + 0.07 * clamp(0, (0.03 - c) * 999, 1) * clamp(0, (0.7 - l) * 999, 1)) * clamp(0, (0.95 - l) * 999, 1)) calc((1 - clamp(0, (0.03 - c) * 999, 1)) * (h + 20 * clamp(-1, (h - 60) * 999, 1) * clamp(-1, (h - 120) * 999, 1) * clamp(-1, (h - 215) * 999, 1) * clamp(-1, (h - 290) * 999, 1)) + clamp(0, (0.03 - c) * 999, 1) * 42)); --_m2: oklch(from var(--_wall) calc(l + (0.02 - 0.075 * clamp(0, (0.7 - l) * 999, 1) + 0.17 * clamp(0, (0.03 - c) * 999, 1) * clamp(0, (0.7 - l) * 999, 1)) * clamp(0, (0.95 - l) * 999, 1)) calc(c + (0.012 + 0.008 * clamp(0, (0.7 - l) * 999, 1) + 0.03 * clamp(0, (0.03 - c) * 999, 1) * clamp(0, (0.7 - l) * 999, 1)) * clamp(0, (0.95 - l) * 999, 1)) calc((1 - clamp(0, (0.03 - c) * 999, 1)) * (h - 24 * clamp(-1, (h - 120) * 999, 1) * clamp(-1, (h - 215) * 999, 1)) + clamp(0, (0.03 - c) * 999, 1) * 205)); --_paint: var(--_paper), var(--b-mix, radial-gradient(80% 110% at 100% 0%, var(--_m1), color-mix(in srgb, var(--_m1) 72%, transparent) 26%, color-mix(in srgb, var(--_m1) 38%, transparent) 46%, color-mix(in srgb, var(--_m1) 13%, transparent) 64%, transparent 84%), radial-gradient(74% 100% at 0% 104%, var(--_m2), color-mix(in srgb, var(--_m2) 72%, transparent) 26%, color-mix(in srgb, var(--_m2) 38%, transparent) 46%, color-mix(in srgb, var(--_m2) 13%, transparent) 64%, transparent 84%)) var(--_wall); } }
.tlb-email-signup__thing { position: relative; display: block; flex: none; width: clamp(260px, 38cqi, 440px); aspect-ratio: 1; background: center / contain no-repeat; isolation: isolate; } .tlb-email-signup__thing::after { content: ""; position: absolute; inset: 0; background: var(--_thing, var(--b-accent)); mix-blend-mode: multiply; -webkit-mask: var(--_tint) center / contain no-repeat; mask: var(--_tint) center / contain no-repeat; } .tlb-email-signup__thing[data-is="big-envelope"] { --_tint: url("data:image/webp;base64,UklGRkoFAABXRUJQVlA4WAoAAAAQAAAAFwEAFwEAQUxQSGcEAAARf6CQbQToDHaPP+1JREQKd7lXElDC/n9t2/wEjuOUdC1rcCu5dEtSODEl9zKdVjyOmZmpzMxcd7yi1xO3GqNTjSnR/zsw6f/76T9eIvo/AdTu/3b/t/v/H8PTLfL2nLxvqGUEP9TTDgBIGcFPofvT71wzwA2RSRR3jOBnI7FNIjSDViOxjKCtWGAWZIJeVCy0TQJ9jCJwTECVwAQD8MtAjVE8knxZlJsxipxlEqhPuuHlBa5JYErCTSovQNogwsIjyTatPOTbuosw5zpLBGzK2xJE4eZ511sCBJ83COBFAMLDoxgsqARbIpefrxR+30e/WysKj8/nl8Wm/RcjIG+xQ66tlt0k4MqhjReAtHaPVoaTWy1uC/B7BXQQIFR9uN1aBByWVQEIHGbLStWJgCnMtpXKaLetOkjxeqdUWohHeH1YqkYIZBh5q1Ha1e5otXIWG/8synSkQD2X4Z+jzNDW7kzVQpfH9FaUG1hiYAqLOyKUnSM5kNbPW61Q/lb93o9hqXb+HoUKl0qCbpoN39eCSueLkre1mr6/BRVP1e+bONCg0x0nWlD5RFnClDbeqparqOIwWTBfF3+PUqhmL/2+jQe1emTPX0V1e0qz1dJhciuq3UG/72JCdw1uj1D1jDh5J7ZVCtWv1e/7uDAhJv9NxJmWBzWxZD9DrCn9fojvkWIDn77RqmxyK+J1BEJXImraGwHjKloUId7Q1u9HDXL2pGMK4UmgawWrFGIOLIkw7mcAhx44hyBdjv8WYs+TSMXD+z9HzimV/RTx5xj8pA/CDcAjdrHJrdBwKYOfNSraUGRxBB0fkS90iGiVgpbzGbTqhh7kvwVNpyZAbuBn0HUYgzbtEEHb/kmgcU+j6MAgEqzOKDL6eZKlGSjBUvr5krlG4eiXhdyhZRKBUeRI/+GCbTWKR4ziFgaTBJtqFMMYTDOKBYL1N4qODG4VrINRZBg8KlitUdQwWCZYyigcBtvkCm2TCCwGR+XKk0nkOJyRa6lR3GIU8zm8J9dEDu/LNcwo+nP4Rq6eRtHBKOo4fCtXxijSRpFi4P0kl8vgdcjt6LcCcoeWfiu/kCsghv6SC1LlOBB5zceUSFt5ENHIfZFAj7AhGvh0QZz5jIj8JReFmciKyJt5XEkyjBkRNe1TcvTnRzRwbUGKnhIQ+Xd9IUNHGYj8JRck6CAFkde8X7HLyEFEI9dGzNKiEA18+gtWNcIQ+UsuMnLFIfKajykujkBENHJvxCK0ZSIa+HSBQWBJReTfdVG7HEnuzTqm9NoqGhE17VM6LZWOaODagj63yEeUveuiLlOTgMhbckGPiclA5DUdUxoMSAoiGrE2iq1XghBlnyrE1DNRiLwlF2PpkDBE3sxjqnqZxCGipr1RtVJJRDTwqUJV8lYyEfl3XaxCH0pub+bx8oI2OAlGRE37VBl4AXayEY1Y21bqkb2U/Nm7viiGtAEQ+YsvFJlvBERe89sKCF0zIKKRayP0MgaigU+nDaLd//8EBQBWUDggvAAAAJAUAJ0BKhgBGAE/zebxc7+4M6ygKAPwOYlpbuF3YRtACewD32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvrAAP7/lQAAAAAAAAAAAAAA#thing-big-envelope-tint"); background-image: url("data:image/avif;base64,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#thing-big-envelope"); }
.tlb.tlb-email-signup { background: var(--_paint); color: var(--_onwall); padding-bottom: 0; --_soft: color-mix(in srgb, var(--_onwall) 96%, var(--_wall)); --b-bad: color-mix(in srgb, #ff8d8d 70%, var(--_onwall)); overflow: clip; } .tlb-email-signup__card { position: relative; display: flex; flex-direction: column; align-items: flex-start; }
.tlb-email-signup__card .tlb__title { max-width: 9em; font-size: calc(clamp(44px, 8cqi, 92px) * var(--b-scale, 1)); line-height: 0.95; letter-spacing: -0.04em; }
.tlb-email-signup__form { display: flex; align-items: flex-end; gap: 20px; width: min(100%, 520px); margin-top: 36px; } .tlb .tlb-email-signup__form input { flex: 1; min-width: 0; min-height: 54px; padding: 4px 0 8px; border: 0; border-radius: 0; background: linear-gradient(currentColor, currentColor) 0 100% / 0 3px no-repeat, linear-gradient(currentColor, currentColor) 0 100% / 100% 1px no-repeat; font-size: clamp(21px, 2.4cqi, 26px); letter-spacing: -0.02em; transition: background-size var(--b-tone) var(--b-soft); } .tlb .tlb-email-signup__form input:focus { outline: none; background-size: 100% 3px, 100% 1px; } .tlb-email-signup__form input::placeholder { color: var(--_soft); opacity: 1; }
.tlb .tlb-email-signup__form .tlb__btn { flex: none; background: var(--_onwall); color: var(--_wall); } .tlb .tlb-email-signup__form .tlb__btn:focus-visible { outline-color: currentColor; }
.tlb .tlb-email-signup__say { min-height: 26px; margin-top: 16px; color: var(--_soft); font-size: 17px; } .tlb-email-signup .tlb-email-signup__say[data-kind="good"] { color: var(--_onwall); } .tlb-email-signup .tlb-email-signup__say[data-kind="bad"] { color: var(--b-bad); }
.tlb-email-signup { --_thing: color-mix(in srgb, var(--_sun) 88%, var(--b-accent)); } .tlb-email-signup__thing { align-self: center; margin: 20px 0 -12px; transition: transform 900ms var(--b-soft); } [data-done] > .tlb-email-signup__thing { animation: tlb-email-signup-off 2400ms cubic-bezier(0.5, 0, 0.2, 1); } @keyframes tlb-email-signup-off { 0% { transform: none; opacity: 1; } 12% { transform: translate(calc(-12px * var(--b-far, 1)), calc(8px * var(--b-far, 1))) rotate(calc(-4deg * var(--b-far, 1))); } 46% { transform: translate(calc(60% * var(--b-far, 1)), calc(-40% * var(--b-far, 1))) rotate(calc(12deg * var(--b-far, 1))) scale(calc(1 - 0.3 * var(--b-far, 1))); opacity: 0; } 47% { transform: translateY(calc(16% * var(--b-far, 1))); opacity: 0; } 100% { transform: none; opacity: 1; } } @media (prefers-reduced-motion: reduce) { [data-done] > .tlb-email-signup__thing { animation: none; } }
@container (max-width: 420px) { .tlb-email-signup__form { gap: 12px; } }
@container (min-width: 820px) { .tlb-email-signup__form { width: min(520px, 50cqi); } .tlb.tlb-email-signup { padding-bottom: 0; } .tlb-email-signup__card { padding-bottom: var(--b-bottom, 64px); } .tlb-email-signup__thing { position: absolute; right: 0; bottom: -24px; margin: 0; } .tlb-email-signup__card .tlb__text { max-width: 24em; } }
.tlb.tlb-email-signup > * { --b-card: var(--b-firm); --b-pane: var(--b-firm-pane); --b-under: var(--b-firm-under); --b-thick: var(--b-firm-pane); }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-email-signup:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-email-signup:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-email-signup:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
.tlb-email-signup:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) [data-done] > .tlb-email-signup__thing {  animation: none; }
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
    const card = root.querySelector("[data-card]");
    const form = root.querySelector("form");
    const say = root.querySelector("[data-say]");
    const tell = (words: string, kind = "") => { if (say.textContent !== words) swap(say, () => { say.textContent = words; say.dataset.kind = kind; }); };
    form.elements.email.addEventListener("input", () => { if (say.dataset.kind) { say.dataset.kind = ""; tell(say.dataset.small); } }, { signal });
    form.addEventListener("submit", async (e: any) => {
      e.preventDefault();
      const box = form.elements.email;
      const bad = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(box.value.trim());
      box.setAttribute("aria-invalid", String(bad));
      if (bad) { tell("Enter a valid email address.", "bad"); return box.focus(); }
      const go = form.querySelector("button");
      go.disabled = true;
      try {
        const how: any = await deliver(form.dataset.to, "New subscriber", [["Email", box.value.trim()]]);
        card.removeAttribute("data-done"); void card.offsetWidth; card.setAttribute("data-done", "");
        tell(handedOver[how] ?? form.dataset.sent, "good");
        box.value = "";
      } catch { tell("Something went wrong. Please try again.", "bad"); }
      go.disabled = false;
    }, { signal });
}

export type EmailSignupProps = Omit<ComponentProps<"section">, "children" | "heading" | "text" | "hint" | "button" | "small" | "to" | "sent"> & {
  /** Heading. */
  heading?: string;
  /** Subheading. */
  text?: string;
  /** Placeholder. */
  hint?: string;
  /** Button. */
  button?: string;
  /** Small print. Leave empty to hide it. */
  small?: string;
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

export function EmailSignup({
  heading = "Get cleaning tips by email",
  text = "One short email every Friday.",
  hint = "you@example.com",
  button = "Join",
  small = "Unsubscribe any time.",
  to = "hello@example.com",
  sent = "Thanks for signing up.",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: EmailSignupProps) {
  const ref = useRef<HTMLElement>(null);
  const uid = useId();
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [heading, text, hint, button, small, to, sent]);
  return (
    <section {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-email-signup", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties}>
      <style href="tlb-email-signup-f83e90fc" precedence="tlb">
        {css}
      </style>
      <div className="tlb__in">
        <div className="tlb-email-signup__card" data-card="">
          <h2 className="tlb__title">{heading}</h2>
          {text ? (
            <p className="tlb__text">{text}</p>
          ) : null}
          <form className="tlb-email-signup__form" data-to={to} data-sent={sent} noValidate>
            <label className="tlb__sr" htmlFor={`${uid}-email`}>Email</label>
            <input id={`${uid}-email`} name="email" type="email" placeholder={hint} autoComplete="email" />
            <button className="tlb__btn" type="submit">{button}</button>
          </form>
          <p className="tlb-email-signup__say" data-say="" data-small={small} role="status">{small}</p>
          <i className="tlb-email-signup__thing" data-is="big-envelope" aria-hidden="true"></i>
        </div>
      </div>
    </section>
  );
}
