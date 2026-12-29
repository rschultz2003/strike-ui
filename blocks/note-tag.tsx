// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useId, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-note-tag { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-note-tag[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-note-tag[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-note-tag { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-note-tag { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-note-tag[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-note-tag[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-note-tag { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-note-tag[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-note-tag[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-note-tag { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-note-tag { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-note-tag[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-note-tag[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-note-tag, .tlb-note-tag *, .tlb-note-tag *::before, .tlb-note-tag *::after { box-sizing: border-box; }
.tlb-note-tag :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-note-tag :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-note-tag :where(label) { display: inline; } .tlb-note-tag :where(table) { box-shadow: none; }
.tlb-note-tag :where(ul, ol) { list-style: none; }
.tlb-note-tag :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-note-tag :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-note-tag :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-note-tag :where(img, svg, video) { display: block; max-width: 100%; } .tlb-note-tag :where(img, video) { height: auto; }
.tlb-note-tag [hidden] { display: none !important; }
:where(.tlb-note-tag) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-note-tag) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-note-tag) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-note-tag) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-note-tag ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-note-tag .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-note-tag .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-note-tag .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-note-tag .tlb__btn:active { transform: scale(var(--_press)); } .tlb-note-tag .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-note-tag .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-note-tag .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-note-tag :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-note-tag :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-note-tag :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-note-tag :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-note-tag :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-note-tag :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-note-tag) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-note-tag) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-note-tag) .tlb__in { --_side: 14px; } .tlb-note-tag .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-note-tag, .tlb-note-tag *, .tlb-note-tag *::before, .tlb-note-tag *::after, .tlb-note-tag *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-note-tag.tlb-note-tag { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-note-tag :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-note-tag .tlb__btn { border: 1px solid ButtonText; } }
:where(.tlb-note-tag) .tlb__field { display: grid; gap: 8px; } :where(.tlb-note-tag) .tlb__label { font-size: 16px; font-weight: 500; line-height: 1.3; } :where(.tlb-note-tag) .tlb__label small { color: var(--_soft); font-size: inherit; font-weight: 400; }
.tlb-note-tag .tlb__input { width: 100%; min-height: 56px; padding: 12px 16px; border: 0; border-radius: min(var(--b-round), 16px); background: color-mix(in srgb, currentColor 5%, transparent); box-shadow: inset 0 0 0 1px color-mix(in srgb, currentColor 16%, transparent); font-size: 18px; line-height: 1.4; letter-spacing: -0.012em; transition: box-shadow var(--b-tone) ease, background-color var(--b-tone) ease; }
.tlb-note-tag textarea.tlb__input { min-height: 120px; resize: none; field-sizing: content; max-height: 260px; } .tlb-note-tag .tlb__input::placeholder { color: color-mix(in srgb, currentColor 72%, transparent); opacity: 1; }
.tlb-note-tag .tlb__input:focus { outline: none; box-shadow: var(--_typing); }
.tlb-note-tag .tlb__input[aria-invalid="true"] { box-shadow: inset 0 0 0 2px var(--b-bad); } .tlb-note-tag .tlb__error { padding-top: 6px; color: var(--b-bad); font-size: 15px; } @media (forced-colors: active) { .tlb-note-tag .tlb__input { border: 1px solid CanvasText; } }
.tlb.tlb-note-tag { max-width: 480px; margin-inline: auto; padding: clamp(20px, 3vw, 32px); border-radius: var(--b-round); background: var(--b-pane, var(--b-card)); box-shadow: var(--b-rim, 0 0 #0000), 0 0 0 1px color-mix(in srgb, var(--b-fg) 7%, transparent), 0 1px 2px rgba(10, 20, 28, 0.05), 0 16px 40px -20px rgba(10, 20, 28, 0.24); -webkit-backdrop-filter: var(--b-lens, none); backdrop-filter: var(--b-lens, none); }
.tlb__field { display: grid; gap: 8px; } .tlb__label { font-size: 16px; font-weight: 500; line-height: 1.3; } .tlb__label small { color: var(--_soft); font-size: inherit; font-weight: 400; }
.tlb .tlb__input { width: 100%; min-height: 56px; padding: 12px 16px; border: 0; border-radius: min(var(--b-round), 16px); background: color-mix(in srgb, currentColor 5%, transparent); box-shadow: inset 0 0 0 1px color-mix(in srgb, currentColor 16%, transparent); font-size: 18px; line-height: 1.4; letter-spacing: -0.012em; transition: box-shadow var(--b-tone) ease, background-color var(--b-tone) ease; }
.tlb textarea.tlb__input { min-height: 120px; resize: none; field-sizing: content; max-height: 260px; } .tlb .tlb__input::placeholder { color: color-mix(in srgb, currentColor 72%, transparent); opacity: 1; }
.tlb .tlb__input:focus { outline: none; box-shadow: var(--_typing); }
.tlb .tlb__input[aria-invalid="true"] { box-shadow: inset 0 0 0 2px var(--b-bad); } .tlb .tlb__error { padding-top: 6px; color: var(--b-bad); font-size: 15px; } @media (forced-colors: active) { .tlb .tlb__input { border: 1px solid CanvasText; } }
.tlb-note-tag__ask { position: relative; display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 0 16px; cursor: pointer; } .tlb-note-tag__ask b { font-family: var(--b-heading, inherit); font-size: calc(clamp(24px, 6cqi, 30px) * var(--b-scale, 1)); font-weight: 550; line-height: 1.1; letter-spacing: -0.036em; } .tlb-note-tag__ask small { grid-column: 1; margin-top: 4px; color: var(--_soft); font-size: 17px; line-height: 1.4; } .tlb-note-tag__ask input { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: pointer; } .tlb-note-tag__ask i { grid-area: 1 / 2 / span 2; display: grid; place-items: center; width: 36px; height: 36px; border-radius: 12px; box-shadow: inset 0 0 0 1.500px color-mix(in srgb, var(--b-fg) 46%, var(--b-card)); color: var(--b-on); transition: background-color var(--b-tone) ease, box-shadow var(--b-tone) ease; } .tlb-note-tag__ask i svg { opacity: 0; transition: opacity var(--b-tone) ease; } .tlb-note-tag__ask:has(:checked) i { background: var(--b-accent); box-shadow: inset 0 0 0 1.500px var(--b-accent); } .tlb-note-tag__ask:has(:checked) i svg { opacity: 1; } .tlb-note-tag__ask:has(:focus-visible) i { outline: none; box-shadow: var(--_reach) !important; }
.tlb-note-tag__more { display: grid; grid-template-rows: 0fr; visibility: hidden; --_fade: var(--_leave); transition: grid-template-rows var(--b-open) var(--b-move), visibility 0s var(--b-open); } .tlb-note-tag__more > div { min-height: 0; overflow: clip; opacity: 0; transition: opacity var(--b-tone) ease; } .tlb-note-tag__more[data-on] { grid-template-rows: 1fr; visibility: visible; transition: grid-template-rows var(--b-open) var(--b-soft), visibility 0s; } .tlb-note-tag__more[data-on] > div { opacity: 1; transition: opacity var(--b-open) ease 60ms; }
.tlb-note-tag__stage { display: grid; place-items: center; margin-top: 20px; padding: 28px 16px; border-radius: min(var(--b-round), 24px); background: color-mix(in srgb, var(--b-accent) 14%, var(--b-card)); overflow: clip; } .tlb-note-tag__tag { position: relative; display: grid; align-content: center; gap: 4px; width: min(100%, 300px); min-height: 124px; padding: 16px 24px 16px 68px; background: #fdf8ee; color: #2c3a42; border-radius: 62px 18px 18px 62px; box-shadow: 0 14px 24px -10px rgba(20, 24, 30, 0.34), 0 1px 3px rgba(20, 24, 30, 0.12); transform: rotate(-3deg); } .tlb-note-tag__tag svg { position: absolute; z-index: 1; left: -40px; top: 50%; width: 80px; height: 72px; margin-top: -56px; fill: none; stroke: #a98a4a; stroke-width: 2.400; stroke-linecap: round; } .tlb-note-tag__tag::before { content: ""; position: absolute; left: 28px; top: 50%; width: 20px; height: 20px; margin-top: -10px; border-radius: 99px; background: color-mix(in srgb, var(--b-accent) 26%, #ffffff); box-shadow: 0 0 0 4px #d8bd7d; } .tlb-note-tag__tag p { display: flex; align-items: baseline; gap: 8px; min-width: 0; font-size: 15px; } .tlb-note-tag__tag p span { flex: none; opacity: 0.7; } .tlb-note-tag__tag p b { min-width: 0; font-family: "Snell Roundhand", "Segoe Script", "Bradley Hand", "Brush Script MT", cursive; font-size: 26px; font-weight: 500; line-height: 1.25; overflow-wrap: anywhere; transition: opacity var(--b-shut) ease; } .tlb-note-tag__tag b[data-hint] { opacity: 0.62; }
.tlb-note-tag__two { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin-top: 16px; padding-bottom: 2px; } @container (max-width: 339.98px) { .tlb-note-tag__two { grid-template-columns: minmax(0, 1fr); } }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-note-tag:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-note-tag:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-note-tag:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
`;

/** What the block does when someone uses it. Works on the markup below, and stops when `signal` aborts. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function behave(root: any, signal: AbortSignal) {
    // Soft movement that works in every browser. A visitor who asks for less motion gets fades: nothing slides, and nothing snaps either.
    const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
    // How much moves: data-motion on the piece, or on anything round it. Minimal, advanced, or nothing for in between.
    const level = () => (still() ? "minimal" : root.closest("[data-motion]")?.dataset.motion);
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

    const q = (n: string) => root.querySelector("[data-" + n + "]"), ask = q("ask"), more = q("more"), fields = [...root.querySelectorAll("[data-in]")] as any[], most = Math.max(4, Number(q("set").dataset.most) || 24);
    const tell = () => root.dispatchEvent(new CustomEvent("noted", { bubbles: true, detail: { gift: ask.checked, to: fields[0].value.trim(), from: fields[1].value.trim() } }));
    const turn = () => { more.toggleAttribute("data-on", ask.checked); ask.setAttribute("aria-expanded", String(ask.checked)); };
    ask.setAttribute("aria-expanded", "false");
    ask.addEventListener("change", () => { turn(); tell(); }, { signal });
    fields.forEach((x) => { const show = root.querySelector("[data-show='" + x.dataset.in + "']"), hint = show.textContent; x.maxLength = most; const put = () => { const words = x.value.trim(); show.textContent = words || hint; show.toggleAttribute("data-hint", !words); }; x.addEventListener("input", () => { put(); tell(); }, { signal }); });
    if ((window as any).tlbDemo === "open") { const t = setTimeout(() => { ask.checked = true; turn(); }, 500); signal.addEventListener("abort", () => clearTimeout(t)); }
}

export type NoteTagProps = Omit<ComponentProps<"section">, "children" | "title" | "small" | "toWord" | "fromWord" | "toHint" | "fromHint" | "most"> & {
  /** Checkbox label. */
  title?: string;
  /** Small text. With the price, if there is one. Leave empty to hide it. */
  small?: string;
  /** To label. */
  toWord?: string;
  /** From label. */
  fromWord?: string;
  /** Sample name on the tag. */
  toHint?: string;
  /** From placeholder. */
  fromHint?: string;
  /** Maximum characters. */
  most?: number | string;
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function NoteTag({
  title = "This is a gift",
  small = "Includes gift wrap and a tag",
  toWord = "For",
  fromWord = "From",
  toHint = "Mia",
  fromHint = "all of us",
  most = "24",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: NoteTagProps) {
  const ref = useRef<HTMLElement>(null);
  const uid = useId();
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [title, small, toWord, fromWord, toHint, fromHint, most]);
  return (
    <section {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-note-tag", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties}>
      <style href="tlb-note-tag-d58c49a9" precedence="tlb">
        {css}
      </style>
      <div data-set="" data-most={most}>
        <label className="tlb-note-tag__ask">
          <b>{title}</b>
          {small ? (
            <small>{small}</small>
          ) : null}
          <input type="checkbox" name="gift" aria-controls={`${uid}-m`} data-ask="" />
          <i aria-hidden="true">
            <svg viewBox="0 0 24 24" width="24" height="24">
              <path d="m5.500 12.500 4.200 4.200L18.500 7.500" fill="none" stroke="currentColor" strokeWidth="2.600" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </i>
        </label>
        <div className="tlb-note-tag__more" id={`${uid}-m`} data-more="">
          <div>
            <div className="tlb-note-tag__stage" aria-hidden="true">
              <div className="tlb-note-tag__tag">
                <svg viewBox="0 0 80 72">
                  <path d="M78 57C64 40 46 20 26 12 12 6 2 14 6 24c5 12 34 24 70 32" />
                </svg>
                <p>
                  <span>{toWord}</span>
                  <b data-show="to" data-hint="">{toHint}</b>
                </p>
                <p>
                  <span>{fromWord}</span>
                  <b data-show="from" data-hint="">{fromHint}</b>
                </p>
              </div>
            </div>
            <div className="tlb-note-tag__two">
              <label className="tlb__field">
                <span className="tlb__label">{toWord}</span>
                <input className="tlb__input" name="gift_to" autoComplete="off" data-in="to" />
              </label>
              <label className="tlb__field">
                <span className="tlb__label">{fromWord}</span>
                <input className="tlb__input" name="gift_from" autoComplete="off" data-in="from" />
              </label>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
