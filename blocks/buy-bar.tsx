// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-buy-bar { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-buy-bar[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-buy-bar[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-buy-bar { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-buy-bar { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-buy-bar[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-buy-bar[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-buy-bar { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-buy-bar[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-buy-bar[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-buy-bar { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-buy-bar { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-buy-bar[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-buy-bar[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-buy-bar, .tlb-buy-bar *, .tlb-buy-bar *::before, .tlb-buy-bar *::after { box-sizing: border-box; }
.tlb-buy-bar :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-buy-bar :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-buy-bar :where(label) { display: inline; } .tlb-buy-bar :where(table) { box-shadow: none; }
.tlb-buy-bar :where(ul, ol) { list-style: none; }
.tlb-buy-bar :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-buy-bar :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-buy-bar :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-buy-bar :where(img, svg, video) { display: block; max-width: 100%; } .tlb-buy-bar :where(img, video) { height: auto; }
.tlb-buy-bar [hidden] { display: none !important; }
:where(.tlb-buy-bar) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-buy-bar) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-buy-bar) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-buy-bar) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-buy-bar ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-buy-bar .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-buy-bar .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-buy-bar .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-buy-bar .tlb__btn:active { transform: scale(var(--_press)); } .tlb-buy-bar .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-buy-bar .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-buy-bar .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-buy-bar :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-buy-bar :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-buy-bar :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-buy-bar :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-buy-bar :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-buy-bar :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-buy-bar) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-buy-bar) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-buy-bar) .tlb__in { --_side: 14px; } .tlb-buy-bar .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-buy-bar, .tlb-buy-bar *, .tlb-buy-bar *::before, .tlb-buy-bar *::after, .tlb-buy-bar *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-buy-bar.tlb-buy-bar { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-buy-bar :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-buy-bar .tlb__btn { border: 1px solid ButtonText; } }
.tlb.tlb-buy-bar { position: fixed; z-index: 40; inset: auto 12px 12px; width: auto; max-width: 720px; margin-inline: auto; padding: 8px; border-radius: calc(min(var(--b-round), 28px) + 8px); box-shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 8%, transparent), 0 24px 56px -20px rgba(12, 12, 14, 0.4); transition: opacity var(--b-shut) ease, transform var(--b-in) var(--b-sheet), visibility 0s; } .tlb.tlb-buy-bar[data-away] { visibility: hidden; --_fade: var(--_leave); opacity: 0; transform: translateY(calc(32px * var(--b-far, 1))); transition: opacity var(--b-shut) ease, transform var(--b-out) var(--b-soft), visibility 0s var(--b-out); }
.tlb-buy-bar__in { display: flex; align-items: center; gap: 16px; } .tlb-buy-bar__in > img { flex: none; width: 56px; height: 56px; border-radius: min(var(--b-round), 20px); object-fit: cover; } .tlb-buy-bar__in > p { flex: 1; min-width: 0; padding-inline-start: 8px; line-height: 1.25; } .tlb-buy-bar__in > img + p { padding-inline-start: 0; } .tlb-buy-bar__in b { display: block; overflow: hidden; font-size: 17px; font-weight: 600; letter-spacing: -0.015em; text-overflow: ellipsis; white-space: nowrap; } .tlb-buy-bar__in span { color: var(--_soft); font-size: 16px; font-variant-numeric: tabular-nums; } .tlb .tlb-buy-bar__in .tlb__btn { flex: none; min-height: 56px; padding-inline: 28px; font-size: 17px; }
@container (max-width: 359.98px) { .tlb .tlb-buy-bar__in .tlb__btn { padding-inline: 16px; } }
.tlb.tlb-buy-bar { background: color-mix(in srgb, var(--b-bg) var(--b-clear, 74%), transparent); -webkit-backdrop-filter: blur(16px) saturate(1.8); backdrop-filter: blur(16px) saturate(1.8); } @media (prefers-reduced-transparency: reduce) { .tlb.tlb-buy-bar { background: var(--b-bg); } }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-buy-bar:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-buy-bar:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-buy-bar:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
`;

/** Only web, mail and phone addresses, or a place on the same site. */
const safe = (v: string) => (/^(https?:|mailto:|tel:|sms:|data:image\/|[/#?.])/i.test(v.trim()) || !/^[a-z][a-z0-9+.-]*:/i.test(v.trim()) ? v.trim() : "#");

/** What the block does when someone uses it. Works on the markup below, and stops when `signal` aborts. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function behave(root: any, signal: AbortSignal) {
    // An iPhone shows that something is pressed only where somebody listens for touches.
    root.addEventListener("touchstart", () => {}, { passive: true, signal });

    const main = root.dataset.watch ? document.getElementById(root.dataset.watch) : null;
    const show = (on: boolean) => { root.toggleAttribute("data-away", !on); root.toggleAttribute("inert", !on); };
    // Shown on its own, in a preview, it stays.
    if ("always" in root.dataset) return;
    show(false);
    if (main) {
      const eye = new IntersectionObserver(([x]) => show(!x!.isIntersecting && x!.boundingClientRect.top < 0));
      eye.observe(main);
      signal.addEventListener("abort", () => eye.disconnect());
    } else {
      const look = () => show(scrollY > innerHeight * 0.7);
      look();
      addEventListener("scroll", look, { passive: true, signal });
    }
    // Room at the foot of the page, so it never lies over the last line.
    const room = document.createElement("div");
    room.setAttribute("aria-hidden", "true"); room.style.height = root.offsetHeight + 24 + "px";
    document.body.append(room);
    signal.addEventListener("abort", () => room.remove());
}

export type BuyBarProps = Omit<ComponentProps<"aside">, "children" | "name" | "price" | "photo" | "button" | "link" | "watch"> & {
  /** Name. */
  name?: string;
  /** Price. Leave empty to hide it. */
  price?: string;
  /** Small photo. Leave empty to hide it. */
  photo?: string;
  /** Button. */
  button?: string;
  /** Button link. */
  link?: string;
  /** ID of the main buy button. For example, buy, for a button with id=buy. Leave empty to hide it. */
  watch?: string;
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function BuyBar({
  name = "Cafe chair",
  price = "$210",
  photo = "",
  button = "Add to cart",
  link = "/checkout",
  watch = "",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: BuyBarProps) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [name, price, photo, button, link, watch]);
  return (
    <aside {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-buy-bar", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties} aria-label={name} data-watch={watch}>
      <style href="tlb-buy-bar-0bbce31c" precedence="tlb">
        {css}
      </style>
      <div className="tlb-buy-bar__in">
        {photo ? (
          <img src={safe(photo)} alt="" />
        ) : null}
        <p>
          <b>{name}</b>
          {price ? (
            <span>{price}</span>
          ) : null}
        </p>
        <a className="tlb__btn" href={safe(link)}>{button}</a>
      </div>
    </aside>
  );
}
