// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useId, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-site-header { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-site-header[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-site-header[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-site-header { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-site-header { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-site-header[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-site-header[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-site-header { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-site-header[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-site-header[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-site-header { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-site-header { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-site-header[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-site-header[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-site-header, .tlb-site-header *, .tlb-site-header *::before, .tlb-site-header *::after { box-sizing: border-box; }
.tlb-site-header :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-site-header :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-site-header :where(label) { display: inline; } .tlb-site-header :where(table) { box-shadow: none; }
.tlb-site-header :where(ul, ol) { list-style: none; }
.tlb-site-header :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-site-header :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-site-header :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-site-header :where(img, svg, video) { display: block; max-width: 100%; } .tlb-site-header :where(img, video) { height: auto; }
.tlb-site-header [hidden] { display: none !important; }
:where(.tlb-site-header) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-site-header) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-site-header) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-site-header) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-site-header ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-site-header .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-site-header .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-site-header .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-site-header .tlb__btn:active { transform: scale(var(--_press)); } .tlb-site-header .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-site-header .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-site-header .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-site-header :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-site-header :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-site-header :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-site-header :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-site-header :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-site-header :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-site-header) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-site-header) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-site-header) .tlb__in { --_side: 14px; } .tlb-site-header .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-site-header, .tlb-site-header *, .tlb-site-header *::before, .tlb-site-header *::after, .tlb-site-header *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-site-header.tlb-site-header { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-site-header :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-site-header .tlb__btn { border: 1px solid ButtonText; } }
.tlb.tlb-site-header { position: sticky; z-index: 30; top: 0; padding: 0; }
.tlb-site-header__bar { position: relative; max-width: var(--b-max, 1120px); margin-inline: auto; } .tlb-site-header__top { display: flex; align-items: center; gap: 10px; min-height: 68px; padding: 8px 16px 8px 20px; } .tlb-site-header__name { display: inline-flex; align-items: center; min-height: 44px; margin-right: auto; color: inherit; font-family: var(--b-heading, inherit); font-size: calc(23px * var(--b-scale, 1)); font-weight: 600; line-height: 1.1; letter-spacing: -0.04em; text-decoration: none; } .tlb-site-header__name img { width: auto; height: 32px; }
.tlb-site-header__links { display: grid; } .tlb-site-header__links li { border-top: 1px solid color-mix(in srgb, var(--b-fg) 14%, var(--b-bg)); } .tlb-site-header__links a { display: flex; align-items: center; min-height: 72px; color: inherit; font-family: var(--b-heading, inherit); font-size: calc(34px * var(--b-scale, 1)); font-weight: 550; letter-spacing: -0.04em; text-decoration: none; }
.tlb-site-header__fold { display: grid; grid-template-rows: 0fr; visibility: hidden; --_fade: var(--_leave); transition: grid-template-rows var(--b-open) var(--b-soft), visibility 0s 200ms; } .tlb-site-header__fold > ul { overflow: hidden; margin-inline: 20px; opacity: 0; transition: opacity var(--b-shut) ease; } .tlb-site-header__fold > ul::after { content: ""; display: block; height: 14px; } [data-open] .tlb-site-header__fold { grid-template-rows: 1fr; visibility: visible; transition: grid-template-rows var(--b-open) var(--b-soft), visibility 0s; } [data-open] .tlb-site-header__fold > ul { opacity: 1; transition: opacity var(--b-shut) 40ms ease; }
.tlb-site-header__burger { position: relative; flex: none; width: 48px; height: 48px; } .tlb-site-header__burger::before, .tlb-site-header__burger::after { content: ""; position: absolute; left: 12px; right: 12px; top: 23px; height: 2px; background: currentColor; transform: translateY(-4px); transition: transform var(--b-open) var(--b-move); } .tlb-site-header__burger::after { transform: translateY(4px); } [data-open] .tlb-site-header__burger::before { transform: rotate(45deg); } [data-open] .tlb-site-header__burger::after { transform: rotate(-45deg); }
.tlb .tlb-site-header__top .tlb__btn { display: block; max-width: 44cqi; min-height: 46px; padding: 0 20px; line-height: 46px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } @container (max-width: 340px) { .tlb .tlb-site-header__top .tlb__btn { padding: 0 12px; font-size: 15px; } }
@container (min-width: 760px) { .tlb-site-header__top { min-height: 80px; padding: 8px 32px; } .tlb-site-header__fold { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; visibility: visible; pointer-events: none; } .tlb-site-header__fold > ul { display: flex; gap: clamp(20px, 3cqi, 36px); margin: 0; opacity: 1; pointer-events: auto; } .tlb-site-header__fold > ul::after { content: none; } .tlb-site-header__links li { border: 0; } .tlb-site-header__links a { min-height: 44px; font-family: inherit; font-size: 17px; font-weight: 450; letter-spacing: -0.01em; background: linear-gradient(currentColor, currentColor) 0 calc(100% - 9px) / 0 1.500px no-repeat; transition: background-size var(--b-tone) var(--b-soft); } .tlb-site-header__burger { display: none; } } /* Room for a long name on a tablet. */ @container (min-width: 760px) and (max-width: 919.98px) { .tlb-site-header__fold > ul { gap: 16px; } .tlb-site-header__links a { font-size: 16px; letter-spacing: -0.02em; } .tlb-site-header__top { padding-inline: 24px; } } @media (hover: hover) and (pointer: fine) { @container (min-width: 760px) { .tlb-site-header__links a:hover { background-size: 100% 1.500px; } } }
.tlb.tlb-site-header { background: color-mix(in srgb, var(--b-bg) var(--b-clear, 74%), transparent); -webkit-backdrop-filter: blur(16px) saturate(1.8); backdrop-filter: blur(16px) saturate(1.8); } @media (prefers-reduced-transparency: reduce) { .tlb.tlb-site-header { background: var(--b-bg); } }
/* Over a picture: clear until someone scrolls or opens the menu. What comes next makes room for it. */
.tlb.tlb-site-header:is([data-over="yes" i], [data-over="light" i]) { --tall: 68px; margin-bottom: calc(var(--tall) * -1); transition: background-color var(--b-open) ease, color var(--b-open) ease; } .tlb-site-header:is([data-over="yes" i], [data-over="light" i]) ~ .tlb { --b-over: 68px; } @media (min-width: 760px) { .tlb.tlb-site-header:is([data-over="yes" i], [data-over="light" i]) { --tall: 80px; } .tlb-site-header:is([data-over="yes" i], [data-over="light" i]) ~ .tlb { --b-over: 80px; } }
.tlb.tlb-site-header[data-high]:not(:has([data-open])) { background: transparent; -webkit-backdrop-filter: none; backdrop-filter: none; color: #ffffff; } .tlb.tlb-site-header[data-high]:not(:has([data-open])) .tlb__btn { background: color-mix(in srgb, currentColor 13%, transparent); -webkit-backdrop-filter: blur(14px) saturate(1.5); backdrop-filter: blur(14px) saturate(1.5); box-shadow: inset 0 1px 0 color-mix(in srgb, currentColor 30%, transparent), inset 0 0 0 1px color-mix(in srgb, currentColor 9%, transparent); background: rgba(0, 0, 0, 0.26); color: inherit; } .tlb.tlb-site-header[data-high][data-over="light" i]:not(:has([data-open])) { color: var(--b-fg); } .tlb.tlb-site-header[data-high][data-over="light" i]:not(:has([data-open])) .tlb__btn { background: color-mix(in srgb, var(--b-card) 66%, transparent); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--b-card) 64%, transparent); } .tlb.tlb-site-header[data-high]:not(:has([data-open])) a:focus-visible { outline-color: currentColor; }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-site-header:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-site-header:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-site-header:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
`;

/** Only web, mail and phone addresses, or a place on the same site. */
const safe = (v: string) => (/^(https?:|mailto:|tel:|sms:|data:image\/|[/#?.])/i.test(v.trim()) || !/^[a-z][a-z0-9+.-]*:/i.test(v.trim()) ? v.trim() : "#");

/** What the block does when someone uses it. Works on the markup below, and stops when `signal` aborts. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function behave(root: any, signal: AbortSignal) {
    // An iPhone shows that something is pressed only where somebody listens for touches.
    root.addEventListener("touchstart", () => {}, { passive: true, signal });

    if (/^(yes|light)$/i.test(root.dataset.over)) { const high = () => root.toggleAttribute("data-high", scrollY < 24); high(); addEventListener("scroll", high, { passive: true, signal }); }
    // Site builders and shop themes put a piece in a box of its own, and in there a header has nothing to stick to. A box that holds nothing else steps aside, so the header sticks to the page.
    let boxed = false;
    for (let box = root.parentElement; box && box !== document.body && box !== document.documentElement; box = box.parentElement) {
      if ([...box.children].some((x: any) => !x.contains(root) && !/^(STYLE|SCRIPT|LINK|META|TEMPLATE|NOSCRIPT)$/.test(x.tagName))) break;
      box.style.display = "contents";
      boxed = true;
    }
    // In a box it is not beside what comes next either, so the pieces after it are told how much room to make when it lies over them.
    const room = () => { const under = -parseFloat(getComputedStyle(root).marginBottom) || 0; if (under > 0) document.querySelectorAll<HTMLElement>(".tlb").forEach((x) => { if (root.compareDocumentPosition(x) & 4 && !x.parentElement!.closest(".tlb")) x.style.setProperty("--b-over", under + (parseFloat(getComputedStyle(root).paddingTop) || 0) + "px"); }); };
    if (boxed) { room(); addEventListener("resize", room, { signal }); addEventListener("load", room, { signal }); }
    const bar = root.querySelector("[data-bar]");
    const burger = root.querySelector("button");
    const set = (open: boolean) => { bar.toggleAttribute("data-open", open); burger.setAttribute("aria-expanded", String(open)); };
    burger.addEventListener("click", () => set(!bar.hasAttribute("data-open")), { signal });
    root.querySelector("nav").addEventListener("click", (e: any) => { if (e.target.closest("a")) set(false); }, { signal });
    root.addEventListener("keydown", (e: any) => { if (e.key === "Escape" && bar.hasAttribute("data-open")) { set(false); burger.focus(); } }, { signal });
    document.addEventListener("pointerdown", (e: any) => { if (!root.contains(e.target)) set(false); }, { signal });
}

export type SiteHeaderProps = Omit<ComponentProps<"header">, "children" | "name" | "logo" | "home" | "page1" | "url1" | "page2" | "url2" | "page3" | "url3" | "page4" | "url4" | "page5" | "url5" | "button" | "link" | "over"> & {
  /** Business name. */
  name?: string;
  /** Logo. */
  logo?: string;
  /** Name links to. */
  home?: string;
  /** Link 1. Leave empty to hide it. */
  page1?: string;
  /** Link 1 goes to. */
  url1?: string;
  /** Link 2. Leave empty to hide it. */
  page2?: string;
  /** Link 2 goes to. */
  url2?: string;
  /** Link 3. Leave empty to hide it. */
  page3?: string;
  /** Link 3 goes to. */
  url3?: string;
  /** Link 4. Leave empty to hide it. */
  page4?: string;
  /** Link 4 goes to. */
  url4?: string;
  /** Link 5. Leave empty to hide it. */
  page5?: string;
  /** Link 5 goes to. */
  url5?: string;
  /** Button. Leave empty to hide it. */
  button?: string;
  /** Button link. */
  link?: string;
  /** Overlay on the hero image. Write yes when the page opens with a dark picture from edge to edge, or light when that picture is a light one. The header turns to glass once someone scrolls. */
  over?: string;
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function SiteHeader({
  name = "Sudsday",
  logo = "",
  home = "/",
  page1 = "Services",
  url1 = "#services",
  page2 = "Prices",
  url2 = "#prices",
  page3 = "Work",
  url3 = "#work",
  page4 = "Contact",
  url4 = "#contact",
  page5 = "",
  url5 = "",
  button = "Book now",
  link = "#book",
  over = "no",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: SiteHeaderProps) {
  const ref = useRef<HTMLElement>(null);
  const uid = useId();
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [name, logo, home, page1, url1, page2, url2, page3, url3, page4, url4, page5, url5, button, link, over]);
  return (
    <header {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-site-header", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties} data-over={over}>
      <style href="tlb-site-header-573c99b3" precedence="tlb">
        {css}
      </style>
      <div className="tlb-site-header__bar" data-bar="">
        <div className="tlb-site-header__top">
          <a className="tlb-site-header__name" href={safe(home)}>
            {logo ? (
              <img src={safe(logo)} alt={name} />
            ) : null}
            {!logo ? (
              <span>{name}</span>
            ) : null}
          </a>
          {button ? (
            <a className="tlb__btn" href={safe(link)}>{button}</a>
          ) : null}
          <button className="tlb-site-header__burger" type="button" aria-expanded="false" aria-controls={`${uid}-menu`} aria-label="Menu"></button>
        </div>
        <nav className="tlb-site-header__fold" id={`${uid}-menu`} aria-label="Main">
          <ul className="tlb-site-header__links">
            {page1 ? (
              <li>
                <a href={safe(url1)}>{page1}</a>
              </li>
            ) : null}
            {page2 ? (
              <li>
                <a href={safe(url2)}>{page2}</a>
              </li>
            ) : null}
            {page3 ? (
              <li>
                <a href={safe(url3)}>{page3}</a>
              </li>
            ) : null}
            {page4 ? (
              <li>
                <a href={safe(url4)}>{page4}</a>
              </li>
            ) : null}
            {page5 ? (
              <li>
                <a href={safe(url5)}>{page5}</a>
              </li>
            ) : null}
          </ul>
        </nav>
      </div>
    </header>
  );
}
