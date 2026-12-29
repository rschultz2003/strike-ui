// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useId, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-date-field { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-date-field[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-date-field[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-date-field { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-date-field { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-date-field[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-date-field[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-date-field { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-date-field[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-date-field[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-date-field { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-date-field { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-date-field[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-date-field[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-date-field, .tlb-date-field *, .tlb-date-field *::before, .tlb-date-field *::after { box-sizing: border-box; }
.tlb-date-field :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-date-field :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-date-field :where(label) { display: inline; } .tlb-date-field :where(table) { box-shadow: none; }
.tlb-date-field :where(ul, ol) { list-style: none; }
.tlb-date-field :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-date-field :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-date-field :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-date-field :where(img, svg, video) { display: block; max-width: 100%; } .tlb-date-field :where(img, video) { height: auto; }
.tlb-date-field [hidden] { display: none !important; }
:where(.tlb-date-field) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-date-field) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-date-field) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-date-field) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-date-field ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-date-field .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-date-field .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-date-field .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-date-field .tlb__btn:active { transform: scale(var(--_press)); } .tlb-date-field .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-date-field .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-date-field .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-date-field :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-date-field :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-date-field :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-date-field :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-date-field :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-date-field :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-date-field) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-date-field) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-date-field) .tlb__in { --_side: 14px; } .tlb-date-field .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-date-field, .tlb-date-field *, .tlb-date-field *::before, .tlb-date-field *::after, .tlb-date-field *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-date-field.tlb-date-field { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-date-field :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-date-field .tlb__btn { border: 1px solid ButtonText; } }
:where(.tlb-date-field) .tlb__field { display: grid; gap: 8px; } :where(.tlb-date-field) .tlb__label { font-size: 16px; font-weight: 500; line-height: 1.3; } :where(.tlb-date-field) .tlb__label small { color: var(--_soft); font-size: inherit; font-weight: 400; }
.tlb-date-field .tlb__input { width: 100%; min-height: 56px; padding: 12px 16px; border: 0; border-radius: min(var(--b-round), 16px); background: color-mix(in srgb, currentColor 5%, transparent); box-shadow: inset 0 0 0 1px color-mix(in srgb, currentColor 16%, transparent); font-size: 18px; line-height: 1.4; letter-spacing: -0.012em; transition: box-shadow var(--b-tone) ease, background-color var(--b-tone) ease; }
.tlb-date-field textarea.tlb__input { min-height: 120px; resize: none; field-sizing: content; max-height: 260px; } .tlb-date-field .tlb__input::placeholder { color: color-mix(in srgb, currentColor 72%, transparent); opacity: 1; }
.tlb-date-field .tlb__input:focus { outline: none; box-shadow: var(--_typing); }
.tlb-date-field .tlb__input[aria-invalid="true"] { box-shadow: inset 0 0 0 2px var(--b-bad); } .tlb-date-field .tlb__error { padding-top: 6px; color: var(--b-bad); font-size: 15px; } @media (forced-colors: active) { .tlb-date-field .tlb__input { border: 1px solid CanvasText; } }
.tlb.tlb-date-field { max-width: 440px; margin-inline: auto; padding: clamp(20px, 3vw, 32px); border-radius: var(--b-round); background: var(--b-pane, var(--b-card)); box-shadow: var(--b-rim, 0 0 #0000), 0 0 0 1px color-mix(in srgb, var(--b-fg) 7%, transparent), 0 1px 2px rgba(10, 20, 28, 0.05), 0 16px 40px -20px rgba(10, 20, 28, 0.24); -webkit-backdrop-filter: var(--b-lens, none); backdrop-filter: var(--b-lens, none); }
.tlb__field { display: grid; gap: 8px; } .tlb__label { font-size: 16px; font-weight: 500; line-height: 1.3; } .tlb__label small { color: var(--_soft); font-size: inherit; font-weight: 400; }
.tlb .tlb__input { width: 100%; min-height: 56px; padding: 12px 16px; border: 0; border-radius: min(var(--b-round), 16px); background: color-mix(in srgb, currentColor 5%, transparent); box-shadow: inset 0 0 0 1px color-mix(in srgb, currentColor 16%, transparent); font-size: 18px; line-height: 1.4; letter-spacing: -0.012em; transition: box-shadow var(--b-tone) ease, background-color var(--b-tone) ease; }
.tlb textarea.tlb__input { min-height: 120px; resize: none; field-sizing: content; max-height: 260px; } .tlb .tlb__input::placeholder { color: color-mix(in srgb, currentColor 72%, transparent); opacity: 1; }
.tlb .tlb__input:focus { outline: none; box-shadow: var(--_typing); }
.tlb .tlb__input[aria-invalid="true"] { box-shadow: inset 0 0 0 2px var(--b-bad); } .tlb .tlb__error { padding-top: 6px; color: var(--b-bad); font-size: 15px; } @media (forced-colors: active) { .tlb .tlb__input { border: 1px solid CanvasText; } } .tlb-date-field__box { position: relative; } .tlb .tlb-date-field__box input { min-height: 60px; padding-inline-end: 64px; } .tlb .tlb-date-field__open { position: absolute; inset-block: 6px; inset-inline-end: 6px; display: grid; place-items: center; width: 48px; border-radius: min(var(--b-round), 12px); background: color-mix(in srgb, var(--b-accent) 10%, var(--b-card)); color: var(--_ink); transition: background-color var(--b-tone) ease, transform 140ms var(--b-soft); } .tlb-date-field__open:active { transform: scale(var(--_press)); } .tlb .tlb-date-field__open[aria-expanded="true"] { background: var(--b-accent); color: var(--b-on); box-shadow: var(--b-gleam, none); }
.tlb-date-field__name { display: flex; align-items: baseline; justify-content: space-between; gap: 16px; } .tlb-date-field__say { min-height: 1.3em; color: var(--_soft); font-size: 16px; line-height: 1.3; text-align: end; } .tlb-date-field__bad { display: grid; grid-template-rows: minmax(0, 0fr); transition: grid-template-rows var(--b-shut) var(--b-move); } .tlb-date-field__bad:not(:has(p:empty)) { grid-template-rows: minmax(0, 1fr); } .tlb-date-field__bad[data-off] { grid-template-rows: minmax(0, 0fr); } .tlb-date-field__bad p { min-height: 0; overflow: clip; color: var(--b-bad); font-size: 16px; line-height: 1.4; } .tlb-date-field__bad p:not(:empty)::before { content: ""; display: block; height: 8px; }
.tlb-date-field__fold { display: grid; grid-template-rows: minmax(0, 0fr); visibility: hidden; --_fade: var(--_leave); opacity: 0; transition: grid-template-rows var(--b-open) var(--b-move), opacity var(--b-tone) ease, visibility 0s var(--b-open); } .tlb-date-field__fold > div { min-height: 0; margin-inline: -12px; padding-inline: 12px; overflow: clip; } .tlb-date-field__fold[data-on] { grid-template-rows: minmax(0, 1fr); visibility: visible; opacity: 1; transition: grid-template-rows var(--b-in) var(--b-move), opacity var(--b-open) ease 160ms, visibility 0s; }
.tlb-date-field__top { display: flex; align-items: center; gap: 4px; margin-bottom: 4px; } .tlb-date-field__when { display: flex; flex: 1; min-width: 0; margin-inline-start: -12px; } .tlb .tlb-date-field__top button { display: flex; align-items: center; justify-content: center; min-width: 44px; height: 44px; border-radius: 99px; transition: background-color var(--b-tone) ease, opacity var(--b-tone) ease, transform 140ms var(--b-soft); } .tlb-date-field__top button:active:not(:disabled) { transform: scale(var(--_press)); } .tlb-date-field__top button:disabled { cursor: default; opacity: 0.3; }
.tlb .tlb-date-field__when button { gap: 4px; padding: 0 8px 0 12px; font-size: 18px; font-weight: 600; letter-spacing: -0.015em; white-space: nowrap; font-variant-numeric: tabular-nums; } .tlb-date-field__when span { display: inline-block; } .tlb-date-field__when button:disabled { opacity: 1; } .tlb-date-field__when button:disabled > svg { display: none; } .tlb-date-field__when svg { flex: none; opacity: 0.6; transition: transform var(--b-open) var(--b-soft); } .tlb-date-field__when [aria-expanded="true"] { background: color-mix(in srgb, var(--b-accent) 13%, var(--b-card)); } .tlb-date-field__when [aria-expanded="true"] > svg { transform: rotate(180deg); }
.tlb-date-field__stage { position: relative; overflow: clip; overflow-clip-margin: 4px; } .tlb-date-field__days { transition: opacity var(--b-open) var(--b-soft), transform var(--b-open) var(--b-soft), visibility 0s; } .tlb-date-field__stage[data-on] > .tlb-date-field__days { visibility: hidden; --_fade: var(--_leave); opacity: 0; transform: scale(calc(1 - 0.08 * var(--b-far, 1))); transition: opacity var(--b-tone) ease, transform var(--b-open) var(--b-soft), visibility 0s var(--b-open); }
.tlb-date-field__board { position: absolute; inset: 0; transition: opacity var(--b-open) var(--b-soft), transform var(--b-open) var(--b-soft), visibility 0s; } .tlb-date-field__stage:not([data-on]) > .tlb-date-field__board { visibility: hidden; --_fade: var(--_leave); opacity: 0; transform: scale(calc(1 + 0.08 * var(--b-far, 1))); transition: opacity var(--b-tone) ease, transform var(--b-open) var(--b-soft), visibility 0s var(--b-open); }
.tlb-date-field__tiles { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); grid-auto-rows: minmax(52px, 72px); align-content: center; gap: 8px; height: 100%; } .tlb-date-field__tiles[data-long] { align-content: start; padding-block: 32px; overflow: hidden auto; overscroll-behavior: contain; scrollbar-width: none; mask-image: linear-gradient(transparent, #000 32px calc(100% - 32px), transparent); } .tlb-date-field__tiles::-webkit-scrollbar { display: none; }
.tlb .tlb-date-field__tiles button { border-radius: min(var(--b-round), 16px); background: color-mix(in srgb, var(--b-accent) 7%, var(--b-card)); font-size: 17px; font-weight: 500; font-variant-numeric: tabular-nums; transition: background-color var(--b-tone) ease, color var(--b-tone) ease, transform 140ms var(--b-soft); } .tlb-date-field__tiles button:active:not(:disabled) { transform: scale(var(--_press)); } .tlb-date-field__tiles [data-now] { font-weight: 700; } .tlb .tlb-date-field__tiles button[aria-pressed="true"] { background: var(--b-accent); color: var(--b-on); box-shadow: var(--b-gleam, none); } .tlb .tlb-date-field__tiles button:disabled { background: transparent; color: color-mix(in srgb, var(--b-fg) 34%, var(--b-card)); cursor: default; } .tlb-date-field__tiles button:focus-visible { outline-offset: -3px; } .tlb-date-field__tiles button[aria-pressed="true"]:focus-visible { outline-color: var(--b-on); }
@media (hover: hover) and (pointer: fine) { .tlb .tlb-date-field__top button:not(:disabled, [aria-expanded="true"]):hover { background: color-mix(in srgb, var(--b-fg) 7%, transparent); } .tlb .tlb-date-field__tiles button:not(:disabled, [aria-pressed="true"]):hover { background: color-mix(in srgb, var(--b-accent) 14%, var(--b-card)); } }
@container (max-width: 339.98px) { .tlb .tlb-date-field__when button { gap: 2px; padding: 0 4px 0 10px; font-size: 17px; } .tlb-date-field__top { gap: 0; } }
@media (forced-colors: active) { .tlb-date-field__tiles [aria-pressed="true"] { outline: 3px solid Highlight; } }
.tlb-date-field__week, .tlb-date-field__grid { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); } .tlb-date-field__week span { padding: 8px 0; color: var(--_soft); font-size: 14px; text-align: center; } .tlb-date-field__month { position: relative; } .tlb-date-field__grid { grid-template-rows: repeat(6, 44px); row-gap: 4px; }
.tlb .tlb-date-field__grid button { position: relative; isolation: isolate; font-size: 17px; font-weight: 500; font-variant-numeric: tabular-nums; } .tlb-date-field__grid button::before, .tlb-date-field__grid button::after { content: ""; position: absolute; inset: 0; z-index: -1; opacity: 0; transition: opacity var(--b-shut) ease calc(var(--n, 0) * 18ms), transform var(--b-open) var(--b-soft); } .tlb-date-field__grid button::before { background: color-mix(in srgb, var(--b-accent) 14%, var(--b-card)); } .tlb-date-field__grid button::after { inset: 0 max(0px, calc(50% - 22px)); border-radius: min(var(--b-pill), 22px); background: var(--b-accent); transform: scale(0.7); box-shadow: var(--b-gleam, none); }
.tlb-date-field__grid [data-mid]::before { opacity: 1; } .tlb-date-field__grid [data-side="start"]::before { border-start-start-radius: 22px; border-end-start-radius: 22px; } .tlb-date-field__grid [data-side="end"]::before { border-start-end-radius: 22px; border-end-end-radius: 22px; } .tlb-date-field__grid [data-first]::before { opacity: 1; inset-inline-start: 50%; border-start-start-radius: 0; border-end-start-radius: 0; } .tlb-date-field__grid [data-last]::before { opacity: 1; inset-inline-end: 50%; border-start-end-radius: 0; border-end-end-radius: 0; } .tlb-date-field__grid [aria-pressed="true"]::after { opacity: 1; transform: none; transition-delay: 0s; } .tlb .tlb-date-field__grid [aria-pressed="true"] { color: var(--b-on); }
.tlb .tlb-date-field__grid [aria-disabled="true"] { color: color-mix(in srgb, var(--b-fg) 34%, var(--b-card)); cursor: default; } .tlb-date-field__grid [data-today] { font-weight: 700; } .tlb .tlb-date-field__grid button:focus-visible { box-shadow: none !important; } .tlb-date-field__grid button:focus-visible::after { opacity: 1; transform: none; background: transparent; box-shadow: var(--_reach); } .tlb-date-field__grid [aria-pressed="true"]:focus-visible::after { background: var(--b-accent); box-shadow: var(--_reach); } @media (hover: hover) and (pointer: fine) { .tlb-date-field__grid button:not([aria-disabled="true"], [aria-pressed="true"]):hover::after { opacity: 0.12; transform: none; } }
@media (forced-colors: active) { .tlb-date-field__grid [aria-pressed="true"] { outline: 3px solid Highlight; } .tlb-date-field__grid [data-mid] { outline: 1px solid Highlight; } } .tlb-date-field__top { margin-top: 12px; }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-date-field:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-date-field:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-date-field:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
`;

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
    // The month and the year at the top. Each opens a board of its own, and the arrows turn whatever is on show.
    const noon = (y: number, m: number, d = 1) => { const x = new Date(y, m, d, 12); if (y >= 0 && y < 100) x.setFullYear(y); return x; };
    const leap = (cal: any, low: Date, high: Date, at: Date, go: (to: Date, by: number) => void, beside = () => 0) => {
      const q = (n: string) => cal.querySelector("[data-" + n + "]"), stage = q("stage"), days = q("days"), board = q("board"), views = [...cal.querySelectorAll("[data-view]")] as any[], turns = [...cal.querySelectorAll("[data-turn]")] as any[];
      const least = noon(low.getFullYear(), low.getMonth()), most = noon(high.getFullYear(), high.getMonth()), fit = (d: Date) => { const end = noon(most.getFullYear(), most.getMonth() - beside()); return d < least || end < least ? least : d > end ? end : noon(d.getFullYear(), d.getMonth()); };
      const today = new Date(), years = most.getFullYear() - least.getFullYear() + 1;
      let month = fit(at), view = "days";
      const tiles = () => [...board.children].find((x: any) => !x.ghostly) as any, long = () => view === "years" && years > 12;
      
      const said = { days: ["Previous month", "Next month"], months: ["Previous year", "Next year"], years: ["Earlier years", "Later years"] } as any;
      const ends = () => turns.forEach((b) => {
        const by = Number(b.dataset.turn), y = month.getFullYear() + by, t = tiles();
        b.setAttribute("aria-label", said[view][by < 0 ? 0 : 1]);
        b.disabled = view === "days" ? +fit(noon(month.getFullYear(), month.getMonth() + by)) === +month : view === "months" ? y < least.getFullYear() || y > most.getFullYear() : !long() || (by < 0 ? t.scrollTop < 4 : t.scrollTop > t.scrollHeight - t.clientHeight - 4);
      });
      const sync = (first = false) => {
        const name = month.toLocaleDateString([], { month: "long" });
        cal.toggleAttribute("data-elsewhere", month.getMonth() !== today.getMonth() || month.getFullYear() !== today.getFullYear());
        const shown = cal.clientWidth < (cal.dataset.short === undefined ? 280 : 440) ? month.toLocaleDateString([], { month: "short" }) : name;
        const a = q("month"), b = q("year");
        // A shorter name takes less room. What stands after it glides along.
        if (first) { a.textContent = shown; b.textContent = String(month.getFullYear()); } else { if (a.textContent !== shown || a.swapping) swap(a, () => { a.textContent = shown; }); roll(b, String(month.getFullYear())); }
        views.forEach((b) => {
          b.setAttribute("aria-expanded", String(view === b.dataset.view));
          b.setAttribute("aria-label", b.dataset.view === "months" ? shown + ", choose a month" : month.getFullYear() + ", choose a year");
          b.disabled = b.dataset.view === "months" ? +least === +most : years < 2;
        });
        ends();
      };
      // What is on the board, for the year or the month on show.
      const mark = () => [...tiles().children].forEach((b: any) => {
        const n = Number(b.value), m = view === "months", d = m ? noon(month.getFullYear(), n) : null, on = m ? month.getMonth() === n : month.getFullYear() === n;
        b.disabled = Boolean(d && (d < least || d > most));
        b.setAttribute("aria-pressed", String(on));
        b.toggleAttribute("data-now", m ? n === today.getMonth() && month.getFullYear() === today.getFullYear() : n === today.getFullYear());
        b.tabIndex = on ? 0 : -1;
      });
      const draw = () => {
        const list = document.createElement("div"), m = view === "months", wide = board.clientWidth / 3 > 104;
        list.className = "tlb-date-field__tiles";
        list.setAttribute("role", "group");
        list.setAttribute("aria-label", m ? "Months" : "Years");
        list.append(...Array.from({ length: m ? 12 : years }, (_, i) => { const n = m ? i : least.getFullYear() + i, b = Object.assign(document.createElement("button"), { type: "button", value: String(n), textContent: m ? noon(2024, i).toLocaleDateString([], { month: wide ? "long" : "short" }) : String(n) }); if (m && !wide) b.setAttribute("aria-label", noon(2024, i).toLocaleDateString([], { month: "long" })); return b; }));
        list.toggleAttribute("data-long", long());
        const old = tiles();
        if (old) old.replaceWith(list); else board.append(list);
        mark();
        if (long()) { const on = list.querySelector('[aria-pressed="true"]') as any; list.scrollTop = on.offsetTop - (list.clientHeight - on.offsetHeight) / 2; list.addEventListener("scroll", ends, { passive: true, signal }); }
      };
      const show = (to: string) => {
        const was = view, old = tiles();
        if (was === to) return;
        view = to;
        if (to === "days") go(month, 0);
        else if (was === "days") draw();
        else {
          // Years are further away than months, so going between them goes nearer or further.
          const near = to === "months" ? 1 : -1, size = (n: number) => (far(1) ? "scale(" + (1 + n * 0.08) + ")" : "none");
          const spot = { x: 0, y: 0, w: board.clientWidth, h: board.clientHeight, d: "grid" };
          ghost(old, board, spot, { transform: size(near) });
          draw();
          tiles().animate([{ opacity: 0, transform: size(-near) }, { opacity: 1, transform: "none" }], { duration: slow(300), easing: SOFT, fill: "backwards" });
        }
        const on = to !== "days";
        stage.toggleAttribute("data-on", on);
        days.inert = on;
        board.inert = !on;
        sync();
        if (on) tiles().querySelector('[aria-pressed="true"]')?.focus({ preventScroll: true });
        else views.find((b) => b.dataset.view === was && !b.disabled)?.focus({ preventScroll: true });
      };
      const to = (d: Date) => { const next = fit(d), by = Math.sign(+next - +month); if (view !== "days") { month = next; return show("days"); } if (!by) return; month = next; go(month, by); sync(); };
      views.forEach((b) => b.addEventListener("click", () => show(view === b.dataset.view ? "days" : b.dataset.view), { signal }));
      turns.forEach((b) => b.addEventListener("click", () => {
        const by = Number(b.dataset.turn);
        if (view === "days") return to(noon(month.getFullYear(), month.getMonth() + by));
        if (view === "years") return tiles().scrollBy({ top: by * tiles().clientHeight * 0.75, behavior: rests() ? "auto" : "smooth" });
        month = fit(noon(month.getFullYear() + by, month.getMonth()));
        mark(); sync();
      }, { signal }));
      board.addEventListener("click", (e: any) => {
        const b = e.target.closest("button");
        if (!b || b.disabled || b.closest("[inert]")) return;
        if (view === "months") { month = noon(month.getFullYear(), Number(b.value)); return show("days"); }
        month = fit(noon(Number(b.value), month.getMonth()));
        show("months");
      }, { signal });
      board.addEventListener("keydown", (e: any) => {
        const all = [...tiles().children] as any[], cols = getComputedStyle(tiles()).gridTemplateColumns.split(" ").length, by = ({ ArrowRight: 1, ArrowLeft: -1, ArrowDown: cols, ArrowUp: -cols } as any)[e.key], i = all.indexOf(document.activeElement);
        if (!by || i < 0) return;
        e.preventDefault();
        const next = all[i + by];
        if (next && !next.disabled) { all[i].tabIndex = -1; next.tabIndex = 0; next.focus(); }
      }, { signal });
      cal.addEventListener("keydown", (e: any) => { if (e.key === "Escape" && view !== "days") { e.preventDefault(); e.stopPropagation(); show("days"); } }, { signal });
      sync(true);
      return { to, open: () => view !== "days", get month() { return month; } };
    };
    const plus = (d: Date, n: number) => noon(d.getFullYear(), d.getMonth(), d.getDate() + n), later = (d: Date, n: number) => noon(d.getFullYear(), d.getMonth() + n, Math.min(d.getDate(), noon(d.getFullYear(), d.getMonth() + n + 1, 0).getDate()));
    const key = (d: Date) => String(d.getFullYear()).padStart(4, "0") + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
    const unit = (d: Date, n: number, what: string) => (/^y/.test(what) ? later(d, n * 12) : /^m/.test(what) ? later(d, n) : plus(d, /^w/.test(what) ? n * 7 : n));
    const now = new Date(), today = noon(now.getFullYear(), now.getMonth(), now.getDate());
    // "today", "2 years", "5 years ago", "2027-03-14" or "1 Jan 1940".
    const edge = (t = "", none: Date) => {
      const s = t.trim().toLowerCase(), many = /^(\d+)\s*(day|week|month|year)s?( ago)?$/.exec(s), iso = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(s);
      if (!s) return none;
      if (s === "today") return today;
      if (many) return unit(today, Number(many[1]) * (many[3] ? -1 : 1), many[2]!);
      const d = iso ? noon(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3])) : new Date(t);
      return isNaN(+d) ? none : noon(d.getFullYear(), d.getMonth(), d.getDate());
    };
    const weekdays = (t = "") => (t.toLowerCase().match(/[a-z]{3,}/g) ?? []).map((x) => ["sun", "mon", "tue", "wed", "thu", "fri", "sat"].indexOf(x.slice(0, 3))).filter((n) => n >= 0);
    // The calendar. `hear` is told each time something is picked. `same` lets the last day be the first one as well.
    const dates = (cal: any, o: { two: boolean; same?: boolean; panes?: number; hear: (from: Date | null, to: Date | null, next: string, news: boolean) => void }) => {
      const q = (n: string) => cal.querySelector("[data-" + n + "]"), room = q("room"), set = cal.dataset;
      const low = edge(set.earliest, noon(today.getFullYear() - 100, 0)), high = edge(set.latest, noon(today.getFullYear() + 20, 11, 31)), closed = weekdays(set.closed), start = weekdays(set.start)[0] ?? 1;
      const shut = (d: Date) => d < low || d > high || closed.includes(d.getDay()), within = (d: Date) => (d < low ? low : d > high ? high : d);
      let at = within(today), from: Date | null = null, to: Date | null = null, next = "from", over: Date | null = null;
      while (shut(at) && at < high) at = plus(at, 1);
      cal.querySelectorAll("[data-week]").forEach((w: any) => w.replaceChildren(...Array.from({ length: 7 }, (_, i) => Object.assign(document.createElement("span"), { textContent: noon(2023, 0, 1 + ((start + i) % 7)).toLocaleDateString([], { weekday: "short" }).slice(0, 3) }))));
      const cells = () => [...room.querySelectorAll("[data-day]")].filter((x: any) => !x.closest("[inert]")) as any[];
      // Paints what is picked. While one end is being chosen, the day under the pointer shows how it would be.
      const paint = () => {
        const a = over && next === "from" && to && over < to ? over : from, b = over && next === "to" && from && over > from ? over : to;
        const many = cells();
        if (!many.some((c) => +c.date === +at)) many.forEach((c, i) => { c.tabIndex = i ? -1 : 0; }); else many.forEach((c) => { c.tabIndex = +c.date === +at ? 0 : -1; });
        many.forEach((c) => {
          const d = c.date as Date, first = a && +d === +a, last = b && +d === +b, wide = a && b && +a !== +b;
          c.setAttribute("aria-pressed", String(Boolean((first && a === from) || (last && b === to))));
          c.toggleAttribute("data-first", Boolean(first && wide));
          c.toggleAttribute("data-last", Boolean(last && wide));
          c.toggleAttribute("data-mid", Boolean(a && b && d > a && d < b));
          c.style.setProperty("--n", a && b && d > a ? String(Math.min(16, Math.round((+d - +a) / 864e5))) : "0");
        });
      };
      const grid = (month: Date) => {
        const g = document.createElement("div");
        g.className = "tlb-date-field__grid";
        g.setAttribute("role", "group");
        g.setAttribute("aria-label", month.toLocaleDateString([], { month: "long", year: "numeric" }));
        const lead = (month.getDay() - start + 7) % 7, many = noon(month.getFullYear(), month.getMonth() + 1, 0).getDate();
        for (let n = 1; n <= many; n++) {
          const d = noon(month.getFullYear(), month.getMonth(), n), c = Object.assign(document.createElement("button"), { type: "button", textContent: String(n), date: d }) as any, col = (lead + n - 1) % 7;
          c.dataset.day = key(d);
          if (col === 0 || col === 6) c.dataset.side = col ? "end" : "start";
          if (n === 1) c.style.gridColumnStart = String(lead + 1);
          if (+d === +today) c.dataset.today = "";
          c.setAttribute("aria-label", d.toLocaleDateString([], { weekday: "long", day: "numeric", month: "long", year: "numeric" }));
          if (shut(d)) c.setAttribute("aria-disabled", "true");
          g.append(c);
        }
        return g;
      };
      // Whether two months stand beside each other, which is where there is room for them.
      const second = q("second"), both = () => o.panes === 2 && Boolean(second?.getClientRects().length);
      const top = leap(cal, low, high, at, (month, by) => {
        const draw = () => { room.replaceChildren(...Array.from({ length: o.panes ?? 1 }, (_, i) => grid(noon(month.getFullYear(), month.getMonth() + i)))); paint(); };
        if (by) slide(room, draw, by); else draw();
        if (second) roll(second, noon(month.getFullYear(), month.getMonth() + 1).toLocaleDateString([], { month: "long", year: "numeric" }));
      }, () => (both() ? 1 : 0));
      const seen = (d: Date) => { const n = (d.getFullYear() - top.month.getFullYear()) * 12 + d.getMonth() - top.month.getMonth(); return n >= 0 && n < (both() ? 2 : 1); };
      // The day the keyboard is on. It goes to the next month by itself.
      const reach = (d: Date, focus = true) => { at = within(d); if (!seen(at)) top.to(at); else paint(); if (focus) cells().find((c) => +c.date === +at)?.focus({ preventScroll: true }); };
      const tell = () => { over = null; paint(); o.hear(from, to, next, true); };
      const pick = (d: Date) => {
        at = d;
        if (!o.two) from = d;
        else if (next === "to" && from && (d > from || (o.same && +d === +from))) { to = d; next = ""; }
        else if (next === "from" && to && d < to) { from = d; next = ""; }
        else { from = d; to = null; next = "to"; }
        tell();
      };
      room.addEventListener("click", (e: any) => { const c = e.target.closest("[data-day]"); if (c && c.getAttribute("aria-disabled") !== "true") pick(c.date); }, { signal });
      room.addEventListener("pointerover", (e: any) => { if (e.pointerType !== "mouse" || !o.two || !next) return; const c = e.target.closest("[data-day]"); over = c && c.getAttribute("aria-disabled") !== "true" ? c.date : null; paint(); }, { signal });
      room.addEventListener("pointerleave", () => { if (over) { over = null; paint(); } }, { signal });
      room.addEventListener("keydown", (e: any) => {
        const by = ({ ArrowRight: 1, ArrowLeft: -1, ArrowDown: 7, ArrowUp: -7 } as any)[e.key] as number | undefined, months = ({ PageDown: 1, PageUp: -1 } as any)[e.key] as number | undefined;
        if (!by && !months) return;
        e.preventDefault();
        reach(by ? plus(at, by) : later(at, months! * (e.shiftKey ? 12 : 1)));
        if (next === "to" && from) { over = at; paint(); }
      }, { signal });
      room.replaceChildren(grid(top.month), ...(o.panes === 2 ? [grid(noon(top.month.getFullYear(), top.month.getMonth() + 1))] : []));
      if (second) second.textContent = noon(top.month.getFullYear(), top.month.getMonth() + 1).toLocaleDateString([], { month: "long", year: "numeric" });
      paint();
      return {
        low, high, shut, start, room, top,
        // Puts dates in from outside: a quick pick, a typed date, or nothing at all.
        put: (a: Date | null, b: Date | null = null, quiet = false) => { from = a; to = b; next = a ? (o.two && !b ? "to" : o.two ? "" : "from") : "from"; if (a) { at = a; if (!seen(a) || top.open()) top.to(a); } if (quiet) { over = null; paint(); } else tell(); },
        // Which end the next press changes.
        aim: (end: string) => { next = end === "to" && !from ? "from" : end; const d = end === "to" ? to ?? from : from; if (d && (!seen(d) || top.open())) top.to(d); over = null; paint(); o.hear(from, to, next, false); },
      };
    };
    let first = true;
    const box = root.querySelector("[data-cal]"), field = root.querySelector("[data-field]"), sent = root.querySelector("[data-sent]"), say = root.querySelector("[data-say]"), fold = root.querySelector("[data-fold]"), knob = root.querySelector("[data-open]");
    let picked: Date | null = null, typing = false;
    const full = (d: Date) => d.toLocaleDateString([], { day: "numeric", month: "long", year: "numeric" });
    // What was understood stands beside the name of the field. Reason opens under it.
    const bad = root.querySelector("[data-bad]"), error = bad.firstElementChild;
    const tell = (words: string, wrong = "") => {
      field.setAttribute("aria-invalid", String(Boolean(wrong)));
      if (wrong) error.textContent = wrong;
      bad.toggleAttribute("data-off", !wrong);
      if (say.textContent !== words || say.swapping) swap(say, () => { say.textContent = words; });
    };
    const open = (on: boolean) => { fold.toggleAttribute("data-on", on); fold.inert = !on; knob.setAttribute("aria-expanded", String(on)); };
    const cal = dates(box, { two: false, hear: (from) => {
      picked = from;
      sent.value = from ? key(from) : "";
      if (first) return;
      if (from) { tell(from.toLocaleDateString([], { weekday: "long" }) + (+from === +today ? ", today" : +from === +plus(today, 1) ? ", tomorrow" : "")); if (!typing) { field.value = full(from); setTimeout(() => open(false), slow(220)); } root.dispatchEvent(new CustomEvent("picked", { bubbles: true, detail: { from: key(from), to: null } })); }
    } });
    // Which comes first here: the day or the month.
    const dayFirst = new Intl.DateTimeFormat().formatToParts(today).findIndex((p) => p.type === "day") < new Intl.DateTimeFormat().formatToParts(today).findIndex((p) => p.type === "month");
    const months = Array.from({ length: 12 }, (_, i) => [noon(2024, i).toLocaleDateString([], { month: "long" }), noon(2024, i).toLocaleDateString("en", { month: "long" })].map((m) => m.toLowerCase().slice(0, 3)));
    // "14 march", "march 14 2027", "14/3", "2027-03-14", "tomorrow". Without a year it is the next one that can be picked.
    const read = (t: string): Date | null => {
      const s = t.trim().toLowerCase();
      if (s === "today" || s === "tomorrow") return plus(today, s === "today" ? 0 : 1);
      const n = (s.match(/\d+/g) ?? []).map(Number), word = s.match(/[^\d\s.,/-]{3,}/g)?.map((w) => months.findIndex((m) => m.includes(w.slice(0, 3)))).find((i) => i >= 0) ?? -1;
      let y = 0, m = -1, d = 0;
      if (/^\d{4}-/.test(s) && n.length === 3) [y, m, d] = [n[0]!, n[1]! - 1, n[2]!];
      else if (word >= 0 && n.length) { m = word; d = n[0]! > 31 ? n[1] ?? 1 : n[0]!; y = n[0]! > 31 ? n[0]! : n[1] ?? 0; }
      else if (word < 0 && n.length > 1 && !/[a-z]{3}/.test(s)) { [d, m] = dayFirst ? [n[0]!, n[1]! - 1] : [n[1]!, n[0]! - 1]; if (m > 11 && d <= 12) [d, m] = [m + 1, d - 1]; y = n[2] ?? 0; }
      if (m < 0 || m > 11 || d < 1 || d > 31) return null;
      if (y && y < 100) y += 2000 + y > cal.high.getFullYear() ? 1900 : 2000;
      const sure = (z: number) => { const x = noon(z, m, d); return x.getMonth() === m ? x : null; };
      if (y) return y > 999 ? sure(y) : null;
      return [today.getFullYear(), today.getFullYear() + 1, today.getFullYear() - 1].map(sure).find((x) => x && x >= cal.low && x <= cal.high) ?? sure(today.getFullYear());
    };
    const hear = (sure: boolean) => {
      const t = field.value, d = read(t);
      if (!t.trim()) { tell(""); return cal.put(null); }
      typing = true;
      if (d && !cal.shut(d)) { if (!picked || +d !== +picked) cal.put(d); else if (sure) tell(d.toLocaleDateString([], { weekday: "long" })); if (sure) field.value = full(d); }
      else if (sure) { cal.put(null); tell("", d ? box.dataset.outside : box.dataset.wrong); }
      else { if (picked) cal.put(null); tell(""); }
      typing = false;
    };
    field.addEventListener("input", () => hear(false), { signal });
    field.addEventListener("change", () => hear(true), { signal });
    field.addEventListener("keydown", (e: any) => { if (e.key === "Enter") { if (field.value.trim()) e.preventDefault(); hear(true); } if (e.key === "ArrowDown") { e.preventDefault(); open(true); setTimeout(() => (cal.room.querySelector('[tabindex="0"]') as any)?.focus({ preventScroll: true }), 60); } }, { signal });
    // On a touch screen a tap opens the calendar and leaves the keyboard away.
    if (matchMedia("(pointer: coarse)").matches) { field.inputMode = "none"; field.addEventListener("click", () => open(true), { signal }); }
    knob.addEventListener("click", () => open(!fold.hasAttribute("data-on")), { signal });
    root.addEventListener("keydown", (e: any) => { if (e.key === "Escape" && !e.defaultPrevented && fold.hasAttribute("data-on")) { open(false); knob.focus({ preventScroll: true }); } }, { signal });
    document.addEventListener("pointerdown", (e: any) => { if (!root.contains(e.target)) open(false); }, { signal });
    first = false;
}

export type DateFieldProps = Omit<ComponentProps<"section">, "children" | "label" | "hint" | "name" | "earliest" | "latest" | "closed" | "start" | "wrong" | "outside"> & {
  /** Field label. */
  label?: string;
  /** Placeholder. */
  hint?: string;
  /** Form field name. */
  name?: string;
  /** Earliest date. today, 5 years ago, or a date such as 1 Jan 1940. Leave empty to hide it. */
  earliest?: string;
  /** Latest date. For example, 6 months, 2 years, today, or a date. Leave empty to hide it. */
  latest?: string;
  /** Unavailable days. For example, Sat, Sun. Leave empty to hide it. */
  closed?: string;
  /** Week starts on. */
  start?: string;
  /** Error for an invalid date. */
  wrong?: string;
  /** Error for an unavailable date. */
  outside?: string;
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function DateField({
  label = "Preferred date",
  hint = "14 March",
  name = "date",
  earliest = "today",
  latest = "2 years",
  closed = "",
  start = "Mon",
  wrong = "Enter a date like 14 March 2027.",
  outside = "We’re closed that day. Choose another date.",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: DateFieldProps) {
  const ref = useRef<HTMLElement>(null);
  const uid = useId();
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [label, hint, name, earliest, latest, closed, start, wrong, outside]);
  return (
    <section {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-date-field", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties}>
      <style href="tlb-date-field-8c1c4a04" precedence="tlb">
        {css}
      </style>
      <div data-cal="" data-earliest={earliest} data-latest={latest} data-closed={closed} data-start={start} data-wrong={wrong} data-outside={outside}>
        <div className="tlb__field">
          <div className="tlb-date-field__name">
            <label className="tlb__label" htmlFor={`${uid}-date`}>{label}</label>
            <p className="tlb-date-field__say" id={`${uid}-say`} role="status" data-say=""></p>
          </div>
          <div className="tlb-date-field__box">
            <input className="tlb__input" id={`${uid}-date`} type="text" autoComplete="off" placeholder={hint} aria-describedby={`${uid}-say ${uid}-bad`} data-field="" />
            <button type="button" className="tlb-date-field__open" data-open="" aria-expanded="false" aria-controls={`${uid}-fold`} aria-label="Calendar">
              <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                <path d="M5 6.500h14v13H5ZM5 10.500h14M8.500 4v4M15.500 4v4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
        <input type="hidden" name={name} data-sent="" />
        <div className="tlb-date-field__bad" data-bad="" data-off="">
          <p id={`${uid}-bad`} role="alert"></p>
        </div>
        <div className="tlb-date-field__fold" id={`${uid}-fold`} data-fold="" inert>
          <div>
            <div className="tlb-date-field__top">
              <div className="tlb-date-field__when">
                <button type="button" data-view="months" aria-expanded="false">
                  <span data-month="" aria-live="polite"></span>
                  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
                    <path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <button type="button" data-view="years" aria-expanded="false">
                  <span data-year=""></span>
                  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
                    <path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
              <button type="button" data-turn="-1">
                <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                  <path d="M15 5.500 8.500 12l6.500 6.500" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button type="button" data-turn="1">
                <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                  <path d="M9 5.500 15.500 12 9 18.500" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
            <div className="tlb-date-field__stage" data-stage="">
              <div className="tlb-date-field__days" data-days="">
                <div className="tlb-date-field__week" data-week="" aria-hidden="true"></div>
                <div className="tlb-date-field__month" data-room=""></div>
              </div>
              <div className="tlb-date-field__board" data-board="" inert></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
