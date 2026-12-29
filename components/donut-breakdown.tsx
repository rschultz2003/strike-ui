// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useRef, useState } from "react";
import type { ComponentProps, CSSProperties, ReactNode } from "react";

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

// @tl:shared ticker
// A number that rolls when it changes, one place at a time, the way a counter does. Every place is a
// strip of the ten digits behind a small window with soft edges. The strips slide, the furthest left
// a little later. A number that gets longer or shorter opens or closes its places. With less motion
// asked for, the old number fades into the new one. Screen readers get the plain value.
const tickerCss = `
.tl-ticker { display: inline-flex; white-space: pre; font-variant-numeric: tabular-nums; }
.tl-ticker__row { display: inline-flex; align-items: baseline; }
.tl-ticker__c { display: inline-grid; grid-template-columns: 1fr; margin-block: calc((1lh - 1.4em) / 2); overflow: clip; transition: grid-template-columns 420ms cubic-bezier(0.23, 1, 0.32, 1), opacity 240ms ease; }
.tl-ticker__c > span { display: block; min-inline-size: 0; block-size: 1.4em; line-height: 1.4; }
.tl-ticker__c[data-gone] { grid-template-columns: 0fr; opacity: 0; }
@starting-style { .tl-ticker[data-on] .tl-ticker__c { grid-template-columns: 0fr; opacity: 0; } }
.tl-ticker__d { overflow: clip; -webkit-mask-image: linear-gradient(#0000 4%, #000 20%, #000 80%, #0000 96%); mask-image: linear-gradient(#0000 4%, #000 20%, #000 80%, #0000 96%); }
.tl-ticker__s { display: block; transform: translateY(calc(var(--n) * -10%)); transition: transform var(--_roll, 500ms) cubic-bezier(0.23, 1, 0.32, 1) calc(var(--p) * var(--_roll-gap, 28ms)); }
.tl-ticker__s > i { display: block; block-size: 1.4em; font-style: normal; text-align: center; } .tl-ticker__s > i::before { content: attr(data-n); }
@media (prefers-reduced-motion: reduce) { .tl-ticker__s { transition: none; } .tl-ticker__c { transition-property: opacity; } }
`;
const DIGITS = [..."0123456789"];

function Ticker({ value }: { value: string }) {
  // The sign and the unit stay where they are. Only what is between the first digit and the last one rolls.
  const [, lead = "", middle = "", tail = ""] = /^(\D*)(.*?)(\D*)$/s.exec(value) ?? [];
  const chars = [...middle];
  // The most places it has had. The spare ones stay, closed, so a shorter number closes up instead of jumping.
  const [most, setMost] = useState(chars.length);
  if (chars.length > most) setMost(chars.length);
  const last = useRef<Record<number, string>>({});
  const [on, setOn] = useState(false);
  useEffect(() => setOn(true), []);
  return (
    <span className="tl-ticker" data-on={on || undefined}>
      <style href="tl-ticker-92e2d63a" precedence="tl">
        {tickerCss}
      </style>
      <span className="tl-sr">{value}</span>
      <span aria-hidden="true" className="tl-ticker__row">
        {lead && <span>{lead}</span>}
        {Array.from({ length: Math.max(most, chars.length) }, (_, n) => {
          const place = Math.max(most, chars.length) - n;
          const ch = chars[chars.length - place];
          if (ch !== undefined) last.current[place] = ch;
          const shown = ch ?? last.current[place] ?? "";
          return (
            <span key={place} className="tl-ticker__c" data-gone={ch === undefined ? "" : undefined}>
              {DIGITS.includes(shown)
                ? <span className="tl-ticker__d"><span className="tl-ticker__s" style={{ "--n": shown, "--p": Math.min(6, place - 1) } as CSSProperties}>{DIGITS.map((d) => <i key={d} data-n={d} />)}</span></span>
                : <span>{shown}</span>}
            </span>
          );
        })}
        {tail && <span>{tail}</span>}
      </span>
    </span>
  );
}
// @tl:end ticker

const css = `
.tl-donut-breakdown {
  --_c0: var(--tl-chart-1, var(--_live));
  --_c1: var(--tl-chart-2, light-dark(#f0a43c, #ffc870));
  --_c2: var(--tl-chart-3, light-dark(#0c3a4a, #4f9fb5));
  --_c3: var(--tl-chart-4, light-dark(#8fb7c6, #b5d3de));
  --_c4: var(--tl-chart-5, light-dark(#34b486, #7fdcb6));
  --_c5: var(--tl-chart-6, var(--_line-strong));
  display: grid; grid-template-rows: auto 1fr; gap: 24px; min-inline-size: 0;
}
.tl-donut-breakdown__head { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; }
.tl-donut-breakdown__title { margin: 0; font-size: 1.375rem; font-weight: 550; line-height: 1.15; letter-spacing: -0.025em; }
.tl-donut-breakdown__unit { color: var(--_muted); font-size: 1rem; }
.tl-donut-breakdown__body { display: flex; flex-wrap: wrap; align-items: center; align-content: center; gap: 24px 36px; min-inline-size: 0; }
.tl-donut-breakdown__ring { position: relative; flex: none; inline-size: 188px; block-size: 188px; display: grid; place-items: center; }
.tl-donut-breakdown__svg { position: absolute; inset: 0; inline-size: 100%; block-size: 100%; transform: rotate(-90deg); overflow: visible; }
.tl-donut-breakdown__track { fill: none; stroke: var(--_sunken); stroke-width: 15; }
/* Every arc starts at the top and reaches to the end of its slice; later slices lie under earlier
   ones. So a change in the numbers is only ever a change in how far each arc reaches. */
.tl-donut-breakdown__arc { fill: none; color: var(--_c); stroke: currentColor; stroke-width: 15; stroke-dasharray: 100 100; stroke-dashoffset: var(--_off); pointer-events: stroke; cursor: default; transition: stroke-dashoffset 300ms var(--_soft), color 160ms ease; animation: tl-donut-breakdown-draw 500ms var(--_soft) both; }
@keyframes tl-donut-breakdown-draw { from { stroke-dashoffset: 100; } }
.tl-donut-breakdown__gap { stroke: var(--_bg); stroke-width: 1.5; transform-origin: 50px 50px; transform: rotate(calc(var(--_a) * 3.6deg)); transition: transform 300ms var(--_soft); pointer-events: none; }
/* Arcs overlap, so the others are faded by colour, not opacity: a see-through arc would show the one beneath it. */
.tl-donut-breakdown[data-active] .tl-donut-breakdown__arc:not([data-on]) { color: color-mix(in srgb, var(--_c) 26%, var(--_bg)); }
.tl-donut-breakdown__centre { position: relative; display: grid; justify-items: center; gap: 1px; text-align: center; max-inline-size: 116px; pointer-events: none; }
.tl-donut-breakdown__caption { color: var(--_muted); font-size: 0.875rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-inline-size: 100%; }
.tl-donut-breakdown__total { font-size: 1.75rem; font-weight: 550; letter-spacing: -0.04em; line-height: 1.1; }
.tl-donut-breakdown__share { color: var(--_muted); font-size: 0.875rem; font-weight: 500; min-block-size: 1.45em; }
.tl-donut-breakdown__legend { flex: 1 1 220px; list-style: none; margin: 0; padding: 0; display: grid; min-inline-size: 0; }
.tl-donut-breakdown__row { display: flex; align-items: center; gap: 12px; min-block-size: 48px; border-block-end: 1px solid var(--_line); font-size: 1rem; transition: opacity 200ms ease; }
.tl-donut-breakdown[data-active] .tl-donut-breakdown__row:not([data-on]) { opacity: 0.55; }
.tl-donut-breakdown__dot { flex: none; inline-size: 10px; block-size: 10px; border-radius: 999px; background: var(--_c); }
.tl-donut-breakdown__label { flex: 1; min-inline-size: 0; line-height: 1.25; overflow-wrap: break-word; }
.tl-donut-breakdown__value { flex: none; font-weight: 550; }
.tl-donut-breakdown__pct { flex: none; min-inline-size: 2.75em; text-align: end; color: var(--_muted); font-size: 1rem; }
.tl-donut-breakdown__row:last-child { border-block-end: 0; }
@media (forced-colors: active) { .tl-donut-breakdown__arc, .tl-donut-breakdown__dot { forced-color-adjust: none; } }
`;

export type DonutItem = {
  /** Stable key. Falls back to the position in the list. */
  id?: string;
  /** Name of the slice: a channel, a plan, a country. */
  label: string;
  /** The size of the slice. Negative values count as zero. */
  value: number;
  /** Any CSS colour. Defaults to a built-in series colour by position. */
  color?: string;
};

export type DonutBreakdownProps = Omit<ComponentProps<"div">, "children" | "title"> & {
  /** Slices in the order to draw them, up to about six. Group the rest into "Other" before passing. */
  items: DonutItem[];
  /** Heading above the chart. */
  title?: ReactNode;
  /** Name of the measure, shown at the end of the heading row. */
  unit?: ReactNode;
  /** Caption in the middle of the ring at rest, for example "Total". */
  totalLabel?: string;
  /** How to format the values. */
  format?: Intl.NumberFormatOptions;
  /** BCP 47 locale for number formatting. Fixed by default so server and client render the same text. */
  locale?: string;
  /** Called with the index of the slice under the pointer, or null. */
  onActiveChange?: (index: number | null) => void;
};

export function DonutBreakdown({ items, title, unit, totalLabel = "Total", format, locale = "en-US", onActiveChange, className, ...rest }: DonutBreakdownProps) {
  const [active, setActive] = useState<number | null>(null);
  const fmt = new Intl.NumberFormat(locale, format);
  const compact = new Intl.NumberFormat(locale, { ...format, notation: "compact", maximumFractionDigits: 1 });
  const pct = new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 0 });
  const values = items.map((i) => (Number.isFinite(i.value) ? Math.max(0, i.value) : 0));
  const total = values.reduce((a, b) => a + b, 0);
  const at = active !== null && active < items.length ? active : null;
  let run = 0;
  const ends = values.map((v) => (run += total > 0 ? (v / total) * 100 : 0));
  const colour = (i: number) => items[i]!.color ?? `var(--_c${Math.min(i, 5)})`;
  const set = (i: number | null) => {
    if (i === active) return;
    setActive(i);
    onActiveChange?.(i);
  };
  const shown = at !== null ? values[at]! : total;

  return (
    <div data-card="" {...rest} className={["tl tl-donut-breakdown", className].filter(Boolean).join(" ")} data-active={at !== null || undefined}>
      <Tokens />
      <style href="tl-donut-breakdown-1e100453" precedence="tl">
        {css}
      </style>
      {(title != null || unit != null) && (
        <div className="tl-donut-breakdown__head">
          <p className="tl-donut-breakdown__title">{title}</p>
          {unit != null && <span className="tl-donut-breakdown__unit">{unit}</span>}
        </div>
      )}
      <div className="tl-donut-breakdown__body">
        <div className="tl-donut-breakdown__ring" aria-hidden="true" onPointerLeave={() => set(null)}>
          <svg className="tl-donut-breakdown__svg" viewBox="0 0 100 100" focusable="false">
            <circle className="tl-donut-breakdown__track" cx="50" cy="50" r="42" />
            {/* Drawn last to first, so the first slice ends up on top. */}
            {items
              .map((item, i) => (
                <circle key={item.id ?? i} className="tl-donut-breakdown__arc" cx="50" cy="50" r="42" pathLength="100" data-on={at === i || undefined} style={{ "--_c": colour(i), "--_off": 100 - ends[i]! } as CSSProperties} onPointerEnter={() => set(i)} />
              ))
              .reverse()}
            {total > 0 && items.length > 1 && [0, ...ends.slice(0, -1)].map((a, i) => <line key={i} className="tl-donut-breakdown__gap" x1="83.5" x2="100.5" y1="50" y2="50" style={{ "--_a": a } as CSSProperties} />)}
          </svg>
          <div className="tl-donut-breakdown__centre">
            <span className="tl-donut-breakdown__caption">{at !== null ? items[at]!.label : totalLabel}</span>
            <span className="tl-donut-breakdown__total">
              <Ticker value={compact.format(shown)} />
            </span>
            <span className="tl-donut-breakdown__share">{at !== null && total > 0 ? pct.format(values[at]! / total) : ""}</span>
          </div>
        </div>
        <ul className="tl-donut-breakdown__legend" role="list" onPointerLeave={() => set(null)}>
          {items.map((item, i) => (
            <li key={item.id ?? i} className="tl-donut-breakdown__row" data-on={at === i || undefined} style={{ "--_c": colour(i) } as CSSProperties} onPointerEnter={() => set(i)}>
              <span className="tl-donut-breakdown__dot" aria-hidden="true" />
              <span className="tl-donut-breakdown__label">{item.label}</span>
              <span className="tl-donut-breakdown__value">{fmt.format(values[i]!)}</span>
              <span className="tl-donut-breakdown__pct">{total > 0 ? pct.format(values[i]! / total) : pct.format(0)}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
