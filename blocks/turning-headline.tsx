// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useId, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-turning-headline { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-turning-headline[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-turning-headline[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-turning-headline { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-turning-headline { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-turning-headline[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-turning-headline[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-turning-headline { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-turning-headline[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-turning-headline[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-turning-headline { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-turning-headline { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-turning-headline[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-turning-headline[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-turning-headline, .tlb-turning-headline *, .tlb-turning-headline *::before, .tlb-turning-headline *::after { box-sizing: border-box; }
.tlb-turning-headline :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-turning-headline :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-turning-headline :where(label) { display: inline; } .tlb-turning-headline :where(table) { box-shadow: none; }
.tlb-turning-headline :where(ul, ol) { list-style: none; }
.tlb-turning-headline :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-turning-headline :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-turning-headline :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-turning-headline :where(img, svg, video) { display: block; max-width: 100%; } .tlb-turning-headline :where(img, video) { height: auto; }
.tlb-turning-headline [hidden] { display: none !important; }
:where(.tlb-turning-headline) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-turning-headline) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-turning-headline) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-turning-headline) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-turning-headline ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-turning-headline .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-turning-headline .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-turning-headline .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-turning-headline .tlb__btn:active { transform: scale(var(--_press)); } .tlb-turning-headline .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-turning-headline .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-turning-headline .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-turning-headline :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-turning-headline :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-turning-headline :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-turning-headline :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-turning-headline :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-turning-headline :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-turning-headline) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-turning-headline) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-turning-headline) .tlb__in { --_side: 14px; } .tlb-turning-headline .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-turning-headline, .tlb-turning-headline *, .tlb-turning-headline *::before, .tlb-turning-headline *::after, .tlb-turning-headline *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-turning-headline.tlb-turning-headline { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-turning-headline :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-turning-headline .tlb__btn { border: 1px solid ButtonText; } }
/*! drawings */
:where(.tlb-turning-headline) .tlb__draw { --d-a: var(--b-accent); --d-b: var(--b-two, color-mix(in oklab, var(--b-accent) 46%, #ffffff)); --d-k: color-mix(in oklab, var(--b-accent) 14%, #10151f); --d-p: color-mix(in oklab, #ffffff 95%, var(--b-accent)); display: block; flex: none; width: var(--draw, 96px); aspect-ratio: 1; transition: transform var(--b-open) var(--b-soft); } :where(.tlb-turning-headline) .tlb__draw svg { display: block; width: 100%; height: 100%; overflow: visible; }
@supports (color: oklch(from red l c h)) { :where(.tlb-turning-headline) .tlb__draw { --d-b: var(--b-two, oklch(from var(--b-accent) max(l, 0.76) min(c, 0.13) calc(h + 165))); } }
:where(.tlb-turning-headline) .tlb__draw .a1 { stop-color: color-mix(in oklab, #ffffff 30%, var(--d-a)); stop-color: oklch(from var(--d-a) calc(l + 0.09) calc(c + min(c, 0)) calc(h + 14)); } :where(.tlb-turning-headline) .tlb__draw .a2 { stop-color: var(--d-a); } :where(.tlb-turning-headline) .tlb__draw .a3 { stop-color: color-mix(in oklab, #000000 20%, var(--d-a)); stop-color: oklch(from var(--d-a) calc(l + -0.13) calc(c + min(c, 0.015)) calc(h + -16)); }
:where(.tlb-turning-headline) .tlb__draw .b1 { stop-color: color-mix(in oklab, #ffffff 32%, var(--d-b)); stop-color: oklch(from var(--d-b) calc(l + 0.09) calc(c + min(c, 0)) calc(h + 12)); } :where(.tlb-turning-headline) .tlb__draw .b2 { stop-color: var(--d-b); } :where(.tlb-turning-headline) .tlb__draw .b3 { stop-color: color-mix(in oklab, #000000 20%, var(--d-b)); stop-color: oklch(from var(--d-b) calc(l + -0.13) calc(c + min(c, 0.015)) calc(h + -14)); }
:where(.tlb-turning-headline) .tlb__draw .k1 { stop-color: color-mix(in oklab, #ffffff 22%, var(--d-k)); } :where(.tlb-turning-headline) .tlb__draw .k2 { stop-color: var(--d-k); } :where(.tlb-turning-headline) .tlb__draw .k3 { stop-color: color-mix(in oklab, #000000 34%, var(--d-k)); }
:where(.tlb-turning-headline) .tlb__draw .p1 { stop-color: #ffffff; } :where(.tlb-turning-headline) .tlb__draw .p2 { stop-color: color-mix(in oklab, #ffffff 72%, var(--d-p)); } :where(.tlb-turning-headline) .tlb__draw .p3 { stop-color: color-mix(in oklab, #7d86a6 24%, var(--d-p)); }
:where(.tlb-turning-headline) .tlb__draw .d-over { filter: drop-shadow(0 2.500px 3px rgba(6, 12, 28, 0.3)); } :where(.tlb-turning-headline) .tlb__draw .d-pen { stroke-dasharray: 1; }
:where(.tlb-turning-headline) .tlb__draw:is([data-drawing="wait"], [data-drawing="go"]) :is(.d-rise, .d-pop, .d-drop, .d-ring, .d-grow, .d-stamp, .d-pen, .d-out, .d-seek, .d-reveal, .d-roll, .d-write, .d-sway, .d-slide, .d-spin) { animation: var(--d-name) calc(var(--long, 700ms) * var(--b-pace, 1)) var(--b-soft) var(--wait, 0s) both; } :where(.tlb-turning-headline) .tlb__draw[data-drawing="wait"] * { animation-play-state: paused !important; }
:where(.tlb-turning-headline) .tlb__draw .d-rise { --d-name: tlb-d-rise; --long: 700ms; } :where(.tlb-turning-headline) .tlb__draw .d-pop { --d-name: tlb-d-pop; --long: 620ms; } :where(.tlb-turning-headline) .tlb__draw[data-drawing] .d-pop { animation-timing-function: cubic-bezier(0.3, 1.7, 0.5, 1) !important; } :where(.tlb-turning-headline) .tlb__draw .d-drop { --d-name: tlb-d-drop; --long: 900ms; } :where(.tlb-turning-headline) .tlb__draw[data-drawing] .d-drop { animation-timing-function: linear !important; } :where(.tlb-turning-headline) .tlb__draw .d-ring { --d-name: tlb-d-ring; --long: 1100ms; } :where(.tlb-turning-headline) .tlb__draw .d-grow { --d-name: tlb-d-grow; --long: 700ms; } :where(.tlb-turning-headline) .tlb__draw .d-stamp { --d-name: tlb-d-stamp; --long: 560ms; } :where(.tlb-turning-headline) .tlb__draw[data-drawing] .d-stamp { animation-timing-function: cubic-bezier(0.3, 1.5, 0.5, 1) !important; } :where(.tlb-turning-headline) .tlb__draw .d-pen { --d-name: tlb-d-pen; --long: 620ms; } :where(.tlb-turning-headline) .tlb__draw[data-drawing] .d-pen { animation-timing-function: var(--b-move) !important; } :where(.tlb-turning-headline) .tlb__draw .d-out { --d-name: tlb-d-out; --long: 900ms; } :where(.tlb-turning-headline) .tlb__draw .d-seek { --d-name: tlb-d-seek; --long: 1300ms; } :where(.tlb-turning-headline) .tlb__draw[data-drawing] .d-seek { animation-timing-function: var(--b-move) !important; } :where(.tlb-turning-headline) .tlb__draw .d-reveal { --d-name: tlb-d-reveal; --long: 1200ms; } :where(.tlb-turning-headline) .tlb__draw[data-drawing] .d-reveal { animation-timing-function: var(--b-move) !important; } :where(.tlb-turning-headline) .tlb__draw .d-roll { --d-name: tlb-d-roll; --long: 1200ms; } :where(.tlb-turning-headline) .tlb__draw[data-drawing] .d-roll { animation-timing-function: var(--b-move) !important; } :where(.tlb-turning-headline) .tlb__draw .d-write { --d-name: tlb-d-write; --long: 1400ms; } :where(.tlb-turning-headline) .tlb__draw[data-drawing] .d-write { animation-timing-function: var(--b-move) !important; } :where(.tlb-turning-headline) .tlb__draw .d-sway { --d-name: tlb-d-sway; --long: 1500ms; } :where(.tlb-turning-headline) .tlb__draw[data-drawing] .d-sway { animation-timing-function: ease-in-out !important; } :where(.tlb-turning-headline) .tlb__draw .d-slide { --d-name: tlb-d-slide; --long: 900ms; } :where(.tlb-turning-headline) .tlb__draw .d-spin { --d-name: tlb-d-spin; --long: 1100ms; } :where(.tlb-turning-headline) .tlb__draw[data-drawing] .d-spin { animation-timing-function: var(--b-move) !important; }
/* On a painted wall the two colours change places, so it stands out from it. */
:where(.tlb-turning-headline) .tlb__draw--wall { --d-a: var(--b-two, color-mix(in oklab, var(--b-accent) 46%, #ffffff)); --d-b: color-mix(in oklab, var(--b-accent) 62%, #ffffff); }
/* By a heading: above it on a phone, in front of it where there is room. */
:where(.tlb-turning-headline) .tlb__head:has(> .tlb__draw) { --draw: clamp(104px, 12cqi, 156px); display: grid; column-gap: clamp(20px, 2.6cqi, 36px); } :where(.tlb-turning-headline) .tlb__head > .tlb__draw { margin-bottom: 16px; } @container (min-width: 620px) { :where(.tlb-turning-headline) .tlb__head:has(> .tlb__draw) { grid-template-columns: auto minmax(0, 1fr); align-items: end; } :where(.tlb-turning-headline) .tlb__head > .tlb__draw { grid-row: 1 / span 2; align-self: center; margin-bottom: 0; } :where(.tlb-turning-headline) .tlb__head:has(> .tlb__draw) > .tlb__text { align-self: start; } :where(.tlb-turning-headline) .tlb__head:has(> .tlb__draw):not(:has(> .tlb__text)) > .tlb__title { align-self: center; } }
@media (hover: hover) and (pointer: fine) { :where(.tlb-turning-headline) :is(li, article, a, details, .tlb__drawn):hover > .tlb__draw, :where(.tlb-turning-headline) :is(li, article, a):hover > * > .tlb__draw { transform: translateY(-4px) rotate(-3deg) scale(1.04); } }
@media (prefers-reduced-motion: reduce) { :where(.tlb-turning-headline) .tlb__draw { transform: none !important; } :where(.tlb-turning-headline) .tlb__draw * { animation: none !important; } }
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
.tlb-turning-headline .tlb__in { padding-block: clamp(24px, 5cqi, 64px); }
.tlb-turning-headline__line { font-family: var(--b-heading, inherit); font-size: calc(min(96px, max(min(46px, 12.4cqi), 11.2cqi)) * var(--b-scale, 1)); font-weight: 600; line-height: 0.94; letter-spacing: -0.04em; } .tlb-turning-headline__line > span { display: block; } .tlb-turning-headline__line > :last-child { text-wrap: balance; }
.tlb-turning-headline__slot { position: relative; display: grid !important; color: var(--_ink); white-space: nowrap; } .tlb-turning-headline__slot > span { grid-area: 1 / 1; opacity: 0; filter: blur(4px); transform: translateY(0.06em); transition: opacity 620ms ease, filter 620ms ease, transform 0s 620ms; } .tlb-turning-headline__slot > [data-on] { opacity: 1; filter: none; transform: none; transition: opacity 1100ms ease 160ms, filter 1100ms ease 160ms, transform calc(1300ms * var(--b-pace, 1)) var(--b-soft) 120ms; }
.tlb-turning-headline .tlb__text { max-width: 30em; margin-top: clamp(24px, 3.4cqi, 40px); font-size: clamp(18px, 1.9cqi, 22px); } .tlb-turning-headline__do { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: clamp(28px, 3cqi, 36px); }
/* With photos: the words on the left, and a picture for each of them on the right. */
.tlb-turning-headline__shots { position: relative; display: none; border-radius: var(--b-round); background: color-mix(in srgb, var(--b-fg) 6%, var(--b-under, var(--b-bg))); overflow: clip; aspect-ratio: 1.2; margin-top: 32px; -webkit-backdrop-filter: var(--b-lens, none); backdrop-filter: var(--b-lens, none); box-shadow: var(--b-rim, none); } .tlb-turning-headline__shots:has(img) { display: block; } .tlb-turning-headline__shots img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; transform: scale(1.06); transition: opacity 1100ms ease 160ms, transform calc(1600ms * var(--b-pace, 1)) var(--b-soft) 120ms; } .tlb-turning-headline__shots img[data-on] { opacity: 1; transform: none; }
@container (min-width: 860px) { .tlb-turning-headline .tlb__in:has(img) { display: grid; grid-template-columns: minmax(0, 1.16fr) minmax(0, 1fr); gap: clamp(32px, 5cqi, 80px); align-items: center; padding-block: 0; } .tlb-turning-headline__shots { aspect-ratio: auto; height: 100%; min-height: clamp(440px, 46cqi, 640px); margin: 0; } .tlb-turning-headline .tlb__in:has(img) .tlb-turning-headline__line { font-size: calc(min(88px, 6.6cqi) * var(--b-scale, 1)); } }
/* A question and its answer, on the photo. Both change with the word. */
.tlb-turning-headline__chat { position: absolute; z-index: 1; inset: clamp(12px, 2cqi, 28px) clamp(12px, 2cqi, 28px) auto; display: grid; gap: 8px; color: #14181f; font-size: clamp(16px, 1.5cqi, 19px); line-height: 1.25; } .tlb-turning-headline__chat p { display: grid; width: fit-content; max-width: 88%; font-weight: 550; letter-spacing: -0.015em; } .tlb-turning-headline__chat p span { grid-area: 1 / 1; }
.tlb-turning-headline__chat p[data-ask] { justify-items: end; margin-inline-start: auto; } .tlb-turning-headline__chat p[data-ask]:not(:has(span)), .tlb-turning-headline__chat p[data-ask] span { padding: 12px 20px; border-radius: 24px 24px 8px; background: var(--b-accent); color: var(--b-on); box-shadow: var(--b-gleam, none); } .tlb-turning-headline__reply { --draw: clamp(56px, 6cqi, 76px); display: flex; align-items: center; gap: 12px; width: fit-content; max-width: 94%; padding: 12px 24px 12px 12px; border-radius: 24px 24px 24px 8px; background: #ffffff; box-shadow: 0 16px 36px -12px rgba(6, 12, 28, 0.5); } .tlb-turning-headline__reply p { font-size: 1.1em; max-width: none; } .tlb-turning-headline__reply small { display: block; margin-top: 2px; color: #59616f; font-size: 16px; }
.tlb-turning-headline__chat p span { opacity: 0; transform: translateY(8px); transition: opacity 260ms ease, transform 0s 260ms; } .tlb-turning-headline__chat p span[data-on] { opacity: 1; transform: none; transition: opacity 420ms ease 240ms, transform 480ms var(--b-soft) 240ms; } .tlb-turning-headline__shots:has(.tlb-turning-headline__chat) { aspect-ratio: 0.86; }
.tlb .tlb-turning-headline__stop { display: grid; place-items: center; width: 50px; height: 50px; border-radius: 99px; } .tlb-turning-headline__stop svg { grid-area: 1 / 1; transition: opacity var(--b-shut) ease; } .tlb-turning-headline__stop svg + svg, [data-still] .tlb-turning-headline__stop svg { opacity: 0; } [data-still] .tlb-turning-headline__stop svg + svg { opacity: 1; }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-turning-headline:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-turning-headline:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-turning-headline:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
.tlb-turning-headline:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) :where(.tlb-turning-headline) .tlb__draw {  transform: none !important; }.tlb-turning-headline:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) :where(.tlb-turning-headline) .tlb__draw * {  animation: none !important; }
`;

/** Only web, mail and phone addresses, or a place on the same site. */
const safe = (v: string) => (/^(https?:|mailto:|tel:|sms:|data:image\/|[/#?.])/i.test(v.trim()) || !/^[a-z][a-z0-9+.-]*:/i.test(v.trim()) ? v.trim() : "#");

/** The drawings. Name one, or hand over an SVG of your own as text. They take the colours of the page. */
const drawings = {
  "shop": "<svg viewBox=\"0 0 160 160\"><defs><radialGradient id=\"~g\"><stop offset=\"0\" stop-opacity=\".34\"/><stop offset=\".55\" stop-opacity=\".12\"/><stop offset=\"1\" stop-opacity=\"0\"/></radialGradient><linearGradient id=\"~p\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"p1\"/><stop class=\"p2\" offset=\".48\"/><stop class=\"p3\" offset=\"1\"/></linearGradient><linearGradient id=\"~b\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"b1\"/><stop class=\"b2\" offset=\".48\"/><stop class=\"b3\" offset=\"1\"/></linearGradient><linearGradient id=\"~k\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"k1\"/><stop class=\"k2\" offset=\".48\"/><stop class=\"k3\" offset=\"1\"/></linearGradient><linearGradient id=\"~a\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"a1\"/><stop class=\"a2\" offset=\".48\"/><stop class=\"a3\" offset=\"1\"/></linearGradient></defs><ellipse cx=\"80\" cy=\"138\" rx=\"65\" ry=\"8\" fill=\"url(#~g)\"/><g transform=\"translate(80 134) scale(2.3)\"><g class=\"d-over\"><g transform=\"translate(0 0) scale(1)\"><rect x=\"-23\" y=\"-34\" width=\"46\" height=\"34\" rx=\"4\" fill=\"url(#~p)\"/><rect x=\"-23\" y=\"-34\" width=\"46\" height=\"34\" rx=\"4\" fill=\"var(--d-a)\" fill-opacity=\".13\"/><rect x=\"-18\" y=\"-19\" width=\"19\" height=\"13\" rx=\"2.5\" fill=\"url(#~b)\"/><path d=\"M-18 -8.500-7.500 -19h7L-12.500 -6h-3a2.500 2.500 0 0 1-2.500-2.500Z\" fill=\"#fff\" fill-opacity=\".4\"/><rect x=\"6\" y=\"-20\" width=\"12\" height=\"20\" rx=\"2.5\" fill=\"url(#~k)\"/><circle cx=\"15\" cy=\"-9.5\" r=\"1.3\" fill=\"var(--d-a)\"/><g class=\"d-over\"><path d=\"M-24.5 -45h12.250L-14 -32v3a7 7 0 0 1-14 0v-3Z\" fill=\"url(#~a)\"/><path d=\"M-12.25 -45h12.250L0 -32v3a7 7 0 0 1-14 0v-3Z\" fill=\"url(#~p)\"/><path d=\"M0 -45h12.250L14 -32v3a7 7 0 0 1-14 0v-3Z\" fill=\"url(#~a)\"/><path d=\"M12.25 -45h12.250L28 -32v3a7 7 0 0 1-14 0v-3Z\" fill=\"url(#~p)\"/><rect x=\"-25.5\" y=\"-48\" width=\"51\" height=\"5.6\" rx=\"2.8\" fill=\"url(#~a)\"/></g></g></g></g></svg>",
  "answer": "<svg viewBox=\"0 0 160 160\"><defs><radialGradient id=\"~g\"><stop offset=\"0\" stop-opacity=\".34\"/><stop offset=\".55\" stop-opacity=\".12\"/><stop offset=\"1\" stop-opacity=\"0\"/></radialGradient><linearGradient id=\"~p\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"p1\"/><stop class=\"p2\" offset=\".48\"/><stop class=\"p3\" offset=\"1\"/></linearGradient><linearGradient id=\"~b\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"b1\"/><stop class=\"b2\" offset=\".48\"/><stop class=\"b3\" offset=\"1\"/></linearGradient><linearGradient id=\"~k\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"k1\"/><stop class=\"k2\" offset=\".48\"/><stop class=\"k3\" offset=\"1\"/></linearGradient><linearGradient id=\"~a\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"a1\"/><stop class=\"a2\" offset=\".48\"/><stop class=\"a3\" offset=\"1\"/></linearGradient></defs><ellipse cx=\"78\" cy=\"148\" rx=\"58.2\" ry=\"8\" fill=\"url(#~g)\"/><g class=\"d-over\"><path d=\"M26 16h94a16 16 0 0 1 16 16v68a16 16 0 0 1-16 16H50L33.4 129.9a2.600 2.600 0 0 1-4.400-1.900V116h-3a16 16 0 0 1-16-16v-68a16 16 0 0 1 16-16Z\" fill=\"url(#~p)\"/></g><g transform=\"translate(66 97) scale(1.24)\"><rect x=\"-23\" y=\"-34\" width=\"46\" height=\"34\" rx=\"4\" fill=\"url(#~p)\"/><rect x=\"-23\" y=\"-34\" width=\"46\" height=\"34\" rx=\"4\" fill=\"var(--d-a)\" fill-opacity=\".13\"/><rect x=\"-18\" y=\"-19\" width=\"19\" height=\"13\" rx=\"2.5\" fill=\"url(#~b)\"/><path d=\"M-18 -8.500-7.500 -19h7L-12.500 -6h-3a2.500 2.500 0 0 1-2.500-2.500Z\" fill=\"#fff\" fill-opacity=\".4\"/><rect x=\"6\" y=\"-20\" width=\"12\" height=\"20\" rx=\"2.5\" fill=\"url(#~k)\"/><circle cx=\"15\" cy=\"-9.5\" r=\"1.3\" fill=\"var(--d-a)\"/><g class=\"d-over\"><path d=\"M-24.5 -45h12.250L-14 -32v3a7 7 0 0 1-14 0v-3Z\" fill=\"url(#~a)\"/><path d=\"M-12.25 -45h12.250L0 -32v3a7 7 0 0 1-14 0v-3Z\" fill=\"url(#~p)\"/><path d=\"M0 -45h12.250L14 -32v3a7 7 0 0 1-14 0v-3Z\" fill=\"url(#~a)\"/><path d=\"M12.25 -45h12.250L28 -32v3a7 7 0 0 1-14 0v-3Z\" fill=\"url(#~p)\"/><rect x=\"-25.5\" y=\"-48\" width=\"51\" height=\"5.6\" rx=\"2.8\" fill=\"url(#~a)\"/></g></g><g class=\"d-seek\" style=\"--x: -40px; --y: -30px\"><g class=\"d-over\"><path d=\"m125 125 17 18\" fill=\"none\" stroke=\"var(--d-k)\" stroke-width=\"12\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"m130 130.500 11 11.600\" fill=\"none\" stroke=\"var(--d-a)\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"108\" cy=\"106\" r=\"26\" fill=\"url(#~k)\"/><circle cx=\"108\" cy=\"106\" r=\"20\" fill=\"url(#~p)\"/><circle cx=\"108\" cy=\"106\" r=\"20\" fill=\"var(--d-a)\" fill-opacity=\".24\"/></g><path d=\"M108 97.3L110.6 103.2L117 103.9L112.2 108.2L113.6 114.5L108 111.3L102.4 114.5L103.8 108.2L99 103.9L105.4 103.2Z\" fill=\"url(#~a)\" stroke=\"var(--d-a)\" stroke-width=\"3.2300000000000004\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M94.500 102a14.500 14.500 0 0 1 8.500-9.500\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g></svg>",
  "asked": "<svg viewBox=\"0 0 160 160\"><defs><radialGradient id=\"~g\"><stop offset=\"0\" stop-opacity=\".34\"/><stop offset=\".55\" stop-opacity=\".12\"/><stop offset=\"1\" stop-opacity=\"0\"/></radialGradient><linearGradient id=\"~p\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"p1\"/><stop class=\"p2\" offset=\".48\"/><stop class=\"p3\" offset=\"1\"/></linearGradient><linearGradient id=\"~k\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"k1\"/><stop class=\"k2\" offset=\".48\"/><stop class=\"k3\" offset=\"1\"/></linearGradient><linearGradient id=\"~a\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"a1\"/><stop class=\"a2\" offset=\".48\"/><stop class=\"a3\" offset=\"1\"/></linearGradient></defs><ellipse cx=\"80\" cy=\"148\" rx=\"62.7\" ry=\"8\" fill=\"url(#~g)\"/><g class=\"d-rise\" style=\"\"><g class=\"d-over\"><path d=\"M24 14h78a16 16 0 0 1 16 16v38a16 16 0 0 1-16 16H48L31.4 97.9a2.600 2.600 0 0 1-4.400-1.900V84h-3a16 16 0 0 1-16-16v-38a16 16 0 0 1 16-16Z\" fill=\"url(#~p)\"/></g><path d=\"M53.500 39.500a10 10 0 1 1 14.300 9.200c-3 1.500-4.300 3.200-4.300 6\" fill=\"none\" stroke=\"var(--d-k)\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"63.5\" cy=\"66.5\" r=\"4.3\" fill=\"url(#~k)\"/></g><g class=\"d-rise\" style=\"--wait: .28s\"><g class=\"d-over\"><path d=\"M64 74h72a16 16 0 0 1 16 16v28a16 16 0 0 1-16 16h-3v12a2.600 2.600 0 0 1-4.400 1.900L114 134H64a16 16 0 0 1-16-16v-28a16 16 0 0 1 16-16Z\" fill=\"url(#~a)\"/></g><path d=\"m87 104.500 9.500 9.800 19.500-20.800\" fill=\"none\" stroke=\"var(--d-p)\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"d-pen\" style=\"--wait: .6s\" pathLength=\"1\"/></g></svg>",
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
    // A long word in large letters is made to fit its column. Without this it runs out of it, in a look with wide letters or a word of your own.
    const fitWords = (el: any) => {
      if (!el) return;
      const size = () => { el.style.fontSize = ""; const wide = el.scrollWidth, room = el.clientWidth; if (room && wide > room + 1) el.style.fontSize = Math.floor((parseFloat(getComputedStyle(el).fontSize) * room) / wide) + "px"; };
      size(); document.fonts?.ready.then(size);
      const eye = new ResizeObserver(size); eye.observe(el.parentElement); signal.addEventListener("abort", () => eye.disconnect());
    };
    fitWords(root.querySelector(".tlb-turning-headline__line"));
    const slot = root.querySelector("[data-words]");
    const stop = root.querySelector("button");
    const words = slot.dataset.words.split("\n").map((w: string) => w.trim()).filter(Boolean) as string[];
    const all = words.map((w) => Object.assign(document.createElement("span"), { textContent: w }));
    const sentence = Object.assign(document.createElement("span"), { className: "tlb__sr", textContent: words.length > 1 ? words.slice(0, -1).join(", ") + " and " + words.at(-1) : words[0] ?? "" });
    all.forEach((x, i) => { x.setAttribute("aria-hidden", "true"); if (!i) x.setAttribute("data-on", ""); });
    slot.replaceChildren(sentence, ...all);
    // The question and the answer have a line for each word, and take turns with it.
    const lines = [...root.querySelectorAll("[data-ask], [data-reply]")].map((box: any) => { const said = box.dataset.ask ?? box.dataset.reply, own = words.map((w) => Object.assign(document.createElement("span"), { textContent: said.replaceAll("{word}", w) })); box.replaceChildren(...own); return own; });
    const shots = [...root.querySelectorAll("img")] as any[];
    const show = (i: number) => { shots.forEach((x, n) => x.toggleAttribute("data-on", n === i % shots.length)); lines.forEach((own) => own.forEach((x, n) => x.toggleAttribute("data-on", n === i))); };
    show(0);
    let at = 0;
    const timers: any[] = [];
    const later = (go: () => void, ms: number) => timers.push(setTimeout(go, ms));
    const turn = () => {
      if (root.hasAttribute("data-still") || words.length < 2) return;
      const now = all[at]!;
      at = (at + 1) % all.length;
      const next = all[at]!;
      next.removeAttribute("data-gone");
      void next.offsetHeight;
      now.removeAttribute("data-on"); now.setAttribute("data-gone", "");
      next.setAttribute("data-on", "");
      show(at);
      later(() => { if (now !== all[at]) now.removeAttribute("data-gone"); }, slow(900));
    };
    if (rests()) root.setAttribute("data-still", "");
    stop.hidden = rests() || words.length < 2;
    const timer = setInterval(turn, slow(2900));
    signal.addEventListener("abort", () => { clearInterval(timer); timers.forEach(clearTimeout); });
    stop.addEventListener("click", () => { const on = root.toggleAttribute("data-still"); stop.setAttribute("aria-pressed", String(on)); stop.setAttribute("aria-label", on ? "Play headline" : "Pause headline"); }, { signal });
    // A drawing plays once, the first time it is seen.
    const draws = [...root.querySelectorAll("[data-drawing]")] as any[];
    if (draws.length && "IntersectionObserver" in window && !rests()) {
      const sees = new IntersectionObserver((seen) => seen.forEach((e: any) => { if (e.isIntersecting) { sees.unobserve(e.target); e.target.dataset.drawing = "go"; } }), { threshold: 0.6 });
      draws.forEach((x) => { x.dataset.drawing = "wait"; sees.observe(x); });
      signal.addEventListener("abort", () => sees.disconnect());
    }
}

export type TurningHeadlineProps = Omit<ComponentProps<"section">, "children" | "before" | "words" | "after" | "text" | "photo1" | "photo2" | "photo3" | "photo4" | "ask" | "reply" | "replySmall" | "draw1" | "button" | "link" | "second" | "secondLink"> & {
  /** Text before. */
  before?: string;
  /** Changing words, one per line. */
  words?: string;
  /** Text after. */
  after?: string;
  /** Subheading. */
  text?: string;
  /** Photo for word 1. One for each word. The picture changes with it. Leave empty to hide it. */
  photo1?: string;
  /** Photo for word 2. Leave empty to hide it. */
  photo2?: string;
  /** Photo for word 3. Leave empty to hide it. */
  photo3?: string;
  /** Photo for word 4. Leave empty to hide it. */
  photo4?: string;
  /** Question on the photo. Shown as a chat message. {word} becomes the changing word. Leave empty to hide it. */
  ask?: string;
  /** Answer on the photo. Appears under the question. {word} works here too. Leave empty to hide it. */
  reply?: string;
  /** Small text under the answer. Leave empty to hide it. */
  replySmall?: string;
  /** Drawing beside the answer. Leave empty to hide it. */
  draw1?: DrawingName | (string & {});
  /** Button. */
  button?: string;
  /** Button goes to. */
  link?: string;
  /** Second button. Leave empty to hide it. */
  second?: string;
  /** Second button goes to. */
  secondLink?: string;
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function TurningHeadline({
  before = "We clean",
  words = "gardens\noffices\nwindows\nliving rooms",
  after = "across Adelaide",
  text = "Tell us what you need and we’ll send you a price the same day.",
  photo1 = "",
  photo2 = "",
  photo3 = "",
  photo4 = "",
  ask = "",
  reply = "",
  replySmall = "",
  draw1 = "",
  button = "Get a quote",
  link = "#contact",
  second = "See our work",
  secondLink = "#work",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: TurningHeadlineProps) {
  const ref = useRef<HTMLElement>(null);
  const uid = useId();
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [before, words, after, text, photo1, photo2, photo3, photo4, ask, reply, replySmall, draw1, button, link, second, secondLink]);
  return (
    <section {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-turning-headline", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties}>
      <style href="tlb-turning-headline-9d685106" precedence="tlb">
        {css}
      </style>
      <div className="tlb__in">
        <div>
          <h2 className="tlb-turning-headline__line">
            <span>{before}</span>
            <span className="tlb-turning-headline__slot" data-words={words}>{words}</span>
            {after ? (
              <span>{after}</span>
            ) : null}
          </h2>
          {text ? (
            <p className="tlb__text">{text}</p>
          ) : null}
          <div className="tlb-turning-headline__do">
            <a className="tlb__btn" href={safe(link)}>{button}</a>
            {second ? (
              <a className="tlb__btn" data-quiet="" href={safe(secondLink)}>{second}</a>
            ) : null}
            <button type="button" className="tlb-turning-headline__stop" aria-label="Pause headline" aria-pressed="false">
              <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
                <path d="M5.500 3.500v9M10.500 3.500v9" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" />
              </svg>
              <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
                <path d="M5 3.200v9.600L12.800 8Z" fill="currentColor" />
              </svg>
            </button>
          </div>
        </div>
        <div className="tlb-turning-headline__shots" aria-hidden="true">
          {photo1 ? (
            <img src={safe(photo1)} alt="" />
          ) : null}
          {photo2 ? (
            <img src={safe(photo2)} alt="" />
          ) : null}
          {photo3 ? (
            <img src={safe(photo3)} alt="" />
          ) : null}
          {photo4 ? (
            <img src={safe(photo4)} alt="" />
          ) : null}
          {ask ? (
            <div className="tlb-turning-headline__chat">
              <p data-ask={ask}>{ask}</p>
              {reply ? (
                <div className="tlb-turning-headline__reply">
                  {draw1 ? (
                    <span className="tlb__draw" data-drawing="" aria-hidden="true" dangerouslySetInnerHTML={{ __html: drawn(draw1, uid + "draw1") }} />
                  ) : null}
                  <div>
                    <p data-reply={reply}>{reply}</p>
                    {replySmall ? (
                      <small>{replySmall}</small>
                    ) : null}
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
