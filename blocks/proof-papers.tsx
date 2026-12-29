// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useId, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-proof-papers { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-proof-papers[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-proof-papers[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-proof-papers { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-proof-papers { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-proof-papers[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-proof-papers[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-proof-papers { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-proof-papers[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-proof-papers[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-proof-papers { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-proof-papers { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-proof-papers[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-proof-papers[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-proof-papers, .tlb-proof-papers *, .tlb-proof-papers *::before, .tlb-proof-papers *::after { box-sizing: border-box; }
.tlb-proof-papers :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-proof-papers :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-proof-papers :where(label) { display: inline; } .tlb-proof-papers :where(table) { box-shadow: none; }
.tlb-proof-papers :where(ul, ol) { list-style: none; }
.tlb-proof-papers :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-proof-papers :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-proof-papers :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-proof-papers :where(img, svg, video) { display: block; max-width: 100%; } .tlb-proof-papers :where(img, video) { height: auto; }
.tlb-proof-papers [hidden] { display: none !important; }
:where(.tlb-proof-papers) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-proof-papers) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-proof-papers) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-proof-papers) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-proof-papers ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-proof-papers .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-proof-papers .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-proof-papers .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-proof-papers .tlb__btn:active { transform: scale(var(--_press)); } .tlb-proof-papers .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-proof-papers .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-proof-papers .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-proof-papers :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-proof-papers :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-proof-papers :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-proof-papers :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-proof-papers :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-proof-papers :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-proof-papers) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-proof-papers) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-proof-papers) .tlb__in { --_side: 14px; } .tlb-proof-papers .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-proof-papers, .tlb-proof-papers *, .tlb-proof-papers *::before, .tlb-proof-papers *::after, .tlb-proof-papers *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-proof-papers.tlb-proof-papers { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-proof-papers :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-proof-papers .tlb__btn { border: 1px solid ButtonText; } }
/*! drawings */
:where(.tlb-proof-papers) .tlb__draw { --d-a: var(--b-accent); --d-b: var(--b-two, color-mix(in oklab, var(--b-accent) 46%, #ffffff)); --d-k: color-mix(in oklab, var(--b-accent) 14%, #10151f); --d-p: color-mix(in oklab, #ffffff 95%, var(--b-accent)); display: block; flex: none; width: var(--draw, 96px); aspect-ratio: 1; transition: transform var(--b-open) var(--b-soft); } :where(.tlb-proof-papers) .tlb__draw svg { display: block; width: 100%; height: 100%; overflow: visible; }
@supports (color: oklch(from red l c h)) { :where(.tlb-proof-papers) .tlb__draw { --d-b: var(--b-two, oklch(from var(--b-accent) max(l, 0.76) min(c, 0.13) calc(h + 165))); } }
:where(.tlb-proof-papers) .tlb__draw .a1 { stop-color: color-mix(in oklab, #ffffff 30%, var(--d-a)); stop-color: oklch(from var(--d-a) calc(l + 0.09) calc(c + min(c, 0)) calc(h + 14)); } :where(.tlb-proof-papers) .tlb__draw .a2 { stop-color: var(--d-a); } :where(.tlb-proof-papers) .tlb__draw .a3 { stop-color: color-mix(in oklab, #000000 20%, var(--d-a)); stop-color: oklch(from var(--d-a) calc(l + -0.13) calc(c + min(c, 0.015)) calc(h + -16)); }
:where(.tlb-proof-papers) .tlb__draw .b1 { stop-color: color-mix(in oklab, #ffffff 32%, var(--d-b)); stop-color: oklch(from var(--d-b) calc(l + 0.09) calc(c + min(c, 0)) calc(h + 12)); } :where(.tlb-proof-papers) .tlb__draw .b2 { stop-color: var(--d-b); } :where(.tlb-proof-papers) .tlb__draw .b3 { stop-color: color-mix(in oklab, #000000 20%, var(--d-b)); stop-color: oklch(from var(--d-b) calc(l + -0.13) calc(c + min(c, 0.015)) calc(h + -14)); }
:where(.tlb-proof-papers) .tlb__draw .k1 { stop-color: color-mix(in oklab, #ffffff 22%, var(--d-k)); } :where(.tlb-proof-papers) .tlb__draw .k2 { stop-color: var(--d-k); } :where(.tlb-proof-papers) .tlb__draw .k3 { stop-color: color-mix(in oklab, #000000 34%, var(--d-k)); }
:where(.tlb-proof-papers) .tlb__draw .p1 { stop-color: #ffffff; } :where(.tlb-proof-papers) .tlb__draw .p2 { stop-color: color-mix(in oklab, #ffffff 72%, var(--d-p)); } :where(.tlb-proof-papers) .tlb__draw .p3 { stop-color: color-mix(in oklab, #7d86a6 24%, var(--d-p)); }
:where(.tlb-proof-papers) .tlb__draw .d-over { filter: drop-shadow(0 2.500px 3px rgba(6, 12, 28, 0.3)); } :where(.tlb-proof-papers) .tlb__draw .d-pen { stroke-dasharray: 1; }
:where(.tlb-proof-papers) .tlb__draw:is([data-drawing="wait"], [data-drawing="go"]) :is(.d-rise, .d-pop, .d-drop, .d-ring, .d-grow, .d-stamp, .d-pen, .d-out, .d-seek, .d-reveal, .d-roll, .d-write, .d-sway, .d-slide, .d-spin) { animation: var(--d-name) calc(var(--long, 700ms) * var(--b-pace, 1)) var(--b-soft) var(--wait, 0s) both; } :where(.tlb-proof-papers) .tlb__draw[data-drawing="wait"] * { animation-play-state: paused !important; }
:where(.tlb-proof-papers) .tlb__draw .d-rise { --d-name: tlb-d-rise; --long: 700ms; } :where(.tlb-proof-papers) .tlb__draw .d-pop { --d-name: tlb-d-pop; --long: 620ms; } :where(.tlb-proof-papers) .tlb__draw[data-drawing] .d-pop { animation-timing-function: cubic-bezier(0.3, 1.7, 0.5, 1) !important; } :where(.tlb-proof-papers) .tlb__draw .d-drop { --d-name: tlb-d-drop; --long: 900ms; } :where(.tlb-proof-papers) .tlb__draw[data-drawing] .d-drop { animation-timing-function: linear !important; } :where(.tlb-proof-papers) .tlb__draw .d-ring { --d-name: tlb-d-ring; --long: 1100ms; } :where(.tlb-proof-papers) .tlb__draw .d-grow { --d-name: tlb-d-grow; --long: 700ms; } :where(.tlb-proof-papers) .tlb__draw .d-stamp { --d-name: tlb-d-stamp; --long: 560ms; } :where(.tlb-proof-papers) .tlb__draw[data-drawing] .d-stamp { animation-timing-function: cubic-bezier(0.3, 1.5, 0.5, 1) !important; } :where(.tlb-proof-papers) .tlb__draw .d-pen { --d-name: tlb-d-pen; --long: 620ms; } :where(.tlb-proof-papers) .tlb__draw[data-drawing] .d-pen { animation-timing-function: var(--b-move) !important; } :where(.tlb-proof-papers) .tlb__draw .d-out { --d-name: tlb-d-out; --long: 900ms; } :where(.tlb-proof-papers) .tlb__draw .d-seek { --d-name: tlb-d-seek; --long: 1300ms; } :where(.tlb-proof-papers) .tlb__draw[data-drawing] .d-seek { animation-timing-function: var(--b-move) !important; } :where(.tlb-proof-papers) .tlb__draw .d-reveal { --d-name: tlb-d-reveal; --long: 1200ms; } :where(.tlb-proof-papers) .tlb__draw[data-drawing] .d-reveal { animation-timing-function: var(--b-move) !important; } :where(.tlb-proof-papers) .tlb__draw .d-roll { --d-name: tlb-d-roll; --long: 1200ms; } :where(.tlb-proof-papers) .tlb__draw[data-drawing] .d-roll { animation-timing-function: var(--b-move) !important; } :where(.tlb-proof-papers) .tlb__draw .d-write { --d-name: tlb-d-write; --long: 1400ms; } :where(.tlb-proof-papers) .tlb__draw[data-drawing] .d-write { animation-timing-function: var(--b-move) !important; } :where(.tlb-proof-papers) .tlb__draw .d-sway { --d-name: tlb-d-sway; --long: 1500ms; } :where(.tlb-proof-papers) .tlb__draw[data-drawing] .d-sway { animation-timing-function: ease-in-out !important; } :where(.tlb-proof-papers) .tlb__draw .d-slide { --d-name: tlb-d-slide; --long: 900ms; } :where(.tlb-proof-papers) .tlb__draw .d-spin { --d-name: tlb-d-spin; --long: 1100ms; } :where(.tlb-proof-papers) .tlb__draw[data-drawing] .d-spin { animation-timing-function: var(--b-move) !important; }
/* On a painted wall the two colours change places, so it stands out from it. */
:where(.tlb-proof-papers) .tlb__draw--wall { --d-a: var(--b-two, color-mix(in oklab, var(--b-accent) 46%, #ffffff)); --d-b: color-mix(in oklab, var(--b-accent) 62%, #ffffff); }
/* By a heading: above it on a phone, in front of it where there is room. */
:where(.tlb-proof-papers) .tlb__head:has(> .tlb__draw) { --draw: clamp(104px, 12cqi, 156px); display: grid; column-gap: clamp(20px, 2.6cqi, 36px); } :where(.tlb-proof-papers) .tlb__head > .tlb__draw { margin-bottom: 16px; } @container (min-width: 620px) { :where(.tlb-proof-papers) .tlb__head:has(> .tlb__draw) { grid-template-columns: auto minmax(0, 1fr); align-items: end; } :where(.tlb-proof-papers) .tlb__head > .tlb__draw { grid-row: 1 / span 2; align-self: center; margin-bottom: 0; } :where(.tlb-proof-papers) .tlb__head:has(> .tlb__draw) > .tlb__text { align-self: start; } :where(.tlb-proof-papers) .tlb__head:has(> .tlb__draw):not(:has(> .tlb__text)) > .tlb__title { align-self: center; } }
@media (hover: hover) and (pointer: fine) { :where(.tlb-proof-papers) :is(li, article, a, details, .tlb__drawn):hover > .tlb__draw, :where(.tlb-proof-papers) :is(li, article, a):hover > * > .tlb__draw { transform: translateY(-4px) rotate(-3deg) scale(1.04); } }
@media (prefers-reduced-motion: reduce) { :where(.tlb-proof-papers) .tlb__draw { transform: none !important; } :where(.tlb-proof-papers) .tlb__draw * { animation: none !important; } }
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
.tlb-proof-papers__thing { position: relative; display: block; flex: none; width: 88px; aspect-ratio: 1; background: center / contain no-repeat; isolation: isolate; } .tlb-proof-papers__thing::after { content: ""; position: absolute; inset: 0; background: var(--_thing, var(--b-accent)); mix-blend-mode: multiply; -webkit-mask: var(--_tint) center / contain no-repeat; mask: var(--_tint) center / contain no-repeat; } .tlb-proof-papers__thing[data-is="paper"] { --_tint: url("data:image/webp;base64,UklGRhABAABXRUJQVlA4WAoAAAAQAAAAfwAAfwAAQUxQSKQAAAARf6CgbRsWj0D/IiJuGTi/OtaF21rb1uRHO4faoXXondptAbIBsgAZA1qr6DiZAet9AEiLx/U7lHAi+j8B6A/NFFaP+2yQzhRFkYclMelhNSeILSV2CGIjag1iBM5abeNjYneFw2/1xqodvAXon/BiL2mHdaOow6wfhGP9UFzSAMbDR5nAWAVccN7Q0Pd78oXgzPlccFBmsLhQlBEQQshaKaBf5VZQOCBGAAAAcAYAnQEqgACAAD/N5vBzP7gzLKCIA/A5iWlu4XSQAE9tiLxBUc9sReIKjntiLxBUc9sReIKjntiLxBNgAP793AAAAAAAAA==#thing-paper-tint"); background-image: url("data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAAGGbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAACxpbG9jAAAAAEQAAAIAAQAAAAEAAAR7AAAGJwACAAAAAQAAAa4AAALNAAAAQmlpbmYAAAAAAAIAAAAaaW5mZQIAAAAAAQAAYXYwMUNvbG9yAAAAABppbmZlAgAAAAACAABhdjAxQWxwaGEAAAAAGmlyZWYAAAAAAAAADmF1eGwAAgABAAEAAADDaXBycAAAAJ1pcGNvAAAAFGlzcGUAAAAAAAAA0AAAANAAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBAAwAAAAAE2NvbHJuY2x4AAEADQAGgAAAAA5waXhpAAAAAAEIAAAADGF2MUOBABwAAAAAOGF1eEMAAAAAdXJuOm1wZWc6bXBlZ0I6Y2ljcDpzeXN0ZW1zOmF1eGlsaWFyeTphbHBoYQAAAAAeaXBtYQAAAAAAAAACAAEEAQKDBAACBAEFhgcAAAj8bWRhdBIACgYYHfPz+VQywAUR4BJoXt/noGA4cLlZWYVYFDbNQFIw/Q5ol/J8vVNyAL1S5QXyrzIrbs+x74ywx0mK+uv6QkAKAO43JXM9uHcoWTTWI3L0B1PPTnKCPScYOHAcz+WP6OIz/OAWR1QX+Z6wZQbiRI22yf/1WuFCSKfHqMaXOjl+QHQpg06vpbBbBpCvWHsOzA6JLEFQ4Xjf/G/b8vVhIMJ2HWshpWX6xvkQbKDkcjIy6c1jdBJrucowRLjgxutXRx5fUJ+YK5/xTrajei6ISmo6R5AqWmH69mzyYeLAbIrt8gybnDvVl0dDqMTXmfy7fT2LJj0ASKR26m2zrI1h8sSL/JfFx5f+4fpmdvFpyvWF2xcGytYBzyeGiBcx+JIicH6JPPnglP5myVYJqrtIaUoGLhb0Jpjr6O1EtRRarsGp0Q99iO7w29Fkfe1/hyGheEqUzXvleZ8bZmFLnS9JJWufFLkof93VctoE0Ct5gpMlJXgn6y+7UxXTZYQSRFZwDy/9AaGLaLC7NKwbJ1qcbfFQwRKK4X8kO/TBPNwiy4q8A6oTeNRqmizxBlTljcw+aCxmf/G/cLwaPsT9rxuaGVRd+N8dov6bl6v/aK6i765ADlrzGO9CTDKK5MfZ5u4iMFgCGu897Z+L2yVIXYUG/+1u1x0aViNyssFkPiSU+hDaw3zkAT3e7n/K+9c6flCmqxyUTXWqz8Mg+N3IEsaftgnR39Wz/AihzP/VkZg8LVr5Jte9HZrKuDKHeOlNecIQT4kGBlVuaMuB4K/7X856vbn1HnKkhLTd4HXtUuaflHAtkWeovNmBLaXXEtKaWNIEfOw+qv/Za5AK4I+m3mD8XX2imjN6mAyB/MExCvAeCnUn2jm2vPrlbTS8oPt9lpvw13MHOE31ppjzJ0Fu65FrQGcND7zN/rDobQn9fmpSZ5QXklNFru3A9/aogBIACgoYHfPz2yAhoNCAMpYMEkHh4YhiZ4QBoMAw4ITjXeBIwfI6+YEEsJ6Tmt/U6koys6/uvnZpLQLcIRat/DZwaexs8j57me1qVf/3NXGS4BkoFC99hjAb46LQU1KaG2jUtw1mIp+QWVyCAEGB/T4ujk+bd5Ps0wi9Fulj5WSwnyvyS4lTcJJz9IkplSDeYL37IGoUuOfzQ4LN4yCqzOeSKqyD9V3XGtlmvkU69GTmsMd5LUzGPMjaAJ/Ql0l75PcAyY4OYZgVa9mTA0DZc6blD+EKRETj1BUOrTwZInvUB/A0KTM/CGNqyqs30evHLdQur4zMtUDCx5fvU2WPpmWLYUDjbufSehonNZ7nedlMTT6D8HAry9i/KGAOe4Ojf7LxGyNEV8Hs8wZU4DEHxjWUEJNpT4SbogFzejxlwwl6Jq5U61CKDMNtGf9O9Cipm482V9Kceh2wvjHskowyMCAyTi24yMODK7KibWvoRwvOaxVJxnon5ax/TT0Oy6qEhLdv0QpzducxdkDRrt3jGt9aShhRazqhI6OQ+SXxt7k5CHPSyZhJXPgT12UMKcflIdFOGVkzSA9KUzpg6k77G7kESM/XC84zS0pzW2o4iQy2vvEtd46ImA28a71bo7I3ivv8nDfYiYl0+RDkZWPrv3OzsCdZC2MNVNXeKlGJVFkG05V3VOthwYWWfDDJcmV/iFqXjCRqt0qHGGUEmAuXkWK3Wf3YaaNM4tJTAdosYXU+pj1xTGSlQlU+wK7/oSr4ytqeKgS4LO9TMFMV+mUy/A4tVeIiAfb3IP0lqYDjkh/6JcXepvJD+h87RmpQDiC9DX/xKlctfCaaj39aWSxU3zCGe3JfM8lm1/wL0KxqBA7tuFm4EgXE+eLGCvngpjCo1nQsPjSE3FC1IPOO9FJjG0oBXYdn4Z1aDTxupEixktZLJMbMamVKJvIXOj17eizicw4L/LvtiUSL0XHNlx1KfG7V6pR2o/KDrCpRxNt0wQKMmgnxVtf+G1ETkcNzGTm1qaXw3aQPHom3NS0pm2bIvSgZsvmDyLKgVZ51OHyCiF9vN5IAV0uI4n+8Dz9MvUWX0JG9biIHxkx698Y/ucUfUjTgCQD1ikLvQI+FQIAgo9GBlzfFYtspLTthRGJI7wAdEa0SoKHLIqV8tKsGD3vzTuefjgYTS+2iwsYbEoa3TZDXRFggagNalubd4aNVyIUNO8yidi0uMW6anCJm9sHzu5nN4fcy+nNLhJuym2po4+H9u+cMwDxFmFDGjRf4X7N/q/pQ7acpl6Pl7H/y+3JYDN+z16Fl+c5ipMs4eRTck2pmocS/TF5Fjjrug2RK78tzzZatDq+XyhJTnpogUAuCILLyMbXwlHdaVOpw2qM0hHEjaLqJ5iPmKKE0QIXO3XNLtDbHZGpLTNYevce4dR31rvbn61KMMM7ed+ceyu0N0JROLv5BUVEHzWuRJa6CWGApeKZMgMSZ1laj53GUcFFTp91exAZnZG3snU9V1SlE9677wG89SXGqQ4bG5TA6QJyr+k7HoCNP0KThadUHbQufR13nvx7WW0yapSVi9P8rI4rSdfbSmKyOObgWkARa9rw7ixiWZu3EOMWHz9TLNPmS/s5BMaIzMqDOOyK2qodtsHy0sWOHvCxznOi/MWO9ZJpJiSYgDTy4iQYIpDjueyFDbSYHQoMmg5aVStoQ6wL6l2W+t8XFVVLO7wmRXiCXsCo5QxXZ2FSIcM4RqQMBIOHUihntYyxuutdgWGg4/pXgBUTyL1OIQtnmrlN+suMnRfXgWbwWShLooliBHd2v/2TRHfRaoPwesGxeJ7+653baGXxcxuEDwbPNSRey4P18gdzKv6CYS08j3VLIlzP4YSw0UdMKsp7CUXfM1wMQ2oK4lkrA5i5SnMvYwuLhXkL547pkjBBWZCNeYULlYQMIPbGjt9Voj9hMbG19VmriT7qxq97l5v6cqG5toCspCbRYbU83d647CFBuanom+rwFDoFnoxHHMKwjk1qno0t1J56vTPli1KqTcwLtr22E5IhwvE9Ah4fQyl6XwXVT78ThapCIunZztO2XHRc9d4C0I11TMQvLCntMhpSugA==#thing-paper"); } .tlb-proof-papers__thing[data-is="shield"] { --_tint: url("data:image/webp;base64,UklGRqACAABXRUJQVlA4WAoAAAAQAAAAfwAAfwAAQUxQSDQCAAARf6AgbQMWTsFfRARc76LXxAnkXNt2SNJTXd2ztt3RWr/AoXdTRxvatm1vT762bdu2d+ya7wnqq+o67xvvnoj+TwD+b7DmtbiyKxyp6zD3spGmI+Qy3nPV1LxK8gQ5Ukvn5ySznpNsq2OcR98PklkJBQOv027ILO5zZdXsueCGYfBfvvvFmY6o2Qyf9ZfLyzhEEd957xZ77KWIZ36f2+SxlyLu/rVjk8dBjp6sbSenbPrFFa4avtu6ZfKiXzzXUg3fbV0yadFLspIa3tuyeNKIUlbRw7tbJx83rKyId28ZspImq5osE1BRS/tHyu7FOhtbBSVNgXxbho5zDjDcWBI6mgCAZ4mrOOcAWE1FTQCgVNE+B0Am7a6M4b59AwMqAahZKqsbyXdxlFhWAcAByupMsj3wwFIBQNILyIrJqFlOukA331AAeMjAd44MeGRlAEXkPRdA53JxJeQoALPJRgDwiSEgtIDMcgE87QUA/U2Ie1I+kmwGoCb8RZS3n+Q+BM5m2JSU4SRZ0ZYsCzVLStKQXGV7zND9pKCEJBv51jJ8czF5vnv1UHOeSaOymP0+Zu16yXQzxHSzRJgVE4OyiFKQmxdRV0GZEVURlDTRuIJQGEkKkvdH0lxU0kSREIWCCFKQPTuCpsJQlta7mLQHaXWB9G4mjay4OOSn0Rfyh4d75ypAUah20Dg6TAo6i4OyEkpGB7WF1iLbEKjtb1np6MFnkikXiruVc58L1Rd3utBdM4Z/HwNWUDggRgAAAHAGAJ0BKoAAgAA/zebwcz+4MyygiAPwOYlpbuF0kABPbYi8QVHPbEXiCo57Yi8QVHPbEXiCo57Yi8QTYAD+/dwAAAAAAAA=#thing-shield-tint"); background-image: url("data:image/avif;base64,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#thing-shield"); } .tlb-proof-papers__thing[data-is="done"] { --_tint: url("data:image/webp;base64,UklGRn4DAABXRUJQVlA4WAoAAAAQAAAAfwAAfwAAQUxQSBIDAAARf6AgbQMWzsBfRASS/Wbz9jco0bZt2nbW0bdt26xZRZsxSrZt27ZdTMtNiv42TuxkR8/nnFk4e++z1nrVX4jo/wTQ8Uy7Lbro1kvPXBq2lmE3HilQPnZ7r1Zxyu/wTDeH+l4s4P92rO1DVN7eRtcHcP/111dfFgCwPdF0beEwbz7+2GO3PnoYALbHeqZlcKZP3HbpLbdeeslnAPBMoOZHeJpjHz1+6623XnIQAJZpuRYVzVeP33rbpb8CQHslzVWA9IlHP388B1ALVTwLRvPmQVPCXBXNHDBfFiibWMG94DU2nKCgnskzFlsA6eViO8XSSKpZDIOFVkL+HaGdCtBOpkHDCpFuhYY0kDgXKttJ7NQxX6JOR02iRQcSvmlQ2onvXC0n8n2iZTvfd1oQs9Wp6cDWJPG63xS2FoFrqNHrGq5uuUAbetZrO9cw8J9D1K3Fx4RMCwQSIvrUB22ZTuI7kYhoWO7TgelcNhOX6H+fwUzXss0la53PfKZ7udLIchJ8z9E1mawNXs+ImVd9toeWa+FdE5tAucdAsjb5pUzXus4m+t71DlnvRYWA51xHGhGd5Gpv6dZcwYQ8JzkmExE12c4h63uoGvEscCSl9ywmsQzLKsU8wxyDSt3y0hyy7oaOboXtmRJ9D+CZwLIgV0KZDW1K03KkCVl/hJZmx7wSPf91X7KeBDUNjjQoUUD2Jo6I6T8HOlqc74PRhEw7Xc94TctZAqZ7XWjr8yM4U2Je6XGNx31grXENK1xo51iQ8TzDRc0e74SWYU3gPYftfw+cFRDRtF/BPJ9thw+emj3jwhZwD2Y710u2A1u3QksbNmpUYkK+75TUiP9cJecIdMt1DBagOh3tJJ5VYUKJYYWGe0i0TsMUmWc1tJXplsltD2Rol9wKEp5WiLWTojqpGomvlJosR3UyJlKwshBZQRr3SJhYxbBMYDnpvJcvjZTQXrYBpHVYM9PVpHdBxlKLFNFJGUPahlSvzCqlfUn5gl8rfNyb1Hd7KfcwV4TUGqc/fKQoHbtjNLXWbovXrl83K6TjGANWUDggRgAAAHAGAJ0BKoAAgAA/zebwcz+4MyygiAPwOYlpbuF0kABPbYi8QVHPbEXiCo57Yi8QVHPbEXiCo57Yi8QTYAD+/dwAAAAAAAA=#thing-done-tint"); background-image: url("data:image/avif;base64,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#thing-done"); }
.tlb-proof-papers .tlb__head { margin-bottom: clamp(24px, 3cqi, 40px); } .tlb-proof-papers__list { display: grid; gap: 12px; } @container (max-width: 759.98px) { .tlb-proof-papers__list { grid-template-columns: repeat(1, minmax(0, 1fr)); } }
@container (min-width: 760px) { .tlb-proof-papers__list { grid-template-columns: repeat(6, minmax(0, 1fr)); } .tlb-proof-papers__list > li { grid-column: span 2; } .tlb-proof-papers__list > li:nth-last-child(2):nth-child(3n + 1), .tlb-proof-papers__list > li:nth-last-child(2):nth-child(3n + 1) ~ li { grid-column: span 3; } .tlb-proof-papers__list > li:nth-last-child(4):nth-child(3n + 1), .tlb-proof-papers__list > li:nth-last-child(4):nth-child(3n + 1) ~ li { grid-column: span 3; } .tlb-proof-papers__list > li:nth-last-child(1):nth-child(1) { grid-column: span 6; } }
.tlb-proof-papers__list li { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: 0 20px; padding: 20px 24px 20px 16px; border-radius: min(var(--b-round), 28px); background: var(--b-pane, var(--b-card)); box-shadow: var(--b-rim, 0 0 #0000), 0 0 0 1px color-mix(in srgb, var(--b-fg) 7%, transparent), 0 20px 36px -28px rgba(10, 20, 28, 0.34); -webkit-backdrop-filter: var(--b-lens, none); backdrop-filter: var(--b-lens, none); } .tlb-proof-papers__list h3 { font-size: 22px; font-weight: 600; line-height: 1.15; letter-spacing: -0.03em; } .tlb-proof-papers__list p { margin-top: 4px; color: var(--_soft); font-size: 17px; line-height: 1.4; text-wrap: pretty; } .tlb .tlb-proof-papers__list a { display: inline-flex; align-items: center; min-height: 44px; margin-bottom: -10px; color: var(--_ink); font-size: 17px; font-weight: 550; text-underline-offset: 4px; }
@container (min-width: 760px) { .tlb-proof-papers__list { gap: 20px; } .tlb-proof-papers__list li { display: block; padding: 24px 28px 28px; } .tlb-proof-papers__list h3 { margin-top: 20px; } }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-proof-papers:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-proof-papers:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-proof-papers:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
.tlb-proof-papers:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) :where(.tlb-proof-papers) .tlb__draw {  transform: none !important; }.tlb-proof-papers:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) :where(.tlb-proof-papers) .tlb__draw * {  animation: none !important; }
`;

/** Only web, mail and phone addresses, or a place on the same site. */
const safe = (v: string) => (/^(https?:|mailto:|tel:|sms:|data:image\/|[/#?.])/i.test(v.trim()) || !/^[a-z][a-z0-9+.-]*:/i.test(v.trim()) ? v.trim() : "#");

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
    // A drawing plays once, the first time it is seen.
    const draws = [...root.querySelectorAll("[data-drawing]")] as any[];
    if (draws.length && "IntersectionObserver" in window && !rests()) {
      const sees = new IntersectionObserver((seen) => seen.forEach((e: any) => { if (e.isIntersecting) { sees.unobserve(e.target); e.target.dataset.drawing = "go"; } }), { threshold: 0.6 });
      draws.forEach((x) => { x.dataset.drawing = "wait"; sees.observe(x); });
      signal.addEventListener("abort", () => sees.disconnect());
    }
}

export type ProofPapersProps = Omit<ComponentProps<"section">, "children" | "heading" | "name1" | "about1" | "more1" | "link1" | "name2" | "about2" | "more2" | "link2" | "name3" | "about3" | "more3" | "link3" | "draw"> & {
  /** Heading. Leave empty to hide it. */
  heading?: string;
  /** Name. */
  name1?: string;
  /** Number or cover. Leave empty to hide it. */
  about1?: string;
  /** Link. Leave empty to hide it. */
  more1?: string;
  /** Send to. */
  link1?: string;
  /** Name. Leave empty to hide it. */
  name2?: string;
  /** Number or cover. Leave empty to hide it. */
  about2?: string;
  /** Link. Leave empty to hide it. */
  more2?: string;
  /** Send to. */
  link2?: string;
  /** Name. Leave empty to hide it. */
  name3?: string;
  /** Number or cover. Leave empty to hide it. */
  about3?: string;
  /** Link. Leave empty to hide it. */
  more3?: string;
  /** Send to. */
  link3?: string;
  /** Drawing by the heading. Leave empty to hide it. */
  draw?: DrawingName | (string & {});
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function ProofPapers({
  heading = "Licensed and insured",
  name1 = "Licensed",
  about1 = "Builder’s licence BLD 000000",
  more1 = "Verify licence",
  link1 = "#",
  name2 = "Insured",
  about2 = "Public liability up to $20 million",
  more2 = "View certificate",
  link2 = "#",
  name3 = "Checked",
  about3 = "All staff are police checked",
  more3 = "",
  link3 = "#",
  draw = "",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: ProofPapersProps) {
  const ref = useRef<HTMLElement>(null);
  const uid = useId();
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [heading, name1, about1, more1, link1, name2, about2, more2, link2, name3, about3, more3, link3, draw]);
  return (
    <section {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-proof-papers", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties}>
      <style href="tlb-proof-papers-08944693" precedence="tlb">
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
        </div>
        <ul className="tlb-proof-papers__list">
          {name1 ? (
            <li>
              <i className="tlb-proof-papers__thing" data-is="paper" aria-hidden="true"></i>
              <div>
                <h3>{name1}</h3>
                {about1 ? (
                  <p>{about1}</p>
                ) : null}
                {more1 ? (
                  <a href={safe(link1)} target="_blank" rel="noopener">{more1}</a>
                ) : null}
              </div>
            </li>
          ) : null}
          {name2 ? (
            <li>
              <i className="tlb-proof-papers__thing" data-is="shield" aria-hidden="true"></i>
              <div>
                <h3>{name2}</h3>
                {about2 ? (
                  <p>{about2}</p>
                ) : null}
                {more2 ? (
                  <a href={safe(link2)} target="_blank" rel="noopener">{more2}</a>
                ) : null}
              </div>
            </li>
          ) : null}
          {name3 ? (
            <li>
              <i className="tlb-proof-papers__thing" data-is="done" aria-hidden="true"></i>
              <div>
                <h3>{name3}</h3>
                {about3 ? (
                  <p>{about3}</p>
                ) : null}
                {more3 ? (
                  <a href={safe(link3)} target="_blank" rel="noopener">{more3}</a>
                ) : null}
              </div>
            </li>
          ) : null}
        </ul>
      </div>
    </section>
  );
}
