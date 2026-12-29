// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-toast-stack { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-toast-stack[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-toast-stack[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-toast-stack { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-toast-stack { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-toast-stack[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-toast-stack[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-toast-stack { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-toast-stack[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-toast-stack[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-toast-stack { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-toast-stack { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-toast-stack[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-toast-stack[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-toast-stack, .tlb-toast-stack *, .tlb-toast-stack *::before, .tlb-toast-stack *::after { box-sizing: border-box; }
.tlb-toast-stack :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-toast-stack :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-toast-stack :where(label) { display: inline; } .tlb-toast-stack :where(table) { box-shadow: none; }
.tlb-toast-stack :where(ul, ol) { list-style: none; }
.tlb-toast-stack :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-toast-stack :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-toast-stack :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-toast-stack :where(img, svg, video) { display: block; max-width: 100%; } .tlb-toast-stack :where(img, video) { height: auto; }
.tlb-toast-stack [hidden] { display: none !important; }
:where(.tlb-toast-stack) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-toast-stack) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-toast-stack) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-toast-stack) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-toast-stack ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-toast-stack .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-toast-stack .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-toast-stack .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-toast-stack .tlb__btn:active { transform: scale(var(--_press)); } .tlb-toast-stack .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-toast-stack .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-toast-stack .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-toast-stack :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-toast-stack :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-toast-stack :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-toast-stack :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-toast-stack :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-toast-stack :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-toast-stack) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-toast-stack) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-toast-stack) .tlb__in { --_side: 14px; } .tlb-toast-stack .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-toast-stack, .tlb-toast-stack *, .tlb-toast-stack *::before, .tlb-toast-stack *::after, .tlb-toast-stack *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-toast-stack.tlb-toast-stack { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-toast-stack :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-toast-stack .tlb__btn { border: 1px solid ButtonText; } }
.tlb.tlb-toast-stack { padding: 0; background: none; }
.tlb-toast-stack__try { display: flex; flex-wrap: wrap; gap: 8px; }
/* Anything that measures itself keeps what floats in it to itself, on older iPhones. */ .tlb.tlb-toast-stack { container-type: normal; }
.tlb-toast-stack__stack { position: fixed; z-index: 70; right: 16px; bottom: 16px; display: grid; width: min(380px, calc(100vw - 32px)); pointer-events: none; }
.tlb-toast-stack__toast { --_fade: transform, opacity; grid-area: 1 / 1; align-self: end; display: flex; align-items: center; gap: 12px; min-height: 58px; padding: 8px 24px; border-radius: min(29px, var(--b-round)); background: var(--_deep); color: #ffffff; font-size: 17px; line-height: 1.35; box-shadow: var(--_lift); pointer-events: auto; transform-origin: 50% 100%; transform: translateY(calc(var(--back) * -10px)) scale(calc(1 - var(--back) * 0.05)); opacity: var(--see, 1); transition: transform var(--b-in) var(--b-sheet), opacity var(--b-shut) ease; }
.tlb-toast-stack__stack:is(:hover, :focus-within) .tlb-toast-stack__toast { transform: translateY(var(--lift)); opacity: 1; } .tlb-toast-stack__stack:is(:hover, :focus-within)::before { content: ""; position: absolute; inset: calc(var(--rise, 0px) * -1) 0 0; pointer-events: auto; }
.tlb-toast-stack__toast[data-new], .tlb-toast-stack__stack:hover .tlb-toast-stack__toast[data-new] { opacity: 0; transform: translateY(calc(70% * var(--b-far, 1))) scale(calc(1 - 0.06 * var(--b-far, 1))); } .tlb-toast-stack__toast[data-bye], .tlb-toast-stack__stack:hover .tlb-toast-stack__toast[data-bye] { opacity: 0; transform: translateX(calc(34% * var(--b-far, 1))); transition: transform var(--b-out) var(--b-soft), opacity var(--b-shut) ease; }
.tlb[data-scheme="dark"] .tlb-toast-stack__toast { background: var(--b-fg); color: var(--b-bg); box-shadow: var(--b-gleam, none); } .tlb-toast-stack__toast > svg { flex: none; } .tlb-toast-stack__toast > span { flex: 1; min-width: 0; overflow-wrap: anywhere; } .tlb .tlb-toast-stack__toast button { flex: none; min-height: 40px; margin-inline-end: -12px; padding: 0 16px; border-radius: var(--b-pill); background: color-mix(in srgb, currentColor 17%, transparent); font-size: 16px; font-weight: 500; } .tlb-toast-stack__toast button:focus-visible { outline-color: currentColor; }
@media (pointer: coarse) { .tlb-toast-stack__toast button { min-height: 44px; } } @media (max-width: 520px) { .tlb-toast-stack__stack { right: 16px; bottom: max(16px, env(safe-area-inset-bottom)); } }
@media (prefers-color-scheme: dark) { .tlb[data-scheme="auto"] .tlb-toast-stack__toast { background: var(--b-fg); color: var(--b-bg); box-shadow: var(--b-gleam, none); } }
.tlb[data-scheme="dark"] .tlb-toast-stack__toast > *, .tlb[data-scheme="auto"] .tlb-toast-stack__toast > * { --b-card: var(--b-firm); --b-pane: var(--b-firm-pane); --b-under: var(--b-firm-under); --b-thick: var(--b-firm-pane); }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-toast-stack:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-toast-stack:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-toast-stack:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
`;

/** What the block does when someone uses it. Works on the markup below, and stops when `signal` aborts. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function behave(root: any, signal: AbortSignal) {
    // An iPhone shows that something is pressed only where somebody listens for touches.
    root.addEventListener("touchstart", () => {}, { passive: true, signal });

    const stack = root.querySelector("[data-stack]");
    const live = root.querySelector("[data-live]");
    const KINDS: Record<string, string> = { good: "<svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" aria-hidden=\"true\"><path d=\"m5.500 12.500 4.200 4.200L18.500 7.500\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></svg>", bad: "<svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" aria-hidden=\"true\"><path d=\"m6.500 6.500 11 11M17.500 6.500l-11 11\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></svg>", plain: "" };
    let held = false;
    const list = () => [...stack.children].filter((t: any) => !t.hasAttribute("data-bye")).reverse() as any[];
    const lay = () => { let lift = 0; list().forEach((t, i) => { t.style.setProperty("--back", String(Math.min(i, 3))); t.style.setProperty("--see", i > 2 ? "0" : "1"); t.style.setProperty("--lift", -lift + "px"); lift += t.offsetHeight + 10; }); stack.style.setProperty("--rise", lift + "px"); };
    const bye = (t: any) => { if (t.hasAttribute("data-bye")) return; t.setAttribute("data-bye", ""); lay(); setTimeout(() => t.remove(), 300); };
    const show = ({ text, kind = "plain", undo }: { text: string; kind?: string; undo?: () => void }) => {
      const mark = KINDS[kind] ?? "";
      const t = document.createElement("div") as any;
      t.className = "tlb-toast-stack__toast";
      t.setAttribute("data-new", "");
      t.innerHTML = mark;
      t.append(Object.assign(document.createElement("span"), { textContent: text }));
      if (undo) { const b = Object.assign(document.createElement("button"), { type: "button", textContent: root.dataset.undoWord || "Undo" }); b.addEventListener("click", () => { undo(); bye(t); }); t.append(b); }
      stack.append(t);
      live.textContent = text;
      void t.offsetHeight;
      t.removeAttribute("data-new");
      lay();
      list().slice(4).forEach(bye);
      let left = (Number(root.dataset.seconds) || 5) * 1000;
      const wait = setInterval(() => { if (!held && (left -= 200) <= 0) { clearInterval(wait); bye(t); } if (!t.isConnected) clearInterval(wait); }, 200);
    };
    ["pointerenter", "focusin"].forEach((n) => stack.addEventListener(n, () => { held = true; }, { signal }));
    ["pointerleave", "focusout"].forEach((n) => stack.addEventListener(n, () => { held = false; }, { signal }));
    addEventListener("toast", (e: any) => { if (e.detail?.text) show(e.detail); }, { signal });
    document.addEventListener("click", (e: any) => { const b = e.target.closest("[data-toast]"); if (b) show({ text: b.dataset.toast, kind: b.dataset.kind, undo: b.hasAttribute("data-undo") ? () => {} : undefined }); }, { signal });
}

export type ToastStackProps = Omit<ComponentProps<"section">, "children" | "good" | "bad" | "undo" | "undoWord" | "seconds"> & {
  /** Success example. */
  good?: string;
  /** Error example. */
  bad?: string;
  /** Undo example. */
  undo?: string;
  /** Undo button. */
  undoWord?: string;
  /** Seconds on screen. */
  seconds?: number | string;
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function ToastStack({
  good = "Invoice sent to Harbour Cafe",
  bad = "Payment declined",
  undo = "Job moved to Friday",
  undoWord = "Undo",
  seconds = "5",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: ToastStackProps) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [good, bad, undo, undoWord, seconds]);
  return (
    <section {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-toast-stack", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties} data-seconds={seconds} data-undo-word={undoWord}>
      <style href="tlb-toast-stack-02d62ca4" precedence="tlb">
        {css}
      </style>
      <div className="tlb-toast-stack__try">
        {good ? (
          <button className="tlb__btn" type="button" data-toast={good} data-kind="good">Show a success</button>
        ) : null}
        {undo ? (
          <button className="tlb__btn" data-quiet="" type="button" data-toast={undo} data-kind="plain" data-undo="">Show an undo</button>
        ) : null}
        {bad ? (
          <button className="tlb__btn" data-quiet="" type="button" data-toast={bad} data-kind="bad">Show a problem</button>
        ) : null}
      </div>
      <div className="tlb-toast-stack__stack" data-stack="" role="region" aria-label="Messages"></div>
      <p className="tlb__sr" data-live="" role="status"></p>
    </section>
  );
}
