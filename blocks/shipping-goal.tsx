// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-shipping-goal { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-shipping-goal[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-shipping-goal[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-shipping-goal { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-shipping-goal { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-shipping-goal[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-shipping-goal[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-shipping-goal { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-shipping-goal[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-shipping-goal[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-shipping-goal { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-shipping-goal { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-shipping-goal[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-shipping-goal[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-shipping-goal, .tlb-shipping-goal *, .tlb-shipping-goal *::before, .tlb-shipping-goal *::after { box-sizing: border-box; }
.tlb-shipping-goal :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-shipping-goal :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-shipping-goal :where(label) { display: inline; } .tlb-shipping-goal :where(table) { box-shadow: none; }
.tlb-shipping-goal :where(ul, ol) { list-style: none; }
.tlb-shipping-goal :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-shipping-goal :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-shipping-goal :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-shipping-goal :where(img, svg, video) { display: block; max-width: 100%; } .tlb-shipping-goal :where(img, video) { height: auto; }
.tlb-shipping-goal [hidden] { display: none !important; }
:where(.tlb-shipping-goal) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-shipping-goal) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-shipping-goal) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-shipping-goal) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-shipping-goal ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-shipping-goal .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-shipping-goal .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-shipping-goal .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-shipping-goal .tlb__btn:active { transform: scale(var(--_press)); } .tlb-shipping-goal .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-shipping-goal .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-shipping-goal .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-shipping-goal :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-shipping-goal :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-shipping-goal :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-shipping-goal :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-shipping-goal :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-shipping-goal :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-shipping-goal) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-shipping-goal) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-shipping-goal) .tlb__in { --_side: 14px; } .tlb-shipping-goal .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-shipping-goal, .tlb-shipping-goal *, .tlb-shipping-goal *::before, .tlb-shipping-goal *::after, .tlb-shipping-goal *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-shipping-goal.tlb-shipping-goal { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-shipping-goal :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-shipping-goal .tlb__btn { border: 1px solid ButtonText; } }
.tlb.tlb-shipping-goal { max-width: 624px; margin-inline: auto; padding: clamp(20px, 3vw, 32px); border-radius: var(--b-round); background: var(--b-pane, var(--b-card)); box-shadow: var(--b-rim, 0 0 #0000), 0 0 0 1px color-mix(in srgb, var(--b-fg) 7%, transparent), 0 1px 2px rgba(10, 20, 28, 0.05), 0 16px 40px -20px rgba(10, 20, 28, 0.24); -webkit-backdrop-filter: var(--b-lens, none); backdrop-filter: var(--b-lens, none); }
.tlb-shipping-goal__thing { position: relative; display: block; flex: none; width: 112px; aspect-ratio: 1; background: center / contain no-repeat; isolation: isolate; } .tlb-shipping-goal__thing::after { content: ""; position: absolute; inset: 0; background: var(--_thing, var(--b-accent)); mix-blend-mode: multiply; -webkit-mask: var(--_tint) center / contain no-repeat; mask: var(--_tint) center / contain no-repeat; } .tlb-shipping-goal__thing[data-is="van"] { --_tint: url("data:image/webp;base64,UklGRgwEAABXRUJQVlA4WAoAAAAQAAAAfwAAfwAAQUxQSJ8DAAARf6CgbRToFLyAf7OIiIiER2m+j5AEAIwhSelenW/5O9u2bdu2bdu2bdu2bdv23UwtqpJU1fceEf134LZtJMl7BOl20enhye4T4P9DVW2RzCpNTgvxcX+f7I4dAiMjRRfm1gwxT9PbAtfHda2SOYYjUtIMFjeUCGx6R7D1IHIGbURmZzDwpjCgj+fHZHfZHBam9GBuSYfHX2FQC3w5VBJGtdBhMMksIh2DQ4Z56NBcMoyIYZ2G1nnoWE4L4U+yyTjxSRaZpn9fy/uurnPEMc2Yf2ifXACTolEM0mb8DoSDYQCQiGzoJLR1Bjm1PhClWRSNhDG1cxWfce2c+4+lkYmOTlDIEBdTYj6ZnyCTxpVW3+VBvx/TSlMIFzIPv6v4FWG0PjiJvHyk4RX9K48BX+kYOIEayOv7lGM35Qg8uiySKIizg2jggc5VJm8UGwmr8cX5pwv8FlHyxbdqPEO4Mk8kYgKqdobuWz64MVTEOY7zRwN8Yx0kvNIP5bcOGg2xUX7x8QW8IRZeKQx0MH7qM4m84QTeEKI/9vihBbrzLmKfjhpGf9cg8Ie44RwTkiaoj28H3/AhGmLLbMNsVKEhdHurySCJjhJLhUAecvj1Yx03MmCC77yHDvUUorzEFyEe1nYCh71jQG7NAIApXsIZ/ZBZvVjKCZxOBv5ANcSHwaRHFYjisVJqlwIyeNAmhNh5AzvTFneQKDwO5IwMCBd62CcEbfjo4SwNVXhsyAmJVlBB31C9sxkd5b6I1PoUjGBscoAnbGIhhcuC7EFdpfHOTw6ZVhLBx3HJB2kVMYukbi4AdBaS5oVBpp1UsE5aRy+DDOqiyk76TL3QUCi0S9B6uJvxSK+eCl+JQl6hBH19WX40fxcv3Ql1xe/YVLX9w+Bjn1M0SuHR0VQR9bH1LYqYSuFREbuJauph79cEMRQyYiasq4uzvcS+VWwxg8oTA/WPwJFqwCZ3REFrVWyAPNvT8xus4rjW4iBVkL0iHuloGD8GHsP4muFhnx6n2fgALQ4bQ6P8nruJXAa/GGOT5/YYcxcDg0w7ed4OEPiHxUBgqckd5taYxCI994+AYf8wDmrVRx/lT2p26ohwmUE+0FCV2woZsIvh/4jX7BRLo8D7qB4azU4xMb7SOX1Vvk0U7Ju4Od1O6EsnZk67ky9GIipnQYEeImdD//CcFf7iOTsvlnMQ+M9yDsCD5GxxE8lZU9d3cs6iEq14/yA12FXiYPivVAAAVlA4IEYAAABwBgCdASqAAIAAP83m8HM/uDMsoIgD8DmJaW7hdJAAT22IvEFRz2xF4gqOe2IvEFRz2xF4gqOe2IvEE2AA/v3cAAAAAAAA#thing-van-tint"); background-image: url("data:image/avif;base64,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#thing-van"); }
.tlb-shipping-goal__card { width: min(100%, 520px); margin-inline: auto; } .tlb-shipping-goal__say { min-height: 1.3em; font-size: 18px; line-height: 1.3; } .tlb-shipping-goal__say b { margin-inline-end: 0.05em; font-family: var(--b-heading, inherit); font-size: calc(44px * var(--b-scale, 1)); font-weight: 550; line-height: 1; letter-spacing: -0.04em; font-variant-numeric: tabular-nums; } [data-there] .tlb-shipping-goal__say { font-family: var(--b-heading, inherit); font-size: calc(clamp(28px, 7.6cqi, 36px) * var(--b-scale, 1)); font-weight: 550; line-height: 44px; letter-spacing: -0.04em; }
.tlb-shipping-goal__road { position: relative; overflow-x: clip; height: 96px; margin-top: 4px; } .tlb-shipping-goal__road::before { content: ""; position: absolute; left: 0; right: 0; bottom: 8px; height: 8px; border-radius: 99px; background: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); }
.tlb-shipping-goal__fill { position: absolute; left: 0; right: 0; bottom: 8px; height: 8px; border-radius: 99px; overflow: clip; } .tlb-shipping-goal__fill i { display: block; width: 100%; height: 100%; border-radius: inherit; background: var(--b-accent); transform: translateX(calc(var(--at, 0) * 100% - 100%)); transition: transform calc(1700ms * var(--b-pace, 1)) var(--b-soft); box-shadow: var(--b-gleam, none); }
.tlb-shipping-goal__lane { position: absolute; left: 0; right: 112px; bottom: 8px; height: 88px; transform: translateX(calc(var(--at, 0) * 100%)); transition: transform calc(1700ms * var(--b-pace, 1)) var(--b-soft); } .tlb-shipping-goal__thing { position: absolute; left: 0; bottom: -16px; }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-shipping-goal:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-shipping-goal:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-shipping-goal:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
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
    const card = root.querySelector("[data-spent]");
    const say = root.querySelector("[data-say]");
    const road = root.querySelector("[data-road]");
    const { goal, sign, left, reached } = card.dataset;
    const written = (n: number) => sign + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
    let rest: any;
    let first = true;
    const look = () => {
      const spent = Math.max(0, Number(card.dataset.spent) || 0);
      const part = Math.min(1, spent / (Number(goal) || 1));
      const short = Math.round(((Number(goal) || 0) - spent) * 100) / 100;
      card.style.setProperty("--at", part.toFixed(4));
      card.toggleAttribute("data-there", part === 1);
      card.setAttribute("data-going", "");
      clearTimeout(rest);
      rest = setTimeout(() => card.removeAttribute("data-going"), 1000);
      road.setAttribute("aria-valuenow", String(Math.round(part * 100)));
      const put = () => { if (short > 0) say.replaceChildren(Object.assign(document.createElement("b"), { textContent: written(short) }), " " + left); else say.textContent = reached; };
      const amount = say.querySelector("b");
      if (first) put(); else if (short > 0 && amount) roll(amount, written(short)); else swap(say, put);
      first = false;
    };
    // It sets off from nought the first time, so people see how far they have come.
    look();
    const watch = new MutationObserver(look);
    watch.observe(card, { attributeFilter: ["data-spent"] });
    addEventListener("basket", (e: any) => { if (Number.isFinite(e.detail?.total)) card.dataset.spent = String(e.detail.total); }, { signal });
    let show: any;
    // In a demo the basket fills by itself.
    if ((window as any).tlbDemo && !rests()) { const steps = [0.55, 0.8, 1.04, 0.3]; let n = 0; show = setInterval(() => { card.dataset.spent = String(Math.round((Number(goal) || 0) * steps[n++ % 4]!)); }, 3400); }
    signal.addEventListener("abort", () => { watch.disconnect(); clearTimeout(rest); clearInterval(show); });
}

export type ShippingGoalProps = Omit<ComponentProps<"section">, "children" | "goal" | "spent" | "currency" | "left" | "reached"> & {
  /** Free shipping from. */
  goal?: number | string;
  /** Current cart total. */
  spent?: number | string;
  /** Currency sign. */
  currency?: string;
  /** Text after the amount left. */
  left?: string;
  /** Message when reached. */
  reached?: string;
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function ShippingGoal({
  goal = "75",
  spent = "41",
  currency = "$",
  left = "away from free shipping",
  reached = "You’ve got free shipping",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: ShippingGoalProps) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [goal, spent, currency, left, reached]);
  return (
    <section {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-shipping-goal", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties}>
      <style href="tlb-shipping-goal-70ab21ce" precedence="tlb">
        {css}
      </style>
      <div className="tlb-shipping-goal__card" data-spent={spent} data-goal={goal} data-sign={currency} data-left={left} data-reached={reached}>
        <p className="tlb-shipping-goal__say" data-say="" role="status"></p>
        <div className="tlb-shipping-goal__road" data-road="" role="progressbar" aria-label="Towards free shipping" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0}>
          <span className="tlb-shipping-goal__fill">
            <i></i>
          </span>
          <span className="tlb-shipping-goal__lane">
            <i className="tlb-shipping-goal__thing" data-is="van"></i>
          </span>
        </div>
      </div>
    </section>
  );
}
