// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useId, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-star-face { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-star-face[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-star-face[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-star-face { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-star-face { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-star-face[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-star-face[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-star-face { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-star-face[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-star-face[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-star-face { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-star-face { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-star-face[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-star-face[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-star-face, .tlb-star-face *, .tlb-star-face *::before, .tlb-star-face *::after { box-sizing: border-box; }
.tlb-star-face :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-star-face :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-star-face :where(label) { display: inline; } .tlb-star-face :where(table) { box-shadow: none; }
.tlb-star-face :where(ul, ol) { list-style: none; }
.tlb-star-face :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-star-face :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-star-face :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-star-face :where(img, svg, video) { display: block; max-width: 100%; } .tlb-star-face :where(img, video) { height: auto; }
.tlb-star-face [hidden] { display: none !important; }
:where(.tlb-star-face) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-star-face) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-star-face) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-star-face) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-star-face ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-star-face .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-star-face .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-star-face .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-star-face .tlb__btn:active { transform: scale(var(--_press)); } .tlb-star-face .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-star-face .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-star-face .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-star-face :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-star-face :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-star-face :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-star-face :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-star-face :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-star-face :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-star-face) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-star-face) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-star-face) .tlb__in { --_side: 14px; } .tlb-star-face .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-star-face, .tlb-star-face *, .tlb-star-face *::before, .tlb-star-face *::after, .tlb-star-face *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-star-face.tlb-star-face { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-star-face :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-star-face .tlb__btn { border: 1px solid ButtonText; } }
.tlb.tlb-star-face { max-width: 420px; margin-inline: auto; padding: clamp(20px, 3vw, 32px); border-radius: var(--b-round); background: var(--b-pane, var(--b-card)); box-shadow: var(--b-rim, 0 0 #0000), 0 0 0 1px color-mix(in srgb, var(--b-fg) 7%, transparent), 0 1px 2px rgba(10, 20, 28, 0.05), 0 16px 40px -20px rgba(10, 20, 28, 0.24); -webkit-backdrop-filter: var(--b-lens, none); backdrop-filter: var(--b-lens, none); }
.tlb-star-face__card { text-align: center; } .tlb-star-face__card h3 { font-family: var(--b-heading, inherit); font-size: calc(clamp(24px, 6cqi, 30px) * var(--b-scale, 1)); font-weight: 550; line-height: 1.1; letter-spacing: -0.036em; text-wrap: balance; } /* A pebble of clay, grey-blue to sunny yellow as it goes better, with a face pressed into it. */ .tlb-star-face__thing { position: relative; display: block; flex: none; width: clamp(176px, 56cqi, 224px); aspect-ratio: 1; background: center / contain no-repeat; isolation: isolate; } .tlb-star-face__thing::after { content: ""; position: absolute; inset: 0; background: var(--_thing, var(--b-accent)); mix-blend-mode: multiply; -webkit-mask: var(--_tint) center / contain no-repeat; mask: var(--_tint) center / contain no-repeat; } .tlb-star-face__thing[data-is="big-face"] { --_tint: url("data:image/webp;base64,UklGRq4FAABXRUJQVlA4WAoAAAAQAAAAFwEAFwEAQUxQSMwEAAARf6CgbRsWD0H/IiJOUcLYzksABWybDNlOra5t3xvbtm3btm3btm3bto1r45h3tytOpur/K04i+g/JbSNJEt1AbVk1p8mKjO4XyP+Np9sMG+962OVXXHH64buu0iNHbdhOt781TX8h054+c9UerPdv9MQU/Q359qpFc4R7B7+Z9Lfm7tXYdg76QjPlnsWYLP960oypOrtIc9dJZTXIe4uT/NO+pkY5Os8wbKKa5dpe8HYsq2HemxXciRU1zfDZoV2U1DhVSwC7Kamaf5aE3nf4oF48Iam6fPpB2r6sTnmvBGj+6eqW5wp4L5wJ6phzc2heVtesjfYEdU5/rJdf2dt7RSRN6p5jgdygAJkT51wFwXCYU+MVIseCuEB/lgge2G06iufyCF5SmCwNdE8Mt4xToGzrX6EokqpSIFvV/dy3YGnrqxHNdpFsVdt4alCNY7N++okgHjJaAbOsX1elgui9nJcHFDIDvbRgus/J/gqatj7GoNrOZ3RCNTzv4X6FzUAPzbjO86gjFThFex8iG+QwqSG7zuEYOiVrL2AbbH43tvMiOdaqgvUEC56B7rU+76KoWwXd8Jyl4xU+7SyNwjevpVZ811mXTOgPzdu5XgnS3vEK9fqsmcF1plcILuScZjXyJdEHHAY7vQTJl2fTOTznUTPRr0LOZ9HebGQgAxtZ7Gc2Mo6BwxKLqrxrL5myx3w9j44WRvKY16jHHsiNLTyus1iSlXm8Z/H7msRDi2bd5CDKuPOZtM/ueSadDL8fCmE91MhkP/M1GXmLbjqT54y7T+ydqPn1V5C3LtenoiWT6T6MKu58Lu1NGsphVJTPc+lktEAMYpk4isu8WdVxWS6rei7rZV59cNkuFPtl1cTlOIOyKZDCqeX323V/7YplXotFpO+ext/v+mC9WGq4WGrbWGr+WNZCsawRI107Xx9KT2F7Lm0j7UHNn6gUYulZBtPLDaSgvC7W3v+oUL4T+YDsNRjIhN8h1u8Wl6eaYi2+iw5kihVp5XFftL9dGB3Kbzrup/qtSyCPamthGE3lVJW3INOpKpUwKoT9bIxkMY+N86l+XRLGm7BoQ8oc3hMjTTR9uUAGzmvleLKREaxZqwpWpJWsaAqgWbienetJ1h52F6iuBLCYv04MjaZZNgfxWm5vaVgiqSWDeBUeJ6ZeQDfI1vL4NZNtWqlePOStqHmsbQ/f247j8D4x9yH0sb31wY/jOLxOHLwIPMF6WD7RlEzUvYX9xMXxqNr56DYdeFILY/AgL/Mn0NFeGYNoXXGzPeZc75cmoqKWssfc1pM0A25dN4DbODbnibPtIbcxPGQ/cbd+AprqS/5kNI5tBcD8FZimdgGBPIhiLoHQrRnkT+QwyPYJ4p42gpKXECwtMLq1AKzFcjhke/cHDi8JUm70Nqdg5RNf+wiYYa2uy588Glm/7DjRlwQvJyS3Ga2fIOZCvydg5iEfSwpqHvawlkgcn7UEOTcn46etKdi5qGL6xllc0LND2XA+6yP4Wf5zK9cUhSHdbkkmw7bMCUl2/CK7e2YRngw7eUo2766eE6oMuzTDzrN7FIQuww5+M/2mqezuzfNCmW4rnvrk1F/27V27z5wT4syw0S6X3/HkU0/ddeURmy7SQ0LJ//77Rw8BVlA4ILwAAACQFACdASoYARgBP83m8XO/uDOsoCgD8DmJaW7hd2EbQAnsA99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych76wAD+/5UAAAAAAAAAAAAAAA==#thing-big-face-tint"); background-image: url("data:image/avif;base64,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#thing-big-face"); } .tlb-star-face__face { position: relative; width: clamp(176px, 56cqi, 224px); margin: 4px auto 0; --_thing: color-mix(in oklab, #ffc42e calc(130% * var(--v, 0.75)), #a9bdcc); } .tlb-star-face__face svg { position: absolute; z-index: 1; left: 10.9%; top: 10.2%; width: 78.2%; height: auto; overflow: visible; filter: drop-shadow(0 1.500px 0 rgba(255, 255, 255, 0.5)); } .tlb-star-face__face :is(path, ellipse) { fill: none; stroke: #33261a; stroke-width: 8; stroke-linecap: round; } .tlb-star-face__face ellipse { fill: #33261a; stroke: none; }
.tlb-star-face__word { height: 32px; margin-top: 0 !important; font-size: 20px; font-weight: 600; line-height: 32px; letter-spacing: -0.02em; } .tlb-star-face__track { position: relative; height: 48px; border-radius: 99px; background: color-mix(in srgb, var(--b-fg) 8%, var(--b-card)); overflow: clip; } .tlb-star-face__fill { position: absolute; inset: 0; border-radius: inherit; background: var(--b-accent); transform: translateX(calc((100% - 48px) * (var(--at, 0.2) - 1))); box-shadow: var(--b-gleam, none); } .tlb-star-face__fill::after { content: ""; position: absolute; right: 6px; top: 6px; width: 36px; height: 36px; border-radius: 99px; background: var(--b-on); transition: transform var(--b-open) var(--b-soft); } .tlb-star-face__track:has(:active) .tlb-star-face__fill::after { transform: scale(1.1); } .tlb-star-face__track:not([data-held]) .tlb-star-face__fill { transition: transform var(--b-shut) var(--b-soft); } .tlb-star-face__track:has(:focus-visible) { outline: none; box-shadow: var(--_reach); }
.tlb .tlb-star-face__track input { appearance: none; position: absolute; inset: 0; width: 100%; height: 48px; margin: 0; background: none; outline: none; cursor: grab; touch-action: pan-y; } .tlb-star-face__track input:active { cursor: grabbing; } .tlb-star-face__track input::-webkit-slider-runnable-track { height: 48px; background: none; } .tlb-star-face__track input::-moz-range-track { height: 48px; background: none; } .tlb-star-face__track input::-webkit-slider-thumb { appearance: none; width: 48px; height: 48px; border: 0; background: none; } .tlb-star-face__track input::-moz-range-thumb { width: 48px; height: 48px; border: 0; background: none; } @media (forced-colors: active) { .tlb-star-face__track { border: 1px solid CanvasText; } .tlb-star-face__fill { background: Highlight; } } .tlb-star-face__track { margin-top: 16px; } .tlb-star-face__card .tlb__btn { width: 100%; min-height: 56px; margin-top: 16px; font-size: 17px; } .tlb-star-face__done { min-height: 24px; margin-top: 12px !important; font-size: 16px; } .tlb-star-face__done:empty { display: none; }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-star-face:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-star-face:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-star-face:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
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
    // "to" is an email address, a mobile number, or the address of a form service such as Formspree.
    const deliver = async (to: string, subject: string, answers: string[][]) => {
      const lines = answers.filter((a) => a[1]).map((a) => a[0] + ": " + a[1]).join("\n");
      if ((window as any).tlbDemo) return new Promise((done) => setTimeout(() => done("sent"), 900));
      if (/^[^\s@/]+@[^\s@/]+$/.test(to)) { location.href = "mailto:" + to + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines); return "mail"; }
      if (/^\+?[\d\s()-]{6,}$/.test(to)) { location.href = "sms:" + to.replace(/[^\d+]/g, "") + "?&body=" + encodeURIComponent(subject + "\n" + lines); return "text"; }
      if (!/^(https:\/\/|\/)/.test(to)) throw new Error("Nowhere to send this yet");
      const body = new FormData();
      answers.forEach(([name = "", value = ""]) => body.append(name, value));
      const reply = await fetch(to, { method: "POST", body, headers: { accept: "application/json" } });
      if (!reply.ok) throw new Error("The form service said no");
      return "sent";
    };
    const handedOver: Record<string, string> = { mail: "Your email app is open with everything filled in. Press send there.", text: "Your messages app is open with everything filled in. Press send there." };
    const form = root.querySelector("form"), input = root.querySelector("input"), track = root.querySelector("[data-track]"), face = root.querySelector("[aria-hidden]"), mouth = root.querySelector("[data-mouth]"), eyes = root.querySelectorAll("[data-eye]"), word = root.querySelector("[data-word]"), done = root.querySelector("[data-done]");
    let at = Number(input.value) / 100, goal = at, frame = 0, now = 0;
    const which = (v: number) => Math.min(5, Math.floor(v * 5) + 1);
    // From a frown to a grin: the ends of the mouth rise as its middle falls, and the eyes open a little.
    const draw = () => {
      const bend = (at - 0.42) * 72, end = 108 - at * 12, wide = 28 + at * 8;
      mouth.setAttribute("d", "M" + (80 - wide).toFixed(1) + " " + end.toFixed(1) + "Q80 " + (end + bend).toFixed(1) + " " + (80 + wide).toFixed(1) + " " + end.toFixed(1));
      eyes.forEach((e: any) => { e.setAttribute("ry", (7 + at * 5).toFixed(1)); e.setAttribute("cy", (70 - at * 6).toFixed(1)); });
      face.style.setProperty("--v", at.toFixed(3));
    };
    const step = () => { at += (goal - at) * (rests() ? 1 : 0.22); if (Math.abs(goal - at) < 0.002) at = goal; draw(); frame = at === goal ? 0 : requestAnimationFrame(step); };
    const tell = (first = false) => { const n = which(goal); if (n === now) return; now = n; const words = form.dataset[n]; input.setAttribute("aria-valuetext", words); if (first) word.textContent = words; else swap(word, () => { word.textContent = words; }); };
    input.addEventListener("input", () => { goal = Number(input.value) / 100; track.style.setProperty("--at", String(goal)); tell(); frame ||= requestAnimationFrame(step); root.dispatchEvent(new CustomEvent("rated", { bubbles: true, detail: { stars: now } })); }, { signal });
    input.addEventListener("keydown", (e: any) => { const by = ({ ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 } as any)[e.key]; if (!by) return; e.preventDefault(); input.value = String([10, 30, 50, 75, 100][Math.max(0, Math.min(4, now - 1 + by))]); input.dispatchEvent(new Event("input")); }, { signal });
    input.addEventListener("pointerdown", () => track.setAttribute("data-held", ""), { signal });
    ["pointerup", "pointercancel"].forEach((n) => input.addEventListener(n, () => track.removeAttribute("data-held"), { signal }));
    signal.addEventListener("abort", () => cancelAnimationFrame(frame));
    form.addEventListener("submit", async (e: any) => {
      e.preventDefault();
      const go = form.querySelector("[type=submit]");
      go.disabled = true;
      let words = "";
      try { const how: any = await deliver(form.dataset.to, form.dataset[now], [["Answer", form.dataset[now]], ["Out of five", String(now)]]); words = handedOver[how] ?? form.dataset.sent; } catch { words = "Something went wrong. Please try again."; }
      flow(form, () => { done.textContent = words; });
      go.disabled = false;
    }, { signal });
    draw(); tell(true);
}

export type StarFaceProps = Omit<ComponentProps<"section">, "children" | "heading" | "one" | "two" | "three" | "four" | "five" | "button" | "to" | "sent"> & {
  /** Question. */
  heading?: string;
  /** Lowest rating label. */
  one?: string;
  /** Low rating label. */
  two?: string;
  /** Middle label. */
  three?: string;
  /** High rating label. */
  four?: string;
  /** Highest rating label. */
  five?: string;
  /** Button. */
  button?: string;
  /** Send to. An email address, a mobile number, or a form address from a service such as Formspree. */
  to?: string;
  /** Confirmation message. */
  sent?: string;
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function StarFace({
  heading = "How was your visit?",
  one = "Awful",
  two = "Not good",
  three = "It was okay",
  four = "Good",
  five = "Loved it",
  button = "Send",
  to = "hello@example.com",
  sent = "Thanks for your feedback.",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: StarFaceProps) {
  const ref = useRef<HTMLElement>(null);
  const uid = useId();
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [heading, one, two, three, four, five, button, to, sent]);
  return (
    <section {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-star-face", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties}>
      <style href="tlb-star-face-cdc00426" precedence="tlb">
        {css}
      </style>
      <form className="tlb-star-face__card" data-to={to} data-sent={sent} data-1={one} data-2={two} data-3={three} data-4={four} data-5={five} noValidate>
        <h3 id={`${uid}-q`}>{heading}</h3>
        <div className="tlb-star-face__face" aria-hidden="true">
          <i className="tlb-star-face__thing" data-is="big-face"></i>
          <svg viewBox="0 0 160 160">
            <ellipse data-eye="" cx="56" cy="66" rx="8" ry="11" />
            <ellipse data-eye="" cx="104" cy="66" rx="8" ry="11" />
            <path data-mouth="" d="M48 100Q80 124 112 100" />
          </svg>
        </div>
        <p className="tlb-star-face__word" data-word="" aria-hidden="true">{four}</p>
        <div className="tlb-star-face__track" data-track="" style={{ "--at": "0.75" } as CSSProperties}>
          <span className="tlb-star-face__fill"></span>
          <input type="range" min="0" max="100" step="1" defaultValue="75" aria-labelledby={`${uid}-q`} aria-valuetext={four} />
        </div>
        <button className="tlb__btn" type="submit">{button}</button>
        <p className="tlb-star-face__done" data-done="" role="status"></p>
      </form>
    </section>
  );
}
