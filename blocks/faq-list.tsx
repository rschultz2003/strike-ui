// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useId, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-faq-list { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-faq-list[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-faq-list[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-faq-list { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-faq-list { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-faq-list[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-faq-list[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-faq-list { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-faq-list[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-faq-list[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-faq-list { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-faq-list { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-faq-list[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-faq-list[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-faq-list, .tlb-faq-list *, .tlb-faq-list *::before, .tlb-faq-list *::after { box-sizing: border-box; }
.tlb-faq-list :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-faq-list :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-faq-list :where(label) { display: inline; } .tlb-faq-list :where(table) { box-shadow: none; }
.tlb-faq-list :where(ul, ol) { list-style: none; }
.tlb-faq-list :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-faq-list :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-faq-list :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-faq-list :where(img, svg, video) { display: block; max-width: 100%; } .tlb-faq-list :where(img, video) { height: auto; }
.tlb-faq-list [hidden] { display: none !important; }
:where(.tlb-faq-list) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-faq-list) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-faq-list) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-faq-list) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-faq-list ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-faq-list .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-faq-list .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-faq-list .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-faq-list .tlb__btn:active { transform: scale(var(--_press)); } .tlb-faq-list .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-faq-list .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-faq-list .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-faq-list :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-faq-list :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-faq-list :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-faq-list :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-faq-list :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-faq-list :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-faq-list) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-faq-list) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-faq-list) .tlb__in { --_side: 14px; } .tlb-faq-list .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-faq-list, .tlb-faq-list *, .tlb-faq-list *::before, .tlb-faq-list *::after, .tlb-faq-list *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-faq-list.tlb-faq-list { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-faq-list :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-faq-list .tlb__btn { border: 1px solid ButtonText; } }
/*! drawings */
:where(.tlb-faq-list) .tlb__draw { --d-a: var(--b-accent); --d-b: var(--b-two, color-mix(in oklab, var(--b-accent) 46%, #ffffff)); --d-k: color-mix(in oklab, var(--b-accent) 14%, #10151f); --d-p: color-mix(in oklab, #ffffff 95%, var(--b-accent)); display: block; flex: none; width: var(--draw, 96px); aspect-ratio: 1; transition: transform var(--b-open) var(--b-soft); } :where(.tlb-faq-list) .tlb__draw svg { display: block; width: 100%; height: 100%; overflow: visible; }
@supports (color: oklch(from red l c h)) { :where(.tlb-faq-list) .tlb__draw { --d-b: var(--b-two, oklch(from var(--b-accent) max(l, 0.76) min(c, 0.13) calc(h + 165))); } }
:where(.tlb-faq-list) .tlb__draw .a1 { stop-color: color-mix(in oklab, #ffffff 30%, var(--d-a)); stop-color: oklch(from var(--d-a) calc(l + 0.09) calc(c + min(c, 0)) calc(h + 14)); } :where(.tlb-faq-list) .tlb__draw .a2 { stop-color: var(--d-a); } :where(.tlb-faq-list) .tlb__draw .a3 { stop-color: color-mix(in oklab, #000000 20%, var(--d-a)); stop-color: oklch(from var(--d-a) calc(l + -0.13) calc(c + min(c, 0.015)) calc(h + -16)); }
:where(.tlb-faq-list) .tlb__draw .b1 { stop-color: color-mix(in oklab, #ffffff 32%, var(--d-b)); stop-color: oklch(from var(--d-b) calc(l + 0.09) calc(c + min(c, 0)) calc(h + 12)); } :where(.tlb-faq-list) .tlb__draw .b2 { stop-color: var(--d-b); } :where(.tlb-faq-list) .tlb__draw .b3 { stop-color: color-mix(in oklab, #000000 20%, var(--d-b)); stop-color: oklch(from var(--d-b) calc(l + -0.13) calc(c + min(c, 0.015)) calc(h + -14)); }
:where(.tlb-faq-list) .tlb__draw .k1 { stop-color: color-mix(in oklab, #ffffff 22%, var(--d-k)); } :where(.tlb-faq-list) .tlb__draw .k2 { stop-color: var(--d-k); } :where(.tlb-faq-list) .tlb__draw .k3 { stop-color: color-mix(in oklab, #000000 34%, var(--d-k)); }
:where(.tlb-faq-list) .tlb__draw .p1 { stop-color: #ffffff; } :where(.tlb-faq-list) .tlb__draw .p2 { stop-color: color-mix(in oklab, #ffffff 72%, var(--d-p)); } :where(.tlb-faq-list) .tlb__draw .p3 { stop-color: color-mix(in oklab, #7d86a6 24%, var(--d-p)); }
:where(.tlb-faq-list) .tlb__draw .d-over { filter: drop-shadow(0 2.500px 3px rgba(6, 12, 28, 0.3)); } :where(.tlb-faq-list) .tlb__draw .d-pen { stroke-dasharray: 1; }
:where(.tlb-faq-list) .tlb__draw:is([data-drawing="wait"], [data-drawing="go"]) :is(.d-rise, .d-pop, .d-drop, .d-ring, .d-grow, .d-stamp, .d-pen, .d-out, .d-seek, .d-reveal, .d-roll, .d-write, .d-sway, .d-slide, .d-spin) { animation: var(--d-name) calc(var(--long, 700ms) * var(--b-pace, 1)) var(--b-soft) var(--wait, 0s) both; } :where(.tlb-faq-list) .tlb__draw[data-drawing="wait"] * { animation-play-state: paused !important; }
:where(.tlb-faq-list) .tlb__draw .d-rise { --d-name: tlb-d-rise; --long: 700ms; } :where(.tlb-faq-list) .tlb__draw .d-pop { --d-name: tlb-d-pop; --long: 620ms; } :where(.tlb-faq-list) .tlb__draw[data-drawing] .d-pop { animation-timing-function: cubic-bezier(0.3, 1.7, 0.5, 1) !important; } :where(.tlb-faq-list) .tlb__draw .d-drop { --d-name: tlb-d-drop; --long: 900ms; } :where(.tlb-faq-list) .tlb__draw[data-drawing] .d-drop { animation-timing-function: linear !important; } :where(.tlb-faq-list) .tlb__draw .d-ring { --d-name: tlb-d-ring; --long: 1100ms; } :where(.tlb-faq-list) .tlb__draw .d-grow { --d-name: tlb-d-grow; --long: 700ms; } :where(.tlb-faq-list) .tlb__draw .d-stamp { --d-name: tlb-d-stamp; --long: 560ms; } :where(.tlb-faq-list) .tlb__draw[data-drawing] .d-stamp { animation-timing-function: cubic-bezier(0.3, 1.5, 0.5, 1) !important; } :where(.tlb-faq-list) .tlb__draw .d-pen { --d-name: tlb-d-pen; --long: 620ms; } :where(.tlb-faq-list) .tlb__draw[data-drawing] .d-pen { animation-timing-function: var(--b-move) !important; } :where(.tlb-faq-list) .tlb__draw .d-out { --d-name: tlb-d-out; --long: 900ms; } :where(.tlb-faq-list) .tlb__draw .d-seek { --d-name: tlb-d-seek; --long: 1300ms; } :where(.tlb-faq-list) .tlb__draw[data-drawing] .d-seek { animation-timing-function: var(--b-move) !important; } :where(.tlb-faq-list) .tlb__draw .d-reveal { --d-name: tlb-d-reveal; --long: 1200ms; } :where(.tlb-faq-list) .tlb__draw[data-drawing] .d-reveal { animation-timing-function: var(--b-move) !important; } :where(.tlb-faq-list) .tlb__draw .d-roll { --d-name: tlb-d-roll; --long: 1200ms; } :where(.tlb-faq-list) .tlb__draw[data-drawing] .d-roll { animation-timing-function: var(--b-move) !important; } :where(.tlb-faq-list) .tlb__draw .d-write { --d-name: tlb-d-write; --long: 1400ms; } :where(.tlb-faq-list) .tlb__draw[data-drawing] .d-write { animation-timing-function: var(--b-move) !important; } :where(.tlb-faq-list) .tlb__draw .d-sway { --d-name: tlb-d-sway; --long: 1500ms; } :where(.tlb-faq-list) .tlb__draw[data-drawing] .d-sway { animation-timing-function: ease-in-out !important; } :where(.tlb-faq-list) .tlb__draw .d-slide { --d-name: tlb-d-slide; --long: 900ms; } :where(.tlb-faq-list) .tlb__draw .d-spin { --d-name: tlb-d-spin; --long: 1100ms; } :where(.tlb-faq-list) .tlb__draw[data-drawing] .d-spin { animation-timing-function: var(--b-move) !important; }
/* On a painted wall the two colours change places, so it stands out from it. */
:where(.tlb-faq-list) .tlb__draw--wall { --d-a: var(--b-two, color-mix(in oklab, var(--b-accent) 46%, #ffffff)); --d-b: color-mix(in oklab, var(--b-accent) 62%, #ffffff); }
/* By a heading: above it on a phone, in front of it where there is room. */
:where(.tlb-faq-list) .tlb__head:has(> .tlb__draw) { --draw: clamp(104px, 12cqi, 156px); display: grid; column-gap: clamp(20px, 2.6cqi, 36px); } :where(.tlb-faq-list) .tlb__head > .tlb__draw { margin-bottom: 16px; } @container (min-width: 620px) { :where(.tlb-faq-list) .tlb__head:has(> .tlb__draw) { grid-template-columns: auto minmax(0, 1fr); align-items: end; } :where(.tlb-faq-list) .tlb__head > .tlb__draw { grid-row: 1 / span 2; align-self: center; margin-bottom: 0; } :where(.tlb-faq-list) .tlb__head:has(> .tlb__draw) > .tlb__text { align-self: start; } :where(.tlb-faq-list) .tlb__head:has(> .tlb__draw):not(:has(> .tlb__text)) > .tlb__title { align-self: center; } }
@media (hover: hover) and (pointer: fine) { :where(.tlb-faq-list) :is(li, article, a, details, .tlb__drawn):hover > .tlb__draw, :where(.tlb-faq-list) :is(li, article, a):hover > * > .tlb__draw { transform: translateY(-4px) rotate(-3deg) scale(1.04); } }
@media (prefers-reduced-motion: reduce) { :where(.tlb-faq-list) .tlb__draw { transform: none !important; } :where(.tlb-faq-list) .tlb__draw * { animation: none !important; } }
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
.tlb-faq-list__all { --_pull: clamp(20px, 2.8cqi, 40px); border-radius: calc(var(--b-round) * 1.1); background: var(--b-pane, var(--b-card)); box-shadow: var(--b-rim, 0 0 #0000), 0 0 0 1px color-mix(in srgb, var(--b-fg) 7%, transparent), 0 1px 2px rgba(10, 20, 28, 0.05), 0 16px 40px -20px rgba(10, 20, 28, 0.24); -webkit-backdrop-filter: var(--b-lens, none); backdrop-filter: var(--b-lens, none); } .tlb-faq-list__item { position: relative; } .tlb-faq-list__item + .tlb-faq-list__item::before { content: ""; position: absolute; inset: 0 var(--_pull) auto; height: 1px; background: color-mix(in srgb, var(--b-fg) 11%, transparent); }
.tlb-faq-list__item summary { display: flex; align-items: center; justify-content: space-between; gap: 24px; min-height: clamp(76px, 8.4cqi, 96px); padding: 16px var(--_pull); border-radius: var(--b-round); font-family: var(--b-heading, inherit); font-size: calc(clamp(20px, 2.4cqi, 29px) * var(--b-scale, 1)); font-weight: 600; line-height: 1.14; letter-spacing: -0.03em; text-wrap: balance; cursor: pointer; list-style: none; } .tlb-faq-list__item summary::-webkit-details-marker { display: none; } .tlb .tlb-faq-list__item summary:focus-visible { outline-offset: -4px; }
.tlb-faq-list__plus { flex: none; position: relative; width: 22px; height: 22px; color: var(--_ink); } .tlb-faq-list__plus::before, .tlb-faq-list__plus::after { content: ""; position: absolute; inset: 0; width: 22px; height: 2px; margin: auto; border-radius: 2px; background: currentColor; transition: transform var(--b-open) var(--b-move); } .tlb-faq-list__plus::after { transform: rotate(90deg); } .tlb-faq-list__item[open]:not([data-shut]) .tlb-faq-list__plus::before, .tlb-faq-list__item[open]:not([data-shut]) .tlb-faq-list__plus::after { transform: rotate(180deg); }
.tlb-faq-list__item p { max-width: 40em; padding: 0 clamp(64px, 8cqi, 96px) clamp(24px, 2.8cqi, 36px) var(--_pull); color: var(--_soft); font-size: 18px; line-height: 1.5; text-wrap: pretty; } @container (max-width: 480px) { .tlb-faq-list__item p { padding-right: 24px; font-size: 17px; } }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-faq-list:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-faq-list:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-faq-list:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
.tlb-faq-list:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) :where(.tlb-faq-list) .tlb__draw {  transform: none !important; }.tlb-faq-list:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) :where(.tlb-faq-list) .tlb__draw * {  animation: none !important; }
`;

/** The drawings. Name one, or hand over an SVG of your own as text. They take the colours of the page. */
const drawings = {
  "asked": "<svg viewBox=\"0 0 160 160\"><defs><radialGradient id=\"~g\"><stop offset=\"0\" stop-opacity=\".34\"/><stop offset=\".55\" stop-opacity=\".12\"/><stop offset=\"1\" stop-opacity=\"0\"/></radialGradient><linearGradient id=\"~p\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"p1\"/><stop class=\"p2\" offset=\".48\"/><stop class=\"p3\" offset=\"1\"/></linearGradient><linearGradient id=\"~k\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"k1\"/><stop class=\"k2\" offset=\".48\"/><stop class=\"k3\" offset=\"1\"/></linearGradient><linearGradient id=\"~a\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"a1\"/><stop class=\"a2\" offset=\".48\"/><stop class=\"a3\" offset=\"1\"/></linearGradient></defs><ellipse cx=\"80\" cy=\"148\" rx=\"62.7\" ry=\"8\" fill=\"url(#~g)\"/><g class=\"d-rise\" style=\"\"><g class=\"d-over\"><path d=\"M24 14h78a16 16 0 0 1 16 16v38a16 16 0 0 1-16 16H48L31.4 97.9a2.600 2.600 0 0 1-4.400-1.900V84h-3a16 16 0 0 1-16-16v-38a16 16 0 0 1 16-16Z\" fill=\"url(#~p)\"/></g><path d=\"M53.500 39.500a10 10 0 1 1 14.300 9.200c-3 1.500-4.300 3.200-4.300 6\" fill=\"none\" stroke=\"var(--d-k)\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"63.5\" cy=\"66.5\" r=\"4.3\" fill=\"url(#~k)\"/></g><g class=\"d-rise\" style=\"--wait: .28s\"><g class=\"d-over\"><path d=\"M64 74h72a16 16 0 0 1 16 16v28a16 16 0 0 1-16 16h-3v12a2.600 2.600 0 0 1-4.400 1.900L114 134H64a16 16 0 0 1-16-16v-28a16 16 0 0 1 16-16Z\" fill=\"url(#~a)\"/></g><path d=\"m87 104.500 9.500 9.800 19.500-20.800\" fill=\"none\" stroke=\"var(--d-p)\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"d-pen\" style=\"--wait: .6s\" pathLength=\"1\"/></g></svg>",
  "calendar": "<svg viewBox=\"0 0 160 160\"><defs><radialGradient id=\"~g\"><stop offset=\"0\" stop-opacity=\".34\"/><stop offset=\".55\" stop-opacity=\".12\"/><stop offset=\"1\" stop-opacity=\"0\"/></radialGradient><linearGradient id=\"~p\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"p1\"/><stop class=\"p2\" offset=\".48\"/><stop class=\"p3\" offset=\"1\"/></linearGradient><linearGradient id=\"~a\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"a1\"/><stop class=\"a2\" offset=\".48\"/><stop class=\"a3\" offset=\"1\"/></linearGradient><linearGradient id=\"~k\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"k1\"/><stop class=\"k2\" offset=\".48\"/><stop class=\"k3\" offset=\"1\"/></linearGradient><linearGradient id=\"~b\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"b1\"/><stop class=\"b2\" offset=\".48\"/><stop class=\"b3\" offset=\"1\"/></linearGradient></defs><ellipse cx=\"80\" cy=\"147\" rx=\"67.2\" ry=\"8\" fill=\"url(#~g)\"/><g class=\"d-over\"><rect x=\"20\" y=\"26\" width=\"120\" height=\"114\" rx=\"16\" fill=\"url(#~p)\"/><path d=\"M36 26h88a16 16 0 0 1 16 16v16H20V42a16 16 0 0 1 16-16Z\" fill=\"url(#~a)\"/></g><g class=\"d-over\"><rect x=\"45\" y=\"14\" width=\"10\" height=\"25\" rx=\"5\" fill=\"url(#~k)\"/><rect x=\"105\" y=\"14\" width=\"10\" height=\"25\" rx=\"5\" fill=\"url(#~k)\"/></g><rect x=\"33\" y=\"69\" width=\"17\" height=\"14\" rx=\"5\" fill=\"var(--d-k)\" fill-opacity=\".12\"/><rect x=\"33\" y=\"91\" width=\"17\" height=\"14\" rx=\"5\" fill=\"var(--d-k)\" fill-opacity=\".12\"/><rect x=\"33\" y=\"113\" width=\"17\" height=\"14\" rx=\"5\" fill=\"var(--d-k)\" fill-opacity=\".12\"/><rect x=\"58\" y=\"69\" width=\"17\" height=\"14\" rx=\"5\" fill=\"var(--d-k)\" fill-opacity=\".12\"/><rect x=\"58\" y=\"91\" width=\"17\" height=\"14\" rx=\"5\" fill=\"var(--d-k)\" fill-opacity=\".12\"/><rect x=\"58\" y=\"113\" width=\"17\" height=\"14\" rx=\"5\" fill=\"var(--d-k)\" fill-opacity=\".12\"/><rect x=\"83\" y=\"69\" width=\"17\" height=\"14\" rx=\"5\" fill=\"var(--d-k)\" fill-opacity=\".12\"/><rect x=\"83\" y=\"113\" width=\"17\" height=\"14\" rx=\"5\" fill=\"var(--d-k)\" fill-opacity=\".12\"/><rect x=\"108\" y=\"69\" width=\"17\" height=\"14\" rx=\"5\" fill=\"var(--d-k)\" fill-opacity=\".12\"/><rect x=\"108\" y=\"91\" width=\"17\" height=\"14\" rx=\"5\" fill=\"var(--d-k)\" fill-opacity=\".12\"/><rect x=\"108\" y=\"113\" width=\"17\" height=\"14\" rx=\"5\" fill=\"var(--d-k)\" fill-opacity=\".12\"/><g class=\"d-pop\" style=\"transform-origin: 91.5px 98px; --wait: .25s\"><g class=\"d-over\"><rect x=\"78\" y=\"85\" width=\"28\" height=\"26\" rx=\"9\" fill=\"url(#~b)\"/></g><path d=\"m86 98.500 4.500 4.500 8-9\" fill=\"none\" stroke=\"var(--d-p)\" stroke-width=\"4.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g></svg>",
  "medal": "<svg viewBox=\"0 0 160 160\"><defs><radialGradient id=\"~g\"><stop offset=\"0\" stop-opacity=\".34\"/><stop offset=\".55\" stop-opacity=\".12\"/><stop offset=\"1\" stop-opacity=\"0\"/></radialGradient><linearGradient id=\"~b\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"b1\"/><stop class=\"b2\" offset=\".48\"/><stop class=\"b3\" offset=\"1\"/></linearGradient><linearGradient id=\"~k\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"k1\"/><stop class=\"k2\" offset=\".48\"/><stop class=\"k3\" offset=\"1\"/></linearGradient><linearGradient id=\"~a\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"a1\"/><stop class=\"a2\" offset=\".48\"/><stop class=\"a3\" offset=\"1\"/></linearGradient><linearGradient id=\"~p\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"p1\"/><stop class=\"p2\" offset=\".48\"/><stop class=\"p3\" offset=\"1\"/></linearGradient></defs><ellipse cx=\"80\" cy=\"148\" rx=\"40.3\" ry=\"8\" fill=\"url(#~g)\"/><g class=\"d-sway\" style=\"--r: 9deg; transform-origin: 80px 10px\"><path d=\"M48 8h28l16 54H72Z\" fill=\"url(#~b)\"/><path d=\"M112 8H84L68 62h20Z\" fill=\"url(#~k)\"/><g class=\"d-over\"><circle cx=\"80\" cy=\"98\" r=\"40\" fill=\"url(#~a)\"/></g><circle cx=\"80\" cy=\"98\" r=\"30\" fill=\"#fff\" fill-opacity=\".22\"/><path d=\"M80 82.5L84.7 93L96.2 94.2L87.6 102L90 113.3L80 107.5L70 113.3L72.4 102L63.8 94.2L75.3 93Z\" fill=\"url(#~p)\" stroke=\"var(--d-p)\" stroke-width=\"5.78\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g></svg>",
  "letter": "<svg viewBox=\"0 0 160 160\"><defs><radialGradient id=\"~g\"><stop offset=\"0\" stop-opacity=\".34\"/><stop offset=\".55\" stop-opacity=\".12\"/><stop offset=\"1\" stop-opacity=\"0\"/></radialGradient><linearGradient id=\"~a\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"a1\"/><stop class=\"a2\" offset=\".48\"/><stop class=\"a3\" offset=\"1\"/></linearGradient><linearGradient id=\"~p\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"p1\"/><stop class=\"p2\" offset=\".48\"/><stop class=\"p3\" offset=\"1\"/></linearGradient><linearGradient id=\"~k\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"k1\"/><stop class=\"k2\" offset=\".48\"/><stop class=\"k3\" offset=\"1\"/></linearGradient><linearGradient id=\"~b\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"b1\"/><stop class=\"b2\" offset=\".48\"/><stop class=\"b3\" offset=\"1\"/></linearGradient></defs><ellipse cx=\"80\" cy=\"146\" rx=\"67.2\" ry=\"8\" fill=\"url(#~g)\"/><path d=\"M19 66 74 25a10 10 0 0 1 12 0l55 41v62a14 14 0 0 1-14 14H33a14 14 0 0 1-14-14Z\" fill=\"url(#~a)\"/><path d=\"M19 66 74 25a10 10 0 0 1 12 0l55 41v10H19Z\" fill=\"#000\" fill-opacity=\".24\"/><g class=\"d-out\" style=\"\"><g class=\"d-over\"><rect x=\"35\" y=\"20\" width=\"90\" height=\"100\" rx=\"10\" fill=\"url(#~p)\"/></g><rect x=\"47\" y=\"33\" width=\"34\" height=\"8.5\" rx=\"4.25\" fill=\"url(#~k)\"/><path d=\"M49 54h62M49 68h62\" fill=\"none\" stroke=\"var(--d-k)\" stroke-opacity=\".18\" stroke-width=\"4.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"108\" cy=\"37\" r=\"7.5\" fill=\"url(#~b)\"/></g><g class=\"d-over\"><path d=\"M19 67 71 106a15 15 0 0 0 18 0l52-39v61a14 14 0 0 1-14 14H33a14 14 0 0 1-14-14Z\" fill=\"url(#~a)\"/></g><path d=\"M23.500 138.500 70 100a15 15 0 0 1 20 0l46.500 38.500a14 14 0 0 1-9.500 3.500H33a14 14 0 0 1-9.500-3.500Z\" fill=\"#fff\" fill-opacity=\".2\"/></svg>",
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
    // Opens and closes a details element to its true height. Others in the same group close with it.
    const fold = (d: any, group: any[] = []) => {
      const summary = d.querySelector("summary");
      d.removeAttribute("name");
      d.turn = (on: boolean) => {
        const from = d.getBoundingClientRect().height;
        d.toggleAttribute("data-shut", !on);
        if (on) d.open = true;
        d.moving?.cancel();
        const edge = getComputedStyle(d);
        const shut = summary.getBoundingClientRect().height + parseFloat(edge.paddingTop) + parseFloat(edge.paddingBottom) + parseFloat(edge.borderTopWidth) + parseFloat(edge.borderBottomWidth);
        const to = on ? d.getBoundingClientRect().height : shut;
        d.moving = d.animate([{ height: from + "px", overflow: "clip" }, { height: to + "px", overflow: "clip" }], { duration: slow(on ? 340 : 270), easing: "ease-in-out", fill: "backwards" });
        [...d.children].filter((x) => x !== summary).forEach((x: any) => { const o = getComputedStyle(x).opacity; x.fading?.cancel(); x.fading = x.animate([{ opacity: on && from <= shut + 1 ? 0 : o }, { opacity: on ? 1 : 0 }], { duration: slow(on ? 260 : 160), easing: "ease-out", fill: "both" }); });
        d.moving.onfinish = () => { if (!on) { d.open = false; d.removeAttribute("data-shut"); } [...d.children].forEach((x: any) => x.fading?.cancel()); };
      };
      summary.addEventListener("click", (e: any) => {
        e.preventDefault();
        const on = !d.open || d.hasAttribute("data-shut");
        if (on) group.forEach((x) => { if (x !== d && x.open && !x.hasAttribute("data-shut")) x.turn(false); });
        d.turn(on);
      }, { signal });
    };
    // Without this script the answers still open. With it they open slowly, and only one at a time.
    const all = [...root.querySelectorAll("details")] as any[];
    all.forEach((d) => fold(d, all));
    // A drawing plays once, the first time it is seen.
    const draws = [...root.querySelectorAll("[data-drawing]")] as any[];
    if (draws.length && "IntersectionObserver" in window && !rests()) {
      const sees = new IntersectionObserver((seen) => seen.forEach((e: any) => { if (e.isIntersecting) { sees.unobserve(e.target); e.target.dataset.drawing = "go"; } }), { threshold: 0.6 });
      draws.forEach((x) => { x.dataset.drawing = "wait"; sees.observe(x); });
      signal.addEventListener("abort", () => sees.disconnect());
    }
}

export type FaqListProps = Omit<ComponentProps<"section">, "children" | "heading" | "text" | "ask1" | "answer1" | "ask2" | "answer2" | "ask3" | "answer3" | "ask4" | "answer4" | "ask5" | "answer5" | "ask6" | "answer6" | "draw"> & {
  /** Heading. */
  heading?: string;
  /** Subheading. */
  text?: string;
  /** Question 1. */
  ask1?: string;
  /** Answer 1. */
  answer1?: string;
  /** Question 2. Leave empty to hide it. */
  ask2?: string;
  /** Answer 2. */
  answer2?: string;
  /** Question 3. Leave empty to hide it. */
  ask3?: string;
  /** Answer 3. */
  answer3?: string;
  /** Question 4. Leave empty to hide it. */
  ask4?: string;
  /** Answer 4. */
  answer4?: string;
  /** Question 5. Leave empty to hide it. */
  ask5?: string;
  /** Answer 5. */
  answer5?: string;
  /** Question 6. Leave empty to hide it. */
  ask6?: string;
  /** Answer 6. */
  answer6?: string;
  /** Drawing by the heading. Leave empty to hide it. */
  draw?: DrawingName | (string & {});
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function FaqList({
  heading = "FAQs",
  text = "",
  ask1 = "How soon can you come?",
  answer1 = "We can usually start within three days. For urgent jobs, call us.",
  ask2 = "Do I need to be home?",
  answer2 = "No. Most customers leave a key or door code.",
  ask3 = "What if I’m not happy with the clean?",
  answer3 = "Tell us within two days and we’ll come back and fix it for free.",
  ask4 = "How do I pay?",
  answer4 = "By card or bank transfer after the job. You don’t need to pay a deposit for small jobs.",
  ask5 = "",
  answer5 = "",
  ask6 = "",
  answer6 = "",
  draw = "",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: FaqListProps) {
  const ref = useRef<HTMLElement>(null);
  const uid = useId();
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [heading, text, ask1, answer1, ask2, answer2, ask3, answer3, ask4, answer4, ask5, answer5, ask6, answer6, draw]);
  return (
    <section {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-faq-list", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties}>
      <style href="tlb-faq-list-447f1a2b" precedence="tlb">
        {css}
      </style>
      <div className="tlb__in">
        <div className="tlb__head">
          {draw ? (
            <span className="tlb__draw" data-drawing="" aria-hidden="true" dangerouslySetInnerHTML={{ __html: drawn(draw, uid + "draw") }} />
          ) : null}
          {heading ? (
            <h2 className="tlb__title">{heading}</h2>
          ) : null}
          {text ? (
            <p className="tlb__text">{text}</p>
          ) : null}
        </div>
        <div className="tlb-faq-list__all">
          {ask1 ? (
            <details className="tlb-faq-list__item" open>
              <summary>{ask1}<span className="tlb-faq-list__plus" aria-hidden="true"></span></summary>
              <p>{answer1}</p>
            </details>
          ) : null}
          {ask2 ? (
            <details className="tlb-faq-list__item">
              <summary>{ask2}<span className="tlb-faq-list__plus" aria-hidden="true"></span></summary>
              <p>{answer2}</p>
            </details>
          ) : null}
          {ask3 ? (
            <details className="tlb-faq-list__item">
              <summary>{ask3}<span className="tlb-faq-list__plus" aria-hidden="true"></span></summary>
              <p>{answer3}</p>
            </details>
          ) : null}
          {ask4 ? (
            <details className="tlb-faq-list__item">
              <summary>{ask4}<span className="tlb-faq-list__plus" aria-hidden="true"></span></summary>
              <p>{answer4}</p>
            </details>
          ) : null}
          {ask5 ? (
            <details className="tlb-faq-list__item">
              <summary>{ask5}<span className="tlb-faq-list__plus" aria-hidden="true"></span></summary>
              <p>{answer5}</p>
            </details>
          ) : null}
          {ask6 ? (
            <details className="tlb-faq-list__item">
              <summary>{ask6}<span className="tlb-faq-list__plus" aria-hidden="true"></span></summary>
              <p>{answer6}</p>
            </details>
          ) : null}
        </div>
      </div>
    </section>
  );
}
