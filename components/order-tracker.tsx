// SPDX-License-Identifier: MIT
"use client";

import { useId, useState } from "react";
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

const css = `
.tl-order-tracker { display: grid; align-content: start; gap: 24px; min-inline-size: 0; }
.tl-order-tracker__head { display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: space-between; gap: 12px 24px; }
.tl-order-tracker__titles { flex: 1 1 9rem; display: grid; gap: 6px; min-inline-size: 0; }
.tl-order-tracker__title { margin: 0; font-size: 2rem; font-weight: 550; letter-spacing: -0.04em; line-height: 1.02; text-wrap: balance; }
.tl-order-tracker__meta { color: var(--_muted); font-size: 1rem; }
.tl-order-tracker__eta { flex: none; display: grid; justify-items: end; gap: 6px; font-size: 1rem; color: var(--_muted); }
.tl-order-tracker__eta strong { color: var(--_fg); font-weight: 550; font-size: 1.0625rem; }
.tl-order-tracker[data-tone="delayed"] .tl-order-tracker__eta strong { color: var(--_warn); }
.tl-order-tracker[data-tone="delayed"] { --_go: var(--_warn-fill); }
.tl-order-tracker__steps { list-style: none; margin: 0; padding: 8px 0 0; display: grid; grid-template-columns: repeat(var(--_n), minmax(0, 1fr)); position: relative; overflow: clip; overflow-clip-margin: 14px; }
/* The line runs from the first stop to the last. Its filled part is a transform. */
.tl-order-tracker__line { position: absolute; inset-block-start: 13px; inset-inline: 0 calc(100% / var(--_n) - 12px); block-size: 2px; background: var(--_line); overflow: hidden; }
.tl-order-tracker__fill { display: block; block-size: 100%; background: var(--_fg); transform: translateX(calc((var(--_p, 0) - 1) * 100%)); transition: transform 1800ms var(--_soft); }
.tl-order-tracker__fill:dir(rtl) { transform: translateX(calc((1 - var(--_p, 0)) * 100%)); }
/* Where the parcel is. The mark sits on a full-width carrier, so moving it is a transform. */
.tl-order-tracker__ride { position: absolute; inset-block-start: 13px; inset-inline: 0 calc(100% / var(--_n) - 12px); block-size: 0; pointer-events: none; transform: translateX(calc(var(--_p, 0) * 100%)); transition: transform 1800ms var(--_soft); z-index: 1; }
.tl-order-tracker__ride:dir(rtl) { transform: translateX(calc(var(--_p, 0) * -100%)); }
.tl-order-tracker__parcel { position: absolute; inset-inline-start: -2px; inset-block-start: -7px; inline-size: 16px; block-size: 16px; border-radius: 999px; background: var(--_go, var(--_live)); box-shadow: 0 0 0 3px var(--_bg), 0 0 0 8px color-mix(in srgb, var(--_go, var(--_live)) 22%, transparent); }
.tl-order-tracker__step { position: relative; display: grid; align-content: start; gap: 16px; min-inline-size: 0; }
.tl-order-tracker__dot { inline-size: 12px; block-size: 12px; border-radius: 999px; background: var(--_bg); box-shadow: inset 0 0 0 2px var(--_line-strong), 0 0 0 3px var(--_bg); transition: background-color 160ms ease 40ms, box-shadow 160ms ease 40ms; }
.tl-order-tracker__step[data-state="done"] .tl-order-tracker__dot { background: var(--_fg); box-shadow: inset 0 0 0 2px var(--_fg), 0 0 0 3px var(--_bg); }
.tl-order-tracker__label { font-size: 1rem; color: var(--_muted); line-height: 1.25; transition: color 160ms ease; overflow-wrap: anywhere; padding-inline-end: 6px; }
.tl-order-tracker__step:not([data-state="next"]) .tl-order-tracker__label { color: var(--_fg); }
.tl-order-tracker__time { display: block; margin-block-start: 4px; color: var(--_muted); font-size: 0.9375rem; }
/* The latest scan, and the history behind it. */
.tl-order-tracker__foot { display: grid; border-block-start: 1px solid var(--_line); }
.tl-order-tracker__latest { appearance: none; margin: 0; border: 0; background: none; color: inherit; font: inherit; text-align: start; display: flex; align-items: center; gap: 10px; min-block-size: 56px; padding: 8px 0; }
button.tl-order-tracker__latest { cursor: pointer; }
.tl-order-tracker__blip { flex: none; inline-size: 8px; block-size: 8px; border-radius: 999px; background: var(--_go, var(--_live)); }
.tl-order-tracker__event { flex: 1; min-inline-size: 0; font-size: 1rem; }
.tl-order-tracker__event span { color: var(--_muted); margin-inline-start: 10px; }
.tl-order-tracker__chev { flex: none; color: var(--_muted); transition: transform 300ms var(--_move); }
.tl-order-tracker__latest[aria-expanded="true"] .tl-order-tracker__chev { transform: rotate(180deg); }
.tl-order-tracker__more { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 300ms var(--_soft); }
.tl-order-tracker__more[data-open] { grid-template-rows: 1fr; }
.tl-order-tracker__clip { overflow: hidden; min-block-size: 0; }
.tl-order-tracker__history { list-style: none; margin: 0; padding: 0 0 12px; display: grid; gap: 12px; }
.tl-order-tracker__past { position: relative; display: flex; gap: 10px; align-items: baseline; font-size: 0.9375rem; color: var(--_muted); opacity: 0; transition: opacity 200ms ease; transition-delay: calc(var(--_i) * 80ms); }
.tl-order-tracker__more[data-open] .tl-order-tracker__past { opacity: 1; }
.tl-order-tracker__past::before { content: ""; flex: none; inline-size: 8px; }
.tl-order-tracker__past time, .tl-order-tracker__past em { margin-inline-start: auto; font-style: normal; font-size: 0.875rem; white-space: nowrap; }
@media (max-width: 420px) { .tl-order-tracker__label { font-size: 0.875rem; } .tl-order-tracker__time { font-size: 0.8125rem; } .tl-order-tracker__title { font-size: 1.625rem; } }
@media (forced-colors: active) { .tl-order-tracker__dot { outline: 1px solid CanvasText; } .tl-order-tracker__fill, .tl-order-tracker__parcel { background: Highlight; forced-color-adjust: none; } }
`;

export type OrderStep = {
  /** Name of the stage, for example "Shipped". */
  label: string;
  /** When it happened or is expected, already formatted. */
  time?: ReactNode;
};

export type OrderEvent = {
  /** What happened, for example "Left the Sydney depot". */
  label: ReactNode;
  /** When, already formatted. */
  time?: ReactNode;
};

export type OrderTrackerLabels = {
  /** Read before a finished stage. */
  done: string;
  /** Read before the stage in progress. */
  current: string;
  /** Read before a stage that has not started. */
  next: string;
  /** Name of the list of earlier events. */
  history: string;
};

const LABELS: OrderTrackerLabels = { done: "Done", current: "In progress", next: "Not started", history: "Earlier updates" };

export type OrderTrackerProps = Omit<ComponentProps<"div">, "children" | "title"> & {
  /** Stages in order, two to six of them. */
  steps: OrderStep[];
  /** Index of the stage in progress. Stages before it are done. Pass `steps.length` when everything is done. */
  current: number;
  /** How far the order is between the current stage and the next, from 0 to 1. The mark on the line follows it. */
  progress?: number;
  /** Heading, for example "Arriving Thursday". */
  title?: ReactNode;
  /** Line under the heading: order number, carrier, item count. */
  meta?: ReactNode;
  /** Shown at the end of the heading row, for example the delivery estimate. */
  eta?: ReactNode;
  /** Small caption above the estimate, for example "Estimated delivery". */
  etaLabel?: ReactNode;
  /** `delayed` turns the estimate and the mark to the warning colour. */
  tone?: "on-track" | "delayed";
  /** Tracking updates, newest first. The newest is always shown; the rest open on request. */
  events?: OrderEvent[];
  /** Whether the earlier updates start open. */
  defaultOpen?: boolean;
  /** Translated words for the state of each stage, read by screen readers. */
  labels?: Partial<OrderTrackerLabels>;
};

export function OrderTracker({ steps, current, progress = 0, title, meta, eta, etaLabel, tone = "on-track", events, defaultOpen = false, labels, className, ...rest }: OrderTrackerProps) {
  const text = { ...LABELS, ...labels };
  const id = useId();
  const [open, setOpen] = useState(defaultOpen);
  const n = Math.max(steps.length, 1);
  const at = Math.max(0, Math.min(Number.isFinite(current) ? Math.floor(current) : 0, steps.length));
  const moving = at < steps.length;
  const part = moving && at < n - 1 ? Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0)) : 0;
  const travelled = n > 1 ? Math.min(at + part, n - 1) / (n - 1) : at > 0 ? 1 : 0;
  const [latest, ...earlier] = events ?? [];
  return (
    <div data-card="" {...rest} className={["tl tl-order-tracker", className].filter(Boolean).join(" ")} data-tone={tone}>
      <Tokens />
      <style href="tl-order-tracker-8116d9c6" precedence="tl">
        {css}
      </style>
      {(title != null || meta != null || eta != null) && (
        <div className="tl-order-tracker__head">
          <div className="tl-order-tracker__titles">
            {title != null && <p className="tl-order-tracker__title">{title}</p>}
            {meta != null && <span className="tl-order-tracker__meta">{meta}</span>}
          </div>
          {eta != null && (
            <div className="tl-order-tracker__eta">
              {etaLabel != null && <span>{etaLabel}</span>}
              <strong>{eta}</strong>
            </div>
          )}
        </div>
      )}
      <ol className="tl-order-tracker__steps" role="list" style={{ "--_n": n, "--_p": travelled } as CSSProperties}>
        <li className="tl-order-tracker__line" aria-hidden="true" role="presentation">
          <span className="tl-order-tracker__fill" />
        </li>
        {moving && (
          <li className="tl-order-tracker__ride" aria-hidden="true" role="presentation">
            <span className="tl-order-tracker__parcel" />
          </li>
        )}
        {steps.map((step, i) => {
          const state = i < at ? "done" : i === at ? "current" : "next";
          return (
            <li key={i} className="tl-order-tracker__step" data-state={state} aria-current={state === "current" ? "step" : undefined}>
              <span className="tl-order-tracker__dot" aria-hidden="true" />
              <span className="tl-order-tracker__label">
                <span className="tl-sr">{text[state]}: </span>
                {step.label}
                {step.time != null && <span className="tl-order-tracker__time">{step.time}</span>}
              </span>
            </li>
          );
        })}
      </ol>
      {latest && (
        <div className="tl-order-tracker__foot">
          {earlier.length > 0 ? (
            <button type="button" className="tl-order-tracker__latest" aria-expanded={open} aria-controls={`${id}-more`} onClick={() => setOpen(!open)}>
              <span className="tl-order-tracker__blip" aria-hidden="true" />
              <span className="tl-order-tracker__event">
                {latest.label}
                {latest.time != null && <span>{latest.time}</span>}
              </span>
              <svg className="tl-order-tracker__chev" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
                <path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          ) : (
            <div className="tl-order-tracker__latest">
              <span className="tl-order-tracker__blip" aria-hidden="true" />
              <span className="tl-order-tracker__event">
                {latest.label}
                {latest.time != null && <span>{latest.time}</span>}
              </span>
            </div>
          )}
          {earlier.length > 0 && (
            <div className="tl-order-tracker__more" id={`${id}-more`} data-open={open || undefined} inert={!open}>
              <div className="tl-order-tracker__clip">
                <ul className="tl-order-tracker__history" role="list" aria-label={text.history}>
                  {earlier.map((event, i) => (
                    <li key={i} className="tl-order-tracker__past" style={{ "--_i": Math.min(i, 8) } as CSSProperties}>
                      <span>{event.label}</span>
                      {event.time != null && <em>{event.time}</em>}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
