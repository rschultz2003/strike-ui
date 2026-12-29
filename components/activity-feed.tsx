// SPDX-License-Identifier: MIT
"use client";

import { useRef } from "react";
import type { ComponentProps, ReactNode } from "react";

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
.tl-activity-feed { display: grid; align-content: start; gap: 8px; min-inline-size: 0; }
.tl-activity-feed__head { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.tl-activity-feed__title { margin: 0; font-size: 1.375rem; font-weight: 550; line-height: 1.15; letter-spacing: -0.025em; }
.tl-activity-feed__live { display: inline-flex; align-items: center; gap: 8px; color: var(--_muted); font-size: 1rem; }
.tl-activity-feed__beat { inline-size: 8px; block-size: 8px; border-radius: 999px; background: var(--_live); animation: tl-activity-feed-beat 2.4s ease-in-out infinite alternate; }
@keyframes tl-activity-feed-beat { to { opacity: 0.3; } }
.tl-activity-feed__rows { list-style: none; margin: 0; padding: 0; display: grid; }
/* A new row makes room for itself: its height opens while it fades in. */
.tl-activity-feed__row { display: grid; grid-template-rows: 1fr; transition: grid-template-rows 300ms var(--_soft), opacity 200ms ease 40ms; }
@starting-style { .tl-activity-feed__row[data-animate] { grid-template-rows: 0fr; opacity: 0; } }
.tl-activity-feed__clip { overflow: hidden; min-block-size: 0; }
.tl-activity-feed__inner { display: flex; align-items: center; gap: 16px; padding-block: 16px; border-block-end: 1px solid var(--_line); }
.tl-activity-feed__row:last-child .tl-activity-feed__inner { border-block-end-color: transparent; padding-block-end: 0; }
.tl-activity-feed__avatar { --_tone: var(--_muted); flex: none; display: grid; place-items: center; inline-size: 32px; block-size: 32px; color: var(--_tone); font-size: 1rem; overflow: hidden; }
.tl-activity-feed__avatar[data-tone="good"] { --_tone: var(--_ok); }
.tl-activity-feed__avatar[data-tone="bad"] { --_tone: var(--_danger); }
.tl-activity-feed__avatar[data-tone="live"] { --_tone: var(--_live); }
.tl-activity-feed__avatar[data-tone="warn"] { --_tone: var(--_warn); }
.tl-activity-feed__text { flex: 1; min-inline-size: 0; display: grid; gap: 1px; }
.tl-activity-feed__what { font-size: 1.0625rem; font-weight: 500; line-height: 1.25; overflow-wrap: break-word; }
.tl-activity-feed__detail { color: var(--_muted); font-size: 0.875rem; overflow-wrap: break-word; }
.tl-activity-feed__end { flex: none; display: grid; justify-items: end; gap: 1px; }
.tl-activity-feed__amount { font-size: 1.0625rem; font-weight: 550; }
.tl-activity-feed__amount[data-tone="good"] { color: var(--_ok); }
.tl-activity-feed__amount[data-tone="bad"] { color: var(--_danger); }
.tl-activity-feed__time { color: var(--_muted); font-size: 0.875rem; }
.tl-activity-feed__empty { margin: 0; padding-block: 12px; color: var(--_muted); font-size: 0.9375rem; }
@media (forced-colors: active) { .tl-activity-feed__beat { background: CanvasText; forced-color-adjust: none; } }
`;

export type ActivityItem = {
  /** Stable key. A row animates in when its id has not been seen before. */
  id: string;
  /** What happened, for example "Mia bought the 4 pack". */
  title: ReactNode;
  /** A quieter second line: a place, a plan, an order number. */
  detail?: ReactNode;
  /** A figure at the end, already formatted, for example "+$24". */
  amount?: ReactNode;
  /** When, already formatted, for example "2m ago". */
  time?: ReactNode;
  /** One or two letters, an icon or a picture for the square at the start. */
  avatar?: ReactNode;
  /** Colours the square and the amount: `good` for money in, `bad` for refunds and failures. */
  tone?: "neutral" | "good" | "bad" | "live" | "warn";
};

export type ActivityFeedProps = Omit<ComponentProps<"div">, "children" | "title"> & {
  /** Events, newest first. Trim the list before passing; rows past `max` are not shown. */
  items: ActivityItem[];
  /** Heading above the list. */
  title?: ReactNode;
  /** Text of the badge that says the feed updates by itself, for example "Live". Leave out for a static list. */
  liveLabel?: ReactNode;
  /** Most rows to show. */
  max?: number;
  /** Shown when there are no events. */
  empty?: ReactNode;
  /** Makes screen readers announce new rows. Leave off for busy feeds. */
  announce?: boolean;
};

export function ActivityFeed({ items, title, liveLabel, max = 6, empty = "Nothing yet.", announce = false, className, ...rest }: ActivityFeedProps) {
  const shown = items.slice(0, Math.max(0, max));
  // Rows that were there on first render stay still. Only arrivals animate.
  const first = useRef(null as Set<string> | null);
  if (first.current === null) first.current = new Set(shown.map((i) => i.id));
  return (
    <div data-card="" {...rest} className={["tl tl-activity-feed", className].filter(Boolean).join(" ")}>
      <Tokens />
      <style href="tl-activity-feed-7d1f66a8" precedence="tl">
        {css}
      </style>
      {(title != null || liveLabel != null) && (
        <div className="tl-activity-feed__head">
          <p className="tl-activity-feed__title">{title}</p>
          {liveLabel != null && (
            <span className="tl-activity-feed__live">
              <span className="tl-activity-feed__beat" aria-hidden="true" />
              {liveLabel}
            </span>
          )}
        </div>
      )}
      {shown.length === 0 ? (
        <p className="tl-activity-feed__empty">{empty}</p>
      ) : (
        <ol className="tl-activity-feed__rows" role="list" aria-live={announce ? "polite" : "off"} aria-relevant="additions">
          {shown.map((item) => (
            <li key={item.id} className="tl-activity-feed__row" data-animate={!first.current!.has(item.id) || undefined}>
              <div className="tl-activity-feed__clip">
                <div className="tl-activity-feed__inner">
                  {item.avatar != null && (
                    <span className="tl-activity-feed__avatar" data-tone={item.tone ?? "neutral"} aria-hidden="true">
                      {item.avatar}
                    </span>
                  )}
                  <span className="tl-activity-feed__text">
                    <span className="tl-activity-feed__what">{item.title}</span>
                    {item.detail != null && <span className="tl-activity-feed__detail">{item.detail}</span>}
                  </span>
                  {(item.amount != null || item.time != null) && (
                    <span className="tl-activity-feed__end">
                      {item.amount != null && (
                        <span className="tl-activity-feed__amount" data-tone={item.tone === "good" || item.tone === "bad" ? item.tone : undefined}>
                          {item.amount}
                        </span>
                      )}
                      {item.time != null && <span className="tl-activity-feed__time">{item.time}</span>}
                    </span>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
