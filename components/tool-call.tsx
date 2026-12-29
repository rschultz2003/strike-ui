// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useId, useState } from "react";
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

// @tl:shared presence
/**
 * Keeps content mounted while it animates out. Returns [mounted, leaving]: render while
 * `mounted`, and mark the element as leaving so CSS can play the exit. With less motion asked
 * for, the exit is a fade.
 */
function usePresence(open: boolean, exitMs: number): [boolean, boolean] {
  const [mounted, setMounted] = useState(open);
  if (open && !mounted) setMounted(true);
  useEffect(() => {
    if (open || !mounted) return;
    const timer = setTimeout(() => setMounted(false), Math.max(exitMs, 240));
    return () => clearTimeout(timer);
  }, [open, mounted, exitMs]);
  return [open || mounted, !open && mounted];
}
// @tl:end presence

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
.tl-tool-call { --_pad: 0 16px; --_round: 16px; --_in: var(--_sunken); --_in-pad: 0 12px; --_in-round: 14px; min-inline-size: 0; color: var(--_fg); container: tl-tool-call / inline-size; transition: opacity 200ms ease; }
/* A call that is running when it first appears has just started, so it arrives. Calls that
   are already finished are history and are simply there. */
@starting-style { .tl-tool-call[data-status="running"] { opacity: 0; } }
.tl-tool-call__head {
  appearance: none; margin: 0; border: 0; background: none; color: inherit; font: inherit; text-align: start;
  display: flex; align-items: center; gap: 12px; inline-size: 100%;
  min-block-size: 56px; padding: 8px 0;
}
button.tl-tool-call__head { cursor: pointer; }
button.tl-tool-call__head:hover { color: color-mix(in srgb, var(--_fg) 66%, var(--_bg)); }
button.tl-tool-call__head:focus-visible { outline-offset: 2px; }
.tl-tool-call__name { flex: none; max-inline-size: 60%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-family: var(--_mono); font-size: 0.9375rem; letter-spacing: -0.02em; }
.tl-tool-call__summary { flex: 1; min-inline-size: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--_muted); font-size: 1rem; }
.tl-tool-call__time { flex: none; margin-inline-start: auto; color: var(--_muted); font-size: 0.9375rem; }
/* In a narrow place the summary gets a line of its own under the name, instead of three letters and dots. */
@container tl-tool-call (max-width: 380px) {
  .tl-tool-call__head { flex-wrap: wrap; row-gap: 1px; }
  .tl-tool-call__name { flex: 1 1 0; max-inline-size: none; white-space: normal; overflow-wrap: anywhere; }
  .tl-tool-call__summary { order: 1; flex-basis: 100%; padding-inline-start: 28px; white-space: normal; }
}
.tl-tool-call__chevron { flex: none; color: var(--_muted); transition: transform 300ms var(--_soft); }
.tl-tool-call__head[aria-expanded="true"] .tl-tool-call__chevron { transform: rotate(180deg); }
/* Opens and closes by animating its real size: the grid row goes from 0fr to 1fr. Closing
   is quicker than opening. Only opens the person triggers are animated. */
.tl-tool-call__body { display: grid; grid-template-rows: 1fr; transition: grid-template-rows 300ms var(--_soft), opacity 200ms ease; }
@starting-style { .tl-tool-call__body[data-animate] { grid-template-rows: 0fr; opacity: 0; } }
.tl-tool-call__body[data-leaving] { grid-template-rows: 0fr; opacity: 0; transition-duration: 200ms, 120ms; }
/* The clipping element carries no padding of its own, or the collapsed row would still show it. */
.tl-tool-call__inner { min-block-size: 0; overflow: hidden; }
.tl-tool-call__content { padding: 2px 0 20px 28px; display: grid; gap: 16px; }
.tl-tool-call__section { display: grid; gap: 6px; min-inline-size: 0; }
.tl-tool-call__label { color: var(--_muted); font-size: 0.875rem; font-weight: 500; }
.tl-tool-call__code { margin: 0; padding: 12px 16px; border-radius: 14px; background: color-mix(in srgb, var(--_fg) 5%, transparent); max-block-size: 260px; overflow: hidden auto; font-family: var(--_mono); font-size: 0.875rem; line-height: 1.6; white-space: pre-wrap; overflow-wrap: anywhere; tab-size: 2; }
.tl-tool-call__section[data-kind="error"] .tl-tool-call__label { color: var(--_danger); }
.tl-tool-call__section[data-kind="error"] .tl-tool-call__code { border-color: var(--_danger); color: var(--_danger); }
.tl-tool-call__rich { min-inline-size: 0; }
@media (forced-colors: active) { .tl-tool-call__code { border-color: CanvasText; } }
`;

export type ToolCallLabels = {
  arguments: string;
  result: string;
  error: string;
};

const LABELS: ToolCallLabels = { arguments: "Arguments", result: "Result", error: "Error" };

export type ToolCallProps = Omit<ComponentProps<"div">, "children" | "results"> & {
  /** Tool or function name exactly as the model called it. */
  name: string;
  /** State of the call. Defaults to `done`. */
  status?: RunStatus;
  /** One plain line that says what the call is doing, for example "Searched 14 files". */
  summary?: ReactNode;
  /** Arguments the model sent. Objects are pretty printed as JSON; strings are shown as is. */
  args?: unknown;
  /** What the tool returned. Objects and strings are shown as code; a React node is rendered as is. */
  result?: unknown;
  /** Failure message. Shown in an error section; the card opens by default when set. */
  error?: string;
  /** Elapsed time. A number is treated as milliseconds and formatted; a node is rendered as is. */
  duration?: number | ReactNode;
  /** Controlled open state. */
  open?: boolean;
  /** Initial open state when uncontrolled. Defaults to true for failed calls. */
  defaultOpen?: boolean;
  /** Called when the person opens or closes the card. */
  onOpenChange?: (open: boolean) => void;
  /** Translated section labels and status names. */
  labels?: Partial<ToolCallLabels> & { status?: Partial<Record<RunStatus, string>> };
};

function formatMs(ms: number): string {
  if (!Number.isFinite(ms) || ms < 0) return "";
  if (ms < 999.5) return `${Math.round(ms)}ms`;
  if (ms < 59_950) return `${(ms / 1000).toFixed(ms < 9_950 ? 1 : 0)}s`;
  // Round to whole seconds first, then split, so 119.7s reads "2m 0s" and never "1m 60s".
  const total = Math.round(ms / 1000);
  return `${Math.floor(total / 60)}m ${total % 60}s`;
}

function toCode(value: unknown): string {
  if (typeof value === "string") return value;
  try {
    return JSON.stringify(value, null, 2) ?? String(value);
  } catch {
    return String(value);
  }
}

function isNode(value: unknown): value is ReactNode {
  return typeof value === "object" && value !== null && "$$typeof" in value;
}

export function ToolCall({
  name,
  status = "done",
  summary,
  args,
  result,
  error,
  duration,
  open: openProp,
  defaultOpen,
  onOpenChange,
  labels,
  className,
  ...rest
}: ToolCallProps) {
  const id = useId();
  const [openState, setOpenState] = useState(defaultOpen ?? Boolean(error));
  const open = openProp ?? openState;
  const [touched, setTouched] = useState(false);
  const text = { ...LABELS, ...labels };
  const statusText = labels?.status?.[status] ?? STATUS_TEXT[status];
  const hasBody = args !== undefined || result !== undefined || Boolean(error);
  const time = typeof duration === "number" ? formatMs(duration) : duration;

  const toggle = () => {
    const next = !open;
    setTouched(true);
    if (openProp === undefined) setOpenState(next);
    onOpenChange?.(next);
  };
  const [bodyMounted, bodyLeaving] = usePresence(hasBody && open, 220);

  const head = (
    <>
      <StatusGlyph status={status} />
      <span className="tl-sr">{statusText}: </span>
      <span className="tl-tool-call__name">{name}</span>
      {summary != null && <span className="tl-tool-call__summary">{summary}</span>}
      {time != null && time !== "" && <span className="tl-tool-call__time">{time}</span>}
      {hasBody && (
        <svg className="tl-tool-call__chevron" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
          <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </>
  );

  return (
    <div data-card="" {...rest} className={["tl tl-tool-call", className].filter(Boolean).join(" ")} data-status={status}>
      <Tokens />
      <style href="tl-tool-call-f2512f38" precedence="tl">
        {css}
      </style>
      {hasBody ? (
        <button type="button" className="tl-tool-call__head" aria-expanded={open} aria-controls={`${id}-body`} onClick={toggle}>
          {head}
        </button>
      ) : (
        <div className="tl-tool-call__head">{head}</div>
      )}
      {bodyMounted && (
        <div className="tl-tool-call__body" id={`${id}-body`} data-animate={touched || undefined} data-leaving={bodyLeaving || undefined} inert={bodyLeaving}>
          <div className="tl-tool-call__inner">
          <div className="tl-tool-call__content">
          {args !== undefined && (
            <Section id={`${id}-args`} label={text.arguments} kind="args">
              {toCode(args)}
            </Section>
          )}
          {result !== undefined &&
            (isNode(result) ? (
              <div className="tl-tool-call__section" data-kind="result">
                <span className="tl-tool-call__label">{text.result}</span>
                <div className="tl-tool-call__rich">{result}</div>
              </div>
            ) : (
              <Section id={`${id}-result`} label={text.result} kind="result">
                {toCode(result)}
              </Section>
            ))}
          {error && (
            <Section id={`${id}-error`} label={text.error} kind="error">
              {error}
            </Section>
          )}
          </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Section({ id, label, kind, children }: { id: string; label: string; kind: string; children: string }) {
  return (
    <div className="tl-tool-call__section" data-kind={kind}>
      <span className="tl-tool-call__label" id={id}>
        {label}
      </span>
      {/* Focusable so keyboard users can scroll long output. */}
      <pre className="tl-tool-call__code" tabIndex={0} role="group" aria-labelledby={id}>
        {children}
      </pre>
    </div>
  );
}
