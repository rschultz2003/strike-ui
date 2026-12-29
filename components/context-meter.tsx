// SPDX-License-Identifier: MIT
import type { CSSProperties, ComponentProps, ReactNode } from "react";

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
.tl-context-meter { display: grid; gap: 16px; min-inline-size: 0; }
.tl-context-meter__head { display: flex; align-items: baseline; flex-wrap: wrap; gap: 6px 16px; }
.tl-context-meter__label { flex: 1; min-inline-size: 0; font-size: 1.375rem; font-weight: 550; line-height: 1.15; letter-spacing: -0.025em; }
.tl-context-meter__value { color: var(--_muted); font-size: 1rem; font-variant-numeric: tabular-nums; white-space: nowrap; }
.tl-context-meter__value strong { color: var(--_fg); font-weight: 550; transition: color 160ms ease; }
.tl-context-meter[data-level="warn"] .tl-context-meter__value strong { color: var(--_warn); }
.tl-context-meter[data-level="danger"] .tl-context-meter__value strong { color: var(--_danger); }
/* A square-ended gauge. Segments are steps of one colour. */
.tl-context-meter__track { position: relative; block-size: 22px; background: var(--_sunken); overflow: clip; }
.tl-context-meter__seg {
  position: absolute; inset: 0; clip-path: inset(0 calc(100% - max(var(--_to), var(--_from) + 3px)) 0 calc(var(--_from) + 1px));
  background: color-mix(in srgb, var(--_tone, var(--_live)) calc(100% - var(--_i, 0) * 19%), var(--_sunken));
  transition: clip-path 300ms var(--_soft), background-color 160ms ease;
}
.tl-context-meter__seg:dir(rtl) { transform: scaleX(-1); }
.tl-context-meter__seg:first-child { --_from: -1px; }
.tl-context-meter[data-level="warn"] :is(.tl-context-meter__seg, .tl-context-meter__swatch):not([data-tone]) { --_tone: var(--_warn); }
.tl-context-meter[data-level="danger"] :is(.tl-context-meter__seg, .tl-context-meter__swatch):not([data-tone]) { --_tone: var(--_danger); }
.tl-context-meter [data-tone="ok"] { --_tone: var(--_ok-fill); }
.tl-context-meter [data-tone="warn"] { --_tone: var(--_warn); }
.tl-context-meter [data-tone="danger"] { --_tone: var(--_danger); }
.tl-context-meter [data-tone="neutral"] { --_tone: var(--_line-strong); }
.tl-context-meter__mark[data-kind="limit"] { inline-size: 2px; background: var(--_danger); }
/* The warning threshold: a tick that stands proud of the gauge. */
.tl-context-meter__mark {
  position: absolute; inset-block: 0; inline-size: 2px; background: var(--_bg);
}
.tl-context-meter__legend {
  list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; column-gap: 20px; row-gap: 6px;
  color: var(--_muted); font-size: 0.9375rem;
}
.tl-context-meter__item { display: inline-flex; align-items: center; gap: 8px; font-variant-numeric: tabular-nums; }
.tl-context-meter__swatch {
  flex: none; inline-size: 10px; block-size: 10px; border-radius: 999px;
  background: color-mix(in srgb, var(--_tone, var(--_live)) calc(100% - var(--_i, 0) * 19%), var(--_sunken));
}
.tl-context-meter__note { margin: 0; font-size: 1rem; }
.tl-context-meter[data-level="warn"] .tl-context-meter__note { color: var(--_warn); }
.tl-context-meter[data-level="danger"] .tl-context-meter__note { color: var(--_danger); }
@media (forced-colors: active) {
  .tl-context-meter__track { outline: 1px solid CanvasText; }
  .tl-context-meter__seg, .tl-context-meter__swatch { background: Highlight; forced-color-adjust: none; }
  .tl-context-meter__mark { background: CanvasText; }
}
`;

export type ContextSegment = {
  /** What fills this part of the window, for example "Tools". */
  label: string;
  /** Size in the same unit as `used` and `limit`. */
  value: number;
  /** Fixed colour meaning. Leave unset to use the accent ramp. */
  tone?: "ok" | "warn" | "danger" | "neutral";
};

export type ContextMeterLabels = {
  /** `{used}`, `{limit}`, `{unit}` and `{percent}` are replaced. Read by screen readers. */
  valueText: string;
  /** Shown when `limit` is missing or not a positive number. `{used}` and `{unit}` are replaced. */
  noLimit: string;
  of: string;
  nearLimit: string;
  atLimit: string;
};

const LABELS: ContextMeterLabels = {
  valueText: "{percent} used, {used} of {limit} {unit}",
  noLimit: "{used} {unit} used, limit unknown",
  of: "of",
  nearLimit: "Close to the limit. Older messages may be dropped soon.",
  atLimit: "The window is full. Start a new thread or compact this one.",
};

export type ContextMeterProps = Omit<ComponentProps<"div">, "children"> & {
  /** Amount used. Ignored for the bar when `segments` is set; the segment total is used instead. */
  used: number;
  /** Size of the window. When it is missing, zero or not a number, only the amount used is shown. */
  limit: number;
  /** Breakdown of what is using the window, in display order. Up to five untoned segments get distinct shades. */
  segments?: ContextSegment[];
  /** Visible name. Also names the meter for screen readers. */
  label?: ReactNode;
  /** Unit word shown after the numbers. */
  unit?: string;
  /** Fraction of the limit where the warning state starts. */
  warnAt?: number;
  /** Fraction of the limit where the danger state starts. */
  dangerAt?: number;
  /** Show the explanatory note under the bar in warning and danger states. */
  showNote?: boolean;
  /** BCP 47 locale for number formatting. Fixed by default so server and client render the same text. */
  locale?: string;
  /** Translated value sentence and limit notes. */
  labels?: Partial<ContextMeterLabels>;
};

function compact(n: number, locale?: string): string {
  return new Intl.NumberFormat(locale, { notation: "compact", maximumFractionDigits: 1 }).format(n);
}

export function ContextMeter({
  used,
  limit,
  segments,
  label = "Context",
  unit = "tokens",
  warnAt = 0.8,
  dangerAt = 0.95,
  showNote = true,
  locale = "en-US",
  labels,
  className,
  ...rest
}: ContextMeterProps) {
  const text = { ...LABELS, ...labels };
  const safeLimit = Number.isFinite(limit) && limit > 0 ? limit : 0;
  const parts = (segments ?? []).filter((s) => Number.isFinite(s.value) && s.value > 0);
  const total = Math.max(0, parts.length ? parts.reduce((sum, s) => sum + s.value, 0) : Number.isFinite(used) ? used : 0);
  const fraction = safeLimit ? total / safeLimit : 0;
  const level = fraction >= dangerAt ? "danger" : fraction >= warnAt ? "warn" : "ok";
  const percent = new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 0 }).format(fraction);
  const usedText = compact(total, locale);
  const limitText = compact(safeLimit, locale);
  // Function replacers, so a "$" in a unit or label is never read as a replacement pattern.
  const fillIn = (template: string) => template.replace(/\{(percent|used|limit|unit)\}/g, (_m, key: string) => ({ percent, used: usedText, limit: limitText, unit })[key] ?? "");
  const scale = fraction > 1 ? 1 / fraction : 1;
  const bars: ContextSegment[] = parts.length ? parts : total > 0 ? [{ label: "", value: total }] : [];
  let ramp = 0;
  let reach = 0;

  return (
    <div data-card="" {...rest} className={["tl tl-context-meter", className].filter(Boolean).join(" ")} data-level={level}>
      <Tokens />
      <style href="tl-context-meter-94026fe9" precedence="tl">
        {css}
      </style>
      <div className="tl-context-meter__head">
        <span className="tl-context-meter__label">{label}</span>
        {safeLimit ? (
          <span className="tl-context-meter__value" aria-hidden="true">
            <strong>{percent}</strong> {usedText} {text.of} {limitText} {unit}
          </span>
        ) : (
          <span className="tl-context-meter__value">{fillIn(text.noLimit)}</span>
        )}
      </div>
      {safeLimit > 0 && <div
        className="tl-context-meter__track"
        role="meter"
        aria-label={typeof label === "string" ? label : "Context"}
        aria-valuemin={0}
        aria-valuemax={safeLimit}
        aria-valuenow={Math.min(total, safeLimit)}
        aria-valuetext={fillIn(text.valueText)}
      >
        {bars.map((s, i) => {
          const index = s.tone ? 0 : ramp++;
          const from = reach;
          reach += safeLimit ? (s.value / safeLimit) * 100 * scale : 0;
          return <span key={i} className="tl-context-meter__seg" data-tone={s.tone} style={{ "--_from": i ? `${from}%` : undefined, "--_to": `${reach}%`, "--_i": Math.min(index, 4) } as CSSProperties} />;
        })}
        {/* Marks sit on the same scale as the bar, which shrinks when usage passes the limit. */}
        {warnAt > 0 && warnAt < 1 && <span className="tl-context-meter__mark" style={{ insetInlineStart: `${warnAt * 100 * scale}%` }} />}
        {fraction > 1 && <span className="tl-context-meter__mark" data-kind="limit" style={{ insetInlineStart: `${100 * scale}%` }} />}
      </div>}
      {parts.length > 1 && (
        <ul className="tl-context-meter__legend" role="list">
          {(() => {
            let r = 0;
            return parts.map((s, i) => {
              const index = s.tone ? 0 : r++;
              return (
                <li key={i} className="tl-context-meter__item">
                  <span className="tl-context-meter__swatch" data-tone={s.tone} style={{ "--_i": Math.min(index, 4) } as CSSProperties} />
                  {s.label} {compact(s.value, locale)}
                </li>
              );
            });
          })()}
        </ul>
      )}
      {showNote && safeLimit > 0 && level !== "ok" && <p className="tl-context-meter__note">{level === "danger" ? text.atLimit : text.nearLimit}</p>}
    </div>
  );
}
