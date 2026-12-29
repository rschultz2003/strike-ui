// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-give-picker { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-give-picker[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-give-picker[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-give-picker { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-give-picker { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-give-picker[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-give-picker[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-give-picker { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-give-picker[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-give-picker[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-give-picker { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-give-picker { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-give-picker[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-give-picker[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-give-picker, .tlb-give-picker *, .tlb-give-picker *::before, .tlb-give-picker *::after { box-sizing: border-box; }
.tlb-give-picker :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-give-picker :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-give-picker :where(label) { display: inline; } .tlb-give-picker :where(table) { box-shadow: none; }
.tlb-give-picker :where(ul, ol) { list-style: none; }
.tlb-give-picker :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-give-picker :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-give-picker :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-give-picker :where(img, svg, video) { display: block; max-width: 100%; } .tlb-give-picker :where(img, video) { height: auto; }
.tlb-give-picker [hidden] { display: none !important; }
:where(.tlb-give-picker) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-give-picker) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-give-picker) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-give-picker) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-give-picker ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-give-picker .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-give-picker .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-give-picker .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-give-picker .tlb__btn:active { transform: scale(var(--_press)); } .tlb-give-picker .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-give-picker .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-give-picker .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-give-picker :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-give-picker :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-give-picker :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-give-picker :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-give-picker :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-give-picker :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-give-picker) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-give-picker) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-give-picker) .tlb__in { --_side: 14px; } .tlb-give-picker .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-give-picker, .tlb-give-picker *, .tlb-give-picker *::before, .tlb-give-picker *::after, .tlb-give-picker *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-give-picker.tlb-give-picker { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-give-picker :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-give-picker .tlb__btn { border: 1px solid ButtonText; } }
:where(.tlb-give-picker) .tlb__field { display: grid; gap: 8px; } :where(.tlb-give-picker) .tlb__label { font-size: 16px; font-weight: 500; line-height: 1.3; } :where(.tlb-give-picker) .tlb__label small { color: var(--_soft); font-size: inherit; font-weight: 400; }
.tlb-give-picker .tlb__input { width: 100%; min-height: 56px; padding: 12px 16px; border: 0; border-radius: min(var(--b-round), 16px); background: color-mix(in srgb, currentColor 5%, transparent); box-shadow: inset 0 0 0 1px color-mix(in srgb, currentColor 16%, transparent); font-size: 18px; line-height: 1.4; letter-spacing: -0.012em; transition: box-shadow var(--b-tone) ease, background-color var(--b-tone) ease; }
.tlb-give-picker textarea.tlb__input { min-height: 120px; resize: none; field-sizing: content; max-height: 260px; } .tlb-give-picker .tlb__input::placeholder { color: color-mix(in srgb, currentColor 72%, transparent); opacity: 1; }
.tlb-give-picker .tlb__input:focus { outline: none; box-shadow: var(--_typing); }
.tlb-give-picker .tlb__input[aria-invalid="true"] { box-shadow: inset 0 0 0 2px var(--b-bad); } .tlb-give-picker .tlb__error { padding-top: 6px; color: var(--b-bad); font-size: 15px; } @media (forced-colors: active) { .tlb-give-picker .tlb__input { border: 1px solid CanvasText; } }
.tlb__field { display: grid; gap: 8px; } .tlb__label { font-size: 16px; font-weight: 500; line-height: 1.3; } .tlb__label small { color: var(--_soft); font-size: inherit; font-weight: 400; }
.tlb .tlb__input { width: 100%; min-height: 56px; padding: 12px 16px; border: 0; border-radius: min(var(--b-round), 16px); background: color-mix(in srgb, currentColor 5%, transparent); box-shadow: inset 0 0 0 1px color-mix(in srgb, currentColor 16%, transparent); font-size: 18px; line-height: 1.4; letter-spacing: -0.012em; transition: box-shadow var(--b-tone) ease, background-color var(--b-tone) ease; }
.tlb textarea.tlb__input { min-height: 120px; resize: none; field-sizing: content; max-height: 260px; } .tlb .tlb__input::placeholder { color: color-mix(in srgb, currentColor 72%, transparent); opacity: 1; }
.tlb .tlb__input:focus { outline: none; box-shadow: var(--_typing); }
.tlb .tlb__input[aria-invalid="true"] { box-shadow: inset 0 0 0 2px var(--b-bad); } .tlb .tlb__error { padding-top: 6px; color: var(--b-bad); font-size: 15px; } @media (forced-colors: active) { .tlb .tlb__input { border: 1px solid CanvasText; } }
.tlb.tlb-give-picker { max-width: 480px; margin-inline: auto; padding: clamp(20px, 3vw, 32px); border-radius: var(--b-round); background: var(--b-pane, var(--b-card)); box-shadow: var(--b-rim, 0 0 #0000), 0 0 0 1px color-mix(in srgb, var(--b-fg) 7%, transparent), 0 1px 2px rgba(10, 20, 28, 0.05), 0 16px 40px -20px rgba(10, 20, 28, 0.24); -webkit-backdrop-filter: var(--b-lens, none); backdrop-filter: var(--b-lens, none); }
.tlb-give-picker__card { width: 100%; } .tlb-give-picker__top { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 16px 24px; align-items: start; } .tlb-give-picker__top h3 { font-family: var(--b-heading, inherit); font-size: calc(clamp(24px, 6cqi, 30px) * var(--b-scale, 1)); font-weight: 550; line-height: 1.1; letter-spacing: -0.036em; text-wrap: balance; } .tlb-give-picker__top p { margin-top: 8px; color: var(--_soft); font-size: 17px; line-height: 1.42; text-wrap: pretty; }
/* A porcelain heart, and the red in it stands as high as the gift is large. */ .tlb-give-picker__thing { position: relative; display: block; flex: none; width: clamp(88px, 24cqi, 112px); aspect-ratio: 1; background: center / contain no-repeat; isolation: isolate; } .tlb-give-picker__thing::after { content: ""; position: absolute; inset: 0; background: var(--_thing, var(--b-accent)); mix-blend-mode: multiply; -webkit-mask: var(--_tint) center / contain no-repeat; mask: var(--_tint) center / contain no-repeat; } .tlb-give-picker__thing[data-is="heart"] { --_tint: url("data:image/webp;base64,UklGRsACAABXRUJQVlA4WAoAAAAQAAAAfwAAfwAAQUxQSFMCAAARf6CojRQ4hoA94UtExJxjfpTL3gFyrW1TJOXvnZ7BYcjcydzdbmDlAnB3hxE8cneXyC1zaHLrMxFO4w61rj39I13V9f8V7zkR/Z8AaJSy28wjx+b2Mmj5T0REsTZmyr4Awx3bjE0Byp2YCRN8VF1vwidU78OvJIjg2ew+YtQibt3ykYSt0NbicAaj9wtLHnz4+vHxYXRVMiFzrf8mfMfQBRaVLzvxXYLNAaCkAaXrLJoSlGcPBZIpAN3qUXEizRmZl5lTJ/Es+IzK7UneKaRTTyXY9CyqOxZFldINWZEfAftQ1CpsTZ2TCYzqWgQNMtyeviELFa8DGbYg8BXcrRHcrambCrv1JfMKeOWmksikUocDGdos8HKgIE6kVp//gYoteXgKYls6dTNA1SXaQE31ZGrz+QCVPUubr8dLbzniY8SEtgY9Jy/cfolRW2qr0yJe/8bo47VVa9G7RFsFm2vaHrBxtW1k41m6BgRcRIEu8I2rNi5n3FIunqUtmWfigv4aJqcJckyWEJQw6UcADTyaU3zgEadYysIFUp9DMc0HDs1ppjLwLBqopysG4hxdgqqEbAOQ11I1pbtOtAHok3kSkWAAlSSFwHEpxbUCFlCvTySAZ05fb2A6IdC1CNhWazpl8Tmj51oM+CbzOhwbOFdqcOLAemM0xwbmfhTHBu4fIjg2sF+qds0GA30VJw4mVik4cTDyjMxLgJkDgjDRDkytCxsNxr4P2QDm7vnPsw0a8F8fMDmP6FlGNSAuAaPrEDuZVY1om/UON4DZS0UTw2AINIYIAFZQOCBGAAAAcAYAnQEqgACAAD/N5vBzP7gzLKCIA/A5iWlu4XSQAE9tiLxBUc9sReIKjntiLxBUc9sReIKjntiLxBNgAP793AAAAAAAAA==#thing-heart-tint"); background-image: url("data:image/avif;base64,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#thing-heart"); } .tlb-give-picker__heart { --_thing: #e5383b; margin: -8px -8px 0 0; } .tlb-give-picker__heart .tlb-give-picker__thing::after { clip-path: inset(var(--down, 40%) 0 0); transition: clip-path 500ms var(--b-soft); } .tlb-give-picker__heart[data-beat] i { animation: tlb-give-picker-beat 420ms var(--b-soft); } @keyframes tlb-give-picker-beat { 40% { transform: scale(1.07); } }
.tlb-give-picker__often { position: relative; isolation: isolate; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); margin-top: 24px; padding: 4px; border-radius: 99px; background: color-mix(in srgb, var(--b-fg) 6%, var(--b-card)); } .tlb-give-picker__often::before { content: ""; position: absolute; z-index: -1; inset: 4px 50% 4px 4px; border-radius: inherit; background: var(--b-pane, var(--b-card)); box-shadow: var(--b-rim, 0 0 #0000), 0 1px 2px rgba(10, 20, 28, 0.1), 0 6px 16px -8px rgba(10, 20, 28, 0.36); transition: transform var(--b-open) var(--b-soft); -webkit-backdrop-filter: var(--b-lens, none); backdrop-filter: var(--b-lens, none); } .tlb-give-picker__often[data-monthly]::before { transform: translateX(100%); } .tlb .tlb-give-picker__often button { min-height: 44px; padding: 4px 12px; border-radius: 99px; color: var(--_soft); font-size: 16px; font-weight: 500; line-height: 1.2; } .tlb .tlb-give-picker__often button[aria-pressed="true"] { color: var(--b-fg); }
.tlb-give-picker__amounts { display: grid; grid-template-columns: repeat(auto-fit, minmax(76px, 1fr)); gap: 8px; margin-top: 12px; } .tlb .tlb-give-picker__amounts button { min-height: 64px; border-radius: min(var(--b-round), 18px); background: color-mix(in srgb, var(--b-accent) 9%, var(--b-card)); color: var(--_ink); font-size: 22px; font-weight: 600; letter-spacing: -0.03em; font-variant-numeric: tabular-nums; transition: background-color var(--b-tone) ease, color var(--b-tone) ease, transform 140ms var(--b-soft); } .tlb .tlb-give-picker__amounts button:active { transform: scale(var(--_press)); } .tlb .tlb-give-picker__amounts button[aria-pressed="true"] { background: var(--b-accent); color: var(--b-on); box-shadow: var(--b-gleam, none); } @media (hover: hover) and (pointer: fine) { .tlb .tlb-give-picker__amounts button:not([aria-pressed="true"]):hover { background: color-mix(in srgb, var(--b-accent) 16%, var(--b-card)); } }
.tlb-give-picker__own { position: relative; display: block; margin-top: 8px; } .tlb-give-picker__own span { position: absolute; left: 20px; top: 50%; transform: translateY(-50%); color: var(--_soft); font-size: 18px; } .tlb .tlb-give-picker__own .tlb__input { padding-inline-start: 40px; font-variant-numeric: tabular-nums; }
.tlb-give-picker__does { min-height: 1.4em; margin: 20px 0 16px; font-size: 18px; font-weight: 500; line-height: 1.4; text-align: center; text-wrap: balance; } .tlb-give-picker__does span { display: inline-block; } .tlb-give-picker__card > .tlb__btn { width: 100%; min-height: 56px; font-size: 18px; } .tlb-give-picker__card > .tlb__btn[aria-disabled] { opacity: 0.45; } .tlb-give-picker__card > .tlb__btn [data-month] { white-space: pre; } .tlb-give-picker__card > .tlb__btn [data-sum] { font-variant-numeric: tabular-nums; } .tlb-give-picker__small { margin-top: 12px; color: var(--_soft); font-size: 15px; text-align: center; text-wrap: balance; }
@container (max-width: 339.98px) { .tlb-give-picker__top { gap: 8px; } .tlb-give-picker__heart { margin-inline-end: -12px; } .tlb-give-picker__amounts { grid-template-columns: repeat(2, minmax(0, 1fr)); } } @media (forced-colors: active) { .tlb-give-picker [aria-pressed="true"] { outline: 2px solid Highlight; } }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-give-picker:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-give-picker:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-give-picker:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
`;

/** Only web, mail and phone addresses, or a place on the same site. */
const safe = (v: string) => (/^(https?:|mailto:|tel:|sms:|data:image\/|[/#?.])/i.test(v.trim()) || !/^[a-z][a-z0-9+.-]*:/i.test(v.trim()) ? v.trim() : "#");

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
    const set = root.querySelector("[data-set]").dataset, q = (n: string) => root.querySelector("[data-" + n + "]"), does = q("does"), sum = q("sum"), go = q("go"), own = q("own"), often = q("often"), heart = q("heart"), each = q("month");
    const amounts = (set.amounts.match(/\d[\d.]*/g) ?? ["10", "25", "50"]).map(Number).slice(0, 4) as number[], lines = set.lines.split("\n").map((l: string) => l.trim()) as string[], fill = heart.firstElementChild;
    let much = amounts[Math.min(1, amounts.length - 1)]!, month = false, first = true;
    const words = (n: number) => set.currency + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
    const buttons = amounts.map((n) => { const b = Object.assign(document.createElement("button"), { type: "button", textContent: words(n) }); b.addEventListener("click", () => { much = n; if (own) own.value = ""; tell(); }, { signal }); return b; });
    q("choices").replaceChildren(...buttons);
    const tell = () => {
      buttons.forEach((b, i) => b.setAttribute("aria-pressed", String(!own?.value && amounts[i] === much)));
      // The heart is as full as this is among the amounts you offer, and brim full above them.
      const top = Math.max(...amounts), low = Math.min(...amounts), part = much <= 0 ? 0 : much >= top ? 1 : 0.24 + 0.6 * Math.max(0, (much - low) / (top - low || 1)) ** 0.6;
      fill.style.setProperty("--down", (81 - part * 63).toFixed(1) + "%");
      const says = own?.value ? (much > 0 ? set.thanks : "") : lines[amounts.indexOf(much)] ?? set.thanks;
      if (first) { does.textContent = says; sum.textContent = words(much); } else {
        if (does.textContent !== says) swap(does, () => { does.textContent = says; });
        // "a month" makes the whole line longer, so the line fades over as one. A new amount alone rolls.
        const later = month ? " " + set.each : "", amount = much > 0 ? words(much) : "";
        if (each.textContent !== later) swap(sum.parentElement, () => { sum.textContent = amount; each.textContent = later; }); else roll(sum, amount);
        heart.removeAttribute("data-beat"); void heart.offsetWidth; if (!rests()) heart.setAttribute("data-beat", "");
      }
      first = false;
      if (much > 0) go.removeAttribute("aria-disabled"); else go.setAttribute("aria-disabled", "true");
      const [path = "", hash] = set.link.split("#"), add = "amount=" + much + "&often=" + (month ? "month" : "once");
      go.href = path || hash === undefined ? path + (path.includes("?") ? "&" : "?") + add + (hash ? "#" + hash : "") : "#" + hash;
    };
    own?.addEventListener("input", () => { own.value = own.value.replace(/[^\d.]/g, ""); much = Number(own.value) || (own.value ? 0 : amounts[Math.min(1, amounts.length - 1)]!); tell(); }, { signal });
    go.addEventListener("click", (e: any) => { if (much <= 0) { e.preventDefault(); own?.focus(); return; } root.dispatchEvent(new CustomEvent("give", { bubbles: true, detail: { amount: much, often: month ? "month" : "once" } })); }, { signal });
    often?.querySelectorAll("button").forEach((b: any) => b.addEventListener("click", () => { month = b.dataset.how === "month"; often.toggleAttribute("data-monthly", month); often.querySelectorAll("button").forEach((x: any) => x.setAttribute("aria-pressed", String(x === b))); tell(); }, { signal }));
    tell();
}

export type GivePickerProps = Omit<ComponentProps<"section">, "children" | "title" | "text" | "currency" | "amounts" | "lines" | "once" | "monthly" | "eachMonth" | "other" | "thanks" | "button" | "link" | "small"> & {
  /** Title. */
  title?: string;
  /** Text underneath. Leave empty to hide it. */
  text?: string;
  /** Currency sign. */
  currency?: string;
  /** Amounts. Up to four, separated by commas. */
  amounts?: string;
  /** What each amount pays for. One line for each amount, in the same order. */
  lines?: string;
  /** One-time label. */
  once?: string;
  /** Monthly label. Leave empty to hide it. */
  monthly?: string;
  /** Text after a monthly amount. Leave empty to hide it. */
  eachMonth?: string;
  /** Other amount. Leave empty to hide it. */
  other?: string;
  /** Custom amount text. */
  thanks?: string;
  /** Button. */
  button?: string;
  /** Send to. */
  link?: string;
  /** Text under the button. Leave empty to hide it. */
  small?: string;
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function GivePicker({
  title = "Donate to the animal shelter",
  text = "Your donation pays for food and vet care.",
  currency = "$",
  amounts = "10, 25, 50, 100",
  lines = "Feeds one dog for a week\nFeeds one dog for two weeks\nPays for a vet check\nFeeds the whole shelter for a day",
  once = "Once",
  monthly = "Monthly",
  eachMonth = "a month",
  other = "Other amount",
  thanks = "Goes where it’s needed most",
  button = "Donate",
  link = "#give",
  small = "You can cancel a monthly donation any time.",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: GivePickerProps) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [title, text, currency, amounts, lines, once, monthly, eachMonth, other, thanks, button, link, small]);
  return (
    <section {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-give-picker", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties}>
      <style href="tlb-give-picker-7301f159" precedence="tlb">
        {css}
      </style>
      <div className="tlb-give-picker__card" data-set="" data-currency={currency} data-amounts={amounts} data-lines={lines} data-thanks={thanks} data-link={safe(link)} data-each={eachMonth}>
        <div className="tlb-give-picker__top">
          <div>
            <h3>{title}</h3>
            {text ? (
              <p>{text}</p>
            ) : null}
          </div>
          <span className="tlb-give-picker__heart" data-heart="" aria-hidden="true">
            <i className="tlb-give-picker__thing" data-is="heart"></i>
          </span>
        </div>
        {monthly ? (
          <div className="tlb-give-picker__often" data-often="" role="group" aria-label="How often">
            <button type="button" aria-pressed="true" data-how="once">{once}</button>
            <button type="button" aria-pressed="false" data-how="month">{monthly}</button>
          </div>
        ) : null}
        <div className="tlb-give-picker__amounts" data-choices="" role="group" aria-label="Amount"></div>
        {other ? (
          <label className="tlb-give-picker__own">
            <span aria-hidden="true">{currency}</span>
            <input className="tlb__input" inputMode="decimal" autoComplete="off" maxLength={8} placeholder={other} aria-label={other} data-own="" />
          </label>
        ) : null}
        <p className="tlb-give-picker__does" role="status">
          <span data-does=""></span>
        </p>
        <a className="tlb__btn" href={safe(link)} data-go="">{button} <span><span data-sum=""></span><span data-month=""></span></span></a>
        {small ? (
          <p className="tlb-give-picker__small">{small}</p>
        ) : null}
      </div>
    </section>
  );
}
