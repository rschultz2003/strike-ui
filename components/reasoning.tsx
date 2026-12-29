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

const css = `
.tl-reasoning { display: grid; gap: 6px; min-inline-size: 0; }
.tl-reasoning__head {
  appearance: none; margin: 0; border: 0; background: none; font: inherit; text-align: start; cursor: pointer;
  justify-self: start; display: inline-flex; align-items: center; gap: 6px;
  min-block-size: 24px; padding-block: 2px; padding-inline: 4px 8px; margin-inline-start: -4px;
  border-radius: 8px; color: var(--_muted); font-size: 1rem;
  transition: color var(--_dur) ease, background-color var(--_dur) ease;
}
.tl-reasoning__head[data-static] { cursor: default; padding-inline-start: 8px; }
button.tl-reasoning__head:hover { color: var(--_fg); }
.tl-reasoning__chevron { flex: none; transition: transform var(--_dur) var(--_ease); }
.tl-reasoning__head[aria-expanded="true"] .tl-reasoning__chevron { transform: rotate(90deg); }
.tl-reasoning__chevron:dir(rtl) { transform: scaleX(-1); }
.tl-reasoning__head[aria-expanded="true"] .tl-reasoning__chevron:dir(rtl) { transform: rotate(90deg); }
.tl-reasoning__label[data-live="true"] {
  color: var(--_fg);
  -webkit-mask: linear-gradient(100deg, #000 38%, rgba(0, 0, 0, 0.38) 50%, #000 62%) 0 0 / 240% 100%; mask: linear-gradient(100deg, #000 38%, rgba(0, 0, 0, 0.38) 50%, #000 62%) 0 0 / 240% 100%;
  animation: tl-reasoning-sweep 2.6s linear infinite;
}
@keyframes tl-reasoning-sweep { from { -webkit-mask-position: 120% 0; mask-position: 120% 0; } to { -webkit-mask-position: -20% 0; mask-position: -20% 0; } }
/* Real height animation, quicker on the way out. Only opens the person triggers are animated. */
.tl-reasoning__body {
  display: grid; grid-template-rows: 1fr;
  transition: grid-template-rows 300ms var(--_soft), opacity 200ms ease;
}
@starting-style { .tl-reasoning__body[data-animate] { grid-template-rows: 0fr; opacity: 0; } }
.tl-reasoning__body[data-leaving] { grid-template-rows: 0fr; opacity: 0; transition-duration: 200ms, 120ms; }
.tl-reasoning__inner {
  min-block-size: 0; overflow: hidden;
  padding-inline: 16px; border-radius: 16px; background: color-mix(in srgb, var(--_fg) 5%, transparent);
  color: var(--_muted); font-size: 1rem; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere;
}
/* Air above and below that folds away with the words. */
.tl-reasoning__inner::before, .tl-reasoning__inner::after { content: ""; display: block; block-size: 12px; }
/* Reasoning that is live when it first appears has just begun, so it arrives. */
.tl-reasoning { transition: opacity 200ms ease, transform 300ms var(--_soft); }
@starting-style { .tl-reasoning[data-streaming] { opacity: 0; } }
@media (pointer: coarse) { .tl-reasoning__head { min-block-size: 44px; } }
@media (prefers-reduced-motion: reduce) {
  .tl-reasoning__label[data-live="true"] { -webkit-mask: none; mask: none; color: inherit; }
}
@media (forced-colors: active) {
  .tl-reasoning__label[data-live="true"] { -webkit-mask: none; mask: none; color: CanvasText; }
  .tl-reasoning__inner { border-color: CanvasText; }
}
`;

export type ReasoningLabels = {
  /** Shown while the model is still reasoning. */
  thinking: string;
  /** Shown when finished. `{duration}` is replaced with the formatted time. */
  thoughtFor: string;
  /** Shown when finished and no duration is known. */
  thought: string;
};

const LABELS: ReasoningLabels = { thinking: "Thinking", thoughtFor: "Thought for {duration}", thought: "Reasoning" };

export type ReasoningProps = Omit<ComponentProps<"div">, "children"> & {
  /** The reasoning text or nodes. Plain strings keep their line breaks. */
  children?: ReactNode;
  /** True while reasoning is still arriving. */
  streaming?: boolean;
  /** Time spent reasoning, in milliseconds. */
  duration?: number;
  /** Controlled open state. */
  open?: boolean;
  /** Initial open state when uncontrolled. Defaults to closed. */
  defaultOpen?: boolean;
  /** Called when the person opens or closes the block. */
  onOpenChange?: (open: boolean) => void;
  /** Translated header text. */
  labels?: Partial<ReasoningLabels>;
};

function formatMs(ms: number): string {
  if (ms < 1000) return "under a second";
  // Round to whole seconds first, then split, so the seconds part never reads 60.
  const total = Math.round(ms / 1000);
  if (total < 60) return `${total}s`;
  const s = total % 60;
  return s ? `${Math.floor(total / 60)}m ${s}s` : `${Math.floor(total / 60)}m`;
}

export function Reasoning({ children, streaming = false, duration, open: openProp, defaultOpen = false, onOpenChange, labels, className, ...rest }: ReasoningProps) {
  const id = useId();
  const [openState, setOpenState] = useState(defaultOpen);
  const open = openProp ?? openState;
  const text = { ...LABELS, ...labels };
  const label = streaming
    ? text.thinking
    : typeof duration === "number" && Number.isFinite(duration) && duration >= 0
      ? text.thoughtFor.replace("{duration}", () => formatMs(duration))
      : text.thought;
  const hasBody = children != null && children !== false && children !== "";

  const [touched, setTouched] = useState(false);
  const toggle = () => {
    const next = !open;
    setTouched(true);
    if (openProp === undefined) setOpenState(next);
    onOpenChange?.(next);
  };
  const [bodyMounted, bodyLeaving] = usePresence(hasBody && open, 220);

  return (
    <div {...rest} className={["tl tl-reasoning", className].filter(Boolean).join(" ")} data-streaming={streaming || undefined}>
      <Tokens />
      <style href="tl-reasoning-ea1c8aa7" precedence="tl">
        {css}
      </style>
      {hasBody ? (
        <button type="button" className="tl-reasoning__head" aria-expanded={open} aria-controls={`${id}-body`} onClick={toggle}>
          <svg className="tl-reasoning__chevron" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
            <path d="M6 4l5 4-5 4z" fill="currentColor" />
          </svg>
          <span className="tl-reasoning__label" data-live={streaming}>
            {label}
          </span>
        </button>
      ) : (
        // Nothing to open yet, so this is plain text, not a button that does nothing.
        <span className="tl-reasoning__head" data-static="">
          <span className="tl-reasoning__label" data-live={streaming}>
            {label}
          </span>
        </span>
      )}
      {bodyMounted && (
        <div className="tl-reasoning__body" id={`${id}-body`} data-animate={touched || undefined} data-leaving={bodyLeaving || undefined} inert={bodyLeaving}>
          <div className="tl-reasoning__inner">{children}</div>
        </div>
      )}
    </div>
  );
}
