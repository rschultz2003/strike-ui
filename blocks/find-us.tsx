// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useId, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-find-us { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-find-us[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-find-us[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-find-us { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-find-us { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-find-us[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-find-us[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-find-us { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-find-us[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-find-us[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-find-us { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-find-us { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-find-us[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-find-us[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-find-us, .tlb-find-us *, .tlb-find-us *::before, .tlb-find-us *::after { box-sizing: border-box; }
.tlb-find-us :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-find-us :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-find-us :where(label) { display: inline; } .tlb-find-us :where(table) { box-shadow: none; }
.tlb-find-us :where(ul, ol) { list-style: none; }
.tlb-find-us :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-find-us :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-find-us :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-find-us :where(img, svg, video) { display: block; max-width: 100%; } .tlb-find-us :where(img, video) { height: auto; }
.tlb-find-us [hidden] { display: none !important; }
:where(.tlb-find-us) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-find-us) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-find-us) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-find-us) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-find-us ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-find-us .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-find-us .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-find-us .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-find-us .tlb__btn:active { transform: scale(var(--_press)); } .tlb-find-us .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-find-us .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-find-us .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-find-us :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-find-us :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-find-us :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-find-us :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-find-us :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-find-us :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-find-us) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-find-us) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-find-us) .tlb__in { --_side: 14px; } .tlb-find-us .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-find-us, .tlb-find-us *, .tlb-find-us *::before, .tlb-find-us *::after, .tlb-find-us *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-find-us.tlb-find-us { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-find-us :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-find-us .tlb__btn { border: 1px solid ButtonText; } }
/*! drawings */
:where(.tlb-find-us) .tlb__draw { --d-a: var(--b-accent); --d-b: var(--b-two, color-mix(in oklab, var(--b-accent) 46%, #ffffff)); --d-k: color-mix(in oklab, var(--b-accent) 14%, #10151f); --d-p: color-mix(in oklab, #ffffff 95%, var(--b-accent)); display: block; flex: none; width: var(--draw, 96px); aspect-ratio: 1; transition: transform var(--b-open) var(--b-soft); } :where(.tlb-find-us) .tlb__draw svg { display: block; width: 100%; height: 100%; overflow: visible; }
@supports (color: oklch(from red l c h)) { :where(.tlb-find-us) .tlb__draw { --d-b: var(--b-two, oklch(from var(--b-accent) max(l, 0.76) min(c, 0.13) calc(h + 165))); } }
:where(.tlb-find-us) .tlb__draw .a1 { stop-color: color-mix(in oklab, #ffffff 30%, var(--d-a)); stop-color: oklch(from var(--d-a) calc(l + 0.09) calc(c + min(c, 0)) calc(h + 14)); } :where(.tlb-find-us) .tlb__draw .a2 { stop-color: var(--d-a); } :where(.tlb-find-us) .tlb__draw .a3 { stop-color: color-mix(in oklab, #000000 20%, var(--d-a)); stop-color: oklch(from var(--d-a) calc(l + -0.13) calc(c + min(c, 0.015)) calc(h + -16)); }
:where(.tlb-find-us) .tlb__draw .b1 { stop-color: color-mix(in oklab, #ffffff 32%, var(--d-b)); stop-color: oklch(from var(--d-b) calc(l + 0.09) calc(c + min(c, 0)) calc(h + 12)); } :where(.tlb-find-us) .tlb__draw .b2 { stop-color: var(--d-b); } :where(.tlb-find-us) .tlb__draw .b3 { stop-color: color-mix(in oklab, #000000 20%, var(--d-b)); stop-color: oklch(from var(--d-b) calc(l + -0.13) calc(c + min(c, 0.015)) calc(h + -14)); }
:where(.tlb-find-us) .tlb__draw .k1 { stop-color: color-mix(in oklab, #ffffff 22%, var(--d-k)); } :where(.tlb-find-us) .tlb__draw .k2 { stop-color: var(--d-k); } :where(.tlb-find-us) .tlb__draw .k3 { stop-color: color-mix(in oklab, #000000 34%, var(--d-k)); }
:where(.tlb-find-us) .tlb__draw .p1 { stop-color: #ffffff; } :where(.tlb-find-us) .tlb__draw .p2 { stop-color: color-mix(in oklab, #ffffff 72%, var(--d-p)); } :where(.tlb-find-us) .tlb__draw .p3 { stop-color: color-mix(in oklab, #7d86a6 24%, var(--d-p)); }
:where(.tlb-find-us) .tlb__draw .d-over { filter: drop-shadow(0 2.500px 3px rgba(6, 12, 28, 0.3)); } :where(.tlb-find-us) .tlb__draw .d-pen { stroke-dasharray: 1; }
:where(.tlb-find-us) .tlb__draw:is([data-drawing="wait"], [data-drawing="go"]) :is(.d-rise, .d-pop, .d-drop, .d-ring, .d-grow, .d-stamp, .d-pen, .d-out, .d-seek, .d-reveal, .d-roll, .d-write, .d-sway, .d-slide, .d-spin) { animation: var(--d-name) calc(var(--long, 700ms) * var(--b-pace, 1)) var(--b-soft) var(--wait, 0s) both; } :where(.tlb-find-us) .tlb__draw[data-drawing="wait"] * { animation-play-state: paused !important; }
:where(.tlb-find-us) .tlb__draw .d-rise { --d-name: tlb-d-rise; --long: 700ms; } :where(.tlb-find-us) .tlb__draw .d-pop { --d-name: tlb-d-pop; --long: 620ms; } :where(.tlb-find-us) .tlb__draw[data-drawing] .d-pop { animation-timing-function: cubic-bezier(0.3, 1.7, 0.5, 1) !important; } :where(.tlb-find-us) .tlb__draw .d-drop { --d-name: tlb-d-drop; --long: 900ms; } :where(.tlb-find-us) .tlb__draw[data-drawing] .d-drop { animation-timing-function: linear !important; } :where(.tlb-find-us) .tlb__draw .d-ring { --d-name: tlb-d-ring; --long: 1100ms; } :where(.tlb-find-us) .tlb__draw .d-grow { --d-name: tlb-d-grow; --long: 700ms; } :where(.tlb-find-us) .tlb__draw .d-stamp { --d-name: tlb-d-stamp; --long: 560ms; } :where(.tlb-find-us) .tlb__draw[data-drawing] .d-stamp { animation-timing-function: cubic-bezier(0.3, 1.5, 0.5, 1) !important; } :where(.tlb-find-us) .tlb__draw .d-pen { --d-name: tlb-d-pen; --long: 620ms; } :where(.tlb-find-us) .tlb__draw[data-drawing] .d-pen { animation-timing-function: var(--b-move) !important; } :where(.tlb-find-us) .tlb__draw .d-out { --d-name: tlb-d-out; --long: 900ms; } :where(.tlb-find-us) .tlb__draw .d-seek { --d-name: tlb-d-seek; --long: 1300ms; } :where(.tlb-find-us) .tlb__draw[data-drawing] .d-seek { animation-timing-function: var(--b-move) !important; } :where(.tlb-find-us) .tlb__draw .d-reveal { --d-name: tlb-d-reveal; --long: 1200ms; } :where(.tlb-find-us) .tlb__draw[data-drawing] .d-reveal { animation-timing-function: var(--b-move) !important; } :where(.tlb-find-us) .tlb__draw .d-roll { --d-name: tlb-d-roll; --long: 1200ms; } :where(.tlb-find-us) .tlb__draw[data-drawing] .d-roll { animation-timing-function: var(--b-move) !important; } :where(.tlb-find-us) .tlb__draw .d-write { --d-name: tlb-d-write; --long: 1400ms; } :where(.tlb-find-us) .tlb__draw[data-drawing] .d-write { animation-timing-function: var(--b-move) !important; } :where(.tlb-find-us) .tlb__draw .d-sway { --d-name: tlb-d-sway; --long: 1500ms; } :where(.tlb-find-us) .tlb__draw[data-drawing] .d-sway { animation-timing-function: ease-in-out !important; } :where(.tlb-find-us) .tlb__draw .d-slide { --d-name: tlb-d-slide; --long: 900ms; } :where(.tlb-find-us) .tlb__draw .d-spin { --d-name: tlb-d-spin; --long: 1100ms; } :where(.tlb-find-us) .tlb__draw[data-drawing] .d-spin { animation-timing-function: var(--b-move) !important; }
/* On a painted wall the two colours change places, so it stands out from it. */
:where(.tlb-find-us) .tlb__draw--wall { --d-a: var(--b-two, color-mix(in oklab, var(--b-accent) 46%, #ffffff)); --d-b: color-mix(in oklab, var(--b-accent) 62%, #ffffff); }
/* By a heading: above it on a phone, in front of it where there is room. */
:where(.tlb-find-us) .tlb__head:has(> .tlb__draw) { --draw: clamp(104px, 12cqi, 156px); display: grid; column-gap: clamp(20px, 2.6cqi, 36px); } :where(.tlb-find-us) .tlb__head > .tlb__draw { margin-bottom: 16px; } @container (min-width: 620px) { :where(.tlb-find-us) .tlb__head:has(> .tlb__draw) { grid-template-columns: auto minmax(0, 1fr); align-items: end; } :where(.tlb-find-us) .tlb__head > .tlb__draw { grid-row: 1 / span 2; align-self: center; margin-bottom: 0; } :where(.tlb-find-us) .tlb__head:has(> .tlb__draw) > .tlb__text { align-self: start; } :where(.tlb-find-us) .tlb__head:has(> .tlb__draw):not(:has(> .tlb__text)) > .tlb__title { align-self: center; } }
@media (hover: hover) and (pointer: fine) { :where(.tlb-find-us) :is(li, article, a, details, .tlb__drawn):hover > .tlb__draw, :where(.tlb-find-us) :is(li, article, a):hover > * > .tlb__draw { transform: translateY(-4px) rotate(-3deg) scale(1.04); } }
@media (prefers-reduced-motion: reduce) { :where(.tlb-find-us) .tlb__draw { transform: none !important; } :where(.tlb-find-us) .tlb__draw * { animation: none !important; } }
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
.tlb-find-us__thing { position: relative; display: block; flex: none; width: clamp(96px, 12cqi, 144px); aspect-ratio: 1; background: center / contain no-repeat; isolation: isolate; } .tlb-find-us__thing::after { content: ""; position: absolute; inset: 0; background: var(--_thing, var(--b-accent)); mix-blend-mode: multiply; -webkit-mask: var(--_tint) center / contain no-repeat; mask: var(--_tint) center / contain no-repeat; } .tlb-find-us__thing[data-is="pin"] { --_tint: url("data:image/webp;base64,UklGRgwDAABXRUJQVlA4WAoAAAAQAAAAfwAAfwAAQUxQSJ8CAAARf0AgQJnyoBAREW/dFbsXcmhbOzbn+TX2TJk/669j2/YgVaqksyrbtm3bVsuJbXvs+b8neJ/3/XLflS5FRP8ngP5nmdR71tlz5/aNaeixI2n6NxYvdvFYEHrI2gs8eB/YcCjcUTauDtbGMXvpx3rPLvaCauO4wX6kt+xqK6CksDsvPTiL2eUonEK30nEqpRyDbJgMFl/OeazHAZTL0oRRs8J6cSgFQs6YUaMq9dJRSoWDo0etcvQWoVSqcsaMGvWZ9bNBQo7q0qhRuxyDHC9GBqsXzhpVxqYBjBHCgtmzw0aRGJuFA2tPs3EMxmWBX3w3i8O4JbkZj3H7bwQxXv+Nqngb+o/8YtVQD1HSA7hbGps8RERJ5RrxGJc1oki5WSMOY7OUTeqksBSDMUJKF6hIisLIkOKl25IfI8kRoqXNQo4Xg8qFSGmycIhAi9zri3JbiJIWC0GUyUKcdFuIQgkJraVCVY4XhcpUl6RK1SaCfaPiCNVkVtfCWSwMV5UI0TghR8XV/tjK6hwvDpUIOX1S6u50hEkEfFtgznFYDiK10dAOIFGZG5sI+rYbQaw2bgSwqNRsE4HfNguitTHzo1GpySKCv2JSBa+Oo5fjw6MSvUlk4WG9OBvq6PlsoFKdRWTlbZ2gHRk6ATuoQrpElr6RatkyQoq0JSmseumxhYpUfcnaw6pYe0KOwmcPlf6xiSx+/UfQpn5/RNhElczZZHURc7pdh5lj7Qo5OV6bQr1Hhl/275hiS51T31n5YlyaFcvCrPmyiQXb2LAZ3Ag2jkQrNzsENpldjMLKd6M2VrEbw/8thW6kY112I4hVxzHL8WHRPbOeBJ5UZrLJi0Z1Putt9BF+0s6w9HKQl6ysO+Pq8x8/nu8fkEr2JiWneOg/lwBWUDggRgAAAHAGAJ0BKoAAgAA/zebwcz+4MyygiAPwOYlpbuF0kABPbYi8QVHPbEXiCo57Yi8QVHPbEXiCo57Yi8QTYAD+/dwAAAAAAAA=#thing-pin-tint"); background-image: url("data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAAGGbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAACxpbG9jAAAAAEQAAAIAAQAAAAEAAAUTAAAHkQACAAAAAQAAAa4AAANlAAAAQmlpbmYAAAAAAAIAAAAaaW5mZQIAAAAAAQAAYXYwMUNvbG9yAAAAABppbmZlAgAAAAACAABhdjAxQWxwaGEAAAAAGmlyZWYAAAAAAAAADmF1eGwAAgABAAEAAADDaXBycAAAAJ1pcGNvAAAAFGlzcGUAAAAAAAAA0AAAANAAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBAAwAAAAAE2NvbHJuY2x4AAEADQAGgAAAAA5waXhpAAAAAAEIAAAADGF2MUOBABwAAAAAOGF1eEMAAAAAdXJuOm1wZWc6bXBlZ0I6Y2ljcDpzeXN0ZW1zOmF1eGlsaWFyeTphbHBoYQAAAAAeaXBtYQAAAAAAAAACAAEEAQKDBAACBAEFhgcAAAr+bWRhdBIACgYYHfPz+VQy2AZEeAKOF4DRPJnqOG0YJlf7pDgSFZ9BJZ67+xdQCYq+XZt2YiQkQRBsj723sc6wPSmjv5XyPV5wHlZBzKFiW2ueR9ZxG812FdAB5rhyVR/Qf2XAu4KVlPp7ZncQFqwRrDEbcC6z11dacTeIH+iD0k2+eRNmek9Pctjnfa2yugYArq8WUHEynW7jY6wHGwxKRyp7lLUKL2dgA7qvZR9a7vGjJ78zQuWRoX2zCqOOi8+l2b2uOcbfisa4InD5z22Fzmly+MIq1k0UIA79J0qDuN51aan6jjEr6+rNxF9dZsK4xb0RHsc4PxMn67TpKo5AVHNS2rz9vZykpXCz4rxmOs7vzwmLk121Liawk7IDexO9xFo0vBwxB+Ux52pXENlNTgSAR95lJkU04ExwQAaBGfsF2Mzn5Ws1dIS9CRvKL6xbkAtCKzaDr869N9G7miDT7sRQ+8a/ct4dF/eD2NGkK2rHqtc2SpPWyzuy4S3GwNZLaBI/zs3NUMxV1YEpceVcNLlK4czM8cRkSGosR2lx01qeqmlvnY3PT9f+vQrt9j7n7FwFF+Ye9J42S57C1rARWfna1O8PZQ12cLTj1Lri6ajpu1TMFHEkZlOmYE2OyrvOetx0UTzKt3N8n4xVwFtd6dUOk821u5AeA0ZfUsY1N+9aNOTg+Wefj/4u7iGhE2cXeVKn3fWwLhaUvAOUbMpn/+ZG9XdhnYClXobF8yZ+vkjZL39rrv2uXKqUFAhy6t1VMCgH381wFJlWO6A/uhGiO7VR1Vye5ZGArhtEz/9HG45y+zVsQuL1kdC4+eVA/xLlOIzY/PK88X1cPj1YsqB5LelPma0sjyExze4NkugfgMD2/l0Oq5OyGgB1hlv2MVmwXTXeUgcH53rkqN4VKF61BEEoRYiQZ04gNu4K4bq1pZ/nxF4ecd+YL/QGxpGLapRU4XPt88J0+eqbuxkGIbkHB8DiDvEyT2CPmW4MDbdxR9KK2qRsCrt0PltIsAPVeX0GAUyXaFk7vS+Pu1gxTufPNb/E+zfEuf+jQxvM0RIDnYJLvzGgRAqdsvAYCgysEzQjpKGUfRlHdhkg9N20QLJJjlNz+7zgWIs3/aZjPUC7I4FDgFvUrbsMCjFLfp6p3SKvEpdwl12x2P6JEgAKChgd8/PbICGg0IAygA8SQeHhiGHEGDGggACAz8xEyRjDFiKKsaUJktXejuof/bSGgtUN6V/mxpsRVqg7VYiQ7QjXGr6Do6dtelbosROdJdiUVZbhJDHYyfPCzgDs7m/nPCu5OdkHjU2/PnDVwCFegsYMBAU+dGXA0EXHThV8QJn23iFLQKqOr/nqFQmEtXCOCF1wkn7EFK3tM04JGusQrcW1vSEHcjAvH2dMxiDG/9OtHymskzEgU5xmG2b49ouYQuTxRy4pLauV2II5b4Tkg6VTTxz4yvQxAtFXu38gASbP7ipKSnpRE4WnAtaJg6aJjLpI0M2p/bU7zmcA+/fsZXJA/18J9slZKx9vi869PH/HeRsKj+juAYW15HgrYwgTAKau4pn7wobD1X/RNOXyqWzbsxtppAvsLpYPhwmbzUiSwL0E/yE2enNF7gGjUBaTGtk8ur95i+mOiCasCuhHAr7+nyAmVLQO5a+jyjWZD3SkPPyt25k7Jz18q6kOJrzeXQWOGLKIazp3tNZXNf1XGMr8XurLzHneVLzr9Kj/2xK/TiPY6ClD5G4s+rZHjTnZNjlcbJ6mkfA1R/82HSN+TqYWV28RJPsNwkZd4JeyGkQ+HqNq48nPpUlOjR1W9bOcDUFm2yjlZy0q/88xpfFGCd3cm4gH7AGpe3l9zBywn6t5zEFNiNQIXbqtLwnm5Z0V3skvcRNd4pWJyEW0GMiIg4+wJpUU/p8WwJG/lIukbddII5R3Ps6pMqtaAwYfrR+whybY5Mp0nqyT7/HMB/ZrWZZu05KGaw9q18A3N6FLHw6biUSdLfkStNXqGbyu3VUpz36kB60cOygxIXHKUxmf8fnGorXbsZOTBCvzQVfVWRrjr8KMPCtd/gC/TgOw+57J93KEf4Bg+xdiB2LcfwpzM5QBGAUXyCTV2wvgO3unGAN+P5U3xQHDLWTAblb5ql60iXa7CSz8EnU2JF50bEhZxM99i4Dyb3wMZP08C6k0FY8s375HdRw5ORJcwqD+n1jq8WoePrlW8ku+b/sD8aseuToj4BGrNH5sU/ysWeWs9ax9dVmRZJyE8DwMAz1s8enXy7UUKESwtahahgWgXlYTzNMd81wHRZPFaNGEdmkeY5uaZ6BVXJ3XUgPByGRHY1sEOqfKCM/SF5nXsUGZ4mfGp8goi2wvPmUHhfP3sbBmZpZDwhrtyOMTpH/Q3xLG7reeaT5LpFQf2xRyWesmQNu27VbhJAnveg50Ha03cv4n9AfbyPOGoMQrYJtfllkReoRSDydSjCGYK5J/6fZq5WtGM7uAAIw3pjIGgl9KxMoE5asC8zIPcX5rumBnkvrr63omCGjZSYIm1Qr/bY+ZAhaoMD27vgvg0LX/ZhTbfbbj7XZ/aEa6GxnIP1ieXq5l0vY/CPGlN7KxTwvFd9SVeWttrK34EiSi9SnTXaXQwbWG8Dix14MH5BLkUXeucBtKzxQR3wooSD9XZKp383a0It/7bzUrsbX6az+qwYaBhYhNOyRqtRZOXiNJgyAdb8bhLVdZZhINfz0UXbMdy0Gt8Tbpl+MzXYjChNUU/HVu2ljiWkVwoVXlcRBoepBORZ1qVWKMEhzJcpFfOxDVZkOYcXkXI4P1ghQhLpY5ri+kB5mYJaH3i9JY3QcGP5Sx1KVRZMt1ishueFXId7UK4/nGEoAlkpktfDay5CM8YV8xgO4U7cyrqKNtPf1fIXfcLDoeDDfc12gzsSOsU1ogiVfWNQVQvbAytgN5ATzOuzsqeQ00mCrf6KUPGB1+DT12q5VmSnxvAhOv/rCEjVn/REbPcXeuIv3mY+EwRtxKfCH7BCJ+CEjCE82xWC4PN1OTMtIAzdgFWDcATMwx7fZwOXsAec8fgWBopm4/1qsmLrQqZYa05DlJlyT7n7EqVF+tZlNvUKKmeKUCOQJu7E4Ogit0e9qsdX7IQA1AJy9IwXp45lYpXCjov26MDRwH8pKqwsZulXy0qNWtZ3y6SHdOCW2gjwMYu0IAAjCIRHrwh7vk+F2omIbePTBFogRz4fw9SZc0BOReFKSiFX/n2d0yKY/vMFqIk7GKT1WMdyYOdsru0QJM4G2COtrP5JSFPK38UDBQsnXaE5XZQwFdGz6O2UoBSpPmnIGceCArOzKC4IrtIdOEplST3PtwSz1DvIAHARSS41YCv/skedchUmlOX8jPkpdbiITjGXJZkDgjJAg3BQGy3MZD+JRRIw2yHtlaO32CIMzfSN4/JlnrnZDX8SMX2F3ZIq/Z48yMinmPD+6d1aim3TtQp+UOZQEUYZF9RiNa/GD+BNbNakm0lN/HYDG8zSndpMGk4DZCLnB5kaBT+n/o8kA/68fkBPe3fNAHDJ4BjwJw0rU9ekWQF6kUesw1Xb/29r3Hsiu/ZqRkQzTrhbOKur82MQCvmMuZX+ikRLFfCxPQyfAktp3LsYMY+ufxSmzgUGibeKgQ1peKsPDpOtxwW/6/U64m49FkNjLQ3z31etq+GMGs8wLS3+iGBjri9WK0G995t6WHJoY3dAj5SwkL+AzxOd2y96UeQ7lqRSxh/v68M4DD6O23/2zHk3NNZaw=#thing-pin"); }
.tlb-find-us__two { display: grid; gap: 32px clamp(32px, 7cqi, 96px); } .tlb-find-us .tlb__head { margin: 0; } .tlb-find-us__thing { margin: 0 0 12px -12px; } .tlb-find-us__two .tlb__btn { margin-top: 24px; }
.tlb-find-us__ways { display: flex; flex-wrap: wrap; gap: 8px; } .tlb .tlb-find-us__ways button { min-height: 52px; padding: 0 24px; border-radius: 99px; background: color-mix(in srgb, var(--b-fg) 6%, var(--b-under, var(--b-bg))); font-size: 17px; font-weight: 550; } .tlb .tlb-find-us__ways [aria-pressed="true"] { background: var(--b-accent); color: var(--b-on); box-shadow: var(--b-gleam, none); } @media (hover: hover) and (pointer: fine) { .tlb .tlb-find-us__ways button:not([aria-pressed="true"]):hover { background: color-mix(in srgb, var(--b-fg) 11%, var(--b-under, var(--b-bg))); } } @media (forced-colors: active) { .tlb .tlb-find-us__ways [aria-pressed="true"] { outline: 3px solid Highlight; } }
.tlb-find-us__box { position: relative; margin-top: 28px; } .tlb-find-us__box h3 { font-family: var(--b-heading, inherit); font-size: calc(clamp(24px, 3.2cqi, 34px) * var(--b-scale, 1)); font-weight: 600; line-height: 1.1; letter-spacing: -0.036em; text-wrap: balance; } .tlb-find-us__box ol { margin-top: 20px; counter-reset: step; } .tlb-find-us__box li { display: grid; grid-template-columns: 36px minmax(0, 1fr); gap: 0 12px; padding: 16px 0; border-top: 1px solid color-mix(in srgb, var(--b-fg) 12%, transparent); font-size: clamp(18px, 1.9cqi, 20px); line-height: 1.4; text-wrap: pretty; } .tlb-find-us__box li::before { counter-increment: step; content: counter(step); color: var(--_ink); font-weight: 600; font-variant-numeric: tabular-nums; }
@container (max-width: 479.98px) { .tlb-find-us__ways { display: grid; grid-auto-flow: column; grid-auto-columns: auto; gap: 4px; } .tlb .tlb-find-us__ways button { padding: 0 8px; white-space: nowrap; font-size: clamp(15px, 4.6cqi, 17px); } }
@container (min-width: 820px) { .tlb-find-us__two { grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); align-items: start; } }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-find-us:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-find-us:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-find-us:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
.tlb-find-us:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) :where(.tlb-find-us) .tlb__draw {  transform: none !important; }.tlb-find-us:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) :where(.tlb-find-us) .tlb__draw * {  animation: none !important; }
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
    // Changes what is in a box: the old things leave one way while the new ones come in from the other. 0 only fades.
    const slide = (box: any, change: () => void, way = 0, by = 44) => {
      if (!box.getClientRects().length) return change();
      const seen = () => [...box.children].filter((x: any) => !x.ghostly && x.getClientRects().length) as any[];
      const tall = box.getBoundingClientRect().height;
      const old = seen().map((x) => ({ copy: x.cloneNode(true), was: spot(x, box) }));
      change();
      resize(box, tall);
      old.forEach(({ copy, was }) => ghost(copy, box, was, way ? { transform: "translateX(" + -way * far(by) + "px)" } : {}));
      seen().forEach((x) => { x.moving?.cancel(); x.moving = x.animate([{ opacity: 0, transform: way ? "translateX(" + way * far(by) + "px)" : "translateY(" + far(10) + "px)" }, { opacity: 1, transform: "none" }], { duration: slow(280), delay: slow(50), easing: SOFT, fill: "backwards" }); });
    };
    const box = root.querySelector("[data-box]"), ways = [...root.querySelectorAll("[data-way]")] as any[], all = [...root.querySelectorAll("[data-one]")] as any[];
    all.forEach((x) => x.querySelector("ol").replaceChildren(...x.dataset.steps.split("\n").map((t: string) => t.trim()).filter(Boolean).slice(0, 7).map((t: string) => Object.assign(document.createElement("li"), { textContent: t }))));
    let now = 0;
    ways.forEach((b, i) => b.addEventListener("click", () => { if (i === now) return; const way = i > now ? 1 : -1; now = i; ways.forEach((y) => y.setAttribute("aria-pressed", String(y === b))); slide(box, () => all.forEach((x) => { x.hidden = x.dataset.one !== b.dataset.way; }), way); }, { signal }));
    // A drawing plays once, the first time it is seen.
    const draws = [...root.querySelectorAll("[data-drawing]")] as any[];
    if (draws.length && "IntersectionObserver" in window && !rests()) {
      const sees = new IntersectionObserver((seen) => seen.forEach((e: any) => { if (e.isIntersecting) { sees.unobserve(e.target); e.target.dataset.drawing = "go"; } }), { threshold: 0.6 });
      draws.forEach((x) => { x.dataset.drawing = "wait"; sees.observe(x); });
      signal.addEventListener("abort", () => sees.disconnect());
    }
}

export type FindUsProps = Omit<ComponentProps<"section">, "children" | "heading" | "text" | "way1" | "short1" | "steps1" | "way2" | "short2" | "steps2" | "way3" | "short3" | "steps3" | "button" | "map" | "draw"> & {
  /** Heading. */
  heading?: string;
  /** Subheading. */
  text?: string;
  /** Name. */
  way1?: string;
  /** Summary. Leave empty to hide it. */
  short1?: string;
  /** Steps. One per line. */
  steps1?: string;
  /** Name. Leave empty to hide it. */
  way2?: string;
  /** Summary. Leave empty to hide it. */
  short2?: string;
  /** Steps. One per line. */
  steps2?: string;
  /** Name. Leave empty to hide it. */
  way3?: string;
  /** Summary. Leave empty to hide it. */
  short3?: string;
  /** Steps. One per line. */
  steps3?: string;
  /** Map button. Leave empty to hide it. */
  button?: string;
  /** Map link. */
  map?: string;
  /** Drawing by the heading. Leave empty to hide it. */
  draw?: DrawingName | (string & {});
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function FindUs({
  heading = "Directions",
  text = "80 Mill Lane, Norwood",
  way1 = "On foot",
  short1 = "6 minutes from the station",
  steps1 = "Take the north exit.\nTurn left at the bakery and walk down the hill.\nWe’re the blue door opposite the school.",
  way2 = "By car",
  short2 = "Free parking behind the shop",
  steps2 = "Turn into Mill Lane from the bridge.\nThe gate is on the left after number 80.\nPark in any visitor bay.",
  way3 = "By bus",
  short3 = "Numbers 12 and 30",
  steps3 = "Get off at Mill Lane.\nWalk back along Mill Lane for one minute.\nWe’re the blue door on the same side.",
  button = "Open in maps",
  map = "https://maps.google.com/?q=80+Mill+Lane+Norwood",
  draw = "",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: FindUsProps) {
  const ref = useRef<HTMLElement>(null);
  const uid = useId();
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [heading, text, way1, short1, steps1, way2, short2, steps2, way3, short3, steps3, button, map, draw]);
  return (
    <section {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-find-us", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties}>
      <style href="tlb-find-us-7e699620" precedence="tlb">
        {css}
      </style>
      <div className="tlb__in">
        <div className="tlb-find-us__two">
          <div>
            <i className="tlb-find-us__thing" data-is="pin" aria-hidden="true"></i>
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
            {button ? (
              <a className="tlb__btn" href={safe(map)} target="_blank" rel="noopener">{button}</a>
            ) : null}
          </div>
          <div>
            <div className="tlb-find-us__ways" role="group" aria-label={heading}>
              {way1 ? (
                <button type="button" aria-pressed="true" data-way="1">{way1}</button>
              ) : null}
              {way2 ? (
                <button type="button" aria-pressed="false" data-way="2">{way2}</button>
              ) : null}
              {way3 ? (
                <button type="button" aria-pressed="false" data-way="3">{way3}</button>
              ) : null}
            </div>
            <div className="tlb-find-us__box" data-box="">
              <div data-one="1" data-steps={steps1}>
                {short1 ? (
                  <h3>{short1}</h3>
                ) : null}
                <ol></ol>
              </div>
              <div data-one="2" data-steps={steps2} hidden>
                {short2 ? (
                  <h3>{short2}</h3>
                ) : null}
                <ol></ol>
              </div>
              <div data-one="3" data-steps={steps3} hidden>
                {short3 ? (
                  <h3>{short3}</h3>
                ) : null}
                <ol></ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
