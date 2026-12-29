// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useId, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-tick-list { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-tick-list[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-tick-list[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-tick-list { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-tick-list { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-tick-list[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-tick-list[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-tick-list { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-tick-list[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-tick-list[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-tick-list { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-tick-list { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-tick-list[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-tick-list[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-tick-list, .tlb-tick-list *, .tlb-tick-list *::before, .tlb-tick-list *::after { box-sizing: border-box; }
.tlb-tick-list :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-tick-list :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-tick-list :where(label) { display: inline; } .tlb-tick-list :where(table) { box-shadow: none; }
.tlb-tick-list :where(ul, ol) { list-style: none; }
.tlb-tick-list :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-tick-list :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-tick-list :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-tick-list :where(img, svg, video) { display: block; max-width: 100%; } .tlb-tick-list :where(img, video) { height: auto; }
.tlb-tick-list [hidden] { display: none !important; }
:where(.tlb-tick-list) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-tick-list) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-tick-list) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-tick-list) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-tick-list ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-tick-list .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-tick-list .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-tick-list .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-tick-list .tlb__btn:active { transform: scale(var(--_press)); } .tlb-tick-list .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-tick-list .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-tick-list .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-tick-list :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-tick-list :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-tick-list :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-tick-list :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-tick-list :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-tick-list :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-tick-list) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-tick-list) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-tick-list) .tlb__in { --_side: 14px; } .tlb-tick-list .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-tick-list, .tlb-tick-list *, .tlb-tick-list *::before, .tlb-tick-list *::after, .tlb-tick-list *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-tick-list.tlb-tick-list { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-tick-list :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-tick-list .tlb__btn { border: 1px solid ButtonText; } }
/*! drawings */
:where(.tlb-tick-list) .tlb__draw { --d-a: var(--b-accent); --d-b: var(--b-two, color-mix(in oklab, var(--b-accent) 46%, #ffffff)); --d-k: color-mix(in oklab, var(--b-accent) 14%, #10151f); --d-p: color-mix(in oklab, #ffffff 95%, var(--b-accent)); display: block; flex: none; width: var(--draw, 96px); aspect-ratio: 1; transition: transform var(--b-open) var(--b-soft); } :where(.tlb-tick-list) .tlb__draw svg { display: block; width: 100%; height: 100%; overflow: visible; }
@supports (color: oklch(from red l c h)) { :where(.tlb-tick-list) .tlb__draw { --d-b: var(--b-two, oklch(from var(--b-accent) max(l, 0.76) min(c, 0.13) calc(h + 165))); } }
:where(.tlb-tick-list) .tlb__draw .a1 { stop-color: color-mix(in oklab, #ffffff 30%, var(--d-a)); stop-color: oklch(from var(--d-a) calc(l + 0.09) calc(c + min(c, 0)) calc(h + 14)); } :where(.tlb-tick-list) .tlb__draw .a2 { stop-color: var(--d-a); } :where(.tlb-tick-list) .tlb__draw .a3 { stop-color: color-mix(in oklab, #000000 20%, var(--d-a)); stop-color: oklch(from var(--d-a) calc(l + -0.13) calc(c + min(c, 0.015)) calc(h + -16)); }
:where(.tlb-tick-list) .tlb__draw .b1 { stop-color: color-mix(in oklab, #ffffff 32%, var(--d-b)); stop-color: oklch(from var(--d-b) calc(l + 0.09) calc(c + min(c, 0)) calc(h + 12)); } :where(.tlb-tick-list) .tlb__draw .b2 { stop-color: var(--d-b); } :where(.tlb-tick-list) .tlb__draw .b3 { stop-color: color-mix(in oklab, #000000 20%, var(--d-b)); stop-color: oklch(from var(--d-b) calc(l + -0.13) calc(c + min(c, 0.015)) calc(h + -14)); }
:where(.tlb-tick-list) .tlb__draw .k1 { stop-color: color-mix(in oklab, #ffffff 22%, var(--d-k)); } :where(.tlb-tick-list) .tlb__draw .k2 { stop-color: var(--d-k); } :where(.tlb-tick-list) .tlb__draw .k3 { stop-color: color-mix(in oklab, #000000 34%, var(--d-k)); }
:where(.tlb-tick-list) .tlb__draw .p1 { stop-color: #ffffff; } :where(.tlb-tick-list) .tlb__draw .p2 { stop-color: color-mix(in oklab, #ffffff 72%, var(--d-p)); } :where(.tlb-tick-list) .tlb__draw .p3 { stop-color: color-mix(in oklab, #7d86a6 24%, var(--d-p)); }
:where(.tlb-tick-list) .tlb__draw .d-over { filter: drop-shadow(0 2.500px 3px rgba(6, 12, 28, 0.3)); } :where(.tlb-tick-list) .tlb__draw .d-pen { stroke-dasharray: 1; }
:where(.tlb-tick-list) .tlb__draw:is([data-drawing="wait"], [data-drawing="go"]) :is(.d-rise, .d-pop, .d-drop, .d-ring, .d-grow, .d-stamp, .d-pen, .d-out, .d-seek, .d-reveal, .d-roll, .d-write, .d-sway, .d-slide, .d-spin) { animation: var(--d-name) calc(var(--long, 700ms) * var(--b-pace, 1)) var(--b-soft) var(--wait, 0s) both; } :where(.tlb-tick-list) .tlb__draw[data-drawing="wait"] * { animation-play-state: paused !important; }
:where(.tlb-tick-list) .tlb__draw .d-rise { --d-name: tlb-d-rise; --long: 700ms; } :where(.tlb-tick-list) .tlb__draw .d-pop { --d-name: tlb-d-pop; --long: 620ms; } :where(.tlb-tick-list) .tlb__draw[data-drawing] .d-pop { animation-timing-function: cubic-bezier(0.3, 1.7, 0.5, 1) !important; } :where(.tlb-tick-list) .tlb__draw .d-drop { --d-name: tlb-d-drop; --long: 900ms; } :where(.tlb-tick-list) .tlb__draw[data-drawing] .d-drop { animation-timing-function: linear !important; } :where(.tlb-tick-list) .tlb__draw .d-ring { --d-name: tlb-d-ring; --long: 1100ms; } :where(.tlb-tick-list) .tlb__draw .d-grow { --d-name: tlb-d-grow; --long: 700ms; } :where(.tlb-tick-list) .tlb__draw .d-stamp { --d-name: tlb-d-stamp; --long: 560ms; } :where(.tlb-tick-list) .tlb__draw[data-drawing] .d-stamp { animation-timing-function: cubic-bezier(0.3, 1.5, 0.5, 1) !important; } :where(.tlb-tick-list) .tlb__draw .d-pen { --d-name: tlb-d-pen; --long: 620ms; } :where(.tlb-tick-list) .tlb__draw[data-drawing] .d-pen { animation-timing-function: var(--b-move) !important; } :where(.tlb-tick-list) .tlb__draw .d-out { --d-name: tlb-d-out; --long: 900ms; } :where(.tlb-tick-list) .tlb__draw .d-seek { --d-name: tlb-d-seek; --long: 1300ms; } :where(.tlb-tick-list) .tlb__draw[data-drawing] .d-seek { animation-timing-function: var(--b-move) !important; } :where(.tlb-tick-list) .tlb__draw .d-reveal { --d-name: tlb-d-reveal; --long: 1200ms; } :where(.tlb-tick-list) .tlb__draw[data-drawing] .d-reveal { animation-timing-function: var(--b-move) !important; } :where(.tlb-tick-list) .tlb__draw .d-roll { --d-name: tlb-d-roll; --long: 1200ms; } :where(.tlb-tick-list) .tlb__draw[data-drawing] .d-roll { animation-timing-function: var(--b-move) !important; } :where(.tlb-tick-list) .tlb__draw .d-write { --d-name: tlb-d-write; --long: 1400ms; } :where(.tlb-tick-list) .tlb__draw[data-drawing] .d-write { animation-timing-function: var(--b-move) !important; } :where(.tlb-tick-list) .tlb__draw .d-sway { --d-name: tlb-d-sway; --long: 1500ms; } :where(.tlb-tick-list) .tlb__draw[data-drawing] .d-sway { animation-timing-function: ease-in-out !important; } :where(.tlb-tick-list) .tlb__draw .d-slide { --d-name: tlb-d-slide; --long: 900ms; } :where(.tlb-tick-list) .tlb__draw .d-spin { --d-name: tlb-d-spin; --long: 1100ms; } :where(.tlb-tick-list) .tlb__draw[data-drawing] .d-spin { animation-timing-function: var(--b-move) !important; }
/* On a painted wall the two colours change places, so it stands out from it. */
:where(.tlb-tick-list) .tlb__draw--wall { --d-a: var(--b-two, color-mix(in oklab, var(--b-accent) 46%, #ffffff)); --d-b: color-mix(in oklab, var(--b-accent) 62%, #ffffff); }
/* By a heading: above it on a phone, in front of it where there is room. */
:where(.tlb-tick-list) .tlb__head:has(> .tlb__draw) { --draw: clamp(104px, 12cqi, 156px); display: grid; column-gap: clamp(20px, 2.6cqi, 36px); } :where(.tlb-tick-list) .tlb__head > .tlb__draw { margin-bottom: 16px; } @container (min-width: 620px) { :where(.tlb-tick-list) .tlb__head:has(> .tlb__draw) { grid-template-columns: auto minmax(0, 1fr); align-items: end; } :where(.tlb-tick-list) .tlb__head > .tlb__draw { grid-row: 1 / span 2; align-self: center; margin-bottom: 0; } :where(.tlb-tick-list) .tlb__head:has(> .tlb__draw) > .tlb__text { align-self: start; } :where(.tlb-tick-list) .tlb__head:has(> .tlb__draw):not(:has(> .tlb__text)) > .tlb__title { align-self: center; } }
@media (hover: hover) and (pointer: fine) { :where(.tlb-tick-list) :is(li, article, a, details, .tlb__drawn):hover > .tlb__draw, :where(.tlb-tick-list) :is(li, article, a):hover > * > .tlb__draw { transform: translateY(-4px) rotate(-3deg) scale(1.04); } }
@media (prefers-reduced-motion: reduce) { :where(.tlb-tick-list) .tlb__draw { transform: none !important; } :where(.tlb-tick-list) .tlb__draw * { animation: none !important; } }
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
.tlb.tlb-tick-list { max-width: 480px; margin-inline: auto; padding: clamp(20px, 3vw, 32px); border-radius: var(--b-round); background: var(--b-pane, var(--b-card)); box-shadow: var(--b-rim, 0 0 #0000), 0 0 0 1px color-mix(in srgb, var(--b-fg) 7%, transparent), 0 1px 2px rgba(10, 20, 28, 0.05), 0 16px 40px -20px rgba(10, 20, 28, 0.24); -webkit-backdrop-filter: var(--b-lens, none); backdrop-filter: var(--b-lens, none); }
.tlb-tick-list__top { display: flex; align-items: baseline; justify-content: space-between; gap: 16px; } .tlb-tick-list__top h3 { font-family: var(--b-heading, inherit); font-size: calc(clamp(24px, 6cqi, 30px) * var(--b-scale, 1)); font-weight: 550; line-height: 1.1; letter-spacing: -0.036em; text-wrap: balance; } .tlb-tick-list__top p { flex: none; color: var(--_soft); font-size: 17px; font-variant-numeric: tabular-nums; } .tlb-tick-list .tlb__draw { --draw: 112px; margin: 0 auto 16px; } .tlb-tick-list__line { height: 8px; margin-top: 16px; border-radius: 99px; background: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); overflow: clip; } .tlb-tick-list__line i { display: block; height: 100%; border-radius: inherit; background: var(--b-accent); transform: translateX(calc((var(--at, 0) - 1) * 100%)); transition: transform var(--b-in) var(--b-soft); box-shadow: var(--b-gleam, none); } .tlb-tick-list__list { margin-top: 12px; } .tlb-tick-list__list label { position: relative; display: flex; align-items: center; gap: 16px; min-height: 56px; padding-block: 12px; font-size: 18px; line-height: 1.35; cursor: pointer; } .tlb-tick-list__list li + li { border-top: 1px solid var(--_line); } .tlb-tick-list__list input { position: absolute; z-index: 1; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: pointer; } .tlb-tick-list__list label > span { position: relative; transition: color var(--b-open) ease; } .tlb-tick-list__list label:has(:checked) > span { color: var(--_soft); }
.tlb-tick-list__list i { flex: none; position: relative; display: grid; place-items: center; width: 28px; height: 28px; border-radius: 10px; box-shadow: inset 0 0 0 2px color-mix(in srgb, var(--b-fg) 34%, var(--b-card)); color: var(--b-on); transition: box-shadow var(--b-tone) ease; } .tlb-tick-list__list i::before { content: ""; position: absolute; inset: 0; border-radius: inherit; background: var(--b-accent); opacity: 0; transform: scale(0.7); transition: opacity var(--b-tone) ease, transform var(--b-shut) var(--b-soft); box-shadow: var(--b-gleam, none); } .tlb-tick-list__list label:has(:checked) i::before { opacity: 1; transform: none; } .tlb-tick-list__list i svg { position: relative; } .tlb-tick-list__list path { stroke-dasharray: 1; stroke-dashoffset: 1; transition: stroke-dashoffset var(--b-open) var(--b-soft); } .tlb-tick-list__list label:has(:checked) path { stroke-dashoffset: 0; } .tlb-tick-list__list label:has(:focus-visible) i { outline: none; box-shadow: var(--_reach) !important; } @media (forced-colors: active) { .tlb-tick-list__list label:has(:checked) i { outline: 2px solid Highlight; } }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-tick-list:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-tick-list:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-tick-list:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
.tlb-tick-list:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) :where(.tlb-tick-list) .tlb__draw {  transform: none !important; }.tlb-tick-list:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) :where(.tlb-tick-list) .tlb__draw * {  animation: none !important; }
`;

/** The drawings. Name one, or hand over an SVG of your own as text. They take the colours of the page. */
const drawings = {
  "podium": "<svg viewBox=\"0 0 160 160\"><defs><radialGradient id=\"~g\"><stop offset=\"0\" stop-opacity=\".34\"/><stop offset=\".55\" stop-opacity=\".12\"/><stop offset=\"1\" stop-opacity=\"0\"/></radialGradient><linearGradient id=\"~b\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"b1\"/><stop class=\"b2\" offset=\".48\"/><stop class=\"b3\" offset=\"1\"/></linearGradient><linearGradient id=\"~a\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"a1\"/><stop class=\"a2\" offset=\".48\"/><stop class=\"a3\" offset=\"1\"/></linearGradient><linearGradient id=\"~p\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"p1\"/><stop class=\"p2\" offset=\".48\"/><stop class=\"p3\" offset=\"1\"/></linearGradient><linearGradient id=\"~k\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"k1\"/><stop class=\"k2\" offset=\".48\"/><stop class=\"k3\" offset=\"1\"/></linearGradient></defs><ellipse cx=\"80\" cy=\"146\" rx=\"78.4\" ry=\"8\" fill=\"url(#~g)\"/><g class=\"d-over\"><rect x=\"12\" y=\"98\" width=\"50\" height=\"46\" rx=\"7\" fill=\"url(#~b)\"/><rect x=\"98\" y=\"110\" width=\"50\" height=\"34\" rx=\"7\" fill=\"url(#~b)\"/></g><rect x=\"15\" y=\"100.5\" width=\"44\" height=\"5\" rx=\"2.5\" fill=\"#fff\" fill-opacity=\".36\"/><rect x=\"101\" y=\"112.5\" width=\"44\" height=\"5\" rx=\"2.5\" fill=\"#fff\" fill-opacity=\".32\"/><path d=\"M31 116a5.500 5.500 0 1 1 9.300 4L31 129.500h11\" fill=\"none\" stroke=\"var(--d-p)\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M118 122.500h9.500l-5 5.500a4.600 4.600 0 1 1-4.600 6.500\" fill=\"none\" stroke=\"var(--d-p)\" stroke-width=\"4.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><g class=\"d-grow\" style=\"transform-origin: 80px 144px\"><g class=\"d-over\"><rect x=\"54\" y=\"74\" width=\"52\" height=\"70\" rx=\"8\" fill=\"url(#~a)\"/></g><rect x=\"57\" y=\"77\" width=\"46\" height=\"6\" rx=\"3\" fill=\"#fff\" fill-opacity=\".42\"/><path d=\"m74.500 101.500 7-5v28\" fill=\"none\" stroke=\"var(--d-p)\" stroke-width=\"6.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g class=\"d-drop\" style=\"--wait: .25s\"><g class=\"d-over\"><g transform=\"translate(80 74) scale(0.96)\"><rect x=\"-23\" y=\"-34\" width=\"46\" height=\"34\" rx=\"4\" fill=\"url(#~p)\"/><rect x=\"-23\" y=\"-34\" width=\"46\" height=\"34\" rx=\"4\" fill=\"var(--d-a)\" fill-opacity=\".13\"/><rect x=\"-18\" y=\"-19\" width=\"19\" height=\"13\" rx=\"2.5\" fill=\"url(#~b)\"/><path d=\"M-18 -8.500-7.500 -19h7L-12.500 -6h-3a2.500 2.500 0 0 1-2.500-2.500Z\" fill=\"#fff\" fill-opacity=\".4\"/><rect x=\"6\" y=\"-20\" width=\"12\" height=\"20\" rx=\"2.5\" fill=\"url(#~k)\"/><circle cx=\"15\" cy=\"-9.5\" r=\"1.3\" fill=\"var(--d-a)\"/><g class=\"d-over\"><path d=\"M-24.5 -45h12.250L-14 -32v3a7 7 0 0 1-14 0v-3Z\" fill=\"url(#~a)\"/><path d=\"M-12.25 -45h12.250L0 -32v3a7 7 0 0 1-14 0v-3Z\" fill=\"url(#~p)\"/><path d=\"M0 -45h12.250L14 -32v3a7 7 0 0 1-14 0v-3Z\" fill=\"url(#~a)\"/><path d=\"M12.25 -45h12.250L28 -32v3a7 7 0 0 1-14 0v-3Z\" fill=\"url(#~p)\"/><rect x=\"-25.5\" y=\"-48\" width=\"51\" height=\"5.6\" rx=\"2.8\" fill=\"url(#~a)\"/></g></g></g></g><g class=\"d-pop\" style=\"transform-origin: 80px 14px; --wait: .75s\"><path d=\"M80 6.5L82.3 11.8L88.1 12.4L83.8 16.2L85 21.9L80 19L75 21.9L76.2 16.2L71.9 12.4L77.7 11.8Z\" fill=\"url(#~a)\" stroke=\"var(--d-a)\" stroke-width=\"2.89\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g></svg>",
  "notes": "<svg viewBox=\"0 0 160 160\"><defs><radialGradient id=\"~g\"><stop offset=\"0\" stop-opacity=\".34\"/><stop offset=\".55\" stop-opacity=\".12\"/><stop offset=\"1\" stop-opacity=\"0\"/></radialGradient><linearGradient id=\"~a\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"a1\"/><stop class=\"a2\" offset=\".48\"/><stop class=\"a3\" offset=\"1\"/></linearGradient><linearGradient id=\"~p\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"p1\"/><stop class=\"p2\" offset=\".48\"/><stop class=\"p3\" offset=\"1\"/></linearGradient><linearGradient id=\"~b\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"b1\"/><stop class=\"b2\" offset=\".48\"/><stop class=\"b3\" offset=\"1\"/></linearGradient><linearGradient id=\"~k\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"k1\"/><stop class=\"k2\" offset=\".48\"/><stop class=\"k3\" offset=\"1\"/></linearGradient></defs><ellipse cx=\"78\" cy=\"148\" rx=\"62.7\" ry=\"8\" fill=\"url(#~g)\"/><g transform=\"rotate(-5 76 82)\"><g class=\"d-over\"><rect x=\"29\" y=\"24\" width=\"92\" height=\"118\" rx=\"12\" fill=\"url(#~a)\"/></g><rect x=\"33\" y=\"18\" width=\"88\" height=\"117\" rx=\"11\" fill=\"url(#~p)\"/><path d=\"M44 18h10v117H44a11 11 0 0 1-11-11V29a11 11 0 0 1 11-11Z\" fill=\"url(#~b)\"/><path d=\"M27.500 34h11\" fill=\"none\" stroke=\"var(--d-k)\" stroke-width=\"4.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M27.500 52h11\" fill=\"none\" stroke=\"var(--d-k)\" stroke-width=\"4.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M27.500 70h11\" fill=\"none\" stroke=\"var(--d-k)\" stroke-width=\"4.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M27.500 88h11\" fill=\"none\" stroke=\"var(--d-k)\" stroke-width=\"4.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M27.500 106h11\" fill=\"none\" stroke=\"var(--d-k)\" stroke-width=\"4.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M27.500 121h11\" fill=\"none\" stroke=\"var(--d-k)\" stroke-width=\"4.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"65\" y=\"34\" width=\"36\" height=\"9\" rx=\"4.5\" fill=\"url(#~k)\"/><path d=\"M67 60h40M67 76h32M67 92h40\" fill=\"none\" stroke=\"var(--d-k)\" stroke-opacity=\".13\" stroke-width=\"4.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M67 60h40\" fill=\"none\" stroke=\"var(--d-a)\" stroke-width=\"4.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"d-pen\" pathLength=\"1\"/><path d=\"M67 76h32\" fill=\"none\" stroke=\"var(--d-a)\" stroke-width=\"4.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"d-pen\" style=\"--wait: .3s\" pathLength=\"1\"/></g><g class=\"d-write\" style=\"\"><g transform=\"rotate(38 108 103)\"><g class=\"d-over\"><path d=\"M101 87h14l-7 16Z\" fill=\"url(#~p)\"/><path d=\"M105.3 96.8h5.400L108 103Z\" fill=\"var(--d-k)\"/><rect x=\"101\" y=\"41\" width=\"14\" height=\"47\" fill=\"url(#~a)\"/><rect x=\"101\" y=\"41\" width=\"4.7\" height=\"47\" fill=\"#fff\" fill-opacity=\".34\"/><rect x=\"110.7\" y=\"41\" width=\"4.3\" height=\"47\" fill=\"#000\" fill-opacity=\".16\"/><rect x=\"101\" y=\"33\" width=\"14\" height=\"9\" fill=\"url(#~p)\"/><rect x=\"101\" y=\"35.5\" width=\"14\" height=\"1.6\" fill=\"var(--d-k)\" fill-opacity=\".3\"/><rect x=\"101\" y=\"38.7\" width=\"14\" height=\"1.6\" fill=\"var(--d-k)\" fill-opacity=\".3\"/><path d=\"M101 33v-3a7 7 0 0 1 14 0v3Z\" fill=\"url(#~b)\"/></g></g></g></svg>",
  "quote": "<svg viewBox=\"0 0 160 160\"><defs><radialGradient id=\"~g\"><stop offset=\"0\" stop-opacity=\".34\"/><stop offset=\".55\" stop-opacity=\".12\"/><stop offset=\"1\" stop-opacity=\"0\"/></radialGradient><linearGradient id=\"~p\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"p1\"/><stop class=\"p2\" offset=\".48\"/><stop class=\"p3\" offset=\"1\"/></linearGradient><linearGradient id=\"~b\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"b1\"/><stop class=\"b2\" offset=\".48\"/><stop class=\"b3\" offset=\"1\"/></linearGradient><linearGradient id=\"~k\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"k1\"/><stop class=\"k2\" offset=\".48\"/><stop class=\"k3\" offset=\"1\"/></linearGradient><linearGradient id=\"~a\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"a1\"/><stop class=\"a2\" offset=\".48\"/><stop class=\"a3\" offset=\"1\"/></linearGradient></defs><ellipse cx=\"78\" cy=\"149\" rx=\"56\" ry=\"8\" fill=\"url(#~g)\"/><g transform=\"rotate(4 78 80)\"><g class=\"d-over\"><path d=\"M33 24a12 12 0 0 1 12-12h53l26 26v90a12 12 0 0 1-12 12H45a12 12 0 0 1-12-12Z\" fill=\"url(#~p)\"/></g><g class=\"d-over\"><path d=\"M98 12l26 26h-16a10 10 0 0 1-10-10Z\" fill=\"url(#~b)\"/></g><rect x=\"46\" y=\"28\" width=\"34\" height=\"9\" rx=\"4.5\" fill=\"url(#~k)\"/><path d=\"M48 54h34M48 68h26M48 82h30\" fill=\"none\" stroke=\"var(--d-k)\" stroke-opacity=\".2\" stroke-width=\"4.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M98 54h12M98 68h12M98 82h12\" fill=\"none\" stroke=\"var(--d-k)\" stroke-opacity=\".48\" stroke-width=\"4.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"45\" y=\"96\" width=\"67\" height=\"27\" rx=\"9\" fill=\"var(--d-a)\" fill-opacity=\".24\"/><rect x=\"53\" y=\"105\" width=\"20\" height=\"9\" rx=\"4.5\" fill=\"url(#~k)\"/><g class=\"d-pop\" style=\"transform-origin: 97px 109px; --wait: .2s\"><rect x=\"84\" y=\"104.5\" width=\"21\" height=\"10\" rx=\"5\" fill=\"url(#~a)\"/></g></g><g class=\"d-stamp\" style=\"transform-origin: 121px 122px; --wait: .5s\"><g class=\"d-over\"><circle cx=\"121\" cy=\"122\" r=\"22\" fill=\"url(#~b)\"/><circle cx=\"121\" cy=\"122\" r=\"16.9\" fill=\"#fff\" fill-opacity=\".14\"/></g><path d=\"m111.8 122.7 6.6 6.8 12.8-13.9\" fill=\"none\" stroke=\"var(--d-p)\" stroke-width=\"5.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"d-pen\" style=\"--wait: calc(.5s + .26s)\" pathLength=\"1\"/></g></svg>",
  "answer": "<svg viewBox=\"0 0 160 160\"><defs><radialGradient id=\"~g\"><stop offset=\"0\" stop-opacity=\".34\"/><stop offset=\".55\" stop-opacity=\".12\"/><stop offset=\"1\" stop-opacity=\"0\"/></radialGradient><linearGradient id=\"~p\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"p1\"/><stop class=\"p2\" offset=\".48\"/><stop class=\"p3\" offset=\"1\"/></linearGradient><linearGradient id=\"~b\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"b1\"/><stop class=\"b2\" offset=\".48\"/><stop class=\"b3\" offset=\"1\"/></linearGradient><linearGradient id=\"~k\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"k1\"/><stop class=\"k2\" offset=\".48\"/><stop class=\"k3\" offset=\"1\"/></linearGradient><linearGradient id=\"~a\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"a1\"/><stop class=\"a2\" offset=\".48\"/><stop class=\"a3\" offset=\"1\"/></linearGradient></defs><ellipse cx=\"78\" cy=\"148\" rx=\"58.2\" ry=\"8\" fill=\"url(#~g)\"/><g class=\"d-over\"><path d=\"M26 16h94a16 16 0 0 1 16 16v68a16 16 0 0 1-16 16H50L33.4 129.9a2.600 2.600 0 0 1-4.400-1.900V116h-3a16 16 0 0 1-16-16v-68a16 16 0 0 1 16-16Z\" fill=\"url(#~p)\"/></g><g transform=\"translate(66 97) scale(1.24)\"><rect x=\"-23\" y=\"-34\" width=\"46\" height=\"34\" rx=\"4\" fill=\"url(#~p)\"/><rect x=\"-23\" y=\"-34\" width=\"46\" height=\"34\" rx=\"4\" fill=\"var(--d-a)\" fill-opacity=\".13\"/><rect x=\"-18\" y=\"-19\" width=\"19\" height=\"13\" rx=\"2.5\" fill=\"url(#~b)\"/><path d=\"M-18 -8.500-7.500 -19h7L-12.500 -6h-3a2.500 2.500 0 0 1-2.500-2.500Z\" fill=\"#fff\" fill-opacity=\".4\"/><rect x=\"6\" y=\"-20\" width=\"12\" height=\"20\" rx=\"2.5\" fill=\"url(#~k)\"/><circle cx=\"15\" cy=\"-9.5\" r=\"1.3\" fill=\"var(--d-a)\"/><g class=\"d-over\"><path d=\"M-24.5 -45h12.250L-14 -32v3a7 7 0 0 1-14 0v-3Z\" fill=\"url(#~a)\"/><path d=\"M-12.25 -45h12.250L0 -32v3a7 7 0 0 1-14 0v-3Z\" fill=\"url(#~p)\"/><path d=\"M0 -45h12.250L14 -32v3a7 7 0 0 1-14 0v-3Z\" fill=\"url(#~a)\"/><path d=\"M12.25 -45h12.250L28 -32v3a7 7 0 0 1-14 0v-3Z\" fill=\"url(#~p)\"/><rect x=\"-25.5\" y=\"-48\" width=\"51\" height=\"5.6\" rx=\"2.8\" fill=\"url(#~a)\"/></g></g><g class=\"d-seek\" style=\"--x: -40px; --y: -30px\"><g class=\"d-over\"><path d=\"m125 125 17 18\" fill=\"none\" stroke=\"var(--d-k)\" stroke-width=\"12\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"m130 130.500 11 11.600\" fill=\"none\" stroke=\"var(--d-a)\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"108\" cy=\"106\" r=\"26\" fill=\"url(#~k)\"/><circle cx=\"108\" cy=\"106\" r=\"20\" fill=\"url(#~p)\"/><circle cx=\"108\" cy=\"106\" r=\"20\" fill=\"var(--d-a)\" fill-opacity=\".24\"/></g><path d=\"M108 97.3L110.6 103.2L117 103.9L112.2 108.2L113.6 114.5L108 111.3L102.4 114.5L103.8 108.2L99 103.9L105.4 103.2Z\" fill=\"url(#~a)\" stroke=\"var(--d-a)\" stroke-width=\"3.2300000000000004\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M94.500 102a14.500 14.500 0 0 1 8.500-9.500\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g></svg>",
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
    // One thing becomes another in the same place: the old one thins out as the new one comes into focus over it.
    const breathe = (x: any, change: () => void) => {
      if (!x.getClientRects().length) return change();
      x.breath?.remove();
      const was = x.cloneNode(true);
      was.setAttribute("aria-hidden", "true");
      was.style.cssText += ";position:absolute;margin:0;pointer-events:none;left:" + x.offsetLeft + "px;top:" + x.offsetTop + "px;width:" + x.offsetWidth + "px";
      x.after(was);
      x.breath = was;
      change();
      was.animate([{ opacity: 1, filter: "blur(0px)" }, { opacity: 0, filter: "blur(2px)" }], { duration: slow(150), easing: "ease-out", fill: "forwards" }).finished.then(() => was.remove(), () => was.remove());
      x.animate([{ opacity: 0, filter: "blur(2px)", transform: "translateY(" + far(0.07) + "em)" }, { opacity: 1, filter: "blur(0px)", transform: "none" }], { duration: slow(260), delay: slow(40), easing: SOFT, fill: "backwards" });
    };
    const reel = (x: any, words: string, how: { still(): boolean; pace?: number; spin?: boolean }) => {
      const was: string = x.reel ? x.reel.words : x.textContent;
      if (was === words) return;
      const land = () => { cancelAnimationFrame(x.reel?.frame); x.reel = null; x.textContent = words; x.removeAttribute("aria-busy"); };
      if (how.still() || !was.trim() || !x.getClientRects().length) return land();
      // Not a span: many pages have rules for a span inside a heading or a price, and those would dress the digits too.
      const span = (css: string, text = "") => { const e = document.createElement("bdi"); e.style.cssText = css; e.textContent = text; e.dataset.roll = ""; return e; };
      // What there is in a text, piece by piece, each with a name that says where it belongs.
      const parts = (text: string) => {
        const out: { key: string; text: string; digit: boolean; up: number }[] = [];
        let n = 0;
        for (const [t] of text.matchAll(/\d+(?:[.,]\d+)*|[^\d]+/g)) {
          if (!/\d/.test(t)) { out.push({ key: n + t, text: t, digit: false, up: 0 }); continue; }
          n++;
          const whole = t.replace(/[.,]\d{1,2}$/, "").length;
          [...t].forEach((c, i) => out.push({ key: n + "#" + (i - whole) + (/\d/.test(c) ? "" : c), text: c, digit: /\d/.test(c), up: Number(t.replace(/[.,](?=\d{3})/g, "").replace(",", ".")) }));
        }
        return out;
      };
      let it = x.reel;
      const make = (p: any, open: number) => {
        // A line of its own height, so the digit before and the one after are out of sight however close the lines of this text are.
        const el = span("display:inline-grid;grid-template-columns:100%;justify-items:center;line-height:1.3;padding-block:.12em;margin-block:" + ((it.line - 1.3) / 2 - 0.12) + "em;-webkit-mask-image:linear-gradient(#0000,#000 .2em,#000 calc(100% - .2em),#0000);mask-image:linear-gradient(#0000,#000 .2em,#000 calc(100% - .2em),#0000)");
        const a = span("grid-area:1/1", p.text), b = span("grid-area:1/1");
        el.append(a, b);
        return { el, a, b, digit: p.digit, text: p.text, at: Number(p.text) || 0, v: 0, to: Number(p.text) || 0, open, ov: 0, full: 1, up: p.up };
      };
      if (!it) {
        it = x.reel = { cols: new Map(), room: span("display:inline-flex;align-items:baseline;white-space:pre"), widths: new Map(), frame: 0, last: 0, line: parseFloat(getComputedStyle(x).lineHeight) / parseFloat(getComputedStyle(x).fontSize) || 1.3 };
        for (const p of parts(was)) { const c = make(p, 1); it.cols.set(p.key, c); it.room.append(c.el); }
        x.setAttribute("aria-busy", "true");
        x.replaceChildren(it.room);
      }
      it.words = words;
      const wide = (t: string) => {
        if (!it.widths.has(t)) { const m = span("position:absolute;visibility:hidden;white-space:pre", t); it.room.append(m); it.widths.set(t, m.getBoundingClientRect().width / (it.room.getBoundingClientRect().height / it.room.offsetHeight || 1)); m.remove(); }
        return it.widths.get(t);
      };
      const next = parts(words), keys = new Set(next.map((p) => p.key));
      let before: any = null;
      for (const p of next) {
        let c = it.cols.get(p.key);
        if (!c) { c = make(p.digit ? { ...p, text: "0" } : p, 0); it.cols.set(p.key, c); if (before) before.el.after(c.el); else it.room.prepend(c.el); }
        if (p.digit) { const d = Number(p.text), more = how.spin && before?.digit ? 10 : 0, now = Math.round(c.at), here = ((now % 10) + 10) % 10; c.to = now + (p.up >= c.up ? ((d - here + 10) % 10) + more : -((here - d + 10) % 10)); c.up = p.up; }
        c.full = 1;
        before = c;
      }
      it.cols.forEach((c: any, key: string) => { if (!keys.has(key)) c.full = 0; });
      // Lands without a bounce. The places further left take a little longer, so they follow one another.
      const pull = (at: number, v: number, to: number, w: number, dt: number) => { const d = at - to, e = Math.exp(-w * dt), k = (v + w * d) * dt; return [to + (d + k) * e, (v - w * k) * e] as const; };
      const step = (t: number) => {
        const dt = it.last ? Math.min(0.034, (t - it.last) / 1000) : 0.008;
        it.last = t;
        let busy = false, i = it.cols.size;
        it.cols.forEach((c: any, key: string) => {
          const w = (12.5 - Math.min(5, --i) * 0.7) / (how.pace ?? 1);
          [c.open, c.ov] = pull(c.open, c.ov, c.full, w * 1.2, dt);
          if (c.digit) [c.at, c.v] = pull(c.at, c.v, c.to, w, dt);
          if (Math.abs(c.open - c.full) > 0.004 || Math.abs(c.at - c.to) > 0.004) busy = true;
          else if (!c.full) { c.el.remove(); it.cols.delete(key); return; }
          let size = 0;
          if (c.digit) {
            const low = Math.floor(c.at + 0.002), f = Math.max(0, c.at - low), one = String(((low % 10) + 10) % 10), two = String((((low + 1) % 10) + 10) % 10);
            if (c.a.textContent !== one) c.a.textContent = one;
            if (c.b.textContent !== two) c.b.textContent = two;
            c.a.style.transform = "translateY(" + -f * 100 + "%)";
            c.b.style.transform = "translateY(" + (1 - f) * 100 + "%)";
            size = wide(one) * (1 - f) + wide(two) * f;
          } else size = wide(c.text);
          c.el.style.width = size * c.open + "px";
          c.el.style.opacity = String(Math.min(1, c.open));
        });
        if (busy && x.isConnected) it.frame = requestAnimationFrame(step); else { words = it.words; land(); }
      };
      if (!it.frame) step(performance.now());
    };
    // A number that changes rolls to its new value, one place at a time, like a counter. With less motion the old one fades into the new one.
    const roll = (x: any, words: string, pace = 1, spin = false) => {
      const was = x.reel?.words ?? x.textContent;
      if (was === words) return;
      if (far(1) && /\d/.test(was) && /\d/.test(words)) return reel(x, words, { still, pace: slow(pace), spin });
      if (x.reel) { x.textContent = x.reel.words; cancelAnimationFrame(x.reel.frame); x.reel = null; x.removeAttribute("aria-busy"); }
      breathe(x, () => { x.textContent = words; });
    };
    const q = (n: string) => root.querySelector("[data-" + n + "]"), set = q("set").dataset, say = q("say"), items = set.items.split("\n").map((t: string) => t.trim()).filter(Boolean).slice(0, 8) as string[], key = "ticks:" + set.title, demo = (window as any).tlbDemo;
    let kept: string[] = []; try { kept = demo ? items.slice(0, 1) : JSON.parse(localStorage.getItem(key) ?? "[]"); } catch { /* Then it starts with nothing ticked. */ }
    q("list").replaceChildren(...items.map((t) => { const li = document.createElement("li"), l = document.createElement("label"); l.append(Object.assign(document.createElement("input"), { type: "checkbox", value: t, checked: kept.includes(t) })); l.insertAdjacentHTML("beforeend", '<i aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20"><path pathLength="1" d="m5.500 12.500 4.200 4.200L18.500 7.500" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path></svg></i>'); l.append(Object.assign(document.createElement("span"), { textContent: t })); li.append(l); return li; }));
    const look = (first = false) => {
      const on = [...root.querySelectorAll("input:checked")].map((x: any) => x.value), words = on.length === items.length ? set.done : on.length + " " + set.of + " " + items.length;
      q("line").style.setProperty("--at", String(on.length / items.length));
      if (first) say.textContent = words; else { roll(say, words); try { if (!demo) localStorage.setItem(key, JSON.stringify(on)); } catch { /* It lasts as long as the page does. */ } root.dispatchEvent(new CustomEvent("ticked", { bubbles: true, detail: { done: on, left: items.length - on.length } })); }
    };
    root.addEventListener("change", () => look(), { signal });
    look(true);
    // A drawing plays once, the first time it is seen.
    const draws = [...root.querySelectorAll("[data-drawing]")] as any[];
    if (draws.length && "IntersectionObserver" in window && !rests()) {
      const sees = new IntersectionObserver((seen) => seen.forEach((e: any) => { if (e.isIntersecting) { sees.unobserve(e.target); e.target.dataset.drawing = "go"; } }), { threshold: 0.6 });
      draws.forEach((x) => { x.dataset.drawing = "wait"; sees.observe(x); });
      signal.addEventListener("abort", () => sees.disconnect());
    }
}

export type TickListProps = Omit<ComponentProps<"section">, "children" | "title" | "items" | "of" | "done" | "draw1"> & {
  /** Title. */
  title?: string;
  /** Checklist items. One per line, eight at most. */
  items?: string;
  /** Text between the numbers. */
  of?: string;
  /** Completed message. */
  done?: string;
  /** Drawing. Leave empty to hide it. */
  draw1?: DrawingName | (string & {});
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function TickList({
  title = "Before we arrive",
  items = "Clear the driveway\nTake items off the windowsills\nKeep pets outside or in one room\nLeave a key or door code",
  of = "of",
  done = "All done. See you soon.",
  draw1 = "",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: TickListProps) {
  const ref = useRef<HTMLElement>(null);
  const uid = useId();
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [title, items, of, done, draw1]);
  return (
    <section {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-tick-list", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties}>
      <style href="tlb-tick-list-084e454c" precedence="tlb">
        {css}
      </style>
      <div data-set="" data-id={uid} data-title={title} data-items={items} data-of={of} data-done={done}>
        {draw1 ? (
          <span className="tlb__draw" data-drawing="" aria-hidden="true" dangerouslySetInnerHTML={{ __html: drawn(draw1, uid + "draw1") }} />
        ) : null}
        <div className="tlb-tick-list__top">
          <h3 id={`${uid}-t`}>{title}</h3>
          <p role="status">
            <span data-say=""></span>
          </p>
        </div>
        <div className="tlb-tick-list__line" aria-hidden="true" data-line="">
          <i></i>
        </div>
        <ul className="tlb-tick-list__list" aria-labelledby={`${uid}-t`} data-list=""></ul>
      </div>
    </section>
  );
}
