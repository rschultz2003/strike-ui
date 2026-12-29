// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-loading-mark { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-loading-mark[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-loading-mark[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-loading-mark { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-loading-mark { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-loading-mark[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-loading-mark[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-loading-mark { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-loading-mark[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-loading-mark[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-loading-mark { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-loading-mark { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-loading-mark[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-loading-mark[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-loading-mark, .tlb-loading-mark *, .tlb-loading-mark *::before, .tlb-loading-mark *::after { box-sizing: border-box; }
.tlb-loading-mark :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-loading-mark :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-loading-mark :where(label) { display: inline; } .tlb-loading-mark :where(table) { box-shadow: none; }
.tlb-loading-mark :where(ul, ol) { list-style: none; }
.tlb-loading-mark :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-loading-mark :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-loading-mark :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-loading-mark :where(img, svg, video) { display: block; max-width: 100%; } .tlb-loading-mark :where(img, video) { height: auto; }
.tlb-loading-mark [hidden] { display: none !important; }
:where(.tlb-loading-mark) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-loading-mark) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-loading-mark) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-loading-mark) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-loading-mark ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-loading-mark .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-loading-mark .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-loading-mark .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-loading-mark .tlb__btn:active { transform: scale(var(--_press)); } .tlb-loading-mark .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-loading-mark .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-loading-mark .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-loading-mark :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-loading-mark :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-loading-mark :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-loading-mark :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-loading-mark :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-loading-mark :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-loading-mark) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-loading-mark) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-loading-mark) .tlb__in { --_side: 14px; } .tlb-loading-mark .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-loading-mark, .tlb-loading-mark *, .tlb-loading-mark *::before, .tlb-loading-mark *::after, .tlb-loading-mark *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-loading-mark.tlb-loading-mark { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-loading-mark :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-loading-mark .tlb__btn { border: 1px solid ButtonText; } }
.tlb.tlb-loading-mark { max-width: 480px; margin-inline: auto; padding: 0; background: none; } .tlb-loading-mark__row { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 0.42em; color: var(--_ink); font-size: 40px; } .tlb-loading-mark__one { position: relative; display: grid; grid-auto-flow: column; place-items: center; place-content: center; gap: 0.12em; width: 1em; height: 1em; } .tlb-loading-mark__one i { background: currentColor; border-radius: 99px; } .tlb-loading-mark__one i:nth-child(2) { --i: 1; } .tlb-loading-mark__one i:nth-child(3) { --i: 2; } .tlb-loading-mark__one i:nth-child(4) { --i: 3; } .tlb-loading-mark__one i:nth-child(5) { --i: 4; }
.tlb-loading-mark [data-kind="ring"] i { width: 0.86em; height: 0.86em; border: 0.11em solid color-mix(in srgb, currentColor 20%, transparent); border-top-color: currentColor; background: none !important; animation: tlb-loading-mark-round 800ms linear infinite; }
.tlb-loading-mark [data-kind="dots"] i { width: 0.22em; height: 0.22em; animation: tlb-loading-mark-hop 1000ms ease-in-out calc(var(--i, 0) * 120ms) infinite backwards; }
.tlb-loading-mark [data-kind="bars"] i { width: 0.15em; height: 0.8em; animation: tlb-loading-mark-tall 1000ms ease-in-out calc(var(--i, 0) * 130ms) infinite backwards; }
.tlb-loading-mark [data-kind="wave"] { gap: 0.07em !important; } .tlb-loading-mark [data-kind="wave"] i { width: 0.12em; height: 0.12em; animation: tlb-loading-mark-wave 1200ms ease-in-out calc(var(--i, 0) * 110ms) infinite backwards; }
.tlb-loading-mark [data-kind="pulse"] i { grid-area: 1 / 1; width: 0.9em; height: 0.9em; opacity: 0; animation: tlb-loading-mark-pulse 1600ms var(--b-soft) calc(var(--i, 0) * 800ms) infinite backwards; }
.tlb-loading-mark [data-kind="orbit"] { animation: tlb-loading-mark-round 1400ms linear infinite; } .tlb-loading-mark [data-kind="orbit"] i { grid-area: 1 / 1; width: 0.24em; height: 0.24em; animation: tlb-loading-mark-orbit 1400ms ease-in-out infinite; } .tlb-loading-mark [data-kind="orbit"] i + i { animation-name: tlb-loading-mark-orbit-back; opacity: 0.45; }
@keyframes tlb-loading-mark-round { to { transform: rotate(1turn); } } @keyframes tlb-loading-mark-hop { 0%, 60%, 100% { transform: translateY(0); opacity: 0.4; } 30% { transform: translateY(-0.24em); opacity: 1; } } @keyframes tlb-loading-mark-tall { 0%, 70%, 100% { transform: scaleY(0.36); opacity: 0.5; } 35% { transform: scaleY(1); opacity: 1; } } @keyframes tlb-loading-mark-wave { 0%, 100% { transform: translateY(0.22em); } 50% { transform: translateY(-0.22em); } } @keyframes tlb-loading-mark-pulse { from { transform: scale(0.16); opacity: 0.9; } to { transform: scale(1); opacity: 0; } } @keyframes tlb-loading-mark-orbit { 0%, 100% { transform: translateX(-0.32em) scale(1); } 50% { transform: translateX(-0.12em) scale(1.2); } } @keyframes tlb-loading-mark-orbit-back { 0%, 100% { transform: translateX(0.32em) scale(1); } 50% { transform: translateX(0.12em) scale(1.2); } }
@media (prefers-reduced-motion: reduce) { .tlb-loading-mark__one { animation: none !important; } .tlb-loading-mark__one i { animation: none !important; } .tlb-loading-mark [data-kind="pulse"] i { opacity: 0.5; } .tlb-loading-mark [data-kind="pulse"] i + i { opacity: 0; } .tlb-loading-mark [data-kind="orbit"] i { transform: translateX(-0.24em); } .tlb-loading-mark [data-kind="orbit"] i + i { transform: translateX(0.24em); } }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-loading-mark:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-loading-mark:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-loading-mark:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
.tlb-loading-mark:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) .tlb-loading-mark__one {  animation: none !important; }.tlb-loading-mark:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) .tlb-loading-mark__one i {  animation: none !important; }.tlb-loading-mark:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) [data-kind="pulse"] i {  opacity: 0.5; }.tlb-loading-mark:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) [data-kind="pulse"] i + i {  opacity: 0; }.tlb-loading-mark:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) [data-kind="orbit"] i {  transform: translateX(-0.24em); }.tlb-loading-mark:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) [data-kind="orbit"] i + i {  transform: translateX(0.24em); }
`;

/** What the block does when someone uses it. Works on the markup below, and stops when `signal` aborts. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function behave(root: any, signal: AbortSignal) {
    // An iPhone shows that something is pressed only where somebody listens for touches.
    root.addEventListener("touchstart", () => {}, { passive: true, signal });

    const many: Record<string, number> = { ring: 1, dots: 3, bars: 4, wave: 5, pulse: 2, orbit: 2 }, row = root.querySelector("[data-row]");
    const names = row.dataset.kinds.split(",").map((t: string) => t.trim().toLowerCase()).filter((t: string) => many[t]) as string[];
    root.querySelector("[data-marks]").replaceChildren(...(names.length ? names : ["ring"]).map((t) => { const x = document.createElement("span"); x.className = "tlb-loading-mark__one"; x.dataset.kind = t; x.append(...Array.from({ length: many[t]! }, () => document.createElement("i"))); return x; }));
}

export type LoadingMarkProps = Omit<ComponentProps<"div">, "children" | "kinds" | "label"> & {
  /** Which ones. One, or a few separated by commas: ring, dots, bars, wave, pulse, orbit. */
  kinds?: string;
  /** Read out. */
  label?: string;
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function LoadingMark({
  kinds = "ring, dots, bars, wave, pulse, orbit",
  label = "Loading",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: LoadingMarkProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [kinds, label]);
  return (
    <div {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-loading-mark", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties}>
      <style href="tlb-loading-mark-6c96c7d7" precedence="tlb">
        {css}
      </style>
      <div className="tlb-loading-mark__row" role="status" data-row="" data-kinds={kinds}>
        <span className="tlb__sr">{label}</span>
        <span data-marks="" aria-hidden="true" style={{ display: "contents" } as CSSProperties}></span>
      </div>
    </div>
  );
}
