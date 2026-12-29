// SPDX-License-Identifier: MIT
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

// @tl:shared status
export type RunStatus = "queued" | "running" | "waiting" | "done" | "failed" | "skipped";

// One mark for every state, drawn as a line: a ring while it waits its turn, an arc while it runs,
// a tick when it is done. Only a person being needed is solid, so it is the one the eye finds.
// Nothing moves on first render; only changes animate.
const statusCss = `
.tl-glyph { flex: none; display: block; overflow: visible; color: var(--_line-strong); transition: color 160ms ease; }
.tl-glyph * { transform-box: fill-box; transform-origin: center; }
.tl-glyph__ring { fill: none; stroke: currentColor; stroke-width: 1.5; transition: opacity 200ms ease; }
.tl-glyph__track { fill: none; stroke: currentColor; stroke-width: 1.5; opacity: 0; transition: opacity 200ms ease; }
.tl-glyph__arc { fill: none; stroke: currentColor; stroke-width: 1.75; stroke-linecap: round; opacity: 0; transition: opacity 200ms ease; }
.tl-glyph__disc { fill: currentColor; opacity: 0; transform: scale(0.3); transition: transform 300ms var(--_soft), opacity 200ms ease; }
.tl-glyph__mark {
  fill: none; stroke: currentColor; stroke-width: 1.9; stroke-linecap: round; stroke-linejoin: round;
  stroke-dasharray: 1; stroke-dashoffset: 1; opacity: 0;
  transition: stroke-dashoffset 300ms var(--_soft) 40ms, opacity 1ms linear 160ms;
}
.tl-glyph[data-status="running"] { color: var(--_live); }
.tl-glyph[data-status="running"] .tl-glyph__ring { opacity: 0; }
.tl-glyph[data-status="running"] .tl-glyph__track { opacity: 0.24; }
.tl-glyph[data-status="running"] .tl-glyph__arc { opacity: 1; animation: tl-glyph-spin 1.5s linear infinite; }
.tl-glyph[data-status="done"] { color: var(--_fg); }
.tl-glyph[data-status="waiting"] { color: var(--_warn-fill); }
.tl-glyph[data-status="failed"] { color: var(--_danger); }
.tl-glyph:is([data-status="done"], [data-status="waiting"], [data-status="failed"], [data-status="skipped"]) .tl-glyph__ring { opacity: 0; }
.tl-glyph[data-status="waiting"] .tl-glyph__disc { opacity: 1; transform: scale(0.72); }
.tl-glyph[data-status="done"] .tl-glyph__mark[data-for="done"],
.tl-glyph[data-status="failed"] .tl-glyph__mark[data-for="failed"],
.tl-glyph[data-status="skipped"] .tl-glyph__mark[data-for="skipped"] { stroke-dashoffset: 0; opacity: 1; }
@keyframes tl-glyph-spin { to { transform: rotate(360deg); } }
@media (forced-colors: active) { .tl-glyph, .tl-glyph[data-status] { color: CanvasText; } }
`;

function StatusGlyph({ status }: { status: RunStatus }) {
  return (
    <>
      {/* Outside the svg on purpose: React only hoists and de-duplicates HTML style elements. */}
      <style href="tl-status-3512f8a3" precedence="tl">
        {statusCss}
      </style>
      <svg className="tl-glyph" data-status={status} viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
        <circle className="tl-glyph__ring" cx="8" cy="8" r="6" />
        <circle className="tl-glyph__track" cx="8" cy="8" r="6" />
        <g className="tl-glyph__arc">
          <path d="M8 2a6 6 0 0 1 6 6" />
          <circle cx="8" cy="8" r="6" stroke="none" fill="none" />
        </g>
        <circle className="tl-glyph__disc" cx="8" cy="8" r="7" />
        <path className="tl-glyph__mark" data-for="done" d="M2.8 8.6l3.500 3.500L13.200 4.400" pathLength="1" />
        <path className="tl-glyph__mark" data-for="failed" d="M4 4l8 8M12 4l-8 8" pathLength="1" />
        <path className="tl-glyph__mark" data-for="skipped" d="M3 8h10" pathLength="1" />
      </svg>
    </>
  );
}
// @tl:end status

// @tl:shared statustext
const STATUS_TEXT: Record<RunStatus, string> = {
  queued: "Queued",
  running: "Running",
  waiting: "Needs you",
  done: "Done",
  failed: "Failed",
  skipped: "Skipped",
};
// @tl:end statustext

const css = `
.tl-run-thread { min-inline-size: 0; }
.tl-run-thread__list { list-style: none; margin: 0; padding: 0; display: grid; }
.tl-run-thread__step { position: relative; display: grid; grid-template-columns: 16px minmax(0, 1fr); column-gap: 12px; padding-block-end: 24px; }
.tl-run-thread[data-density="compact"] .tl-run-thread__step { padding-block-end: 10px; column-gap: 10px; }
.tl-run-thread__step:last-child { padding-block-end: 0; }
/* The line between steps: a quiet track, with a darker one drawn over it as each step finishes. */
.tl-run-thread__step::before, .tl-run-thread__step::after {
  content: ""; position: absolute; inset-block: 24px 4px; inset-inline-start: 7.25px; inline-size: 1.5px; border-radius: 2px;
}
.tl-run-thread__step:last-child::before, .tl-run-thread__step:last-child::after { display: none; }
.tl-run-thread__step::before { background: var(--_line); }
.tl-run-thread__step::after {
  background: var(--_fg); transform: scaleY(0); transform-origin: top;
  transition: transform 300ms var(--_soft) 40ms;
}
.tl-run-thread__step[data-status="done"]::after { transform: none; }
.tl-run-thread__mark { grid-column: 1; block-size: 20px; display: grid; place-items: center; }
.tl-run-thread__main { grid-column: 2; min-inline-size: 0; }
.tl-run-thread__head { display: flex; align-items: baseline; gap: 8px; min-block-size: 20px; }
.tl-run-thread__title { flex: 1; min-inline-size: 0; font-size: 1.0625rem; line-height: 1.25; overflow-wrap: anywhere; transition: color 160ms ease; }
.tl-run-thread__step[data-status="queued"] .tl-run-thread__title,
.tl-run-thread__step[data-status="skipped"] .tl-run-thread__title { color: var(--_muted); }
.tl-run-thread__step[data-status="skipped"] .tl-run-thread__title { text-decoration: line-through; }
.tl-run-thread__lead { display: none; }
.tl-run-thread__meta { flex: none; color: var(--_muted); font-size: 0.9375rem; }
.tl-run-thread__body { margin-block-start: 6px; display: grid; gap: 8px; color: var(--_muted); font-size: 1rem; }
@media (forced-colors: active) { .tl-run-thread__step::before, .tl-run-thread__step::after { background: CanvasText; forced-color-adjust: none; } }
`;

export type RunThreadProps = ComponentProps<"div"> & {
  /** Vertical rhythm. `compact` suits side panels. */
  density?: "comfortable" | "compact";
};

/** An ordered list of steps joined by the thread rail. Children must be `RunStep`. */
export function RunThread({ density = "comfortable", className, children, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, ...rest }: RunThreadProps) {
  return (
    <div data-card="" {...rest} className={["tl tl-run-thread", className].filter(Boolean).join(" ")} data-density={density}>
      <Tokens />
      <style href="tl-run-thread-2f789eda" precedence="tl">
        {css}
      </style>
      {/* The list is an inner element so the root carries no margin reset and accepts host spacing classes. */}
      <ol className="tl-run-thread__list" role="list" aria-label={ariaLabel} aria-labelledby={ariaLabelledBy}>
        {children}
      </ol>
    </div>
  );
}

export type RunStepProps = Omit<ComponentProps<"li">, "title"> & {
  /** State of this step. Drives the glyph and the rail segment below it. */
  status: RunStatus;
  /** One line that says what the step does. */
  title: ReactNode;
  /** Short trailing detail such as a duration or token count. */
  meta?: ReactNode;
  /** Translated status names, read by screen readers before the title. */
  labels?: Partial<Record<RunStatus, string>>;
  /** Step detail: text, a ToolCall, a Reasoning block, an ApprovalPrompt. */
  children?: ReactNode;
};

export function RunStep({ status, title, meta, labels, className, children, ...rest }: RunStepProps) {
  return (
    <li
      aria-current={status === "running" ? "step" : undefined}
      {...rest}
      className={["tl-run-thread__step", className].filter(Boolean).join(" ")}
      data-status={status}
    >
      <span className="tl-run-thread__mark">
        <StatusGlyph status={status} />
      </span>
      <div className="tl-run-thread__main">
        <div className="tl-run-thread__head">
          <span className="tl-run-thread__title">
            <span className="tl-sr">{labels?.[status] ?? STATUS_TEXT[status]}: </span>
            {title}
          </span>
          {meta != null && (
            <>
              <span className="tl-run-thread__lead" aria-hidden="true" />
              <span className="tl-run-thread__meta">{meta}</span>
            </>
          )}
        </div>
        {children != null && children !== false && <div className="tl-run-thread__body">{children}</div>}
      </div>
    </li>
  );
}
