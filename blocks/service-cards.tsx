// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useId, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-service-cards { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-service-cards[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-service-cards[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-service-cards { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-service-cards { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-service-cards[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-service-cards[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-service-cards { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-service-cards[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-service-cards[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-service-cards { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-service-cards { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-service-cards[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-service-cards[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-service-cards, .tlb-service-cards *, .tlb-service-cards *::before, .tlb-service-cards *::after { box-sizing: border-box; }
.tlb-service-cards :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-service-cards :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-service-cards :where(label) { display: inline; } .tlb-service-cards :where(table) { box-shadow: none; }
.tlb-service-cards :where(ul, ol) { list-style: none; }
.tlb-service-cards :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-service-cards :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-service-cards :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-service-cards :where(img, svg, video) { display: block; max-width: 100%; } .tlb-service-cards :where(img, video) { height: auto; }
.tlb-service-cards [hidden] { display: none !important; }
:where(.tlb-service-cards) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-service-cards) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-service-cards) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-service-cards) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-service-cards ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-service-cards .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-service-cards .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-service-cards .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-service-cards .tlb__btn:active { transform: scale(var(--_press)); } .tlb-service-cards .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-service-cards .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-service-cards .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-service-cards :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-service-cards :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-service-cards :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-service-cards :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-service-cards :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-service-cards :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-service-cards) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-service-cards) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-service-cards) .tlb__in { --_side: 14px; } .tlb-service-cards .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-service-cards, .tlb-service-cards *, .tlb-service-cards *::before, .tlb-service-cards *::after, .tlb-service-cards *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-service-cards.tlb-service-cards { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-service-cards :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-service-cards .tlb__btn { border: 1px solid ButtonText; } }
/*! drawings */
:where(.tlb-service-cards) .tlb__draw { --d-a: var(--b-accent); --d-b: var(--b-two, color-mix(in oklab, var(--b-accent) 46%, #ffffff)); --d-k: color-mix(in oklab, var(--b-accent) 14%, #10151f); --d-p: color-mix(in oklab, #ffffff 95%, var(--b-accent)); display: block; flex: none; width: var(--draw, 96px); aspect-ratio: 1; transition: transform var(--b-open) var(--b-soft); } :where(.tlb-service-cards) .tlb__draw svg { display: block; width: 100%; height: 100%; overflow: visible; }
@supports (color: oklch(from red l c h)) { :where(.tlb-service-cards) .tlb__draw { --d-b: var(--b-two, oklch(from var(--b-accent) max(l, 0.76) min(c, 0.13) calc(h + 165))); } }
:where(.tlb-service-cards) .tlb__draw .a1 { stop-color: color-mix(in oklab, #ffffff 30%, var(--d-a)); stop-color: oklch(from var(--d-a) calc(l + 0.09) calc(c + min(c, 0)) calc(h + 14)); } :where(.tlb-service-cards) .tlb__draw .a2 { stop-color: var(--d-a); } :where(.tlb-service-cards) .tlb__draw .a3 { stop-color: color-mix(in oklab, #000000 20%, var(--d-a)); stop-color: oklch(from var(--d-a) calc(l + -0.13) calc(c + min(c, 0.015)) calc(h + -16)); }
:where(.tlb-service-cards) .tlb__draw .b1 { stop-color: color-mix(in oklab, #ffffff 32%, var(--d-b)); stop-color: oklch(from var(--d-b) calc(l + 0.09) calc(c + min(c, 0)) calc(h + 12)); } :where(.tlb-service-cards) .tlb__draw .b2 { stop-color: var(--d-b); } :where(.tlb-service-cards) .tlb__draw .b3 { stop-color: color-mix(in oklab, #000000 20%, var(--d-b)); stop-color: oklch(from var(--d-b) calc(l + -0.13) calc(c + min(c, 0.015)) calc(h + -14)); }
:where(.tlb-service-cards) .tlb__draw .k1 { stop-color: color-mix(in oklab, #ffffff 22%, var(--d-k)); } :where(.tlb-service-cards) .tlb__draw .k2 { stop-color: var(--d-k); } :where(.tlb-service-cards) .tlb__draw .k3 { stop-color: color-mix(in oklab, #000000 34%, var(--d-k)); }
:where(.tlb-service-cards) .tlb__draw .p1 { stop-color: #ffffff; } :where(.tlb-service-cards) .tlb__draw .p2 { stop-color: color-mix(in oklab, #ffffff 72%, var(--d-p)); } :where(.tlb-service-cards) .tlb__draw .p3 { stop-color: color-mix(in oklab, #7d86a6 24%, var(--d-p)); }
:where(.tlb-service-cards) .tlb__draw .d-over { filter: drop-shadow(0 2.500px 3px rgba(6, 12, 28, 0.3)); } :where(.tlb-service-cards) .tlb__draw .d-pen { stroke-dasharray: 1; }
:where(.tlb-service-cards) .tlb__draw:is([data-drawing="wait"], [data-drawing="go"]) :is(.d-rise, .d-pop, .d-drop, .d-ring, .d-grow, .d-stamp, .d-pen, .d-out, .d-seek, .d-reveal, .d-roll, .d-write, .d-sway, .d-slide, .d-spin) { animation: var(--d-name) calc(var(--long, 700ms) * var(--b-pace, 1)) var(--b-soft) var(--wait, 0s) both; } :where(.tlb-service-cards) .tlb__draw[data-drawing="wait"] * { animation-play-state: paused !important; }
:where(.tlb-service-cards) .tlb__draw .d-rise { --d-name: tlb-d-rise; --long: 700ms; } :where(.tlb-service-cards) .tlb__draw .d-pop { --d-name: tlb-d-pop; --long: 620ms; } :where(.tlb-service-cards) .tlb__draw[data-drawing] .d-pop { animation-timing-function: cubic-bezier(0.3, 1.7, 0.5, 1) !important; } :where(.tlb-service-cards) .tlb__draw .d-drop { --d-name: tlb-d-drop; --long: 900ms; } :where(.tlb-service-cards) .tlb__draw[data-drawing] .d-drop { animation-timing-function: linear !important; } :where(.tlb-service-cards) .tlb__draw .d-ring { --d-name: tlb-d-ring; --long: 1100ms; } :where(.tlb-service-cards) .tlb__draw .d-grow { --d-name: tlb-d-grow; --long: 700ms; } :where(.tlb-service-cards) .tlb__draw .d-stamp { --d-name: tlb-d-stamp; --long: 560ms; } :where(.tlb-service-cards) .tlb__draw[data-drawing] .d-stamp { animation-timing-function: cubic-bezier(0.3, 1.5, 0.5, 1) !important; } :where(.tlb-service-cards) .tlb__draw .d-pen { --d-name: tlb-d-pen; --long: 620ms; } :where(.tlb-service-cards) .tlb__draw[data-drawing] .d-pen { animation-timing-function: var(--b-move) !important; } :where(.tlb-service-cards) .tlb__draw .d-out { --d-name: tlb-d-out; --long: 900ms; } :where(.tlb-service-cards) .tlb__draw .d-seek { --d-name: tlb-d-seek; --long: 1300ms; } :where(.tlb-service-cards) .tlb__draw[data-drawing] .d-seek { animation-timing-function: var(--b-move) !important; } :where(.tlb-service-cards) .tlb__draw .d-reveal { --d-name: tlb-d-reveal; --long: 1200ms; } :where(.tlb-service-cards) .tlb__draw[data-drawing] .d-reveal { animation-timing-function: var(--b-move) !important; } :where(.tlb-service-cards) .tlb__draw .d-roll { --d-name: tlb-d-roll; --long: 1200ms; } :where(.tlb-service-cards) .tlb__draw[data-drawing] .d-roll { animation-timing-function: var(--b-move) !important; } :where(.tlb-service-cards) .tlb__draw .d-write { --d-name: tlb-d-write; --long: 1400ms; } :where(.tlb-service-cards) .tlb__draw[data-drawing] .d-write { animation-timing-function: var(--b-move) !important; } :where(.tlb-service-cards) .tlb__draw .d-sway { --d-name: tlb-d-sway; --long: 1500ms; } :where(.tlb-service-cards) .tlb__draw[data-drawing] .d-sway { animation-timing-function: ease-in-out !important; } :where(.tlb-service-cards) .tlb__draw .d-slide { --d-name: tlb-d-slide; --long: 900ms; } :where(.tlb-service-cards) .tlb__draw .d-spin { --d-name: tlb-d-spin; --long: 1100ms; } :where(.tlb-service-cards) .tlb__draw[data-drawing] .d-spin { animation-timing-function: var(--b-move) !important; }
/* On a painted wall the two colours change places, so it stands out from it. */
:where(.tlb-service-cards) .tlb__draw--wall { --d-a: var(--b-two, color-mix(in oklab, var(--b-accent) 46%, #ffffff)); --d-b: color-mix(in oklab, var(--b-accent) 62%, #ffffff); }
/* By a heading: above it on a phone, in front of it where there is room. */
:where(.tlb-service-cards) .tlb__head:has(> .tlb__draw) { --draw: clamp(104px, 12cqi, 156px); display: grid; column-gap: clamp(20px, 2.6cqi, 36px); } :where(.tlb-service-cards) .tlb__head > .tlb__draw { margin-bottom: 16px; } @container (min-width: 620px) { :where(.tlb-service-cards) .tlb__head:has(> .tlb__draw) { grid-template-columns: auto minmax(0, 1fr); align-items: end; } :where(.tlb-service-cards) .tlb__head > .tlb__draw { grid-row: 1 / span 2; align-self: center; margin-bottom: 0; } :where(.tlb-service-cards) .tlb__head:has(> .tlb__draw) > .tlb__text { align-self: start; } :where(.tlb-service-cards) .tlb__head:has(> .tlb__draw):not(:has(> .tlb__text)) > .tlb__title { align-self: center; } }
@media (hover: hover) and (pointer: fine) { :where(.tlb-service-cards) :is(li, article, a, details, .tlb__drawn):hover > .tlb__draw, :where(.tlb-service-cards) :is(li, article, a):hover > * > .tlb__draw { transform: translateY(-4px) rotate(-3deg) scale(1.04); } }
@media (prefers-reduced-motion: reduce) { :where(.tlb-service-cards) .tlb__draw { transform: none !important; } :where(.tlb-service-cards) .tlb__draw * { animation: none !important; } }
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
.tlb-service-cards__list { --_pull: clamp(16px, 2.4cqi, 32px); position: relative; isolation: isolate; border-radius: var(--b-round); background: var(--b-pane, var(--b-card)); box-shadow: var(--b-rim, 0 0 #0000), 0 0 0 1px color-mix(in srgb, var(--b-fg) 7%, transparent), 0 1px 2px rgba(10, 20, 28, 0.05), 0 16px 40px -20px rgba(10, 20, 28, 0.24); overflow: clip; -webkit-backdrop-filter: var(--b-lens, none); backdrop-filter: var(--b-lens, none); }
.tlb-service-cards__glow { position: absolute; inset: 0; z-index: -1; background: var(--b-accent); opacity: 0; clip-path: inset(calc(var(--y, 0px) + 6px) 6px calc(100% - var(--y, 0px) - var(--h, 0px) + 6px) round calc(var(--b-round) - 6px)); pointer-events: none; } .tlb-service-cards__list[data-lit] .tlb-service-cards__glow { opacity: 1; } .tlb-service-cards__list[data-ready] .tlb-service-cards__glow { transition: clip-path var(--b-open) var(--b-move), opacity var(--b-shut) ease; }
.tlb-service-cards__row { position: relative; display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 4px 20px; align-items: baseline; padding: clamp(20px, 2.2cqi, 28px) var(--_pull); transition: color var(--b-tone) ease; }
.tlb-service-cards__list li + li .tlb-service-cards__row::before { content: ""; position: absolute; left: var(--_pull); right: var(--_pull); top: 0; height: 1px; background: color-mix(in srgb, var(--b-fg) 11%, transparent); transition: opacity var(--b-shut) ease; }
.tlb-service-cards__list li[data-on] .tlb-service-cards__row { color: var(--b-on); } .tlb-service-cards__list li[data-on] .tlb-service-cards__row::before, .tlb-service-cards__list li[data-on] + li .tlb-service-cards__row::before { opacity: 0; }
.tlb-service-cards__row h3 { font-family: var(--b-heading, inherit); font-size: calc(clamp(24px, 3cqi, 36px) * var(--b-scale, 1)); font-weight: 600; line-height: 1.1; letter-spacing: -0.03em; } .tlb-service-cards__row a { color: inherit; text-decoration: none; } .tlb-service-cards__row a::after { content: ""; position: absolute; inset: 0; border-radius: var(--b-round); } .tlb .tlb-service-cards__row a:focus-visible { outline: none; } .tlb-service-cards__row a:focus-visible::after { outline: none; background-color: color-mix(in srgb, currentColor 16%, transparent); }
.tlb-service-cards__row p[data-about] { grid-column: 1 / -1; grid-row: 2; max-width: 32em; color: var(--_soft); font-size: clamp(16px, 1.45cqi, 17px); line-height: 1.4; text-wrap: balance; transition: color var(--b-tone) ease; } .tlb-service-cards__list li[data-on] p[data-about] { color: color-mix(in srgb, var(--b-on) 90%, var(--b-accent)); }
.tlb-service-cards__row p[data-price] { color: var(--_ink); font-size: clamp(18px, 1.8cqi, 20px); font-weight: 600; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; white-space: nowrap; transition: color var(--b-tone) ease; } .tlb-service-cards__list li[data-on] p[data-price] { color: inherit; } .tlb-service-cards__go { display: none; }
@container (min-width: 820px) { .tlb-service-cards__row { grid-template-columns: minmax(0, 1.16fr) minmax(0, 1fr) 136px 28px; gap: 0 24px; align-items: center; } .tlb-service-cards__row p[data-about] { grid-column: 2; grid-row: 1; } .tlb-service-cards__row p[data-price] { grid-column: 3; grid-row: 1; justify-self: end; } .tlb-service-cards__go { display: block; height: 28px; grid-column: 4; color: var(--_ink); transition: color var(--b-tone) ease, transform var(--b-open) var(--b-soft); } li[data-on] .tlb-service-cards__go { color: inherit; transform: translateX(4px); } }
/* With photos: the picture of the row that is lit stands beside the list, or above it on a phone. */
.tlb-service-cards__shots { position: relative; display: none; border-radius: var(--b-round); background: color-mix(in srgb, var(--b-fg) 6%, var(--b-under, var(--b-bg))); overflow: clip; -webkit-backdrop-filter: var(--b-lens, none); backdrop-filter: var(--b-lens, none); box-shadow: var(--b-rim, none); } .tlb-service-cards__shots:has(img) { display: block; aspect-ratio: 1.2; } .tlb-service-cards__shots img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; transform: scale(1.05); transition: opacity 420ms ease, transform 500ms var(--b-soft); } .tlb-service-cards__shots img[data-on] { opacity: 1; transform: none; }
.tlb-service-cards__two { display: grid; gap: 12px; } @container (min-width: 960px) { .tlb-service-cards__two:has(img) { grid-template-columns: minmax(0, 1.12fr) minmax(0, 1fr); gap: 20px; } .tlb-service-cards__two:has(img) .tlb-service-cards__shots { aspect-ratio: auto; } .tlb-service-cards__two:has(img) .tlb-service-cards__row { grid-template-columns: minmax(0, 1fr) auto 28px; row-gap: 4px; } .tlb-service-cards__two:has(img) .tlb-service-cards__row h3 { grid-column: 1; } .tlb-service-cards__two:has(img) .tlb-service-cards__row p[data-about] { grid-column: 1; grid-row: 2; } .tlb-service-cards__two:has(img) .tlb-service-cards__row p[data-price] { grid-column: 2; grid-row: 1 / span 2; } .tlb-service-cards__two:has(img) .tlb-service-cards__go { grid-column: 3; grid-row: 1 / span 2; } }
/* With drawings: one in front of every service. */
.tlb-service-cards__list:has(.tlb__draw) { --draw: clamp(56px, max(9cqi, min(18cqi, 76px)), 112px); } .tlb-service-cards__row:has(.tlb__draw) { grid-template-columns: auto minmax(0, 1fr); column-gap: clamp(16px, 2.4cqi, 32px); align-content: center; } .tlb-service-cards__row .tlb__draw { grid-column: 1; grid-row: 1 / span 3; align-self: center; } .tlb-service-cards__row:has(.tlb__draw) > :is(h3, p[data-about], p[data-price]) { grid-column: 2; } .tlb-service-cards__row:has(.tlb__draw) p[data-price] { grid-row: 3; font-size: 17px; } .tlb-service-cards__list li[data-on] .tlb__draw { --d-a: color-mix(in oklab, var(--b-accent) 70%, var(--b-on)); }
@container (min-width: 820px) { .tlb-service-cards__row:has(.tlb__draw) { grid-template-columns: auto minmax(0, 1fr) minmax(0, 1fr) 150px 28px; } .tlb-service-cards__row:has(.tlb__draw) .tlb__draw { grid-row: 1; } .tlb-service-cards__row:has(.tlb__draw) p[data-about] { grid-column: 3; } .tlb-service-cards__row:has(.tlb__draw) p[data-price] { grid-column: 4; grid-row: 1; font-size: clamp(18px, 1.8cqi, 20px); } .tlb-service-cards__row:has(.tlb__draw) .tlb-service-cards__go { grid-column: 5; } }
@media (forced-colors: active) { .tlb-service-cards__row { border-top: 1px solid CanvasText; } .tlb-service-cards__glow { display: none; } }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-service-cards:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-service-cards:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-service-cards:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
.tlb-service-cards:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) :where(.tlb-service-cards) .tlb__draw {  transform: none !important; }.tlb-service-cards:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) :where(.tlb-service-cards) .tlb__draw * {  animation: none !important; }
`;

/** Only web, mail and phone addresses, or a place on the same site. */
const safe = (v: string) => (/^(https?:|mailto:|tel:|sms:|data:image\/|[/#?.])/i.test(v.trim()) || !/^[a-z][a-z0-9+.-]*:/i.test(v.trim()) ? v.trim() : "#");

/** The drawings. Name one, or hand over an SVG of your own as text. They take the colours of the page. */
const drawings = {
  "answer": "<svg viewBox=\"0 0 160 160\"><defs><radialGradient id=\"~g\"><stop offset=\"0\" stop-opacity=\".34\"/><stop offset=\".55\" stop-opacity=\".12\"/><stop offset=\"1\" stop-opacity=\"0\"/></radialGradient><linearGradient id=\"~p\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"p1\"/><stop class=\"p2\" offset=\".48\"/><stop class=\"p3\" offset=\"1\"/></linearGradient><linearGradient id=\"~b\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"b1\"/><stop class=\"b2\" offset=\".48\"/><stop class=\"b3\" offset=\"1\"/></linearGradient><linearGradient id=\"~k\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"k1\"/><stop class=\"k2\" offset=\".48\"/><stop class=\"k3\" offset=\"1\"/></linearGradient><linearGradient id=\"~a\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"a1\"/><stop class=\"a2\" offset=\".48\"/><stop class=\"a3\" offset=\"1\"/></linearGradient></defs><ellipse cx=\"78\" cy=\"148\" rx=\"58.2\" ry=\"8\" fill=\"url(#~g)\"/><g class=\"d-over\"><path d=\"M26 16h94a16 16 0 0 1 16 16v68a16 16 0 0 1-16 16H50L33.4 129.9a2.600 2.600 0 0 1-4.400-1.900V116h-3a16 16 0 0 1-16-16v-68a16 16 0 0 1 16-16Z\" fill=\"url(#~p)\"/></g><g transform=\"translate(66 97) scale(1.24)\"><rect x=\"-23\" y=\"-34\" width=\"46\" height=\"34\" rx=\"4\" fill=\"url(#~p)\"/><rect x=\"-23\" y=\"-34\" width=\"46\" height=\"34\" rx=\"4\" fill=\"var(--d-a)\" fill-opacity=\".13\"/><rect x=\"-18\" y=\"-19\" width=\"19\" height=\"13\" rx=\"2.5\" fill=\"url(#~b)\"/><path d=\"M-18 -8.500-7.500 -19h7L-12.500 -6h-3a2.500 2.500 0 0 1-2.500-2.500Z\" fill=\"#fff\" fill-opacity=\".4\"/><rect x=\"6\" y=\"-20\" width=\"12\" height=\"20\" rx=\"2.5\" fill=\"url(#~k)\"/><circle cx=\"15\" cy=\"-9.5\" r=\"1.3\" fill=\"var(--d-a)\"/><g class=\"d-over\"><path d=\"M-24.5 -45h12.250L-14 -32v3a7 7 0 0 1-14 0v-3Z\" fill=\"url(#~a)\"/><path d=\"M-12.25 -45h12.250L0 -32v3a7 7 0 0 1-14 0v-3Z\" fill=\"url(#~p)\"/><path d=\"M0 -45h12.250L14 -32v3a7 7 0 0 1-14 0v-3Z\" fill=\"url(#~a)\"/><path d=\"M12.25 -45h12.250L28 -32v3a7 7 0 0 1-14 0v-3Z\" fill=\"url(#~p)\"/><rect x=\"-25.5\" y=\"-48\" width=\"51\" height=\"5.6\" rx=\"2.8\" fill=\"url(#~a)\"/></g></g><g class=\"d-seek\" style=\"--x: -40px; --y: -30px\"><g class=\"d-over\"><path d=\"m125 125 17 18\" fill=\"none\" stroke=\"var(--d-k)\" stroke-width=\"12\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"m130 130.500 11 11.600\" fill=\"none\" stroke=\"var(--d-a)\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"108\" cy=\"106\" r=\"26\" fill=\"url(#~k)\"/><circle cx=\"108\" cy=\"106\" r=\"20\" fill=\"url(#~p)\"/><circle cx=\"108\" cy=\"106\" r=\"20\" fill=\"var(--d-a)\" fill-opacity=\".24\"/></g><path d=\"M108 97.3L110.6 103.2L117 103.9L112.2 108.2L113.6 114.5L108 111.3L102.4 114.5L103.8 108.2L99 103.9L105.4 103.2Z\" fill=\"url(#~a)\" stroke=\"var(--d-a)\" stroke-width=\"3.2300000000000004\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M94.500 102a14.500 14.500 0 0 1 8.500-9.500\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g></svg>",
  "repaint": "<svg viewBox=\"0 0 160 160\"><defs><radialGradient id=\"~g\"><stop offset=\"0\" stop-opacity=\".34\"/><stop offset=\".55\" stop-opacity=\".12\"/><stop offset=\"1\" stop-opacity=\"0\"/></radialGradient><linearGradient id=\"~p\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"p1\"/><stop class=\"p2\" offset=\".48\"/><stop class=\"p3\" offset=\"1\"/></linearGradient><linearGradient id=\"~k\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"k1\"/><stop class=\"k2\" offset=\".48\"/><stop class=\"k3\" offset=\"1\"/></linearGradient><linearGradient id=\"~b\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"b1\"/><stop class=\"b2\" offset=\".48\"/><stop class=\"b3\" offset=\"1\"/></linearGradient><linearGradient id=\"~a\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"a1\"/><stop class=\"a2\" offset=\".48\"/><stop class=\"a3\" offset=\"1\"/></linearGradient></defs><ellipse cx=\"78\" cy=\"146\" rx=\"65\" ry=\"8\" fill=\"url(#~g)\"/><g class=\"d-over\"><rect x=\"12\" y=\"20\" width=\"126\" height=\"114\" rx=\"14\" fill=\"url(#~p)\"/><path d=\"M26 20h98a14 14 0 0 1 14 14v8H12v-8a14 14 0 0 1 14-14Z\" fill=\"url(#~k)\"/></g><circle cx=\"26\" cy=\"31\" r=\"3.2\" fill=\"var(--d-a)\"/><circle cx=\"36.5\" cy=\"31\" r=\"3.2\" fill=\"var(--d-b)\"/><circle cx=\"47\" cy=\"31\" r=\"3.2\" fill=\"var(--d-p)\"/><rect x=\"25\" y=\"55\" width=\"46\" height=\"10\" rx=\"5\" fill=\"url(#~k)\"/><rect x=\"25\" y=\"72\" width=\"36\" height=\"5.5\" rx=\"2.75\" fill=\"var(--d-k)\" fill-opacity=\".2\"/><rect x=\"25\" y=\"82.5\" width=\"40\" height=\"5.5\" rx=\"2.75\" fill=\"var(--d-k)\" fill-opacity=\".2\"/><rect x=\"25\" y=\"99\" width=\"32\" height=\"15\" rx=\"7.5\" fill=\"url(#~b)\"/><g class=\"d-reveal\" style=\"\"><rect x=\"81\" y=\"55\" width=\"46\" height=\"59\" rx=\"9\" fill=\"url(#~a)\"/><circle cx=\"104\" cy=\"76\" r=\"9.5\" fill=\"url(#~p)\"/><path d=\"M81 103 94.500 90a4.500 4.500 0 0 1 6.200 0l6 5.700 3.200-3a4.500 4.500 0 0 1 6.200 0l10.900 10.300v2a9 9 0 0 1-9 9H90a9 9 0 0 1-9-9Z\" fill=\"#000\" fill-opacity=\".18\"/></g><g class=\"d-roll\" style=\"--y: -58px\"><g class=\"d-over\"><path d=\"M104.500 126v9.500h23V121\" fill=\"none\" stroke=\"var(--d-k)\" stroke-width=\"4.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"100\" y=\"135\" width=\"9\" height=\"22\" rx=\"4.5\" fill=\"url(#~b)\"/><rect x=\"77\" y=\"107\" width=\"52\" height=\"17\" rx=\"7\" fill=\"url(#~a)\"/><rect x=\"80\" y=\"109.5\" width=\"46\" height=\"4.5\" rx=\"2.25\" fill=\"#fff\" fill-opacity=\".4\"/></g></g></svg>",
  "onmap": "<svg viewBox=\"0 0 160 160\"><defs><radialGradient id=\"~g\"><stop offset=\"0\" stop-opacity=\".34\"/><stop offset=\".55\" stop-opacity=\".12\"/><stop offset=\"1\" stop-opacity=\"0\"/></radialGradient><linearGradient id=\"~p\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"p1\"/><stop class=\"p2\" offset=\".48\"/><stop class=\"p3\" offset=\"1\"/></linearGradient><linearGradient id=\"~b\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"b1\"/><stop class=\"b2\" offset=\".48\"/><stop class=\"b3\" offset=\"1\"/></linearGradient><linearGradient id=\"~a\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"a1\"/><stop class=\"a2\" offset=\".48\"/><stop class=\"a3\" offset=\"1\"/></linearGradient><linearGradient id=\"~k\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"k1\"/><stop class=\"k2\" offset=\".48\"/><stop class=\"k3\" offset=\"1\"/></linearGradient></defs><ellipse cx=\"80\" cy=\"146\" rx=\"73.9\" ry=\"8\" fill=\"url(#~g)\"/><g class=\"d-over\"><path d=\"M16 66 55 52l50 14 39-14v74l-39 14-50-14-39 14Z\" fill=\"url(#~p)\"/></g><path d=\"M16 106c20-4 27 4 39 1v19l-39 14ZM55 107c18-4 27 11 50 9v24l-50-14ZM105 116c14-1 24-8 39-6v16l-39 14Z\" fill=\"url(#~b)\"/><path d=\"M55 52l50 14v74l-50-14Z\" fill=\"var(--d-k)\" fill-opacity=\".09\"/><path d=\"M20 86 55 75l50 20 35-13M80 60l-9 45M124 60l-3 27\" fill=\"none\" stroke=\"var(--d-k)\" stroke-opacity=\".2\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><g class=\"d-ring\" style=\"transform-origin: 80px 93px\"><ellipse cx=\"80\" cy=\"93\" rx=\"17\" ry=\"7\" fill=\"var(--d-a)\" fill-opacity=\".4\"/></g><g class=\"d-drop\" style=\"\"><g class=\"d-over\"><path d=\"M80 94C68 76 55 65 55 48a25 25 0 0 1 50 0c0 17-13 28-25 46Z\" fill=\"url(#~a)\"/></g><circle cx=\"80\" cy=\"48\" r=\"10.5\" fill=\"url(#~p)\"/><path d=\"M62.500 46.500a18 18 0 0 1 8.500-14\" fill=\"none\" stroke=\"#fff\" stroke-opacity=\".75\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g class=\"d-pop\" style=\"transform-origin: 104px 44px; --wait: .5s\"><g class=\"d-over\"><path d=\"M104 10h38a10 10 0 0 1 10 10v11a10 10 0 0 1-10 10h-27l-9.500 8.200a2 2 0 0 1-3.300-1.500V40.800A10 10 0 0 1 94 31V20a10 10 0 0 1 10-10Z\" fill=\"url(#~k)\"/></g><path d=\"M105.5 22.1L106.6 24.5L109.2 24.8L107.2 26.6L107.8 29.2L105.5 27.8L103.2 29.2L103.8 26.6L101.8 24.8L104.4 24.5Z\" fill=\"var(--d-b)\" stroke=\"var(--d-b.)\" stroke-width=\"1.326\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M117 22.1L118.1 24.5L120.7 24.8L118.7 26.6L119.3 29.2L117 27.8L114.7 29.2L115.3 26.6L113.3 24.8L115.9 24.5Z\" fill=\"var(--d-b)\" stroke=\"var(--d-b.)\" stroke-width=\"1.326\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M128.5 22.1L129.6 24.5L132.2 24.8L130.2 26.6L130.8 29.2L128.5 27.8L126.2 29.2L126.8 26.6L124.8 24.8L127.4 24.5Z\" fill=\"var(--d-b)\" stroke=\"var(--d-b.)\" stroke-width=\"1.326\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M140 22.1L141.1 24.5L143.7 24.8L141.7 26.6L142.3 29.2L140 27.8L137.7 29.2L138.3 26.6L136.3 24.8L138.9 24.5Z\" fill=\"var(--d-b)\" stroke=\"var(--d-b.)\" stroke-width=\"1.326\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g></svg>",
  "quote": "<svg viewBox=\"0 0 160 160\"><defs><radialGradient id=\"~g\"><stop offset=\"0\" stop-opacity=\".34\"/><stop offset=\".55\" stop-opacity=\".12\"/><stop offset=\"1\" stop-opacity=\"0\"/></radialGradient><linearGradient id=\"~p\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"p1\"/><stop class=\"p2\" offset=\".48\"/><stop class=\"p3\" offset=\"1\"/></linearGradient><linearGradient id=\"~b\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"b1\"/><stop class=\"b2\" offset=\".48\"/><stop class=\"b3\" offset=\"1\"/></linearGradient><linearGradient id=\"~k\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"k1\"/><stop class=\"k2\" offset=\".48\"/><stop class=\"k3\" offset=\"1\"/></linearGradient><linearGradient id=\"~a\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"a1\"/><stop class=\"a2\" offset=\".48\"/><stop class=\"a3\" offset=\"1\"/></linearGradient></defs><ellipse cx=\"78\" cy=\"149\" rx=\"56\" ry=\"8\" fill=\"url(#~g)\"/><g transform=\"rotate(4 78 80)\"><g class=\"d-over\"><path d=\"M33 24a12 12 0 0 1 12-12h53l26 26v90a12 12 0 0 1-12 12H45a12 12 0 0 1-12-12Z\" fill=\"url(#~p)\"/></g><g class=\"d-over\"><path d=\"M98 12l26 26h-16a10 10 0 0 1-10-10Z\" fill=\"url(#~b)\"/></g><rect x=\"46\" y=\"28\" width=\"34\" height=\"9\" rx=\"4.5\" fill=\"url(#~k)\"/><path d=\"M48 54h34M48 68h26M48 82h30\" fill=\"none\" stroke=\"var(--d-k)\" stroke-opacity=\".2\" stroke-width=\"4.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M98 54h12M98 68h12M98 82h12\" fill=\"none\" stroke=\"var(--d-k)\" stroke-opacity=\".48\" stroke-width=\"4.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"45\" y=\"96\" width=\"67\" height=\"27\" rx=\"9\" fill=\"var(--d-a)\" fill-opacity=\".24\"/><rect x=\"53\" y=\"105\" width=\"20\" height=\"9\" rx=\"4.5\" fill=\"url(#~k)\"/><g class=\"d-pop\" style=\"transform-origin: 97px 109px; --wait: .2s\"><rect x=\"84\" y=\"104.5\" width=\"21\" height=\"10\" rx=\"5\" fill=\"url(#~a)\"/></g></g><g class=\"d-stamp\" style=\"transform-origin: 121px 122px; --wait: .5s\"><g class=\"d-over\"><circle cx=\"121\" cy=\"122\" r=\"22\" fill=\"url(#~b)\"/><circle cx=\"121\" cy=\"122\" r=\"16.9\" fill=\"#fff\" fill-opacity=\".14\"/></g><path d=\"m111.8 122.7 6.6 6.8 12.8-13.9\" fill=\"none\" stroke=\"var(--d-p)\" stroke-width=\"5.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"d-pen\" style=\"--wait: calc(.5s + .26s)\" pathLength=\"1\"/></g></svg>",
  "letter": "<svg viewBox=\"0 0 160 160\"><defs><radialGradient id=\"~g\"><stop offset=\"0\" stop-opacity=\".34\"/><stop offset=\".55\" stop-opacity=\".12\"/><stop offset=\"1\" stop-opacity=\"0\"/></radialGradient><linearGradient id=\"~a\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"a1\"/><stop class=\"a2\" offset=\".48\"/><stop class=\"a3\" offset=\"1\"/></linearGradient><linearGradient id=\"~p\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"p1\"/><stop class=\"p2\" offset=\".48\"/><stop class=\"p3\" offset=\"1\"/></linearGradient><linearGradient id=\"~k\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"k1\"/><stop class=\"k2\" offset=\".48\"/><stop class=\"k3\" offset=\"1\"/></linearGradient><linearGradient id=\"~b\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"b1\"/><stop class=\"b2\" offset=\".48\"/><stop class=\"b3\" offset=\"1\"/></linearGradient></defs><ellipse cx=\"80\" cy=\"146\" rx=\"67.2\" ry=\"8\" fill=\"url(#~g)\"/><path d=\"M19 66 74 25a10 10 0 0 1 12 0l55 41v62a14 14 0 0 1-14 14H33a14 14 0 0 1-14-14Z\" fill=\"url(#~a)\"/><path d=\"M19 66 74 25a10 10 0 0 1 12 0l55 41v10H19Z\" fill=\"#000\" fill-opacity=\".24\"/><g class=\"d-out\" style=\"\"><g class=\"d-over\"><rect x=\"35\" y=\"20\" width=\"90\" height=\"100\" rx=\"10\" fill=\"url(#~p)\"/></g><rect x=\"47\" y=\"33\" width=\"34\" height=\"8.5\" rx=\"4.25\" fill=\"url(#~k)\"/><path d=\"M49 54h62M49 68h62\" fill=\"none\" stroke=\"var(--d-k)\" stroke-opacity=\".18\" stroke-width=\"4.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"108\" cy=\"37\" r=\"7.5\" fill=\"url(#~b)\"/></g><g class=\"d-over\"><path d=\"M19 67 71 106a15 15 0 0 0 18 0l52-39v61a14 14 0 0 1-14 14H33a14 14 0 0 1-14-14Z\" fill=\"url(#~a)\"/></g><path d=\"M23.500 138.500 70 100a15 15 0 0 1 20 0l46.500 38.500a14 14 0 0 1-9.500 3.500H33a14 14 0 0 1-9.500-3.500Z\" fill=\"#fff\" fill-opacity=\".2\"/></svg>",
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
    // A block of colour goes to whichever row someone points at, tabs to or, on a phone, has in the middle of the screen.
    const list = root.querySelector("[data-list]");
    const rows = [...list.querySelectorAll("li")];
    const shots = [...root.querySelectorAll("[data-shot]")] as any[];
    let lit: any = null;
    const place = (row: any) => { list.style.setProperty("--y", row.offsetTop + "px"); list.style.setProperty("--h", row.offsetHeight + "px"); };
    const light = (row: any) => {
      if (row === lit) return;
      lit?.removeAttribute("data-on");
      lit = row;
      place(row);
      row.setAttribute("data-on", "");
      // The picture stays when the next row has none.
      const shot = shots.find((x) => x.dataset.shot === row.dataset.n);
      if (shot) shots.forEach((x) => x.toggleAttribute("data-on", x === shot));
      if (!list.hasAttribute("data-lit")) { list.setAttribute("data-lit", ""); requestAnimationFrame(() => requestAnimationFrame(() => list.setAttribute("data-ready", ""))); }
    };
    rows.forEach((row: any) => {
      row.addEventListener("pointerenter", (e: any) => { if (e.pointerType === "mouse") light(row); }, { signal });
      row.addEventListener("focusin", () => light(row), { signal });
    });
    if (rows[0]) light(rows[0]);
    const again = new ResizeObserver(() => { if (lit) place(lit); });
    again.observe(list);
    signal.addEventListener("abort", () => again.disconnect());
    if (matchMedia("(hover: none)").matches) {
      const middle = new IntersectionObserver((seen) => { const row = seen.find((x) => x.isIntersecting); if (row) light(row.target); }, { rootMargin: "-46% 0px -46% 0px" });
      rows.forEach((row: any) => middle.observe(row));
      signal.addEventListener("abort", () => middle.disconnect());
    }
    // A drawing plays once, the first time it is seen.
    const draws = [...root.querySelectorAll("[data-drawing]")] as any[];
    if (draws.length && "IntersectionObserver" in window && !rests()) {
      const sees = new IntersectionObserver((seen) => seen.forEach((e: any) => { if (e.isIntersecting) { sees.unobserve(e.target); e.target.dataset.drawing = "go"; } }), { threshold: 0.6 });
      draws.forEach((x) => { x.dataset.drawing = "wait"; sees.observe(x); });
      signal.addEventListener("abort", () => sees.disconnect());
    }
}

export type ServiceCardsProps = Omit<ComponentProps<"section">, "children" | "heading" | "text" | "name1" | "about1" | "price1" | "link1" | "photo1" | "draw1" | "name2" | "about2" | "price2" | "link2" | "photo2" | "draw2" | "name3" | "about3" | "price3" | "link3" | "photo3" | "draw3" | "name4" | "about4" | "price4" | "link4" | "photo4" | "draw4" | "name5" | "about5" | "price5" | "link5" | "photo5" | "draw5" | "name6" | "about6" | "price6" | "link6" | "photo6" | "draw6" | "draw"> & {
  /** Heading. */
  heading?: string;
  /** Subheading. */
  text?: string;
  /** Service 1. */
  name1?: string;
  /** Service 1: description. */
  about1?: string;
  /** Service 1: price. Leave empty to hide it. */
  price1?: string;
  /** Service 1: link. */
  link1?: string;
  /** Service 1: photo. With photos, the picture beside the list follows the row someone is looking at. Add one to every item or none. Leave empty to hide it. */
  photo1?: string;
  /** Service 1: drawing. Leave empty to hide it. */
  draw1?: DrawingName | (string & {});
  /** Service 2. Leave empty to hide it. */
  name2?: string;
  /** Service 2: description. */
  about2?: string;
  /** Service 2: price. Leave empty to hide it. */
  price2?: string;
  /** Service 2: link. */
  link2?: string;
  /** Service 2: photo. Leave empty to hide it. */
  photo2?: string;
  /** Service 2: drawing. Leave empty to hide it. */
  draw2?: DrawingName | (string & {});
  /** Service 3. Leave empty to hide it. */
  name3?: string;
  /** Service 3: description. */
  about3?: string;
  /** Service 3: price. Leave empty to hide it. */
  price3?: string;
  /** Service 3: link. */
  link3?: string;
  /** Service 3: photo. Leave empty to hide it. */
  photo3?: string;
  /** Service 3: drawing. Leave empty to hide it. */
  draw3?: DrawingName | (string & {});
  /** Service 4. Leave empty to hide it. */
  name4?: string;
  /** Service 4: description. */
  about4?: string;
  /** Service 4: price. Leave empty to hide it. */
  price4?: string;
  /** Service 4: link. */
  link4?: string;
  /** Service 4: photo. Leave empty to hide it. */
  photo4?: string;
  /** Service 4: drawing. Leave empty to hide it. */
  draw4?: DrawingName | (string & {});
  /** Service 5. Leave empty to hide it. */
  name5?: string;
  /** Service 5: description. */
  about5?: string;
  /** Service 5: price. Leave empty to hide it. */
  price5?: string;
  /** Service 5: link. */
  link5?: string;
  /** Service 5: photo. Leave empty to hide it. */
  photo5?: string;
  /** Service 5: drawing. Leave empty to hide it. */
  draw5?: DrawingName | (string & {});
  /** Service 6. Leave empty to hide it. */
  name6?: string;
  /** Service 6: description. */
  about6?: string;
  /** Service 6: price. Leave empty to hide it. */
  price6?: string;
  /** Service 6: link. */
  link6?: string;
  /** Service 6: photo. Leave empty to hide it. */
  photo6?: string;
  /** Service 6: drawing. Leave empty to hide it. */
  draw6?: DrawingName | (string & {});
  /** Drawing by the heading. Leave empty to hide it. */
  draw?: DrawingName | (string & {});
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function ServiceCards({
  heading = "Our services",
  text = "Press a service to see what’s included.",
  name1 = "Regular cleaning",
  about1 = "Weekly or fortnightly with the same cleaner.",
  price1 = "$45 an hour",
  link1 = "#",
  photo1 = "",
  draw1 = "",
  name2 = "Deep cleaning",
  about2 = "Ovens, grout, skirting boards and cupboards.",
  price2 = "$260",
  link2 = "#",
  photo2 = "",
  draw2 = "",
  name3 = "End of lease",
  about3 = "Bond clean with a checklist your agent will accept.",
  price3 = "$420",
  link3 = "#",
  photo3 = "",
  draw3 = "",
  name4 = "Windows",
  about4 = "Inside and outside, including tracks and screens.",
  price4 = "$8 a pane",
  link4 = "#",
  photo4 = "",
  draw4 = "",
  name5 = "Garden tidy",
  about5 = "Mowing, edging, weeding and green waste removal.",
  price5 = "$90",
  link5 = "#",
  photo5 = "",
  draw5 = "",
  name6 = "Offices",
  about6 = "Before opening or after closing, five days a week.",
  price6 = "By quote",
  link6 = "#",
  photo6 = "",
  draw6 = "",
  draw = "",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: ServiceCardsProps) {
  const ref = useRef<HTMLElement>(null);
  const uid = useId();
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [heading, text, name1, about1, price1, link1, photo1, draw1, name2, about2, price2, link2, photo2, draw2, name3, about3, price3, link3, photo3, draw3, name4, about4, price4, link4, photo4, draw4, name5, about5, price5, link5, photo5, draw5, name6, about6, price6, link6, photo6, draw6, draw]);
  return (
    <section {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-service-cards", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties}>
      <style href="tlb-service-cards-8f1c661e" precedence="tlb">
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
        <div className="tlb-service-cards__two">
          <div className="tlb-service-cards__shots" aria-hidden="true">
            {photo1 ? (
              <img src={safe(photo1)} alt="" data-shot="1" />
            ) : null}
            {photo2 ? (
              <img src={safe(photo2)} alt="" data-shot="2" />
            ) : null}
            {photo3 ? (
              <img src={safe(photo3)} alt="" data-shot="3" />
            ) : null}
            {photo4 ? (
              <img src={safe(photo4)} alt="" data-shot="4" />
            ) : null}
            {photo5 ? (
              <img src={safe(photo5)} alt="" data-shot="5" />
            ) : null}
            {photo6 ? (
              <img src={safe(photo6)} alt="" data-shot="6" />
            ) : null}
          </div>
          <div className="tlb-service-cards__list" data-list="">
            <span className="tlb-service-cards__glow" aria-hidden="true"></span>
            <ul>
              {name1 ? (
                <li data-n="1">
                  <article className="tlb-service-cards__row">
                    {draw1 ? (
                      <span className="tlb__draw" data-drawing="" aria-hidden="true" dangerouslySetInnerHTML={{ __html: drawn(draw1, uid + "draw1") }} />
                    ) : null}
                    <h3>
                      <a href={safe(link1)}>{name1}</a>
                    </h3>
                    {about1 ? (
                      <p data-about="">{about1}</p>
                    ) : null}
                    {price1 ? (
                      <p data-price="">{price1}</p>
                    ) : null}
                    <span className="tlb-service-cards__go">
                      <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
                        <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </article>
                </li>
              ) : null}
              {name2 ? (
                <li data-n="2">
                  <article className="tlb-service-cards__row">
                    {draw2 ? (
                      <span className="tlb__draw" data-drawing="" aria-hidden="true" dangerouslySetInnerHTML={{ __html: drawn(draw2, uid + "draw2") }} />
                    ) : null}
                    <h3>
                      <a href={safe(link2)}>{name2}</a>
                    </h3>
                    {about2 ? (
                      <p data-about="">{about2}</p>
                    ) : null}
                    {price2 ? (
                      <p data-price="">{price2}</p>
                    ) : null}
                    <span className="tlb-service-cards__go">
                      <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
                        <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </article>
                </li>
              ) : null}
              {name3 ? (
                <li data-n="3">
                  <article className="tlb-service-cards__row">
                    {draw3 ? (
                      <span className="tlb__draw" data-drawing="" aria-hidden="true" dangerouslySetInnerHTML={{ __html: drawn(draw3, uid + "draw3") }} />
                    ) : null}
                    <h3>
                      <a href={safe(link3)}>{name3}</a>
                    </h3>
                    {about3 ? (
                      <p data-about="">{about3}</p>
                    ) : null}
                    {price3 ? (
                      <p data-price="">{price3}</p>
                    ) : null}
                    <span className="tlb-service-cards__go">
                      <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
                        <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </article>
                </li>
              ) : null}
              {name4 ? (
                <li data-n="4">
                  <article className="tlb-service-cards__row">
                    {draw4 ? (
                      <span className="tlb__draw" data-drawing="" aria-hidden="true" dangerouslySetInnerHTML={{ __html: drawn(draw4, uid + "draw4") }} />
                    ) : null}
                    <h3>
                      <a href={safe(link4)}>{name4}</a>
                    </h3>
                    {about4 ? (
                      <p data-about="">{about4}</p>
                    ) : null}
                    {price4 ? (
                      <p data-price="">{price4}</p>
                    ) : null}
                    <span className="tlb-service-cards__go">
                      <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
                        <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </article>
                </li>
              ) : null}
              {name5 ? (
                <li data-n="5">
                  <article className="tlb-service-cards__row">
                    {draw5 ? (
                      <span className="tlb__draw" data-drawing="" aria-hidden="true" dangerouslySetInnerHTML={{ __html: drawn(draw5, uid + "draw5") }} />
                    ) : null}
                    <h3>
                      <a href={safe(link5)}>{name5}</a>
                    </h3>
                    {about5 ? (
                      <p data-about="">{about5}</p>
                    ) : null}
                    {price5 ? (
                      <p data-price="">{price5}</p>
                    ) : null}
                    <span className="tlb-service-cards__go">
                      <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
                        <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </article>
                </li>
              ) : null}
              {name6 ? (
                <li data-n="6">
                  <article className="tlb-service-cards__row">
                    {draw6 ? (
                      <span className="tlb__draw" data-drawing="" aria-hidden="true" dangerouslySetInnerHTML={{ __html: drawn(draw6, uid + "draw6") }} />
                    ) : null}
                    <h3>
                      <a href={safe(link6)}>{name6}</a>
                    </h3>
                    {about6 ? (
                      <p data-about="">{about6}</p>
                    ) : null}
                    {price6 ? (
                      <p data-price="">{price6}</p>
                    ) : null}
                    <span className="tlb-service-cards__go">
                      <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
                        <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </article>
                </li>
              ) : null}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
