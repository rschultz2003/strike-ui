// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-offer-corner { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-offer-corner[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-offer-corner[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-offer-corner { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-offer-corner { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-offer-corner[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-offer-corner[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-offer-corner { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-offer-corner[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-offer-corner[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-offer-corner { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-offer-corner { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-offer-corner[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-offer-corner[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-offer-corner, .tlb-offer-corner *, .tlb-offer-corner *::before, .tlb-offer-corner *::after { box-sizing: border-box; }
.tlb-offer-corner :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-offer-corner :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-offer-corner :where(label) { display: inline; } .tlb-offer-corner :where(table) { box-shadow: none; }
.tlb-offer-corner :where(ul, ol) { list-style: none; }
.tlb-offer-corner :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-offer-corner :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-offer-corner :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-offer-corner :where(img, svg, video) { display: block; max-width: 100%; } .tlb-offer-corner :where(img, video) { height: auto; }
.tlb-offer-corner [hidden] { display: none !important; }
:where(.tlb-offer-corner) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-offer-corner) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-offer-corner) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-offer-corner) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-offer-corner ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-offer-corner .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-offer-corner .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-offer-corner .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-offer-corner .tlb__btn:active { transform: scale(var(--_press)); } .tlb-offer-corner .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-offer-corner .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-offer-corner .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-offer-corner :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-offer-corner :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-offer-corner :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-offer-corner :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-offer-corner :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-offer-corner :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-offer-corner) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-offer-corner) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-offer-corner) .tlb__in { --_side: 14px; } .tlb-offer-corner .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-offer-corner, .tlb-offer-corner *, .tlb-offer-corner *::before, .tlb-offer-corner *::after, .tlb-offer-corner *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-offer-corner.tlb-offer-corner { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-offer-corner :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-offer-corner .tlb__btn { border: 1px solid ButtonText; } }
.tlb.tlb-offer-corner { position: fixed; z-index: 44; inset: auto auto 0 0; width: min(100%, 440px); padding: 12px 12px max(12px, env(safe-area-inset-bottom)); background: none; pointer-events: none; }
.tlb-offer-corner__card { position: relative; display: grid; grid-template-columns: 112px minmax(0, 1fr); gap: 16px; align-items: center; padding: 12px; border-radius: min(var(--b-round), 26px); background: var(--b-pane, var(--b-card)); box-shadow: var(--b-rim, 0 0 #0000), var(--_lift); pointer-events: auto; transition: transform var(--b-in) var(--b-sheet), opacity var(--b-open) ease, visibility 0s; -webkit-backdrop-filter: var(--b-lens, none); backdrop-filter: var(--b-lens, none); } .tlb-offer-corner__card:not(:has(img)) { grid-template-columns: minmax(0, 1fr); padding: 20px; } .tlb-offer-corner[data-shut] .tlb-offer-corner__card { visibility: hidden; --_fade: var(--_leave); opacity: 0; transform: translateY(calc(28px * var(--b-far, 1))); transition: transform var(--b-out) var(--b-soft), opacity var(--b-shut) ease, visibility 0s var(--b-out); } .tlb-offer-corner__card > img { width: 100%; height: 100%; min-height: 148px; border-radius: calc(min(var(--b-round), 26px) - 8px); object-fit: cover; } .tlb-offer-corner h2 { padding-inline-end: 36px; font-family: var(--b-heading, inherit); font-size: calc(22px * var(--b-scale, 1)); font-weight: 600; line-height: 1.12; letter-spacing: -0.032em; text-wrap: balance; } .tlb .tlb-offer-corner__text { margin-top: 6px; color: var(--_soft); font-size: 16px; line-height: 1.35; }
.tlb .tlb-offer-corner__code { display: inline-flex; align-items: center; gap: 12px; min-height: 44px; margin-top: 12px; padding: 0 8px 0 16px; border-radius: 99px; background: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); color: var(--_ink); font-size: 17px; font-weight: 600; letter-spacing: 0.02em; } .tlb-offer-corner__code i { display: grid; place-items: center; border-radius: 99px; background: color-mix(in srgb, var(--b-accent) 12%, var(--b-card)); color: var(--_ink); width: 28px; height: 28px; background: var(--b-accent); color: var(--b-on); box-shadow: var(--b-gleam, none); } .tlb-offer-corner__code svg { grid-area: 1 / 1; transition: opacity var(--b-tone) ease, transform var(--b-open) var(--b-soft); } .tlb-offer-corner__code svg + svg, .tlb-offer-corner__code[data-done] svg:first-child { opacity: 0; transform: scale(calc(1 - 0.3 * var(--b-far, 1))); } .tlb-offer-corner__code[data-done] svg + svg { opacity: 1; transform: none; } .tlb .tlb-offer-corner__shut { position: absolute; right: 8px; top: 8px; display: grid; place-items: center; width: 44px; height: 44px; border-radius: 99px; color: var(--_soft); } @media (hover: hover) and (pointer: fine) { .tlb .tlb-offer-corner__shut:hover { background: color-mix(in srgb, var(--b-fg) 7%, transparent); } .tlb .tlb-offer-corner__code:hover { background: color-mix(in srgb, var(--b-accent) 18%, var(--b-card)); } }
@container (max-width: 339.98px) { .tlb-offer-corner__card { grid-template-columns: 84px minmax(0, 1fr); gap: 12px; } }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-offer-corner:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-offer-corner:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-offer-corner:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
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
    const code = root.querySelector("[data-code]"), words = root.querySelector("[data-words]"), key = "offer-corner", demo = (window as any).tlbDemo;
    let back: any, wait: any;
    const open = () => root.removeAttribute("data-shut");
    const shut = () => { root.setAttribute("data-shut", ""); try { if (!demo) localStorage.setItem(key, String(Date.now())); } catch { /* It may show again next time. */ } };
    root.querySelector("[data-close]").addEventListener("click", shut, { signal });
    root.addEventListener("keydown", (e: any) => { if (e.key === "Escape") shut(); }, { signal });
    addEventListener("offer", open, { signal });
    code.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(code.dataset.code); } catch { getSelection()?.selectAllChildren(words); }
      code.setAttribute("data-done", "");
      swap(words, () => { words.textContent = code.dataset.copied; });
      root.querySelector("[data-spoken]").textContent = code.dataset.copied;
      clearTimeout(back);
      back = setTimeout(() => { code.removeAttribute("data-done"); swap(words, () => { words.textContent = code.dataset.code; }); }, 2200);
    }, { signal });
    signal.addEventListener("abort", () => { clearTimeout(back); clearTimeout(wait); });
    let was = 0;
    try { was = Number(localStorage.getItem(key)) || 0; } catch { /* Then it shows. */ }
    if (!demo && Date.now() - was < (Number(root.dataset.days) || 14) * 864e5) return;
    wait = setTimeout(open, demo ? 500 : Math.max(0, Number(root.dataset.seconds) || 0) * 1000);
}

export type OfferCornerProps = Omit<ComponentProps<"aside">, "children" | "heading" | "text" | "code" | "copied" | "photo" | "seconds" | "days"> & {
  /** Heading. */
  heading?: string;
  /** Subheading. Leave empty to hide it. */
  text?: string;
  /** Discount code. */
  code?: string;
  /** Copied text. */
  copied?: string;
  /** Photo. Leave empty to hide it. */
  photo?: string;
  /** Delay in seconds. */
  seconds?: number | string;
  /** Days hidden after closing. */
  days?: number | string;
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function OfferCorner({
  heading = "10% off your first order",
  text = "Use this code at checkout by Sunday.",
  code = "HELLO10",
  copied = "Copied",
  photo = "",
  seconds = "8",
  days = "14",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: OfferCornerProps) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [heading, text, code, copied, photo, seconds, days]);
  return (
    <aside {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-offer-corner", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties} data-shut="" data-seconds={seconds} data-days={days} aria-label={heading}>
      <style href="tlb-offer-corner-b947bd36" precedence="tlb">
        {css}
      </style>
      <div className="tlb-offer-corner__card">
        {photo ? (
          <img src={safe(photo)} alt="" />
        ) : null}
        <div>
          <h2>{heading}</h2>
          {text ? (
            <p className="tlb-offer-corner__text">{text}</p>
          ) : null}
          <button type="button" className="tlb-offer-corner__code" data-code={code} data-copied={copied}>
            <span data-words="">{code}</span>
            <i aria-hidden="true">
              <svg viewBox="0 0 24 24" width="16" height="16">
                <path d="M9 9h10v10H9ZM5 15V5h10" fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <path d="m5.500 12.500 4.200 4.200L18.500 7.500" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </i>
            <span className="tlb__sr">, copy the code</span>
          </button>
          <p className="tlb__sr" role="status" data-spoken=""></p>
        </div>
        <button type="button" className="tlb-offer-corner__shut" data-close="" aria-label="Close">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d="m6.500 6.500 11 11M17.500 6.500l-11 11" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </aside>
  );
}
