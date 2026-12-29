// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-tab-bar { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-tab-bar[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-tab-bar[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-tab-bar { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-tab-bar { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-tab-bar[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-tab-bar[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-tab-bar { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-tab-bar[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-tab-bar[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-tab-bar { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-tab-bar { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-tab-bar[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-tab-bar[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-tab-bar, .tlb-tab-bar *, .tlb-tab-bar *::before, .tlb-tab-bar *::after { box-sizing: border-box; }
.tlb-tab-bar :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-tab-bar :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-tab-bar :where(label) { display: inline; } .tlb-tab-bar :where(table) { box-shadow: none; }
.tlb-tab-bar :where(ul, ol) { list-style: none; }
.tlb-tab-bar :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-tab-bar :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-tab-bar :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-tab-bar :where(img, svg, video) { display: block; max-width: 100%; } .tlb-tab-bar :where(img, video) { height: auto; }
.tlb-tab-bar [hidden] { display: none !important; }
:where(.tlb-tab-bar) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-tab-bar) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-tab-bar) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-tab-bar) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-tab-bar ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-tab-bar .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-tab-bar .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-tab-bar .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-tab-bar .tlb__btn:active { transform: scale(var(--_press)); } .tlb-tab-bar .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-tab-bar .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-tab-bar .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-tab-bar :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-tab-bar :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-tab-bar :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-tab-bar :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-tab-bar :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-tab-bar :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-tab-bar) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-tab-bar) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-tab-bar) .tlb__in { --_side: 14px; } .tlb-tab-bar .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-tab-bar, .tlb-tab-bar *, .tlb-tab-bar *::before, .tlb-tab-bar *::after, .tlb-tab-bar *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-tab-bar.tlb-tab-bar { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-tab-bar :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-tab-bar .tlb__btn { border: 1px solid ButtonText; } }
.tlb.tlb-tab-bar { position: static; padding: 0; background: none; container-type: normal; } .tlb-tab-bar__bar { background: color-mix(in srgb, var(--b-bg) var(--b-clear, 74%), transparent); -webkit-backdrop-filter: blur(16px) saturate(1.8); backdrop-filter: blur(16px) saturate(1.8); } @media (prefers-reduced-transparency: reduce) { .tlb-tab-bar__bar { background: var(--b-bg); } } .tlb-tab-bar__bar { position: fixed; z-index: 60; inset: auto 12px max(12px, env(safe-area-inset-bottom)); max-width: 480px; margin-inline: auto; padding: 6px; border-radius: 28px; box-shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 8%, transparent), 0 16px 40px -12px rgba(10, 20, 28, 0.36); }
.tlb-tab-bar__tabs { position: relative; isolation: isolate; display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); } .tlb-tab-bar__tabs > i { position: absolute; z-index: -1; left: 0; top: 0; width: calc(100% / var(--many, 5)); height: 100%; border-radius: 22px; background: color-mix(in srgb, var(--b-accent) 13%, var(--b-under, var(--b-bg))); transform: translateX(calc(100% * var(--on, 0))); transition: transform var(--b-open) var(--b-soft); }
.tlb .tlb-tab-bar__tabs a { position: relative; display: grid; justify-items: center; align-content: center; gap: 2px; min-height: 60px; border-radius: 22px; color: var(--_soft); font-size: 14px; font-weight: 500; line-height: 1.2; text-decoration: none; -webkit-tap-highlight-color: transparent; transition: color var(--b-shut) ease; } .tlb .tlb-tab-bar__tabs a[aria-current] { color: var(--_ink); font-weight: 600; } .tlb-tab-bar__tabs svg { width: 26px; height: 26px; transition: transform var(--b-open) var(--b-soft); } .tlb-tab-bar__tabs a:active svg { transform: scale(var(--_small)); } .tlb-tab-bar__tabs [data-fill] { opacity: 0; transform: scale(0.6); transform-origin: 12px 13px; transition: opacity var(--b-shut) ease, transform var(--b-open) var(--b-soft); } .tlb-tab-bar__tabs [aria-current] [data-fill] { opacity: 0.3; transform: none; }
.tlb-tab-bar__tabs a > b { position: absolute; left: calc(50% + 5px); top: 6px; min-width: 20px; height: 20px; padding: 0 6px; border-radius: 99px; background: var(--b-accent); color: var(--b-on); font-size: 13px; font-weight: 650; line-height: 20px; text-align: center; font-variant-numeric: tabular-nums; transition: opacity var(--b-shut) ease, transform var(--b-open) var(--b-soft); } .tlb-tab-bar__tabs a > b[data-none] { opacity: 0; transform: scale(0.4); }
@media (min-width: 750px) { .tlb.tlb-tab-bar:not([data-always]) { display: none; } } @media print { .tlb-tab-bar__bar { display: none; } } @media (forced-colors: active) { .tlb-tab-bar__tabs > i { background: Highlight; } .tlb .tlb-tab-bar__tabs a[aria-current] { color: HighlightText; } }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-tab-bar:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-tab-bar:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-tab-bar:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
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
    const slow = (ms: number) => ms * (parseFloat(getComputedStyle(root).getPropertyValue("--b-pace")) || 1) * (level() === "minimal" ? 0.7 : level() === "advanced" ? 1.25 : 1);
    const far = (n: number) => (level() === "minimal" ? 0 : level() === "advanced" ? n * 1.6 : n);
    const SOFT = "cubic-bezier(0.23, 1, 0.32, 1)";
    // An iPhone shows that something is pressed only where somebody listens for touches.
    root.addEventListener("touchstart", () => {}, { passive: true, signal });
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
    const ICONS: Record<string, string[]> = {"home":["M4.500 10.800 12 4.500l7.500 6.300v7.700a1.500 1.500 0 0 1-1.500 1.500H6a1.500 1.500 0 0 1-1.500-1.500Z","M4.500 10.800 12 4.500l7.500 6.300v7.700a1.500 1.500 0 0 1-1.500 1.500H6a1.500 1.500 0 0 1-1.500-1.500Z"],"search":["M11 17.500a6.500 6.500 0 1 0 0-13 6.500 6.500 0 0 0 0 13ZM15.800 15.800 20 20","M11 17.500a6.500 6.500 0 1 0 0-13 6.500 6.500 0 0 0 0 13Z"],"bag":["M5.500 8.500h13l1 10a1.500 1.500 0 0 1-1.500 1.500H6a1.500 1.500 0 0 1-1.500-1.500ZM8.500 11V7.500a3.500 3.500 0 0 1 7 0V11","M5.500 8.500h13l1 10a1.500 1.500 0 0 1-1.500 1.500H6a1.500 1.500 0 0 1-1.500-1.500Z"],"heart":["M12 19.500S4 15 4 9.300A4.200 4.200 0 0 1 12 7.400a4.200 4.200 0 0 1 8 1.900c0 5.700-8 10.200-8 10.200Z","M12 19.500S4 15 4 9.300A4.200 4.200 0 0 1 12 7.400a4.200 4.200 0 0 1 8 1.900c0 5.700-8 10.200-8 10.200Z"],"person":["M12 11.500a3.700 3.700 0 1 0 0-7.400 3.700 3.700 0 0 0 0 7.400ZM4.800 20c.5-3.700 3.200-5.700 7.200-5.700s6.700 2 7.200 5.700Z","M12 11.500a3.700 3.700 0 1 0 0-7.400 3.700 3.700 0 0 0 0 7.400ZM4.800 20c.5-3.700 3.200-5.700 7.200-5.700s6.700 2 7.200 5.700Z"],"calendar":["M6 5.800h12a1.500 1.500 0 0 1 1.500 1.500V18a1.500 1.500 0 0 1-1.500 1.500H6A1.500 1.500 0 0 1 4.500 18V7.300A1.500 1.500 0 0 1 6 5.800ZM4.500 10.200h15M8.500 3.800v3.400M15.500 3.800v3.400","M4.500 10.200h15V18a1.500 1.500 0 0 1-1.500 1.500H6A1.500 1.500 0 0 1 4.500 18Z"],"chat":["M6 5.500h12A1.500 1.500 0 0 1 19.500 7v8.500A1.500 1.500 0 0 1 18 17h-6.500L7.500 20.500V17H6a1.500 1.500 0 0 1-1.500-1.500V7A1.500 1.500 0 0 1 6 5.500Z","M6 5.500h12A1.500 1.500 0 0 1 19.500 7v8.500A1.500 1.500 0 0 1 18 17h-6.500L7.500 20.500V17H6a1.500 1.500 0 0 1-1.500-1.500V7A1.500 1.500 0 0 1 6 5.500Z"],"bell":["M6.500 16.500V11a5.500 5.500 0 0 1 11 0v5.500l1.500 1.500H5ZM10.300 20.200a2 2 0 0 0 3.400 0","M6.500 16.500V11a5.500 5.500 0 0 1 11 0v5.500l1.500 1.500H5Z"],"menu":["M5 8h14M5 16h14",""]};
    const bar = root.querySelector("[data-tabs]"), tabs = [...bar.querySelectorAll("[data-tab]")] as any[], name = (t: any) => t.querySelector("span").textContent.trim();
    bar.style.setProperty("--many", String(tabs.length));
    const count = (t: any, n: number, first = false) => {
      let b = t.querySelector("b");
      if (!b) { b = document.createElement("b"); b.setAttribute("data-none", ""); t.append(Object.assign(document.createElement("small"), { className: "tlb__sr", textContent: ", " }), b); void b.offsetWidth; }
      const words = n > 99 ? "99+" : String(n);
      if (n > 0) { if (first || !b.textContent) b.textContent = words; else roll(b, words); }
      b.toggleAttribute("data-none", n <= 0);
      // At nought it is not read out either.
      [b, b.previousSibling].forEach((x: any) => { if (n > 0) x.removeAttribute("aria-hidden"); else x.setAttribute("aria-hidden", "true"); });
    };
    const choose = (i: number) => { tabs.forEach((t, n) => { if (n === i) t.setAttribute("aria-current", "page"); else t.removeAttribute("aria-current"); }); if (i >= 0) bar.style.setProperty("--on", String(i)); bar.querySelector(":scope > i").style.opacity = i < 0 ? "0" : ""; };
    tabs.forEach((t, i) => {
      const [line = "", fill = ""] = ICONS[t.dataset.icon.trim().toLowerCase()] ?? ICONS.menu!;
      t.querySelector("svg").innerHTML = (fill ? '<path data-fill fill="currentColor" d="' + fill + '"></path>' : "") + '<path fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round" d="' + line + '"></path>';
      count(t, Number(t.dataset.count) || 0, true);
      // The light sets off at once. The page it leads to follows.
      t.addEventListener("click", (e: any) => { choose(i); if ((window as any).tlbDemo && (t.getAttribute("href") ?? "").startsWith("#")) e.preventDefault(); }, { signal });
    });
    // Which page this is: the longest address that this one starts with.
    const here = location.pathname.replace(/\/$/, ""), long = tabs.map((t) => { try { const u = new URL(t.href, location.href); const p = u.pathname.replace(/\/$/, ""); return u.origin === location.origin && !(t.getAttribute("href") ?? "").startsWith("#") && (here === p || (p && here.startsWith(p + "/"))) ? p.length + 1 : 0; } catch { return 0; } });
    const best = Math.max(0, ...long), marked = tabs.findIndex((t) => t.hasAttribute("aria-current"));
    choose(marked >= 0 ? marked : best ? long.indexOf(best) : 0);
    addEventListener("tab-count", (e: any) => { const t = tabs.find((x) => name(x).toLowerCase() === String(e.detail?.name ?? "").toLowerCase()); if (t) count(t, Math.max(0, Math.round(Number(e.detail.count) || 0))); }, { signal });
}

export type TabBarProps = Omit<ComponentProps<"nav">, "children" | "name1" | "icon1" | "url1" | "count1" | "name2" | "icon2" | "url2" | "count2" | "name3" | "icon3" | "url3" | "count3" | "name4" | "icon4" | "url4" | "count4" | "name5" | "icon5" | "url5" | "count5"> & {
  /** Name. */
  name1?: string;
  /** Icon. One of: home, search, bag, heart, person, calendar, chat, bell, menu. Leave empty to hide it. */
  icon1?: string;
  /** Link. */
  url1?: string;
  /** Badge count. Leave empty to hide it. */
  count1?: string;
  /** Name. */
  name2?: string;
  /** Icon. Leave empty to hide it. */
  icon2?: string;
  /** Link. */
  url2?: string;
  /** Badge count. Leave empty to hide it. */
  count2?: string;
  /** Name. Leave empty to hide it. */
  name3?: string;
  /** Icon. Leave empty to hide it. */
  icon3?: string;
  /** Link. Leave empty to hide it. */
  url3?: string;
  /** Badge count. Leave empty to hide it. */
  count3?: string;
  /** Name. Leave empty to hide it. */
  name4?: string;
  /** Icon. Leave empty to hide it. */
  icon4?: string;
  /** Link. Leave empty to hide it. */
  url4?: string;
  /** Badge count. Leave empty to hide it. */
  count4?: string;
  /** Name. Leave empty to hide it. */
  name5?: string;
  /** Icon. Leave empty to hide it. */
  icon5?: string;
  /** Link. Leave empty to hide it. */
  url5?: string;
  /** Badge count. Leave empty to hide it. */
  count5?: string;
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function TabBar({
  name1 = "Home",
  icon1 = "home",
  url1 = "#home",
  count1 = "",
  name2 = "Shop",
  icon2 = "search",
  url2 = "#shop",
  count2 = "",
  name3 = "Saved",
  icon3 = "heart",
  url3 = "#saved",
  count3 = "",
  name4 = "Cart",
  icon4 = "bag",
  url4 = "#bag",
  count4 = "2",
  name5 = "You",
  icon5 = "person",
  url5 = "#you",
  count5 = "",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: TabBarProps) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [name1, icon1, url1, count1, name2, icon2, url2, count2, name3, icon3, url3, count3, name4, icon4, url4, count4, name5, icon5, url5, count5]);
  return (
    <nav {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-tab-bar", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties} aria-label="Main">
      <style href="tlb-tab-bar-a9121499" precedence="tlb">
        {css}
      </style>
      <div className="tlb-tab-bar__bar">
        <div className="tlb-tab-bar__tabs" data-tabs="">
          <i aria-hidden="true"></i>
          {name1 ? (
            <a href={safe(url1)} data-tab="" data-icon={icon1} data-count={count1}>
              <svg viewBox="0 0 24 24" aria-hidden="true"></svg>
              <span>{name1}</span>
            </a>
          ) : null}
          {name2 ? (
            <a href={safe(url2)} data-tab="" data-icon={icon2} data-count={count2}>
              <svg viewBox="0 0 24 24" aria-hidden="true"></svg>
              <span>{name2}</span>
            </a>
          ) : null}
          {name3 ? (
            <a href={safe(url3)} data-tab="" data-icon={icon3} data-count={count3}>
              <svg viewBox="0 0 24 24" aria-hidden="true"></svg>
              <span>{name3}</span>
            </a>
          ) : null}
          {name4 ? (
            <a href={safe(url4)} data-tab="" data-icon={icon4} data-count={count4}>
              <svg viewBox="0 0 24 24" aria-hidden="true"></svg>
              <span>{name4}</span>
            </a>
          ) : null}
          {name5 ? (
            <a href={safe(url5)} data-tab="" data-icon={icon5} data-count={count5}>
              <svg viewBox="0 0 24 24" aria-hidden="true"></svg>
              <span>{name5}</span>
            </a>
          ) : null}
        </div>
      </div>
    </nav>
  );
}
