// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { ComponentProps, CSSProperties, KeyboardEvent, PointerEvent, ReactNode } from "react";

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

// @tl:shared curve
/** How steep the line is at each point, so that it never overshoots one (monotone cubic interpolation). */
function steepness(points: [number, number][]): number[] {
  const n = points.length;
  const slope: number[] = [];
  for (let i = 0; i < n - 1; i++) slope.push((points[i + 1]![1] - points[i]![1]) / (points[i + 1]![0] - points[i]![0] || 1));
  const tangent: number[] = [slope[0]!];
  for (let i = 1; i < n - 1; i++) tangent.push(slope[i - 1]! * slope[i]! <= 0 ? 0 : (2 * slope[i - 1]! * slope[i]!) / (slope[i - 1]! + slope[i]!));
  tangent.push(slope[n - 2]!);
  return tangent;
}
/** A smooth path through points. */
function curvePath(points: [number, number][]): string {
  const n = points.length;
  if (n === 0) return "";
  if (n === 1) return `M${points[0]![0]},${points[0]![1]}`;
  const tangent = steepness(points);
  let d = `M${points[0]![0]},${points[0]![1]}`;
  for (let i = 0; i < n - 1; i++) {
    const [x0, y0] = points[i]!;
    const [x1, y1] = points[i + 1]!;
    const h = (x1 - x0) / 3;
    d += `C${(x0 + h).toFixed(2)},${(y0 + tangent[i]! * h).toFixed(2)} ${(x1 - h).toFixed(2)},${(y1 - tangent[i + 1]! * h).toFixed(2)} ${x1},${y1.toFixed(2)}`;
  }
  return d;
}
// @tl:end curve

const css = `
.tl-trend-chart { display: grid; gap: 24px; min-inline-size: 0; }
/* Nothing in here depends on how wide a number happens to be: the controls share a row with the title,
   the number has one to itself, and the change keeps room for its longest. So nothing moves while someone reads along the line. */
.tl-trend-chart__head { display: grid; grid-template-columns: minmax(min-content, 1fr) auto; align-items: center; gap: 8px 16px; }
.tl-trend-chart__title { color: var(--_muted); font-size: 1rem; }
/* What is wide in here is laid over both columns and asks for no room of its own, or the buttons beside the title would shift as the number changes. */
.tl-trend-chart__value, .tl-trend-chart__about { grid-column: 1 / -1; inline-size: 0; min-inline-size: 100%; }
.tl-trend-chart__value { font-size: var(--tl-figure, 3.25rem); font-weight: 550; line-height: 1; letter-spacing: -0.04em; white-space: nowrap; }
.tl-trend-chart__about { display: flex; align-items: center; gap: 12px; min-block-size: 1.4em; font-size: 1rem; }
.tl-trend-chart__delta { --_tone: var(--_muted); display: inline-flex; align-items: center; gap: 4px; color: var(--_tone); font-size: 1rem; font-weight: 500; white-space: nowrap; transition: color 160ms ease; }
.tl-trend-chart__delta[data-dir="up"] { --_tone: var(--_ok); }
.tl-trend-chart__delta[data-dir="down"] { --_tone: var(--_danger); }
.tl-trend-chart__delta > span:last-child { display: grid; } .tl-trend-chart__delta > span:last-child > * { grid-area: 1 / 1; } .tl-trend-chart__delta > span:last-child > i { visibility: hidden; font-style: normal; }
.tl-trend-chart__delta svg { transition: transform 300ms var(--_move); }
.tl-trend-chart__delta[data-dir="down"] svg { transform: rotate(180deg); }
.tl-trend-chart__when { min-inline-size: 0; color: var(--_muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.tl-trend-chart__aside { grid-area: 1 / 2; }
/* While a finger is on the line the digits keep up with it. */
.tl-trend-chart[data-riding] { --_roll: 180ms; --_roll-gap: 0ms; }
/* Charts read left to right in every language, so the plot is pinned to that direction. */
/* Clipped with a margin so the marker and its label can sit on the first and last point without
   the carriers that move them ever widening the page. */
.tl-trend-chart__plot { position: relative; block-size: var(--_h, 220px); direction: ltr; touch-action: pan-y; cursor: crosshair; -webkit-user-select: none; user-select: none; -webkit-touch-callout: none; -webkit-tap-highlight-color: transparent; border-radius: 8px; color: var(--_live); overflow: clip; overflow-clip-margin: 14px; }
.tl-trend-chart__plot:focus-visible { outline-offset: 6px; }
.tl-trend-chart__svg { position: absolute; inset: 0; inline-size: 100%; block-size: 100%; overflow: visible; }
.tl-trend-chart__grid { stroke: var(--_line); stroke-width: 1; vector-effect: non-scaling-stroke; }
.tl-trend-chart__line { fill: none; stroke: currentColor; stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; vector-effect: non-scaling-stroke; }
.tl-trend-chart__prev { fill: none; stroke: var(--_line-strong); stroke-width: 1.5; stroke-dasharray: 1 6; stroke-linecap: round; vector-effect: non-scaling-stroke; }
/* Drawn once, left to right, each time the series changes. */
.tl-trend-chart__reveal { animation: tl-trend-chart-reveal 500ms var(--_soft) both; }
@keyframes tl-trend-chart-reveal { from { clip-path: inset(-20% 100% -20% 0); } to { clip-path: inset(-20% -4% -20% 0); } }
/* The marker sits on two carriers the size of the plot and is moved by their transforms, so following a finger
   never causes layout. While it follows, the script places it on every frame and nothing eases behind it. */
.tl-trend-chart__x, .tl-trend-chart__y { position: absolute; inset: 0; pointer-events: none; will-change: transform; transition: transform 300ms var(--_soft); }
.tl-trend-chart__x { transform: translateX(calc(var(--_x) * 1%)); }
.tl-trend-chart__y { transform: translateY(calc(var(--_y) * 1%)); }
.tl-trend-chart__plot[data-ride] :is(.tl-trend-chart__x, .tl-trend-chart__y) { transition-duration: 0s; }
.tl-trend-chart__rule { position: absolute; inset-block: 32px 0; inset-inline-start: 0; inline-size: 1px; margin-inline-start: -0.5px; background: var(--_line-strong); opacity: 0; transition: opacity 160ms ease; }
.tl-trend-chart__plot[data-active] .tl-trend-chart__rule { opacity: 0.55; }
.tl-trend-chart__dot { position: absolute; inset-block-start: 0; inset-inline-start: 0; inline-size: 13px; block-size: 13px; margin: -6.5px; border-radius: 999px; background: currentColor; animation: tl-trend-chart-pop 260ms var(--_soft) 400ms both; }
.tl-trend-chart__dot::after { content: ""; position: absolute; inset: -7px; border-radius: inherit; background: currentColor; opacity: 0; transform: scale(0.5); transition: opacity 160ms ease, transform 240ms var(--_soft); }
.tl-trend-chart__plot[data-active] .tl-trend-chart__dot::after { opacity: 0.18; transform: none; }
@keyframes tl-trend-chart-pop { from { opacity: 0; transform: scale(0.4); } }
/* The label rides above the line, where the plot keeps a row free for it. It never covers a value and never changes sides. */
.tl-trend-chart__tip {
  position: absolute; inset-block-start: 0; inset-inline-start: 0; display: flex; gap: 8px; padding-block: 6px; padding-inline: 12px; border-radius: 99px; white-space: nowrap;
  background: var(--_accent); color: var(--_on-accent); font-size: 0.875rem; line-height: 20px; will-change: transform;
  opacity: 0; transform: translateX(-50%); transition: opacity 160ms ease;
}
.tl-trend-chart__plot[data-active] .tl-trend-chart__tip { opacity: 1; }
.tl-trend-chart__tip strong { font-weight: 550; }
.tl-trend-chart__tip span { opacity: 0.78; }
.tl-trend-chart__axis { display: flex; justify-content: space-between; color: var(--_muted); font-size: 0.875rem; }
.tl-trend-chart__scale { position: absolute; inset-inline-start: 0; color: var(--_muted); font-size: 0.8125rem; line-height: 1; padding-block-end: 4px; transform: translateY(-100%); pointer-events: none; }
.tl-trend-chart__legend { display: flex; flex-wrap: wrap; gap: 16px; color: var(--_muted); font-size: 0.875rem; }
.tl-trend-chart__key { display: inline-flex; align-items: center; gap: 6px; }
.tl-trend-chart__key::before { content: ""; inline-size: 18px; block-size: 0; border-block-start: 3px solid var(--_live); }
.tl-trend-chart__key[data-prev]::before { border-block-start: 2px dotted var(--_line-strong); }
@media (forced-colors: active) { .tl-trend-chart__plot { color: Highlight; } .tl-trend-chart__line { stroke: Highlight; } .tl-trend-chart__tip { border: 1px solid CanvasText; } }
`;

export type TrendPoint = {
  /** Name of the point on the x axis, for example a date. */
  label: string;
  /** The value at that point. */
  value: number;
};

export type TrendChartLabels = {
  /** Legend name for the main line. */
  current: string;
  /** Legend name for the dashed comparison line. */
  previous: string;
  /** Read before a rise against the comparison. */
  up: string;
  /** Read before a fall against the comparison. */
  down: string;
};

const LABELS: TrendChartLabels = { current: "This period", previous: "Previous period", up: "Up", down: "Down" };

export type TrendChartProps = Omit<ComponentProps<"div">, "children" | "title"> & {
  /** Points in order, oldest first. The line is redrawn when the series changes. */
  data: TrendPoint[];
  /** What the chart measures, for example "Revenue". */
  title?: ReactNode;
  /** The headline number shown at rest, for example the period total. Defaults to the latest point. */
  value?: number;
  /** Caption for the headline at rest, for example "Last 30 days". While a point is active its label is shown. */
  period?: ReactNode;
  /** Values for the comparison period, same length as `data`, drawn as a dotted line. Also adds the change and a legend. */
  previous?: number[];
  /** Height of the plot in pixels. */
  height?: number;
  /** How to format values. */
  format?: Intl.NumberFormatOptions;
  /** BCP 47 locale for number formatting. Fixed by default so server and client render the same text. */
  locale?: string;
  /** Controls at the end of the heading row, for example a range switch. */
  aside?: ReactNode;
  /** Called with the index of the active point, or null when none. */
  onActiveChange?: (index: number | null) => void;
  /** Accessible name of the plot. Defaults to the title when it is a string. */
  plotLabel?: string;
  /** Translated legend names and direction words. */
  labels?: Partial<TrendChartLabels>;
};

/** On a server there is nothing to measure. */
const useLayout = typeof window === "undefined" ? useEffect : useLayoutEffect;
const W = 600;
/** The row above the line that is kept free for the label, and the room under it, in pixels. */
const ROOM = { top: 52, foot: 28 };

export function TrendChart({ data, title, value, period, previous, height = 220, format, locale = "en-US", aside, onActiveChange, plotLabel, labels, className, ...rest }: TrendChartProps) {
  const id = useId();
  const text = { ...LABELS, ...labels };
  const name = plotLabel ?? (typeof title === "string" ? title : "Trend");
  const [active, setActive] = useState<number | null>(null);
  const [riding, setRiding] = useState(false);
  const plot = useRef<HTMLDivElement>(null);
  const across = useRef<HTMLDivElement>(null);
  const rise = useRef<HTMLDivElement>(null);
  const tip = useRef<HTMLSpanElement>(null);

  // Everything that only depends on the numbers is made once. Moving along the line then changes a few words and nothing else.
  const key = JSON.stringify([data, previous, height, locale, format, name, text]);
  const made = useMemo(() => {
    const points = data.filter((d) => Number.isFinite(d.value));
    const n = points.length;
    const fmt = new Intl.NumberFormat(locale, format);
    const compact = new Intl.NumberFormat(locale, { ...format, notation: "compact", minimumFractionDigits: 0, maximumFractionDigits: 1 });
    const pct = new Intl.NumberFormat(locale, { style: "percent", minimumFractionDigits: 1, maximumFractionDigits: 1 });
    const before = previous && previous.length === n && previous.every((v) => Number.isFinite(v)) ? previous : null;
    const all = [...points.map((p) => p.value), ...(before ?? [])];
    const low = all.length ? Math.min(...all) : 0;
    const high = all.length ? Math.max(...all) : 1;
    const span = high - low || Math.abs(high) || 1;
    const H = height;
    const top = Math.min(ROOM.top, H * 0.3);
    const tall = H - top - Math.min(ROOM.foot, H * 0.16);
    const x = (i: number) => (n > 1 ? (i / (n - 1)) * W : W / 2);
    const y = (v: number) => top + ((high - v) / span) * tall;
    const valueAt = (h: number) => high - ((h - top) / tall) * span;
    const dots = points.map((p, i): [number, number] => [x(i), y(p.value)]);
    const steep = n > 1 ? steepness(dots) : [];
    /** How far down the line is, in percent of the plot, at any place along it from 0 to 1. The very curve that is drawn. */
    const downAt = (f: number) => {
      if (n < 2) return n ? (dots[0]![1] / H) * 100 : 50;
      const p = Math.max(0, Math.min(1, f)) * (n - 1);
      const i = Math.min(n - 2, Math.floor(p));
      const t = p - i;
      const h = W / (n - 1) / 3;
      const [a, d] = [dots[i]![1], dots[i + 1]![1]];
      const [b, c] = [a + steep[i]! * h, d - steep[i + 1]! * h];
      const u = 1 - t;
      return ((u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d) / H) * 100;
    };
    const line = curvePath(dots);
    const prev = before ? curvePath(before.map((v, i): [number, number] => [x(i), y(v)])) : "";
    // The change against the comparison: a point against the same point last period, or total against total.
    const sum = (list: number[]) => list.reduce((a, b) => a + b, 0);
    const change = (i: number | null) => {
      const base = before ? (i === null ? sum(before) : before[i]!) : 0;
      return base === 0 ? null : ((i === null ? sum(points.map((p) => p.value)) : points[i]!.value) - base) / Math.abs(base);
    };
    const changes = before ? [change(null), ...points.map((_, i) => change(i))].map((c) => (c === null ? "" : pct.format(Math.abs(c)))) : [];
    const widest = changes.reduce((a, b) => (b.length > a.length ? b : a), "");
    const picture = (
      <>
        <svg className="tl-trend-chart__svg" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id={`${id}-fill`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="currentColor" stopOpacity="0.12" />
              <stop offset="0.7" stopColor="currentColor" stopOpacity="0.03" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0.25, 0.5, 0.75].map((f) => (
            <line key={f} className="tl-trend-chart__grid" x1="0" x2={W} y1={H * f} y2={H * f} />
          ))}
          {prev && <path className="tl-trend-chart__prev" d={prev} />}
          {line && (
            <g className="tl-trend-chart__reveal" key={`${n}:${points[0]?.label}`}>
              <path d={`${line}L${x(n - 1)},${H}L${x(0)},${H}Z`} fill={`url(#${id}-fill)`} />
              <path className="tl-trend-chart__line" d={line} />
            </g>
          )}
        </svg>
        {/* A scale label is left out when the line starts right behind it. */}
        {[0.25, 0.75].filter((f) => n === 0 || Math.abs(dots[0]![1] - (H * f - 8)) > 14).map((f) => (
          <span key={f} className="tl-trend-chart__scale" style={{ insetBlockStart: `${f * 100}%` }} aria-hidden="true">
            {compact.format(valueAt(H * f))}
          </span>
        ))}
      </>
    );
    // The same data as a table, for people who cannot see the plot.
    const table = (
      <table className="tl-sr" id={`${id}-data`}>
        <caption>{name}</caption>
        <tbody>
          {points.map((p, i) => (
            <tr key={i}>
              <th scope="row">{p.label}</th>
              <td>{fmt.format(p.value)}</td>
              {before && <td>{fmt.format(before[i]!)}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    );
    return { points, n, fmt, pct, before, H, downAt, change, widest, picture, table };
    // The numbers themselves decide, not the array they came in.
  }, [key, id]);
  const { points, n, fmt, pct, before, H, downAt, change, widest, picture, table } = made;

  const at = active !== null && active < n ? active : null;
  const shown = at !== null ? points[at]!.value : (value ?? points[n - 1]?.value ?? 0);
  const moved = n ? change(at) : null;
  const dir = moved === null || Math.abs(moved) < 0.0005 ? "flat" : moved > 0 ? "up" : "down";
  const home = n > 1 ? 1 : 0.5;

  // Where the marker is along the line, from 0 to 1, and where it is going. It lives outside React: a finger moves it more often
  // than anything needs to be drawn again.
  const ride = useRef({ at: home, from: home, goal: home, began: 0, ms: 0, frame: 0, held: false, wide: 0, now: null as number | null });
  const touch = useRef<{ x: number; wait: number } | null>(null);
  const stay = useRef(0);
  const curve = useRef(downAt);
  curve.current = downAt;
  const place = () => {
    const r = ride.current;
    const box = plot.current;
    if (!box || !across.current || !rise.current) return;
    const w = box.clientWidth;
    const half = r.wide / 2;
    across.current.style.transform = `translate3d(${r.at * 100}%, 0, 0)`;
    rise.current.style.transform = `translate3d(0, ${curve.current(r.at)}%, 0)`;
    // The label stays over the marker until the edge of the plot, and stops there.
    if (tip.current) tip.current.style.transform = `translate3d(${Math.max(half, Math.min(w - half, r.at * w)) - r.at * w - half}px, 0, 0)`;
  };
  const step = (now: number) => {
    const r = ride.current;
    r.frame = 0;
    const t = r.ms ? Math.min(1, Math.max(0, (now - r.began) / r.ms)) : 1;
    r.at = r.from + (r.goal - r.from) * (1 - (1 - t) ** 3);
    place();
    if (t < 1) r.frame = requestAnimationFrame(step);
    else {
      r.ms = 0;
      // Home again: the styles take over, so new numbers can ease in.
      if (!r.held && r.now === null) {
        plot.current?.removeAttribute("data-ride");
        across.current?.style.removeProperty("transform");
        rise.current?.style.removeProperty("transform");
      }
    }
  };
  /** Takes the marker along the line to a place on it. With no time it is simply there, on the next frame. */
  const go = (goal: number, ms = 0) => {
    const r = ride.current;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches || plot.current?.closest("[data-motion]")?.getAttribute("data-motion") === "minimal";
    if (ms) Object.assign(r, { from: r.at, began: performance.now(), ms: calm ? 0 : ms });
    r.goal = goal;
    plot.current?.setAttribute("data-ride", "");
    if (!r.frame) r.frame = requestAnimationFrame(step);
  };
  const pick = (i: number | null) => {
    const next = i === null || !n ? null : Math.max(0, Math.min(n - 1, i));
    if (next === ride.current.now) return;
    ride.current.now = next;
    setActive(next);
    onActiveChange?.(next);
  };
  const along = (i: number) => (n > 1 ? i / (n - 1) : 0.5);
  const follow = (clientX: number) => {
    const box = plot.current?.getBoundingClientRect();
    if (!box?.width || !n) return;
    const f = Math.max(0, Math.min(1, (clientX - box.left) / box.width));
    const r = ride.current;
    // It gets under the finger in a moment, and from then on it is exactly where the finger is.
    const first = !r.held;
    r.held = true;
    clearTimeout(stay.current);
    if (first) setRiding(true);
    go(n > 1 ? f : 0.5, first ? 160 : 0);
    pick(Math.round(f * (n - 1)));
  };
  const leave = () => {
    clearTimeout(touch.current?.wait);
    touch.current = null;
    clearTimeout(stay.current);
    if (ride.current.held) setRiding(false);
    ride.current.held = false;
    if (ride.current.now === null) return;
    pick(null);
    go(home, 420);
  };
  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "touch") return follow(e.clientX);
    const { clientX } = e;
    // Somebody scrolling past also touches it. A finger that rests, or goes sideways, means the line.
    clearTimeout(touch.current?.wait);
    touch.current = { x: clientX, wait: window.setTimeout(() => follow(clientX), 80) };
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch" && !ride.current.held) {
      if (!touch.current || Math.abs(e.clientX - touch.current.x) < 3) return;
      clearTimeout(touch.current.wait);
    }
    follow(e.clientX);
  };
  const onUp = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "touch" || !touch.current) return;
    const tapped = !ride.current.held;
    if (tapped) follow(e.clientX);
    clearTimeout(touch.current.wait);
    touch.current = null;
    // A tap shows its point for a while. After a drag it goes home.
    if (tapped) stay.current = window.setTimeout(leave, 2400);
    else leave();
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const from = at ?? n;
    const to = e.key === "ArrowLeft" ? Math.max(0, from - 1) : e.key === "ArrowRight" ? Math.min(n - 1, from + 1) : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : null;
    if (e.key === "Escape") leave();
    else if (to === null || !n) return;
    else {
      pick(to);
      go(along(to), 220);
    }
    e.preventDefault();
  };
  // Another word in the label is another width. Measured once for each, before it is painted.
  useLayout(() => {
    ride.current.wide = tip.current?.offsetWidth ?? 0;
    if (ride.current.held || ride.current.now !== null || ride.current.frame) place();
  }, [at, made]);
  useEffect(() => () => { cancelAnimationFrame(ride.current.frame); ride.current.frame = 0; clearTimeout(stay.current); clearTimeout(touch.current?.wait); }, []);

  const on = at ?? n - 1;
  return (
    <div data-card="" {...rest} className={["tl tl-trend-chart", className].filter(Boolean).join(" ")} data-riding={riding || undefined}>
      <Tokens />
      <style href="tl-trend-chart-0d5fc978" precedence="tl">
        {css}
      </style>
      <div className="tl-trend-chart__head">
        {title != null && <span className="tl-trend-chart__title">{title}</span>}
        {aside != null && <div className="tl-trend-chart__aside">{aside}</div>}
        <span className="tl-trend-chart__value" aria-live="off">
          <Ticker value={fmt.format(shown)} />
        </span>
        <div className="tl-trend-chart__about">
          {moved !== null && (
            <span className="tl-trend-chart__delta" data-dir={dir}>
              <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true" focusable="false">
                <path d={dir === "flat" ? "M2.5 6h7" : "M6 9.5v-7M2.75 5.5 6 2.25 9.25 5.5"} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {dir !== "flat" && <span className="tl-sr">{text[dir]} </span>}
              <span>
                <i aria-hidden="true">{widest}</i>
                <Ticker value={pct.format(Math.abs(moved))} />
              </span>
            </span>
          )}
          <span className="tl-trend-chart__when">{at !== null ? points[at]!.label : period}</span>
        </div>
      </div>
      {/* Focusable so the keyboard can step through points: arrows move, Escape clears. */}
      <div
        ref={plot}
        className="tl-trend-chart__plot"
        role="group"
        aria-label={name}
        aria-describedby={`${id}-data`}
        tabIndex={0}
        data-active={at !== null || undefined}
        style={{ "--_h": `${H}px`, "--_x": home * 100, "--_y": downAt(home) } as CSSProperties}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={leave}
        onPointerLeave={(e) => { if (e.pointerType !== "touch") leave(); }}
        onBlur={leave}
        onKeyDown={onKey}
      >
        {picture}
        {n > 0 && (
          <div ref={across} className="tl-trend-chart__x" aria-hidden="true">
            <span className="tl-trend-chart__rule" />
            <span ref={tip} className="tl-trend-chart__tip">
              <strong>{fmt.format(points[on]!.value)}</strong>
              <span>{points[on]!.label}</span>
            </span>
            <div ref={rise} className="tl-trend-chart__y">
              <span className="tl-trend-chart__dot" key={`${n}:${points[0]?.label}`} />
            </div>
          </div>
        )}
      </div>
      {n > 1 && (
        <div className="tl-trend-chart__axis" aria-hidden="true">
          <span>{points[0]!.label}</span>
          {n > 4 && <span>{points[Math.floor((n - 1) / 2)]!.label}</span>}
          <span>{points[n - 1]!.label}</span>
        </div>
      )}
      {before && (
        <div className="tl-trend-chart__legend" aria-hidden="true">
          <span className="tl-trend-chart__key">{text.current}</span>
          <span className="tl-trend-chart__key" data-prev="">
            {text.previous}
          </span>
        </div>
      )}
      {table}
    </div>
  );
}
