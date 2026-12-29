// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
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
.tl-bar-list { display: grid; grid-template-columns: minmax(0, 1fr); align-content: start; gap: 10px; min-inline-size: 0; }
.tl-bar-list__head { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; }
.tl-bar-list__title { margin: 0; font-size: 1.375rem; font-weight: 550; line-height: 1.15; letter-spacing: -0.025em; }
.tl-bar-list__unit { color: var(--_muted); font-size: 1rem; }
.tl-bar-list__rows { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: minmax(0, 1fr); }
/* When the order changes, each row slides from where it was to where it now belongs. */
.tl-bar-list__item { transition: transform 300ms var(--_soft); }
.tl-bar-list__row { position: relative; display: flex; align-items: center; gap: clamp(8px, 3vw, 16px); min-block-size: 58px; color: inherit; text-decoration: none; isolation: isolate; }
/* The line under a row is as long as its share. It scales from the start edge, so growing is a transform, not a layout change. */
.tl-bar-list__row::after { content: ""; position: absolute; inset: auto 0 0; block-size: 1px; background: var(--_line); }
.tl-bar-list__bar {
  position: absolute; inset: auto 0 0; z-index: 1; block-size: 4px; background: var(--_tint, var(--_fg));
  transform: scaleX(var(--_w, 0)); transform-origin: left center;
  transition: transform 300ms var(--_soft);
  animation: tl-bar-list-grow 500ms var(--_soft) both; animation-delay: calc(var(--_i) * 110ms);
}
.tl-bar-list__item:first-child .tl-bar-list__bar { background: var(--_tint, var(--_live)); }
.tl-bar-list__bar:dir(rtl) { transform-origin: right center; }
@keyframes tl-bar-list-grow { from { transform: scaleX(0); } }
a.tl-bar-list__row:focus-visible { outline-offset: 1px; }
.tl-bar-list__rank { flex: none; inline-size: 1em; color: var(--_muted); font-size: 1rem; }
.tl-bar-list__media { flex: none; display: grid; place-items: center; inline-size: 32px; block-size: 32px; overflow: hidden; }
.tl-bar-list__label { flex: 1; min-inline-size: 0; padding-block: 8px; font-size: 1.0625rem; line-height: 1.25; overflow-wrap: break-word; }
.tl-bar-list__value { flex: none; font-size: 1.0625rem; font-weight: 550; }
.tl-bar-list__hint { flex: none; color: var(--_muted); font-size: 1rem; min-inline-size: 2.75em; text-align: end; }
@media (hover: hover) and (pointer: fine) { a.tl-bar-list__row .tl-bar-list__label { transition: opacity var(--_dur) ease; } a.tl-bar-list__row:hover .tl-bar-list__label { opacity: 0.6; } }
@media (forced-colors: active) { .tl-bar-list__bar { background: Highlight; forced-color-adjust: none; } }
`;

export type BarListItem = {
  /** Stable key. Needed for rows to slide when the order changes; falls back to a text label, then the position. */
  id?: string;
  /** Name of the row: a product, a channel, a page. */
  label: ReactNode;
  /** The number the bar is drawn from. */
  value: number;
  /** A second, quieter figure at the end. Overrides the share when `share` is on. */
  hint?: ReactNode;
  /** A small picture or icon before the label, shown at 32px. */
  media?: ReactNode;
  /** Any CSS colour for this row's bar. Defaults to the text colour, and to the live colour for the first row. */
  color?: string;
  /** Makes the row a link. Only http, https and relative addresses are used. */
  href?: string;
};

export type BarListProps = Omit<ComponentProps<"div">, "children" | "title"> & {
  /** Rows in the order to show them. Sort before passing; rows slide to their new place when the order changes. */
  items: BarListItem[];
  /** Heading above the list. */
  title?: ReactNode;
  /** Name of the measure, shown at the end of the heading row. */
  unit?: ReactNode;
  /** Value that fills the whole row. Defaults to the largest value. */
  max?: number;
  /** Shows the position of each row as a number. */
  ranked?: boolean;
  /** Shows each row's share of the total as a percentage. */
  share?: boolean;
  /** How to format the values. */
  format?: Intl.NumberFormatOptions;
  /** BCP 47 locale for number formatting. Fixed by default so server and client render the same text. */
  locale?: string;
};

function safeHref(url: string | undefined): string | undefined {
  if (!url) return undefined;
  if (url.startsWith("/") || url.startsWith("#")) return url;
  try {
    const u = new URL(url);
    return u.protocol === "http:" || u.protocol === "https:" ? u.href : undefined;
  } catch {
    return undefined;
  }
}

export function BarList({ items, title, unit, max, ranked, share, format, locale = "en-US", className, ...rest }: BarListProps) {
  const fmt = new Intl.NumberFormat(locale, format);
  const pct = new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 0 });
  const num = (v: number) => (Number.isFinite(v) ? v : 0);
  const top = Math.max(max ?? 0, ...items.map((i) => num(i.value)), 0) || 1;
  const total = items.reduce((a, i) => a + Math.max(0, num(i.value)), 0) || 1;
  const keyOf = (item: BarListItem, i: number) => item.id ?? (typeof item.label === "string" ? item.label : String(i));

  // First, last, invert, play: measure where each row is now, put it back where it was, let go.
  const rows = useRef(new Map<string, HTMLLIElement>());
  const tops = useRef(new Map<string, number>());
  useLayoutEffect(() => {
    const next = new Map<string, number>();
    rows.current.forEach((el, key) => next.set(key, el.offsetTop));
    next.forEach((now, key) => {
      const before = tops.current.get(key);
      const el = rows.current.get(key);
      if (!el || before === undefined || before === now) return;
      el.style.transition = "none";
      el.style.transform = `translateY(${before - now}px)`;
      void el.offsetHeight;
      el.style.transition = "";
      el.style.transform = "";
    });
    tops.current = next;
  });

  return (
    <div data-card="" {...rest} className={["tl tl-bar-list", className].filter(Boolean).join(" ")}>
      <Tokens />
      <style href="tl-bar-list-b5e79e52" precedence="tl">
        {css}
      </style>
      {(title != null || unit != null) && (
        <div className="tl-bar-list__head">
          <p className="tl-bar-list__title">{title}</p>
          {unit != null && <span className="tl-bar-list__unit">{unit}</span>}
        </div>
      )}
      <ol className="tl-bar-list__rows" role="list">
        {items.map((item, i) => {
          const key = keyOf(item, i);
          const href = safeHref(item.href);
          const width = Math.max(0, Math.min(1, num(item.value) / top));
          const hint = item.hint ?? (share ? pct.format(Math.max(0, num(item.value)) / total) : null);
          const inner = (
            <>
              <span className="tl-bar-list__bar" aria-hidden="true" style={{ "--_w": width, "--_i": Math.min(i, 10), ...(item.color ? { "--_tint": item.color } : null) } as CSSProperties} />
              {ranked && (
                <span className="tl-bar-list__rank" aria-hidden="true">
                  {i + 1}
                </span>
              )}
              {item.media != null && (
                <span className="tl-bar-list__media" aria-hidden="true">
                  {item.media}
                </span>
              )}
              <span className="tl-bar-list__label">{item.label}</span>
              <span className="tl-bar-list__value">
                <Ticker value={fmt.format(num(item.value))} />
              </span>
              {hint != null && <span className="tl-bar-list__hint">{hint}</span>}
            </>
          );
          return (
            <li
              key={key}
              className="tl-bar-list__item"
              ref={(el) => {
                if (el) rows.current.set(key, el);
                else rows.current.delete(key);
              }}
            >
              {href ? (
                <a className="tl-bar-list__row" href={href}>
                  {inner}
                </a>
              ) : (
                <div className="tl-bar-list__row">{inner}</div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
