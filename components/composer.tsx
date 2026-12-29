// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { ComponentProps, FormEvent, KeyboardEvent, ReactNode } from "react";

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
.tl-composer { --_pad: 12px 12px 12px 20px; display: grid; gap: 8px; min-inline-size: 0; transition: box-shadow var(--_dur) ease; }
.tl-composer:focus-within { --_edge: color-mix(in srgb, var(--_fg) 34%, transparent); }
.tl-composer[data-disabled] { opacity: 0.6; }
.tl-composer__input {
  appearance: none; display: block; inline-size: 100%; margin: 0; padding: 8px 0;
  border: 0; border-radius: 0; background: none; color: inherit; font: inherit; font-size: 1.25rem; line-height: 1.4; letter-spacing: -0.018em; resize: none;
  min-block-size: calc(1.4em + 16px); max-block-size: calc(var(--_rows, 8) * 1.4em + 16px); overflow: hidden auto;
}
.tl-composer .tl-composer__input:focus-visible { outline: none; }
.tl-composer__input::placeholder { color: var(--_muted); opacity: 1; }
.tl-composer__bar { display: flex; align-items: center; gap: 10px; min-block-size: 44px; }
.tl-composer__slot { display: flex; align-items: center; gap: 6px; min-inline-size: 0; }
.tl-composer__slot[data-side="end"] { margin-inline-start: auto; }
.tl-composer__hint { color: var(--_muted); font-size: 0.875rem; }
/* Buttons say what they do. No lone arrow in a circle. */
.tl-composer__send { appearance: none; flex: none; display: inline-flex; align-items: center; gap: 8px; margin: 0; cursor: pointer; min-block-size: 44px; padding-block: 0; padding-inline: 24px; border: 1px solid transparent; border-radius: 999px; background: var(--_accent); color: var(--_on-accent); font: inherit; font-size: 1.0625rem; font-weight: 500; letter-spacing: -0.01em; transition: background-color var(--_dur) ease, opacity var(--_dur) ease; }
/* Send and Stop trade places with a short fade, not a hard cut. */
@starting-style { .tl-composer__send[data-animate] { opacity: 0; } }
.tl-composer__send:hover { background: color-mix(in srgb, var(--_accent) 82%, var(--_bg)); }
.tl-composer__send[data-kind="stop"] { background: color-mix(in srgb, var(--_fg) 9%, transparent); color: var(--_fg); }
.tl-composer__send[data-kind="stop"]:hover { background: color-mix(in srgb, var(--_fg) 15%, transparent); }
.tl-composer__send:disabled { cursor: default; opacity: 0.35; }
.tl-composer__square { inline-size: 8px; block-size: 8px; border-radius: 1px; background: currentColor; }
@media (pointer: coarse) {
  .tl-composer__send { min-block-size: 44px; }
  .tl-composer__input { font-size: max(1.25rem, 16px); }
}
@media (forced-colors: active) {
  /* Box shadows are removed in forced colours, so the focus state needs a real outline. */
  .tl-composer:focus-within { outline: 2px solid Highlight; outline-offset: 2px; }
  .tl-composer__send { border-color: ButtonText; }
}
`;

export type ComposerLabels = {
  /** Accessible name of the text field. */
  input: string;
  /** Accessible name of the send button. Should start with `sendText`. */
  send: string;
  /** Accessible name of the stop button. Should start with `stopText`. */
  stop: string;
  /** Visible text on the send button. */
  sendText: string;
  /** Visible text on the stop button. */
  stopText: string;
};
const LABELS: ComposerLabels = { input: "Message", send: "Send message", stop: "Stop the response", sendText: "Send", stopText: "Stop" };

export type ComposerProps = Omit<ComponentProps<"form">, "onSubmit" | "children" | "defaultValue"> & {
  /** Controlled text. */
  value?: string;
  /** Initial text when uncontrolled. */
  defaultValue?: string;
  /** Called on every edit with the new text, and with an empty string when the field clears after sending. */
  onValueChange?: (value: string) => void;
  /** Called with the trimmed text. When uncontrolled the field clears afterwards. */
  onSubmit?: (value: string) => void;
  /** Called when the person presses stop while `busy`. */
  onStop?: () => void;
  /** True while the agent is responding. Swaps send for stop when `onStop` is set. */
  busy?: boolean;
  /** Blocks typing and sending. */
  disabled?: boolean;
  /** Shown while the field is empty. */
  placeholder?: string;
  /** Tallest the field grows, in text rows, before it scrolls. */
  maxRows?: number;
  /** `enter` sends on Enter and adds a line on Shift+Enter. `mod+enter` sends on Ctrl or Cmd+Enter. */
  submitOn?: "enter" | "mod+enter";
  /** Controls at the start of the bar: attach, tools, mode. */
  leading?: ReactNode;
  /** Controls before the send button: model picker, token count. */
  trailing?: ReactNode;
  /** Short helper line, for example the keyboard shortcut. */
  hint?: ReactNode;
  /** Extra attributes for the textarea, for example `maxLength`, `name` or `ref`. */
  inputProps?: Omit<ComponentProps<"textarea">, "value" | "defaultValue" | "onChange">;
  /** Translated button text and accessible names. */
  labels?: Partial<ComposerLabels>;
};

export function Composer({
  value: valueProp,
  defaultValue = "",
  onValueChange,
  onSubmit,
  onStop,
  busy = false,
  disabled = false,
  placeholder = "Ask for a change or describe a task",
  maxRows = 8,
  submitOn = "enter",
  leading,
  trailing,
  hint,
  inputProps,
  labels,
  className,
  style,
  ...rest
}: ComposerProps) {
  const id = useId();
  const text = { ...LABELS, ...labels };
  const [inner, setInner] = useState(defaultValue);
  const value = valueProp ?? inner;
  const field = useRef<HTMLTextAreaElement>(null);

  // Grow with content. Height is reset first so the field can shrink again. Re-measured when
  // the field changes width too, because wrapping changes the height it needs.
  useEffect(() => {
    const el = field.current;
    if (!el) return;
    const fit = () => {
      el.style.blockSize = "auto";
      el.style.blockSize = `${el.scrollHeight}px`;
    };
    fit();
    if (typeof ResizeObserver !== "function") return;
    let width = el.clientWidth;
    const observer = new ResizeObserver(() => {
      if (el.clientWidth === width) return;
      width = el.clientWidth;
      fit();
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [value, maxRows]);

  const setValue = (next: string) => {
    if (valueProp === undefined) setInner(next);
    onValueChange?.(next);
  };

  const canSend = !disabled && !busy && value.trim().length > 0;
  const showStop = busy && Boolean(onStop);
  // The buttons only animate when they trade places, never on first render.
  const lastStop = useRef(showStop);
  const swapped = useRef(false);
  if (lastStop.current !== showStop) {
    lastStop.current = showStop;
    swapped.current = true;
  }

  const submit = (event?: FormEvent) => {
    event?.preventDefault();
    if (!canSend) return;
    onSubmit?.(value.trim());
    if (valueProp === undefined) setValue("");
  };

  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    inputProps?.onKeyDown?.(event);
    if (event.defaultPrevented || event.key !== "Enter") return;
    // Never send while an input method is composing text (Japanese, Chinese, Korean and others).
    if (event.nativeEvent.isComposing || event.keyCode === 229) return;
    const mod = event.metaKey || event.ctrlKey;
    if (submitOn === "enter" ? !event.shiftKey && !mod && !event.altKey : mod) {
      event.preventDefault();
      submit();
    }
  };

  return (
    <form
      data-card="" {...rest}
      className={["tl tl-composer", className].filter(Boolean).join(" ")}
      style={{ ...style, ["--_rows" as string]: maxRows }}
      data-disabled={disabled || undefined}
      onSubmit={submit}
    >
      <Tokens />
      <style href="tl-composer-cc318ff3" precedence="tl">
        {css}
      </style>
      <textarea
        rows={1}
        aria-label={text.input}
        aria-describedby={hint != null ? `${id}-hint` : undefined}
        placeholder={placeholder}
        {...inputProps}
        ref={(el) => {
          field.current = el;
          const outer = inputProps?.ref;
          if (typeof outer === "function") return outer(el);
          if (outer) outer.current = el;
        }}
        className={["tl-composer__input", inputProps?.className].filter(Boolean).join(" ")}
        value={value}
        disabled={disabled}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={onKeyDown}
      />
      <div className="tl-composer__bar">
        {leading != null && <div className="tl-composer__slot">{leading}</div>}
        {hint != null && (
          <span className="tl-composer__hint" id={`${id}-hint`}>
            {hint}
          </span>
        )}
        <div className="tl-composer__slot" data-side="end">
          {trailing}
          {showStop ? (
            <button key="stop" type="button" className="tl-composer__send" data-kind="stop" data-animate={swapped.current || undefined} aria-label={text.stop} onClick={onStop}>
              <span className="tl-composer__square" aria-hidden="true" />
              {text.stopText}
            </button>
          ) : (
            <button key="send" type="submit" className="tl-composer__send" data-kind="send" data-animate={swapped.current || undefined} aria-label={text.send} disabled={!canSend}>
              {text.sendText}
            </button>
          )}
        </div>
      </div>
    </form>
  );
}
