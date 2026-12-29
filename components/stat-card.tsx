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
.tl-stat-card { --_tone: var(--_muted); display: grid; align-content: space-between; gap: 16px; min-inline-size: 0; }
.tl-stat-card[data-tone="good"] { --_tone: var(--_ok); }
.tl-stat-card[data-tone="bad"] { --_tone: var(--_danger); }
.tl-stat-card__top { display: flex; align-items: center; gap: 8px; }
.tl-stat-card__icon { flex: none; display: grid; place-items: center; color: var(--_fg); }
.tl-stat-card__label { flex: 1; min-inline-size: 0; color: var(--_muted); font-size: 1rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.tl-stat-card__row { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 12px; }
.tl-stat-card__figure { display: grid; gap: 10px; min-inline-size: 0; }
.tl-stat-card__value { font-size: var(--tl-figure, 3.25rem); font-weight: 550; line-height: 1; letter-spacing: -0.04em; }
.tl-stat-card__change { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 8px; font-size: 1rem; color: var(--_muted); }
.tl-stat-card__delta { display: inline-flex; align-items: center; gap: 4px; color: var(--_tone); font-size: 1rem; font-weight: 500; white-space: nowrap; transition: color 160ms ease; }
.tl-stat-card__arrow { transition: transform 300ms var(--_move); }
.tl-stat-card__delta[data-dir="down"] .tl-stat-card__arrow { transform: rotate(180deg); }
.tl-stat-card__delta[data-dir="flat"] .tl-stat-card__arrow { transform: rotate(90deg); }
/* The trend: one line, with a mark on the latest value. */
.tl-stat-card__spark { position: relative; flex: 0 1 132px; min-inline-size: 64px; block-size: 56px; margin-block-end: 4px; color: var(--_fg); direction: ltr; }
.tl-stat-card__plot { position: absolute; inset: 0; animation: tl-stat-card-reveal 500ms var(--_soft) both; }
.tl-stat-card__plot svg { position: absolute; inset: 0; inline-size: 100%; block-size: 100%; overflow: visible; }
.tl-stat-card__line { fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; vector-effect: non-scaling-stroke; }
@keyframes tl-stat-card-reveal { from { clip-path: inset(-20% 100% -20% 0); } to { clip-path: inset(-20% -12% -20% 0); } }
.tl-stat-card__now { position: absolute; inset-inline-end: 0; inset-block-start: var(--_y); inline-size: 9px; block-size: 9px; margin: -4.5px; border-radius: 999px; background: var(--_live); animation: tl-stat-card-pop 260ms var(--_soft) 400ms both; }
@keyframes tl-stat-card-pop { from { opacity: 0; transform: scale(0.4); } }
/* Progress toward a target. The fill is a transform, so it never causes layout. */
.tl-stat-card__goal { display: grid; gap: 10px; }
.tl-stat-card__track { block-size: 3px; background: var(--_line); overflow: hidden; }
.tl-stat-card__fill { display: block; block-size: 100%; background: var(--_live); transform: translateX(calc((var(--_p) - 1) * 100%)); transition: transform 300ms var(--_soft); }
.tl-stat-card__fill:dir(rtl) { transform: translateX(calc((1 - var(--_p)) * 100%)); }
.tl-stat-card__fill[data-met] { background: var(--_ok-fill); }
.tl-stat-card__goal-text { display: flex; justify-content: space-between; gap: 8px; color: var(--_muted); font-size: 0.9375rem; }
.tl-stat-card__goal-text strong { color: var(--_fg); font-weight: 550; }
@media (forced-colors: active) { .tl-stat-card__track { border-block-end: 1px solid CanvasText; } .tl-stat-card__fill { background: Highlight; forced-color-adjust: none; } }
`;

export type StatCardLabels = {
  /** Read before a rising change, for example "Up 12.4%". */
  up: string;
  /** Read before a falling change. */
  down: string;
  /** Read when there is no change. */
  flat: string;
  /** Shown beside the goal bar. `{percent}` and `{goal}` are replaced. */
  goal: string;
};

const LABELS: StatCardLabels = { up: "Up", down: "Down", flat: "No change", goal: "{percent} of {goal}" };

export type StatCardProps = Omit<ComponentProps<"div">, "children"> & {
  /** What is being measured, for example "Revenue". */
  label: ReactNode;
  /** The number. When it changes, its digits roll to the new value. */
  value: number;
  /** How to format the value: currency, percent, compact and so on. */
  format?: Intl.NumberFormatOptions;
  /** Change against the comparison period as a fraction: 0.124 is 12.4 percent up. */
  delta?: number;
  /** What the change is measured against, for example "vs last month". */
  deltaLabel?: ReactNode;
  /** Which direction is good news. Use `down` for churn, cost or refunds. */
  goodWhen?: "up" | "down";
  /** Recent values, oldest first, drawn as a small line with a mark on the latest. */
  trend?: number[];
  /** A target for the value. Adds a progress bar that fills as the value approaches it. */
  goal?: number;
  /** Caption at the end of the goal row, for example "9 days left". */
  goalNote?: ReactNode;
  /** A small icon shown before the label. */
  icon?: ReactNode;
  /** BCP 47 locale for number formatting. Fixed by default so server and client render the same text. */
  locale?: string;
  /** Translated words for the direction of change and the goal line. */
  labels?: Partial<StatCardLabels>;
};

export function StatCard({ label, value, format, delta, deltaLabel, goodWhen = "up", trend, goal, goalNote, icon, locale = "en-US", labels, className, ...rest }: StatCardProps) {
  const text = { ...LABELS, ...labels };
  const fmt = new Intl.NumberFormat(locale, format);
  const safe = Number.isFinite(value) ? value : 0;
  const hasDelta = typeof delta === "number" && Number.isFinite(delta);
  const dir = !hasDelta || Math.abs(delta) < 0.0005 ? "flat" : delta > 0 ? "up" : "down";
  const tone = dir === "flat" ? "neutral" : (dir === "up") === (goodWhen === "up") ? "good" : "bad";
  // Always one decimal, so the words after it stay where they are while it changes.
  const pct = new Intl.NumberFormat(locale, { style: "percent", minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const hasGoal = typeof goal === "number" && Number.isFinite(goal) && goal > 0;
  const reach = hasGoal ? Math.max(0, Math.min(1, safe / goal)) : 0;

  const series = (trend ?? []).filter((v) => Number.isFinite(v));
  let line = "";
  let lastY = 50;
  if (series.length > 1) {
    const lo = Math.min(...series);
    const span = Math.max(...series) - lo || 1;
    const points = series.map((v, i): [number, number] => [(i / (series.length - 1)) * 100, 40 - ((v - lo) / span) * 34]);
    line = curvePath(points);
    lastY = (points[points.length - 1]![1] / 44) * 100;
  }

  return (
    <div data-card="" {...rest} className={["tl tl-stat-card", className].filter(Boolean).join(" ")} data-tone={tone}>
      <Tokens />
      <style href="tl-stat-card-8cd84a9b" precedence="tl">
        {css}
      </style>
      <div className="tl-stat-card__top">
        {icon != null && (
          <span className="tl-stat-card__icon" aria-hidden="true">
            {icon}
          </span>
        )}
        <span className="tl-stat-card__label">{label}</span>
      </div>
      <div className="tl-stat-card__row">
        <div className="tl-stat-card__figure">
          <span className="tl-stat-card__value">
            <Ticker value={fmt.format(safe)} />
          </span>
          {hasDelta && (
            <span className="tl-stat-card__change">
              <span className="tl-stat-card__delta" data-dir={dir}>
                <svg className="tl-stat-card__arrow" viewBox="0 0 12 12" width="12" height="12" aria-hidden="true" focusable="false">
                  <path d="M6 9.5v-7M2.75 5.5 6 2.25 9.25 5.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="tl-sr">{text[dir]} </span>
                {dir !== "flat" && pct.format(Math.abs(delta))}
              </span>
              {deltaLabel}
            </span>
          )}
        </div>
        {line && (
          <div className="tl-stat-card__spark" aria-hidden="true">
            <div className="tl-stat-card__plot">
              <svg viewBox="0 0 100 44" preserveAspectRatio="none" focusable="false">
                <path className="tl-stat-card__line" d={line} />
              </svg>
            </div>
            <span className="tl-stat-card__now" style={{ "--_y": `${lastY}%` } as CSSProperties} />
          </div>
        )}
      </div>
      {hasGoal && (
        <div className="tl-stat-card__goal">
          <div className="tl-stat-card__track" aria-hidden="true">
            <span className="tl-stat-card__fill" data-met={reach >= 1 || undefined} style={{ "--_p": reach } as CSSProperties} />
          </div>
          <div className="tl-stat-card__goal-text">
            <span>
              {text.goal.split(/(\{percent\}|\{goal\})/).map((part, i) => (part === "{percent}" ? <strong key={i}>{pct.format(safe / goal)}</strong> : part === "{goal}" ? fmt.format(goal) : part))}
            </span>
            {goalNote != null && <span>{goalNote}</span>}
          </div>
        </div>
      )}
    </div>
  );
}
