// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useRef, useState } from "react";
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
.tl-streamed-answer { min-inline-size: 0; }
.tl-streamed-answer__body { min-inline-size: 0; }
.tl-streamed-answer__text { white-space: pre-wrap; overflow-wrap: anywhere; }
/* Newly revealed characters fade up, which gives the stream a soft leading edge. */
.tl-streamed-answer__fresh { animation: tl-streamed-answer-fresh 260ms ease-out both; }
@keyframes tl-streamed-answer-fresh { from { opacity: 0; } }
.tl-streamed-answer__caret {
  display: inline-block; inline-size: 2px; block-size: 1.15em; margin-inline-start: 2px;
  vertical-align: text-bottom; border-radius: 2px; background: var(--_live);
  animation: tl-streamed-answer-pulse 900ms ease-in-out infinite alternate;
}
@keyframes tl-streamed-answer-pulse { to { opacity: 0.2; } }
@media (forced-colors: active) { .tl-streamed-answer__caret { background: CanvasText; } }
`;

export type StreamedAnswerLabels = {
  /** Announced once when streaming starts. */
  started: string;
  /** Announced once when streaming ends. */
  finished: string;
};

const LABELS: StreamedAnswerLabels = { started: "Answer is being written", finished: "Answer complete" };

export type StreamedAnswerProps = Omit<ComponentProps<"div">, "children"> & {
  /** The full text so far. Append to it as tokens arrive. */
  text: string;
  /** True while more text is expected. */
  streaming?: boolean;
  /** Even out bursty token arrival by revealing characters at a steady pace, with a soft fade on the newest ones. Off under reduced motion. */
  smooth?: boolean;
  /** Show the caret while streaming. */
  caret?: boolean;
  /**
   * How screen readers hear the stream. `sentences` reads each finished sentence once,
   * `completion` only announces start and finish, `off` announces nothing.
   * Use `off` when a parent element is already a live region, or speech doubles up.
   */
  announce?: "sentences" | "completion" | "off";
  /** Render the visible text yourself, for example through a markdown renderer. */
  children?: (visibleText: string) => ReactNode;
  /** Translated start and finish announcements. */
  labels?: Partial<StreamedAnswerLabels>;
};

// Latin sentence ends need following space; CJK full stops do not use one.
const SENTENCE_END = /[.!?]["')\]]*\s|[。！？]|\n/g;

function lastSentenceEnd(text: string, from: number): number {
  SENTENCE_END.lastIndex = from;
  let end = -1;
  for (let m = SENTENCE_END.exec(text); m; m = SENTENCE_END.exec(text)) end = m.index + m[0].length;
  return end;
}

/** Never cut between the two halves of a surrogate pair, or emoji flash as broken glyphs. */
function snap(text: string, at: number): number {
  const code = text.charCodeAt(at - 1);
  return code >= 0xd800 && code <= 0xdbff && at < text.length ? at + 1 : at;
}

export function StreamedAnswer({ text, streaming = false, smooth = true, caret = true, announce = "sentences", children, labels, className, ...rest }: StreamedAnswerProps) {
  const words = { ...LABELS, ...labels };
  // Start fully revealed so existing content never replays on mount.
  const [shown, setShown] = useState(text.length);
  const shownRef = useRef(text.length);
  const textRef = useRef(text);
  const streamingRef = useRef(streaming);
  const [reduced, setReduced] = useState(false);
  // Stays true after streaming ends until the reveal has caught up, so the tail does not jump in.
  const [catchingUp, setCatchingUp] = useState(false);
  const [spoken, setSpoken] = useState<{ key: number; text: string }[]>([]);
  // Recently revealed slices, kept only long enough to fade in. Positions are indexes into `text`.
  const fresh = useRef<{ from: number; to: number; at: number }[]>([]);
  const [, settle] = useState(0);
  const spokenUpTo = useRef(streaming ? 0 : text.length);
  const spokenText = useRef(text);
  const wasStreaming = useRef(false);

  useEffect(() => {
    const mq = typeof window !== "undefined" ? window.matchMedia?.("(prefers-reduced-motion: reduce)") : undefined;
    if (!mq) return;
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener?.("change", update);
    return () => mq.removeEventListener?.("change", update);
  }, []);

  // Keep refs current for the reveal loop, and show replaced text at once.
  useEffect(() => {
    const replaced = !text.startsWith(textRef.current);
    textRef.current = text;
    streamingRef.current = streaming;
    if (streaming) setCatchingUp(true);
    if (replaced) {
      fresh.current = [];
      shownRef.current = text.length;
      setShown(text.length);
    }
  }, [text, streaming]);

  const paced = smooth && !reduced && (streaming || catchingUp);

  // One long-lived loop per stream. It reads the latest text from a ref, so new tokens never
  // restart it or reset its clock. Speed rises with the backlog, which keeps the view within
  // roughly half a second of the stream at any arrival rate.
  useEffect(() => {
    if (!paced || typeof requestAnimationFrame !== "function") {
      shownRef.current = textRef.current.length;
      setShown(shownRef.current);
      // Once the last slices have faded in, fold them back into plain text.
      const tidy = setTimeout(() => {
        fresh.current = [];
        settle((n) => n + 1);
      }, 300);
      return () => clearTimeout(tidy);
    }
    let frame = 0;
    // The clock starts at the first frame's own timestamp, never at performance.now(): the two
    // are not guaranteed to share an origin.
    let last = -1;
    let carry = 0;
    const tick = (now: number) => {
      const length = textRef.current.length;
      const backlog = length - shownRef.current;
      const dt = last < 0 ? 0 : Math.max(0, Math.min(64, now - last));
      last = now;
      if (backlog > 0) {
        // Twice as fast once the stream has ended, so the tail lands in well under half a second.
        const pace = streamingRef.current ? 1 : 2;
        carry += (pace * (60 + backlog * 2) * dt) / 1000;
        const step = Math.floor(carry);
        if (step > 0) {
          carry -= step;
          const from = shownRef.current;
          shownRef.current = snap(textRef.current, Math.min(length, from + step));
          fresh.current = [...fresh.current.filter((f) => now - f.at < 440), { from, to: shownRef.current, at: now }];
          setShown(shownRef.current);
        }
      } else if (!streamingRef.current) {
        setCatchingUp(false);
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [paced]);

  // Announcements: whole sentences while streaming, the remainder when it ends.
  useEffect(() => {
    if (announce === "off") return;
    // Replaced text starts a new utterance. Static replaced text is not announced at all.
    if (!text.startsWith(spokenText.current)) spokenUpTo.current = streaming ? 0 : text.length;
    spokenText.current = text;
    const queue: string[] = [];
    if (streaming && !wasStreaming.current) queue.push(words.started);
    if (announce === "sentences") {
      const end = streaming ? lastSentenceEnd(text, spokenUpTo.current) : text.length;
      if (end > spokenUpTo.current) {
        const chunk = text.slice(spokenUpTo.current, end).trim();
        spokenUpTo.current = end;
        if (chunk && (streaming || wasStreaming.current)) queue.push(chunk);
      }
    }
    if (!streaming && wasStreaming.current) queue.push(words.finished);
    wasStreaming.current = streaming;
    if (queue.length) setSpoken((prev) => [...prev, ...queue.map((t, i) => ({ key: (prev[prev.length - 1]?.key ?? 0) + i + 1, text: t }))].slice(-4));
  }, [text, streaming, announce, words.started, words.finished]);

  // When not pacing, show the text prop directly so nothing paints a frame late.
  const visible = paced && shown < text.length ? text.slice(0, snap(text, Math.min(shown, text.length))) : text;
  const slices = fresh.current.filter((f) => f.to <= visible.length);
  const settled = slices.length ? visible.slice(0, slices[0]!.from) : visible;

  return (
    <div {...rest} className={["tl tl-streamed-answer", className].filter(Boolean).join(" ")} data-streaming={streaming || undefined}>
      <Tokens />
      <style href="tl-streamed-answer-c1919da9" precedence="tl">
        {css}
      </style>
      {/* aria-busy sits on the visible text only. The log below must stay outside it, or
          screen readers may hold its updates until the stream ends. */}
      <div className="tl-streamed-answer__body" aria-busy={streaming || undefined}>
        {children ? (
          children(visible)
        ) : (
          <span className="tl-streamed-answer__text">
            {settled}
            {slices.map((f) => (
              <span key={f.from} className="tl-streamed-answer__fresh">
                {visible.slice(f.from, f.to)}
              </span>
            ))}
          </span>
        )}
        {streaming && caret && <span className="tl-streamed-answer__caret" aria-hidden="true" />}
      </div>
      {announce !== "off" && (
        <div className="tl-sr" role="log" aria-live="polite" aria-relevant="additions">
          {spoken.map((s) => (
            <p key={s.key}>{s.text}</p>
          ))}
        </div>
      )}
    </div>
  );
}
