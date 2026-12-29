// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-word-ribbon { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-word-ribbon[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-word-ribbon[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-word-ribbon { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-word-ribbon { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-word-ribbon[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-word-ribbon[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-word-ribbon { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-word-ribbon[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-word-ribbon[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-word-ribbon { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-word-ribbon { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-word-ribbon[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-word-ribbon[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-word-ribbon, .tlb-word-ribbon *, .tlb-word-ribbon *::before, .tlb-word-ribbon *::after { box-sizing: border-box; }
.tlb-word-ribbon :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-word-ribbon :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-word-ribbon :where(label) { display: inline; } .tlb-word-ribbon :where(table) { box-shadow: none; }
.tlb-word-ribbon :where(ul, ol) { list-style: none; }
.tlb-word-ribbon :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-word-ribbon :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-word-ribbon :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-word-ribbon :where(img, svg, video) { display: block; max-width: 100%; } .tlb-word-ribbon :where(img, video) { height: auto; }
.tlb-word-ribbon [hidden] { display: none !important; }
:where(.tlb-word-ribbon) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-word-ribbon) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-word-ribbon) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-word-ribbon) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-word-ribbon ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-word-ribbon .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-word-ribbon .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-word-ribbon .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-word-ribbon .tlb__btn:active { transform: scale(var(--_press)); } .tlb-word-ribbon .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-word-ribbon .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-word-ribbon .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-word-ribbon :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-word-ribbon :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-word-ribbon :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-word-ribbon :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-word-ribbon :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-word-ribbon :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-word-ribbon) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-word-ribbon) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-word-ribbon) .tlb__in { --_side: 14px; } .tlb-word-ribbon .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-word-ribbon, .tlb-word-ribbon *, .tlb-word-ribbon *::before, .tlb-word-ribbon *::after, .tlb-word-ribbon *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-word-ribbon.tlb-word-ribbon { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-word-ribbon :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-word-ribbon .tlb__btn { border: 1px solid ButtonText; } }
.tlb.tlb-word-ribbon { padding-inline: 0; padding-block: clamp(32px, 5cqi, 72px); overflow: clip; } .tlb-word-ribbon__track { display: flex; width: max-content; } .tlb-word-ribbon__set { flex: none; display: flex; align-items: center; margin: 0; padding: 0; list-style: none; } .tlb-word-ribbon__set li { display: flex; align-items: center; font-family: var(--b-heading, inherit); font-size: calc(clamp(56px, 11cqi, 96px) * var(--b-scale, 1)); font-weight: 600; line-height: 1.1; letter-spacing: -0.04em; white-space: nowrap; } .tlb-word-ribbon__set img { width: 1.5em; height: 0.82em; margin-inline: 0.26em; border-radius: 99px; object-fit: cover; } .tlb-word-ribbon__set li:not(:has(img))::after { content: ""; width: 0.18em; height: 0.18em; margin-inline: 0.26em; border-radius: 99px; background: var(--b-accent); box-shadow: var(--b-gleam, none); }
.tlb .tlb-word-ribbon__stop { position: absolute; z-index: 1; right: 12px; bottom: 12px; display: grid; place-items: center; width: 44px; height: 44px; border-radius: 99px; background: var(--b-thick, var(--b-bg)); color: var(--b-fg); opacity: 0; transition: opacity var(--b-tone) ease; -webkit-backdrop-filter: var(--b-deep, none); backdrop-filter: var(--b-deep, none); box-shadow: var(--b-rim, none); } .tlb-word-ribbon__stop svg { width: 20px; height: 20px; fill: currentColor; } .tlb .tlb-word-ribbon__stop:focus-visible, .tlb-word-ribbon:hover .tlb-word-ribbon__stop { opacity: 1; } .tlb-word-ribbon__stop[aria-pressed="true"] rect, .tlb-word-ribbon__stop:not([aria-pressed="true"]) path { display: none; }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-word-ribbon:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-word-ribbon:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-word-ribbon:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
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

    const box = root.matches("[data-seconds]") ? root : root.querySelector("[data-seconds]"), track = root.querySelector("[data-track]"), one = root.querySelector("[data-one]"), stop = root.querySelector("[data-stop]");
    let x = 0, speed = 0, frame = 0, last = 0, seen = true, over = false, held = false, wide = 1;
    const fill = () => { [...track.children].slice(1).forEach((c: any) => c.remove()); wide = one.offsetWidth || 1; const n = Math.ceil(root.offsetWidth / wide) + 1; for (let i = 0; i < n; i++) { const c = one.cloneNode(true) as any; c.removeAttribute("data-one"); c.setAttribute("aria-hidden", "true"); track.append(c); } };
    // It gathers speed and loses it, so it never stops dead.
    const step = (t: number) => {
      const dt = Math.min(48, t - (last || t)); last = t;
      const aim = over || held || !seen || rests() ? 0 : wide / (Math.max(8, Number(box.dataset.seconds) || 40) * 1000);
      speed += (aim - speed) * Math.min(1, dt / 260);
      x = (x + speed * dt) % wide;
      track.style.transform = "translate3d(" + (-x).toFixed(2) + "px,0,0)";
      frame = aim || speed > 0.0004 ? requestAnimationFrame(step) : 0;
    };
    const wake = () => { if (!frame) { last = 0; frame = requestAnimationFrame(step); } };
    fill(); document.fonts?.ready.then(() => { if (!signal.aborted) fill(); });
    const size = new ResizeObserver(fill); size.observe(root);
    const eye = new IntersectionObserver(([e]) => { seen = e!.isIntersecting; wake(); }); eye.observe(root);
    root.addEventListener("pointerenter", (e: any) => { if (e.pointerType === "mouse") over = true; }, { signal });
    root.addEventListener("pointerleave", () => { over = false; wake(); }, { signal });
    stop.addEventListener("click", () => { held = !held; stop.setAttribute("aria-pressed", String(held)); wake(); }, { signal });
    wake();
    signal.addEventListener("abort", () => { cancelAnimationFrame(frame); size.disconnect(); eye.disconnect(); });
}

export type WordRibbonProps = Omit<ComponentProps<"section">, "children" | "word1" | "photo1" | "word2" | "photo2" | "word3" | "photo3" | "word4" | "photo4" | "word5" | "photo5" | "seconds"> & {
  /** Phrase 1. */
  word1?: string;
  /** Photo after text 1. Leave empty to hide it. */
  photo1?: string;
  /** Phrase 2. Leave empty to hide it. */
  word2?: string;
  /** Photo after text 2. Leave empty to hide it. */
  photo2?: string;
  /** Phrase 3. Leave empty to hide it. */
  word3?: string;
  /** Photo after text 3. Leave empty to hide it. */
  photo3?: string;
  /** Phrase 4. Leave empty to hide it. */
  word4?: string;
  /** Photo after text 4. Leave empty to hide it. */
  photo4?: string;
  /** Phrase 5. Leave empty to hide it. */
  word5?: string;
  /** Photo after text 5. Leave empty to hide it. */
  photo5?: string;
  /** Scroll time in seconds. A higher number is slower. */
  seconds?: string;
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function WordRibbon({
  word1 = "Fresh coffee",
  photo1 = "",
  word2 = "Oak tables",
  photo2 = "",
  word3 = "Desk lamps",
  photo3 = "",
  word4 = "Handmade mugs",
  photo4 = "",
  word5 = "",
  photo5 = "",
  seconds = "40",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: WordRibbonProps) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [word1, photo1, word2, photo2, word3, photo3, word4, photo4, word5, photo5, seconds]);
  return (
    <section {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-word-ribbon", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties} data-seconds={seconds}>
      <style href="tlb-word-ribbon-d9f362c9" precedence="tlb">
        {css}
      </style>
      <div className="tlb-word-ribbon__track" data-track="">
        <ul className="tlb-word-ribbon__set" data-one="">
          {word1 ? (
            <li>{word1}{photo1 ? <img src={safe(photo1)} alt="" /> : null}</li>
          ) : null}
          {word2 ? (
            <li>{word2}{photo2 ? <img src={safe(photo2)} alt="" /> : null}</li>
          ) : null}
          {word3 ? (
            <li>{word3}{photo3 ? <img src={safe(photo3)} alt="" /> : null}</li>
          ) : null}
          {word4 ? (
            <li>{word4}{photo4 ? <img src={safe(photo4)} alt="" /> : null}</li>
          ) : null}
          {word5 ? (
            <li>{word5}{photo5 ? <img src={safe(photo5)} alt="" /> : null}</li>
          ) : null}
        </ul>
      </div>
      <button type="button" className="tlb-word-ribbon__stop" data-stop="" aria-pressed="false" aria-label="Pause">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="6.500" y="5" width="4" height="14" rx="1.500" />
          <rect x="13.500" y="5" width="4" height="14" rx="1.500" />
          <path d="M8 5.500v13l10.500-6.500Z" />
        </svg>
      </button>
    </section>
  );
}
