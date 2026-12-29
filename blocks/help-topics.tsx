// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useId, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-help-topics { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-help-topics[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-help-topics[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-help-topics { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-help-topics { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-help-topics[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-help-topics[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-help-topics { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-help-topics[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-help-topics[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-help-topics { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-help-topics { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-help-topics[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-help-topics[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-help-topics, .tlb-help-topics *, .tlb-help-topics *::before, .tlb-help-topics *::after { box-sizing: border-box; }
.tlb-help-topics :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-help-topics :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-help-topics :where(label) { display: inline; } .tlb-help-topics :where(table) { box-shadow: none; }
.tlb-help-topics :where(ul, ol) { list-style: none; }
.tlb-help-topics :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-help-topics :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-help-topics :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-help-topics :where(img, svg, video) { display: block; max-width: 100%; } .tlb-help-topics :where(img, video) { height: auto; }
.tlb-help-topics [hidden] { display: none !important; }
:where(.tlb-help-topics) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-help-topics) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-help-topics) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-help-topics) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-help-topics ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-help-topics .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-help-topics .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-help-topics .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-help-topics .tlb__btn:active { transform: scale(var(--_press)); } .tlb-help-topics .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-help-topics .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-help-topics .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-help-topics :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-help-topics :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-help-topics :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-help-topics :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-help-topics :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-help-topics :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-help-topics) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-help-topics) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-help-topics) .tlb__in { --_side: 14px; } .tlb-help-topics .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-help-topics, .tlb-help-topics *, .tlb-help-topics *::before, .tlb-help-topics *::after, .tlb-help-topics *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-help-topics.tlb-help-topics { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-help-topics :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-help-topics .tlb__btn { border: 1px solid ButtonText; } }
/*! drawings */
:where(.tlb-help-topics) .tlb__draw { --d-a: var(--b-accent); --d-b: var(--b-two, color-mix(in oklab, var(--b-accent) 46%, #ffffff)); --d-k: color-mix(in oklab, var(--b-accent) 14%, #10151f); --d-p: color-mix(in oklab, #ffffff 95%, var(--b-accent)); display: block; flex: none; width: var(--draw, 96px); aspect-ratio: 1; transition: transform var(--b-open) var(--b-soft); } :where(.tlb-help-topics) .tlb__draw svg { display: block; width: 100%; height: 100%; overflow: visible; }
@supports (color: oklch(from red l c h)) { :where(.tlb-help-topics) .tlb__draw { --d-b: var(--b-two, oklch(from var(--b-accent) max(l, 0.76) min(c, 0.13) calc(h + 165))); } }
:where(.tlb-help-topics) .tlb__draw .a1 { stop-color: color-mix(in oklab, #ffffff 30%, var(--d-a)); stop-color: oklch(from var(--d-a) calc(l + 0.09) calc(c + min(c, 0)) calc(h + 14)); } :where(.tlb-help-topics) .tlb__draw .a2 { stop-color: var(--d-a); } :where(.tlb-help-topics) .tlb__draw .a3 { stop-color: color-mix(in oklab, #000000 20%, var(--d-a)); stop-color: oklch(from var(--d-a) calc(l + -0.13) calc(c + min(c, 0.015)) calc(h + -16)); }
:where(.tlb-help-topics) .tlb__draw .b1 { stop-color: color-mix(in oklab, #ffffff 32%, var(--d-b)); stop-color: oklch(from var(--d-b) calc(l + 0.09) calc(c + min(c, 0)) calc(h + 12)); } :where(.tlb-help-topics) .tlb__draw .b2 { stop-color: var(--d-b); } :where(.tlb-help-topics) .tlb__draw .b3 { stop-color: color-mix(in oklab, #000000 20%, var(--d-b)); stop-color: oklch(from var(--d-b) calc(l + -0.13) calc(c + min(c, 0.015)) calc(h + -14)); }
:where(.tlb-help-topics) .tlb__draw .k1 { stop-color: color-mix(in oklab, #ffffff 22%, var(--d-k)); } :where(.tlb-help-topics) .tlb__draw .k2 { stop-color: var(--d-k); } :where(.tlb-help-topics) .tlb__draw .k3 { stop-color: color-mix(in oklab, #000000 34%, var(--d-k)); }
:where(.tlb-help-topics) .tlb__draw .p1 { stop-color: #ffffff; } :where(.tlb-help-topics) .tlb__draw .p2 { stop-color: color-mix(in oklab, #ffffff 72%, var(--d-p)); } :where(.tlb-help-topics) .tlb__draw .p3 { stop-color: color-mix(in oklab, #7d86a6 24%, var(--d-p)); }
:where(.tlb-help-topics) .tlb__draw .d-over { filter: drop-shadow(0 2.500px 3px rgba(6, 12, 28, 0.3)); } :where(.tlb-help-topics) .tlb__draw .d-pen { stroke-dasharray: 1; }
:where(.tlb-help-topics) .tlb__draw:is([data-drawing="wait"], [data-drawing="go"]) :is(.d-rise, .d-pop, .d-drop, .d-ring, .d-grow, .d-stamp, .d-pen, .d-out, .d-seek, .d-reveal, .d-roll, .d-write, .d-sway, .d-slide, .d-spin) { animation: var(--d-name) calc(var(--long, 700ms) * var(--b-pace, 1)) var(--b-soft) var(--wait, 0s) both; } :where(.tlb-help-topics) .tlb__draw[data-drawing="wait"] * { animation-play-state: paused !important; }
:where(.tlb-help-topics) .tlb__draw .d-rise { --d-name: tlb-d-rise; --long: 700ms; } :where(.tlb-help-topics) .tlb__draw .d-pop { --d-name: tlb-d-pop; --long: 620ms; } :where(.tlb-help-topics) .tlb__draw[data-drawing] .d-pop { animation-timing-function: cubic-bezier(0.3, 1.7, 0.5, 1) !important; } :where(.tlb-help-topics) .tlb__draw .d-drop { --d-name: tlb-d-drop; --long: 900ms; } :where(.tlb-help-topics) .tlb__draw[data-drawing] .d-drop { animation-timing-function: linear !important; } :where(.tlb-help-topics) .tlb__draw .d-ring { --d-name: tlb-d-ring; --long: 1100ms; } :where(.tlb-help-topics) .tlb__draw .d-grow { --d-name: tlb-d-grow; --long: 700ms; } :where(.tlb-help-topics) .tlb__draw .d-stamp { --d-name: tlb-d-stamp; --long: 560ms; } :where(.tlb-help-topics) .tlb__draw[data-drawing] .d-stamp { animation-timing-function: cubic-bezier(0.3, 1.5, 0.5, 1) !important; } :where(.tlb-help-topics) .tlb__draw .d-pen { --d-name: tlb-d-pen; --long: 620ms; } :where(.tlb-help-topics) .tlb__draw[data-drawing] .d-pen { animation-timing-function: var(--b-move) !important; } :where(.tlb-help-topics) .tlb__draw .d-out { --d-name: tlb-d-out; --long: 900ms; } :where(.tlb-help-topics) .tlb__draw .d-seek { --d-name: tlb-d-seek; --long: 1300ms; } :where(.tlb-help-topics) .tlb__draw[data-drawing] .d-seek { animation-timing-function: var(--b-move) !important; } :where(.tlb-help-topics) .tlb__draw .d-reveal { --d-name: tlb-d-reveal; --long: 1200ms; } :where(.tlb-help-topics) .tlb__draw[data-drawing] .d-reveal { animation-timing-function: var(--b-move) !important; } :where(.tlb-help-topics) .tlb__draw .d-roll { --d-name: tlb-d-roll; --long: 1200ms; } :where(.tlb-help-topics) .tlb__draw[data-drawing] .d-roll { animation-timing-function: var(--b-move) !important; } :where(.tlb-help-topics) .tlb__draw .d-write { --d-name: tlb-d-write; --long: 1400ms; } :where(.tlb-help-topics) .tlb__draw[data-drawing] .d-write { animation-timing-function: var(--b-move) !important; } :where(.tlb-help-topics) .tlb__draw .d-sway { --d-name: tlb-d-sway; --long: 1500ms; } :where(.tlb-help-topics) .tlb__draw[data-drawing] .d-sway { animation-timing-function: ease-in-out !important; } :where(.tlb-help-topics) .tlb__draw .d-slide { --d-name: tlb-d-slide; --long: 900ms; } :where(.tlb-help-topics) .tlb__draw .d-spin { --d-name: tlb-d-spin; --long: 1100ms; } :where(.tlb-help-topics) .tlb__draw[data-drawing] .d-spin { animation-timing-function: var(--b-move) !important; }
/* On a painted wall the two colours change places, so it stands out from it. */
:where(.tlb-help-topics) .tlb__draw--wall { --d-a: var(--b-two, color-mix(in oklab, var(--b-accent) 46%, #ffffff)); --d-b: color-mix(in oklab, var(--b-accent) 62%, #ffffff); }
/* By a heading: above it on a phone, in front of it where there is room. */
:where(.tlb-help-topics) .tlb__head:has(> .tlb__draw) { --draw: clamp(104px, 12cqi, 156px); display: grid; column-gap: clamp(20px, 2.6cqi, 36px); } :where(.tlb-help-topics) .tlb__head > .tlb__draw { margin-bottom: 16px; } @container (min-width: 620px) { :where(.tlb-help-topics) .tlb__head:has(> .tlb__draw) { grid-template-columns: auto minmax(0, 1fr); align-items: end; } :where(.tlb-help-topics) .tlb__head > .tlb__draw { grid-row: 1 / span 2; align-self: center; margin-bottom: 0; } :where(.tlb-help-topics) .tlb__head:has(> .tlb__draw) > .tlb__text { align-self: start; } :where(.tlb-help-topics) .tlb__head:has(> .tlb__draw):not(:has(> .tlb__text)) > .tlb__title { align-self: center; } }
@media (hover: hover) and (pointer: fine) { :where(.tlb-help-topics) :is(li, article, a, details, .tlb__drawn):hover > .tlb__draw, :where(.tlb-help-topics) :is(li, article, a):hover > * > .tlb__draw { transform: translateY(-4px) rotate(-3deg) scale(1.04); } }
@media (prefers-reduced-motion: reduce) { :where(.tlb-help-topics) .tlb__draw { transform: none !important; } :where(.tlb-help-topics) .tlb__draw * { animation: none !important; } }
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
.tlb-help-topics__head { display: grid; justify-items: center; text-align: center; } .tlb-help-topics__head .tlb__draw { --draw: clamp(120px, 14cqi, 184px); margin-bottom: 12px; } .tlb .tlb-help-topics__find { width: min(100%, 560px); min-height: 68px; margin-top: 28px; padding: 0 28px; border: 0; border-radius: 99px; background: var(--b-pane, var(--b-card)); box-shadow: var(--b-rim, 0 0 #0000), 0 0 0 1px color-mix(in srgb, var(--b-fg) 12%, transparent), 0 16px 32px -24px rgba(10, 20, 28, 0.4); font-size: 20px; transition: box-shadow var(--b-tone) ease; -webkit-backdrop-filter: var(--b-lens, none); backdrop-filter: var(--b-lens, none); } .tlb .tlb-help-topics__find:focus { outline: none; box-shadow: var(--_typing), 0 16px 32px -24px rgba(10, 20, 28, 0.4); } .tlb-help-topics__find::placeholder { color: var(--_soft); opacity: 1; } .tlb-help-topics__find::-webkit-search-cancel-button { display: none; }
.tlb-help-topics__list { display: grid; gap: 12px; margin-top: clamp(32px, 5cqi, 64px); } @container (max-width: 599.98px) { .tlb-help-topics__list { grid-template-columns: repeat(1, minmax(0, 1fr)); } }
@container (min-width: 600px) and (max-width: 899.98px) { .tlb-help-topics__list { grid-template-columns: repeat(2, minmax(0, 1fr)); } .tlb-help-topics__list > section:nth-last-child(1 of :not([inert], [hidden])):nth-child(odd of :not([inert], [hidden])) { grid-column: span 2; } }
@container (min-width: 900px) { .tlb-help-topics__list { grid-template-columns: repeat(6, minmax(0, 1fr)); } .tlb-help-topics__list > section { grid-column: span 2; } .tlb-help-topics__list > section:nth-last-child(2 of :not([inert], [hidden])):nth-child(3n + 1 of :not([inert], [hidden])), .tlb-help-topics__list > section:nth-last-child(2 of :not([inert], [hidden])):nth-child(3n + 1 of :not([inert], [hidden])) ~ section { grid-column: span 3; } .tlb-help-topics__list > section:nth-last-child(4 of :not([inert], [hidden])):nth-child(3n + 1 of :not([inert], [hidden])), .tlb-help-topics__list > section:nth-last-child(4 of :not([inert], [hidden])):nth-child(3n + 1 of :not([inert], [hidden])) ~ section { grid-column: span 3; } .tlb-help-topics__list > section:nth-last-child(1 of :not([inert], [hidden])):nth-child(1 of :not([inert], [hidden])) { grid-column: span 6; } } .tlb-help-topics__list section { padding: clamp(24px, 3cqi, 32px); border-radius: var(--b-round); background: color-mix(in srgb, var(--b-accent) 8%, var(--b-under, var(--b-bg))); -webkit-backdrop-filter: var(--b-lens, none); backdrop-filter: var(--b-lens, none); box-shadow: var(--b-rim, none); } .tlb-help-topics__list h3 { margin-bottom: 8px; font-family: var(--b-heading, inherit); font-size: calc(26px * var(--b-scale, 1)); font-weight: 600; line-height: 1.12; letter-spacing: -0.034em; } .tlb .tlb-help-topics__list a { display: block; padding-block: 12px; color: inherit; font-size: 18px; line-height: 1.35; text-decoration: none; } .tlb-help-topics__list li + li { border-top: 1px solid var(--_line); } @media (hover: hover) and (pointer: fine) { .tlb .tlb-help-topics__list a:hover { color: var(--_ink); text-decoration: underline; text-underline-offset: 5px; } } .tlb-help-topics__none { margin-top: 32px; font-size: 20px; text-align: center; text-wrap: balance; } .tlb-help-topics__foot { margin-top: 32px; text-align: center; }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-help-topics:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-help-topics:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-help-topics:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
.tlb-help-topics:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) :where(.tlb-help-topics) .tlb__draw {  transform: none !important; }.tlb-help-topics:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) :where(.tlb-help-topics) .tlb__draw * {  animation: none !important; }
`;

/** Only web, mail and phone addresses, or a place on the same site. */
const safe = (v: string) => (/^(https?:|mailto:|tel:|sms:|data:image\/|[/#?.])/i.test(v.trim()) || !/^[a-z][a-z0-9+.-]*:/i.test(v.trim()) ? v.trim() : "#");

/** The drawings. Name one, or hand over an SVG of your own as text. They take the colours of the page. */
const drawings = {
  "headset": "<svg viewBox=\"0 0 160 160\"><defs><radialGradient id=\"~g\"><stop offset=\"0\" stop-opacity=\".34\"/><stop offset=\".55\" stop-opacity=\".12\"/><stop offset=\"1\" stop-opacity=\"0\"/></radialGradient><linearGradient id=\"~a\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"a1\"/><stop class=\"a2\" offset=\".48\"/><stop class=\"a3\" offset=\"1\"/></linearGradient><linearGradient id=\"~k\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"k1\"/><stop class=\"k2\" offset=\".48\"/><stop class=\"k3\" offset=\"1\"/></linearGradient><linearGradient id=\"~b\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"b1\"/><stop class=\"b2\" offset=\".48\"/><stop class=\"b3\" offset=\"1\"/></linearGradient></defs><ellipse cx=\"80\" cy=\"148\" rx=\"51.5\" ry=\"8\" fill=\"url(#~g)\"/><g class=\"d-sway\" style=\"--r: 6deg; transform-origin: 80px 20px\"><path d=\"M34 84V72a46 46 0 0 1 92 0v12\" fill=\"none\" stroke=\"var(--d-k)\" stroke-width=\"11\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M38 60a42 42 0 0 1 34-29\" fill=\"none\" stroke=\"#fff\" stroke-opacity=\".3\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><g class=\"d-over\"><rect x=\"22\" y=\"76\" width=\"27\" height=\"44\" rx=\"12\" fill=\"url(#~a)\"/><rect x=\"111\" y=\"76\" width=\"27\" height=\"44\" rx=\"12\" fill=\"url(#~a)\"/></g><rect x=\"40\" y=\"80\" width=\"11\" height=\"36\" rx=\"5\" fill=\"url(#~k)\"/><rect x=\"109\" y=\"80\" width=\"11\" height=\"36\" rx=\"5\" fill=\"url(#~k)\"/><path d=\"M126 118c0 12-10 18-26 18\" fill=\"none\" stroke=\"var(--d-k)\" stroke-width=\"5.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><g class=\"d-over\"><rect x=\"76\" y=\"128\" width=\"27\" height=\"16\" rx=\"8\" fill=\"url(#~b)\"/></g></g></svg>",
  "asked": "<svg viewBox=\"0 0 160 160\"><defs><radialGradient id=\"~g\"><stop offset=\"0\" stop-opacity=\".34\"/><stop offset=\".55\" stop-opacity=\".12\"/><stop offset=\"1\" stop-opacity=\"0\"/></radialGradient><linearGradient id=\"~p\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"p1\"/><stop class=\"p2\" offset=\".48\"/><stop class=\"p3\" offset=\"1\"/></linearGradient><linearGradient id=\"~k\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"k1\"/><stop class=\"k2\" offset=\".48\"/><stop class=\"k3\" offset=\"1\"/></linearGradient><linearGradient id=\"~a\" x1=\".1\" y1=\"0\" x2=\".8\" y2=\"1\"><stop class=\"a1\"/><stop class=\"a2\" offset=\".48\"/><stop class=\"a3\" offset=\"1\"/></linearGradient></defs><ellipse cx=\"80\" cy=\"148\" rx=\"62.7\" ry=\"8\" fill=\"url(#~g)\"/><g class=\"d-rise\" style=\"\"><g class=\"d-over\"><path d=\"M24 14h78a16 16 0 0 1 16 16v38a16 16 0 0 1-16 16H48L31.4 97.9a2.600 2.600 0 0 1-4.400-1.900V84h-3a16 16 0 0 1-16-16v-38a16 16 0 0 1 16-16Z\" fill=\"url(#~p)\"/></g><path d=\"M53.500 39.500a10 10 0 1 1 14.300 9.200c-3 1.500-4.300 3.200-4.300 6\" fill=\"none\" stroke=\"var(--d-k)\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"63.5\" cy=\"66.5\" r=\"4.3\" fill=\"url(#~k)\"/></g><g class=\"d-rise\" style=\"--wait: .28s\"><g class=\"d-over\"><path d=\"M64 74h72a16 16 0 0 1 16 16v28a16 16 0 0 1-16 16h-3v12a2.600 2.600 0 0 1-4.400 1.900L114 134H64a16 16 0 0 1-16-16v-28a16 16 0 0 1 16-16Z\" fill=\"url(#~a)\"/></g><path d=\"m87 104.500 9.500 9.800 19.500-20.800\" fill=\"none\" stroke=\"var(--d-p)\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"d-pen\" style=\"--wait: .6s\" pathLength=\"1\"/></g></svg>",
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
    const list = root.querySelector("[data-list]"), find = root.querySelector("[data-find]"), room = root.querySelector("[data-room]"), none = root.querySelector("[data-none]"), say = root.querySelector("[data-say]"), tag = (n: string, t = "") => Object.assign(document.createElement(n), { textContent: t }) as any, low = (t: string) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); let part: any, t: any; const parts: any[] = [];
    list.dataset.topics.split("\n").map((l: string) => l.trim()).filter(Boolean).slice(0, 120).forEach((l: string) => { if (l[0] === "#" || !part) { part = tag("section"); part.append(tag("h3", l[0] === "#" ? l.slice(1).trim() : ""), tag("ul")); parts.push(part); if (l[0] === "#") return; } const [name = "", to = "#"] = l.split("|").map((x) => x.trim()), li = tag("li"), a = tag("a", name); if (!/^javascript:/i.test(to)) a.href = to; li.append(a); part.lastElementChild.append(li); });
    list.replaceChildren(...parts);
    const sift = () => { const w = low(find.value.trim()).split(/\s+/).filter(Boolean); parts.forEach((p) => { const head = low(p.firstElementChild.textContent); [...p.querySelectorAll("li")].forEach((li: any) => { const text = head + " " + low(li.textContent); li.hidden = !w.every((x) => text.includes(x)); }); p.hidden = !p.querySelector("li:not([hidden])"); }); const n = list.querySelectorAll("li:not([hidden])").length; none.hidden = n > 0; say.textContent = w.length ? (n ? n + " found" : none.textContent) : ""; };
    find.addEventListener("input", () => { clearTimeout(t); t = setTimeout(() => flow(room, sift, () => [...list.querySelectorAll("section, li"), none] as any[]), 160); }, { signal });
    find.addEventListener("keydown", (e: any) => { if (e.key === "Enter") { const w = find.value.trim(), a = [...list.querySelectorAll("li:not([hidden]) a")][0] as any; if (w && a) a.focus(); } }, { signal }); signal.addEventListener("abort", () => clearTimeout(t));
    // A drawing plays once, the first time it is seen.
    const draws = [...root.querySelectorAll("[data-drawing]")] as any[];
    if (draws.length && "IntersectionObserver" in window && !rests()) {
      const sees = new IntersectionObserver((seen) => seen.forEach((e: any) => { if (e.isIntersecting) { sees.unobserve(e.target); e.target.dataset.drawing = "go"; } }), { threshold: 0.6 });
      draws.forEach((x) => { x.dataset.drawing = "wait"; sees.observe(x); });
      signal.addEventListener("abort", () => sees.disconnect());
    }
}

export type HelpTopicsProps = Omit<ComponentProps<"section">, "children" | "draw1" | "heading" | "hint" | "topics" | "none" | "ask" | "link"> & {
  /** Drawing. Leave empty to hide it. */
  draw1?: DrawingName | (string & {});
  /** Heading. */
  heading?: string;
  /** Placeholder. */
  hint?: string;
  /** Topics and articles. A line that starts with # is a topic. Under it, one article per line with its link. */
  topics?: string;
  /** No results message. */
  none?: string;
  /** Contact button. Leave empty to hide it. */
  ask?: string;
  /** Send to. */
  link?: string;
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function HelpTopics({
  draw1 = "",
  heading = "How can we help?",
  hint = "Search for an answer",
  topics = "# Orders\nWhere is my order? | /help/track\nChange or cancel an order | /help/change\nMy parcel is damaged | /help/damaged\n# Returns\nSend something back | /help/returns\nWhen will I get my money back? | /help/refund\nSwap for another size | /help/swap\n# Your account\nReset your password | /help/password\nChange your email | /help/email\nDelete your account | /help/delete",
  none = "Nothing found. Ask us and we’ll write back today.",
  ask = "Contact us",
  link = "#",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: HelpTopicsProps) {
  const ref = useRef<HTMLElement>(null);
  const uid = useId();
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [draw1, heading, hint, topics, none, ask, link]);
  return (
    <section {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-help-topics", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties}>
      <style href="tlb-help-topics-c1483e9f" precedence="tlb">
        {css}
      </style>
      <div className="tlb__in">
        <div className="tlb-help-topics__head">
          {draw1 ? (
            <span className="tlb__draw" data-drawing="" aria-hidden="true" dangerouslySetInnerHTML={{ __html: drawn(draw1, uid + "draw1") }} />
          ) : null}
          <h2 className="tlb__title">{heading}</h2>
          <input className="tlb-help-topics__find" type="search" placeholder={hint} aria-label={hint} autoComplete="off" data-find="" />
        </div>
        <div data-room="">
          <div className="tlb-help-topics__list" data-list="" data-topics={topics}></div>
          <p className="tlb-help-topics__none" data-none="" hidden>{none}</p>
        </div>
        {ask ? (
          <p className="tlb-help-topics__foot">
            <a className="tlb__btn" data-quiet="" href={safe(link)}>{ask}</a>
          </p>
        ) : null}
        <p className="tlb__sr" role="status" data-say=""></p>
      </div>
    </section>
  );
}
