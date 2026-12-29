// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useId, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-quick-contact { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-quick-contact[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-quick-contact[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-quick-contact { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-quick-contact { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-quick-contact[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-quick-contact[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-quick-contact { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-quick-contact[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-quick-contact[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-quick-contact { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-quick-contact { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-quick-contact[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-quick-contact[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-quick-contact, .tlb-quick-contact *, .tlb-quick-contact *::before, .tlb-quick-contact *::after { box-sizing: border-box; }
.tlb-quick-contact :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-quick-contact :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-quick-contact :where(label) { display: inline; } .tlb-quick-contact :where(table) { box-shadow: none; }
.tlb-quick-contact :where(ul, ol) { list-style: none; }
.tlb-quick-contact :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-quick-contact :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-quick-contact :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-quick-contact :where(img, svg, video) { display: block; max-width: 100%; } .tlb-quick-contact :where(img, video) { height: auto; }
.tlb-quick-contact [hidden] { display: none !important; }
:where(.tlb-quick-contact) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-quick-contact) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-quick-contact) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-quick-contact) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-quick-contact ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-quick-contact .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-quick-contact .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-quick-contact .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-quick-contact .tlb__btn:active { transform: scale(var(--_press)); } .tlb-quick-contact .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-quick-contact .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-quick-contact .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-quick-contact :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-quick-contact :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-quick-contact :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-quick-contact :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-quick-contact :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-quick-contact :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-quick-contact) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-quick-contact) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-quick-contact) .tlb__in { --_side: 14px; } .tlb-quick-contact .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-quick-contact, .tlb-quick-contact *, .tlb-quick-contact *::before, .tlb-quick-contact *::after, .tlb-quick-contact *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-quick-contact.tlb-quick-contact { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-quick-contact :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-quick-contact .tlb__btn { border: 1px solid ButtonText; } }
.tlb.tlb-quick-contact { position: fixed; z-index: 45; inset: auto 0 0 auto; width: auto; padding: 0; background: none; container-type: normal; }
.tlb .tlb-quick-contact__open { position: absolute; right: max(20px, env(safe-area-inset-right)); bottom: max(20px, env(safe-area-inset-bottom)); display: grid; place-items: center; width: 64px; height: 64px; border-radius: 99px; background: var(--b-accent); color: var(--b-on); box-shadow: var(--b-gleam, 0 0 #0000), 0 16px 32px -14px color-mix(in srgb, var(--b-accent) 80%, #000000); transition: transform var(--b-open) var(--b-soft); } .tlb .tlb-quick-contact__open:active { transform: scale(var(--_press)); } .tlb-quick-contact__open svg { grid-area: 1 / 1; transition: transform var(--b-open) var(--b-move), opacity var(--b-shut) ease; } .tlb-quick-contact__open svg + svg { opacity: 0; transform: rotate(calc(-60deg * var(--b-far, 1))); } .tlb-quick-contact__open[aria-expanded="true"] svg { opacity: 0; transform: rotate(calc(60deg * var(--b-far, 1))); } .tlb-quick-contact__open[aria-expanded="true"] svg + svg { opacity: 1; transform: none; }
.tlb-quick-contact__ways { position: absolute; right: max(20px, env(safe-area-inset-right)); bottom: calc(max(20px, env(safe-area-inset-bottom)) + 76px); display: grid; justify-items: end; gap: 8px; width: max-content; max-width: calc(100vw - 40px); } .tlb-quick-contact__ways[data-shut] { visibility: hidden; --_fade: var(--_leave); transition: visibility 0s var(--b-out); } .tlb .tlb-quick-contact__ways a { display: flex; align-items: center; gap: 12px; min-height: 56px; padding: 8px 8px 8px 20px; border-radius: 99px; background: var(--b-pane, var(--b-card)); color: var(--b-fg); box-shadow: var(--b-rim, 0 0 #0000), var(--_lift); font-size: 17px; font-weight: 550; line-height: 1.2; text-decoration: none; transition: opacity var(--b-open) ease, transform var(--b-open) var(--b-soft); transition-delay: calc(var(--n) * 45ms); -webkit-backdrop-filter: var(--b-lens, none); backdrop-filter: var(--b-lens, none); } .tlb-quick-contact__ways[data-shut] a { opacity: 0; transform: translateY(calc(16px * var(--b-far, 1))) scale(calc(1 - 0.04 * var(--b-far, 1))); transition-duration: var(--b-shut); transition-delay: 0ms; } .tlb-quick-contact__ways i { flex: none; display: grid; place-items: center; width: 40px; height: 40px; border-radius: 99px; background: color-mix(in srgb, var(--b-accent) 12%, var(--b-card)); color: var(--_ink); transition: background-color var(--b-tone) ease, color var(--b-tone) ease; } @media (hover: hover) and (pointer: fine) { .tlb-quick-contact__ways a:hover i { background: var(--b-accent); color: var(--b-on); box-shadow: var(--b-gleam, none); } }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-quick-contact:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-quick-contact:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-quick-contact:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
`;

/** Only web, mail and phone addresses, or a place on the same site. */
const safe = (v: string) => (/^(https?:|mailto:|tel:|sms:|data:image\/|[/#?.])/i.test(v.trim()) || !/^[a-z][a-z0-9+.-]*:/i.test(v.trim()) ? v.trim() : "#");

/** What the block does when someone uses it. Works on the markup below, and stops when `signal` aborts. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function behave(root: any, signal: AbortSignal) {
    // An iPhone shows that something is pressed only where somebody listens for touches.
    root.addEventListener("touchstart", () => {}, { passive: true, signal });

    const ways = root.querySelector("[data-ways]"), go = root.querySelector("[data-open]");
    const turn = (on: boolean) => { ways.toggleAttribute("data-shut", !on); go.setAttribute("aria-expanded", String(on)); };
    go.addEventListener("click", () => turn(ways.hasAttribute("data-shut")), { signal });
    root.addEventListener("keydown", (e: any) => { if (e.key !== "Escape" || ways.hasAttribute("data-shut")) return; turn(false); go.focus(); }, { signal });
    addEventListener("pointerdown", (e: any) => { if (!root.contains(e.target)) turn(false); }, { signal });
    ways.addEventListener("click", (e: any) => { if (e.target.closest("a")) turn(false); }, { signal });
    if ((window as any).tlbDemo === "open") { const t = setTimeout(() => turn(true), 500); signal.addEventListener("abort", () => clearTimeout(t)); }
}

export type QuickContactProps = Omit<ComponentProps<"aside">, "children" | "label" | "call" | "callLink" | "text" | "textLink" | "mail" | "mailLink" | "find" | "findLink"> & {
  /** Button label. */
  label?: string;
  /** Call us: button text. Leave empty to hide it. */
  call?: string;
  /** Call us: link. */
  callLink?: string;
  /** Text: button text. Leave empty to hide it. */
  text?: string;
  /** Text: link. */
  textLink?: string;
  /** Email: button text. Leave empty to hide it. */
  mail?: string;
  /** Email: link. */
  mailLink?: string;
  /** Directions: button text. Leave empty to hide it. */
  find?: string;
  /** Directions: link. */
  findLink?: string;
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function QuickContact({
  label = "Contact us",
  call = "Call us",
  callLink = "tel:+61400000000",
  text = "Text us",
  textLink = "sms:+61400000000",
  mail = "Email us",
  mailLink = "mailto:hello@example.com",
  find = "Get directions",
  findLink = "https://maps.google.com/?q=Norwood+SA+5067",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: QuickContactProps) {
  const ref = useRef<HTMLElement>(null);
  const uid = useId();
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [label, call, callLink, text, textLink, mail, mailLink, find, findLink]);
  return (
    <aside {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-quick-contact", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties} aria-label={label}>
      <style href="tlb-quick-contact-dff6e42d" precedence="tlb">
        {css}
      </style>
      <div className="tlb-quick-contact__ways" id={`${uid}-w`} data-ways="" data-shut="">
        {call ? (
          <a href={safe(callLink)} style={{ "--n": "3" } as CSSProperties}>{call}<i aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M7.200 4.200h2.100a1 1 0 0 1 1 .8l.6 2.900a1 1 0 0 1-.3.9L9.200 10.200a12 12 0 0 0 4.700 4.700l1.400-1.400a1 1 0 0 1 .9-.3l2.900.6a1 1 0 0 1 .8 1v2.100a2.100 2.100 0 0 1-2.200 2.100A14.700 14.700 0 0 1 5.100 6.400a2.100 2.100 0 0 1 2.100-2.200Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></i></a>
        ) : null}
        {text ? (
          <a href={safe(textLink)} style={{ "--n": "2" } as CSSProperties}>{text}<i aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4.500 6.500h15v10.500h-8l-4 3.500V17h-3Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></i></a>
        ) : null}
        {mail ? (
          <a href={safe(mailLink)} style={{ "--n": "1" } as CSSProperties}>{mail}<i aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4.500 6.500h15v11h-15ZM4.800 7l7.200 6 7.200-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></i></a>
        ) : null}
        {find ? (
          <a href={safe(findLink)} style={{ "--n": "0" } as CSSProperties}>{find}<i aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 20.500s6.500-5.600 6.500-10.500a6.500 6.500 0 1 0-13 0c0 4.900 6.500 10.500 6.500 10.500ZM12 12.300a2.300 2.300 0 1 0 0-4.600 2.300 2.300 0 0 0 0 4.600Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></i></a>
        ) : null}
      </div>
      <button type="button" className="tlb-quick-contact__open" aria-expanded="false" aria-controls={`${uid}-w`} aria-label={label} data-open="">
        <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
          <path d="M4.500 6.500h15v10.500h-8l-4 3.500V17h-3Z" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
          <path d="m6.500 6.500 11 11M17.500 6.500l-11 11" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </aside>
  );
}
