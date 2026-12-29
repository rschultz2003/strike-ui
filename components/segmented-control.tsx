// SPDX-License-Identifier: MIT
"use client";

import { useRef, useState } from "react";
import type { ComponentProps, CSSProperties, KeyboardEvent, ReactNode } from "react";

// @tl:shared tokens
const tokensCss = `
.tl {
  --_bg: var(--tl-bg, light-dark(#ffffff, #0f1a22));
  --_sunken: var(--tl-bg-sunken, light-dark(#eff4f6, #17252e));
  --_raised: var(--tl-bg-raised, light-dark(#ffffff, #17252e));
  --_fg: var(--tl-fg, light-dark(#0c1530, #f1f6f8));
  --_muted: var(--tl-fg-muted, light-dark(#51626d, #a4b4be));
  --_line: var(--tl-border, light-dark(#dde5e9, #2b3b45));
  --_line-strong: var(--tl-border-strong, light-dark(#7d8f9a, #6f838f));
  --_accent: var(--tl-accent, light-dark(#1c3fe0, #9db4ff));
  --_on-accent: var(--tl-accent-fg, light-dark(#ffffff, #0f1a22));
  --_live: var(--tl-live, light-dark(#0b6f8c, #7fd0e2));
  --_ok: var(--tl-ok, light-dark(#17694a, #8fd6b1));
  --_warn: var(--tl-warn, light-dark(#7d5400, #f0c566));
  /* Brighter versions for shapes and fills, which need less contrast than text. */
  --_ok-fill: var(--tl-ok-fill, light-dark(#1f9d6a, #8fd6b1));
  --_warn-fill: var(--tl-warn-fill, light-dark(#c07a06, #f0c566));
  --_danger: var(--tl-danger, light-dark(#b3261e, #ff9a84));
  --_r: var(--tl-radius, 14px);
  --_mono: var(--tl-font-mono, ui-monospace, "SF Mono", "Cascadia Code", Menlo, Consolas, monospace);
  --_ease: var(--tl-ease, cubic-bezier(0.23, 1, 0.32, 1));
  --_dur: var(--tl-duration, 160ms);
  /* Lands softly: for anything that arrives, opens, closes or answers a press. */
  --_soft: var(--tl-soft, cubic-bezier(0.23, 1, 0.32, 1));
  /* Starts and ends at rest: for thumbs, markers and rows that glide to a new place. */
  --_move: var(--tl-move, cubic-bezier(0.77, 0, 0.175, 1));
  --_focus: var(--tl-focus, var(--_fg));
  --_shadow: var(--tl-shadow, none);
  --_ring: light-dark(rgba(0, 0, 0, 0.08), rgba(255, 255, 255, 0.1));
  box-sizing: border-box;
  /* No grey box over what a finger lands on. Things answer by moving or changing colour. */
  -webkit-tap-highlight-color: transparent;
}
/* Text defaults sit at zero specificity so an item's own root rule always wins, whatever
   order the style elements end up in (for example when items of different versions mix). */
:where(.tl) {
  color: var(--_fg);
  font-family: var(--tl-font, inherit);
  font-size: var(--tl-font-size, 1rem);
  line-height: 1.4;
  text-align: start;
  font-variant-numeric: tabular-nums;
}
.tl *, .tl *::before, .tl *::after { box-sizing: border-box; }
/* A piece that stands on your page by itself has a surface of its own, so its words are never loose on the
   background. Inside another piece it lies flat. Take it off with data-card={undefined}. */
.tl[data-card] { --_bg: var(--tl-card, var(--_raised)); --_sunken: var(--tl-bg-sunken, light-dark(#eff4f6, #21323c)); }
.tl .tl { --_bg: inherit; --_sunken: inherit; }
.tl[data-card] {
  padding: var(--tl-card-pad, var(--_pad, clamp(16px, 5vw, 24px))); border-radius: var(--tl-card-radius, var(--_round, 24px)); background: var(--_bg);
  box-shadow: var(--tl-card-shadow, 0 0 0 1px var(--_edge, var(--_ring)), 0 1px 2px rgba(10, 20, 28, 0.05), 0 16px 40px -20px rgba(10, 20, 28, 0.24));
}
.tl .tl[data-card] { padding: var(--_in-pad, 0); border-radius: var(--_in-round, 0); background: var(--_in, none); box-shadow: none; }
@media (forced-colors: active) { .tl[data-card] { border: 1px solid CanvasText; } }
:where(.dark, [data-theme="dark"], [data-tl-scheme="dark"]) { color-scheme: dark; }
:where([data-theme="light"], [data-tl-scheme="light"]) { color-scheme: light; }
.tl-sr {
  position: absolute; inline-size: 1px; block-size: 1px; margin: -1px; padding: 0;
  overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0;
}
.tl:focus-visible, .tl [class*="tl-"]:focus-visible {
 outline: none; box-shadow: inset 0 0 0 999px color-mix(in srgb, var(--_focus) 18%, transparent);
}
@media (prefers-reduced-motion: reduce) {
  .tl, .tl [class*="tl-"], .tl [class*="tl-"]::before, .tl [class*="tl-"]::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-property: opacity, color, background-color, border-color, fill, stroke, visibility !important;
    transition-duration: 240ms !important;
  }
}
/* How much moves is one choice, here or on anything round it: data-motion="minimal" only fades,
   "advanced" also brings each piece in once as the page is scrolled. Nothing is what you see. */
:where([data-motion="minimal"]) :is(.tl, .tl [class*="tl-"], .tl [class*="tl-"]::before, .tl [class*="tl-"]::after), .tl[data-motion="minimal"], .tl[data-motion="minimal"] [class*="tl-"] {
  animation-duration: 0.01ms !important;
  animation-iteration-count: 1 !important;
  transition-property: opacity, color, background-color, border-color, fill, stroke, visibility !important;
  transition-duration: 240ms !important;
}
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    [data-motion="advanced"] .tl:not(.tl .tl), .tl[data-motion="advanced"] { animation: tl-arrive linear both; animation-timeline: view(); animation-range: entry 0% entry 85%; }
  }
}
@keyframes tl-arrive { from { opacity: 0; translate: 0 48px; scale: 0.97; } }
`;

function Tokens() {
  return (
    <style href="tl-tokens-1bffb336" precedence="tl">
      {tokensCss}
    </style>
  );
}
// @tl:end tokens

const css = `
.tl-segmented-control { display: inline-flex; padding: 4px; border-radius: 999px; background: color-mix(in srgb, var(--_fg) 7%, var(--_bg)); }
.tl-segmented-control__track { flex: 1; display: grid; grid-template-columns: repeat(var(--_n), minmax(0, 1fr)); position: relative; isolation: isolate; }
/* One pill slides between the choices. Segments are equal width, so moving it is a transform. */
.tl-segmented-control__thumb { position: absolute; z-index: -1; inset-block: 0; inset-inline-start: 0; inline-size: calc(100% / var(--_n)); border-radius: 999px; background: light-dark(#ffffff, #41545f); box-shadow: 0 1px 2px rgba(10, 20, 28, 0.12), 0 4px 12px -4px rgba(10, 20, 28, 0.2); transform: translateX(calc(var(--_i) * 100%)); transition: transform 300ms var(--_soft); }
.tl-segmented-control__thumb:dir(rtl) { transform: translateX(calc(var(--_i) * -100%)); }
.tl-segmented-control__option { appearance: none; margin: 0; border: 0; background: none; cursor: pointer; font: inherit; font-size: 0.9375rem; color: var(--_muted); min-block-size: 32px; padding-block: 0; padding-inline: clamp(8px, 3.6vw, 16px); border-radius: 999px; white-space: nowrap; display: inline-flex; align-items: center; justify-content: center; gap: 6px; transition: color 160ms ease; }
.tl-segmented-control[data-size="md"] .tl-segmented-control__option { min-block-size: 42px; padding-inline: 20px; font-size: 1.0625rem; }
.tl-segmented-control__option:hover { color: var(--_fg); }
.tl-segmented-control__option[aria-checked="true"] { color: var(--_fg); font-weight: 500; }
.tl-segmented-control__option:disabled { cursor: default; opacity: 0.45; }
.tl-segmented-control__option:focus-visible { outline-offset: 2px; }
@media (pointer: coarse) { .tl-segmented-control__option { min-block-size: 44px; } }
@media (forced-colors: active) { .tl-segmented-control__thumb { background: Highlight; forced-color-adjust: none; } .tl-segmented-control__option[aria-checked="true"] { color: HighlightText; forced-color-adjust: none; } }
`;

export type SegmentedOption = {
  /** The value reported when this choice is picked. */
  value: string;
  /** What the choice says. */
  label: ReactNode;
  /** Stops this choice being picked. */
  disabled?: boolean;
};

export type SegmentedControlProps = Omit<ComponentProps<"div">, "children" | "onChange" | "defaultValue"> & {
  /** The choices, two to five of them, in order. */
  options: SegmentedOption[];
  /** Controlled value. */
  value?: string;
  /** Value when uncontrolled. Defaults to the first choice. */
  defaultValue?: string;
  /** Called with the value of the choice the person picks. */
  onValueChange?: (value: string) => void;
  /** `sm` fits a card heading; `md` stands on its own. */
  size?: "sm" | "md";
};

export function SegmentedControl({ options, value, defaultValue, onValueChange, size = "sm", className, style, ...rest }: SegmentedControlProps) {
  const [inner, setInner] = useState(defaultValue ?? options[0]?.value);
  const chosen = value ?? inner;
  const index = Math.max(0, options.findIndex((o) => o.value === chosen));
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const pick = (v: string) => {
    if (value === undefined) setInner(v);
    if (v !== chosen) onValueChange?.(v);
  };
  // A radio group: arrow keys move the choice and the focus together.
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    const rtl = step !== 0 && (e.key === "ArrowLeft" || e.key === "ArrowRight") && getComputedStyle(e.currentTarget).direction === "rtl";
    let i = e.key === "Home" ? -1 : e.key === "End" ? options.length : index;
    const dir = e.key === "Home" ? 1 : e.key === "End" ? -1 : rtl ? -step : step;
    for (let tries = 0; tries < options.length; tries++) {
      i = (i + dir + options.length) % options.length;
      if (!options[i]!.disabled) break;
    }
    const next = options[i];
    if (!next || next.disabled) return;
    pick(next.value);
    buttons.current[i]?.focus();
  };
  return (
    <div role="radiogroup" {...rest} className={["tl tl-segmented-control", className].filter(Boolean).join(" ")} data-size={size} style={{ "--_n": Math.max(options.length, 1), "--_i": index, ...style } as CSSProperties} onKeyDown={onKey}>
      <Tokens />
      <style href="tl-segmented-control-8c6e3512" precedence="tl">
        {css}
      </style>
      <span className="tl-segmented-control__track">
        <span className="tl-segmented-control__thumb" aria-hidden="true" />
        {options.map((o, i) => (
        <button
          key={o.value}
          ref={(el) => {
            buttons.current[i] = el;
          }}
          type="button"
          role="radio"
          aria-checked={o.value === chosen}
          tabIndex={o.value === chosen ? 0 : -1}
          disabled={o.disabled}
          className="tl-segmented-control__option"
          onClick={() => pick(o.value)}
        >
            {o.label}
          </button>
        ))}
      </span>
    </div>
  );
}
