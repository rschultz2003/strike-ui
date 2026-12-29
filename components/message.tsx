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

const css = `
/* A transcript. Every turn starts with who is speaking, and only the person's own words are on a colour. */
.tl-message { display: grid; gap: 4px; min-inline-size: 0; }
.tl-message__head { display: flex; align-items: center; gap: 8px; min-block-size: 20px; }
.tl-message__avatar { flex: none; display: grid; place-items: center; inline-size: 24px; block-size: 24px; overflow: clip; font-size: 0.9375rem; }
.tl-message__author { font-size: 1rem; font-weight: 550; }
.tl-message__time { color: var(--_muted); font-size: 1rem; }
.tl-message__body { min-inline-size: 0; overflow-wrap: anywhere; line-height: 1.6; font-size: var(--tl-message-size, 1.0625rem); }
.tl-message__actions { display: flex; flex-wrap: wrap; align-items: center; gap: 4px; color: var(--_muted); }
.tl-message[data-role="user"] { justify-items: end; }
.tl-message[data-role="user"] .tl-message__head { display: none; }
.tl-message[data-role="user"] .tl-message__body { white-space: pre-wrap; max-inline-size: min(100%, 60ch); padding-block: 12px; padding-inline: 20px; border-radius: 22px; background: var(--_sunken); }
.tl-message[data-role="user"] .tl-message__author { color: var(--_muted); }
.tl-message[data-role="system"] .tl-message__body {
  display: flex; align-items: center; gap: 12px;
  color: var(--_muted); font-size: 0.9375rem;
}
.tl-message[data-role="system"] .tl-message__body::before,
.tl-message[data-role="system"] .tl-message__body::after { content: ""; flex: 1; border-block-start: 1px solid var(--_line); }
.tl-message[data-pending] .tl-message__body { opacity: 0.6; }
@media (forced-colors: active) {
  .tl-message[data-role="system"] .tl-message__body::before,
  .tl-message[data-role="system"] .tl-message__body::after { border-color: CanvasText; }
}
`;

export type MessageRole = "user" | "assistant" | "system";

const ROLE_TEXT: Record<MessageRole, string> = { user: "You", assistant: "Assistant", system: "System" };

export type MessageProps = Omit<ComponentProps<"article">, "role"> & {
  /** Who is speaking. Every turn is left aligned with a name above it; system messages are a centred note between rules. */
  role: MessageRole;
  /** Display name. Falls back to the role label. */
  author?: ReactNode;
  /** Image or initials shown before the author. */
  avatar?: ReactNode;
  /** When the message was sent, already formatted. */
  timestamp?: ReactNode;
  /** Buttons under the message: copy, retry, rate. Always visible so touch and keyboard users can reach them. */
  actions?: ReactNode;
  /** True while the message is still being sent. */
  pending?: boolean;
  /** Translated role names. Used for the accessible name and the default author. */
  labels?: Partial<Record<MessageRole, string>>;
};

export function Message({ role, author, avatar, timestamp, actions, pending = false, labels, className, children, ...rest }: MessageProps) {
  const roleText = labels?.[role] ?? ROLE_TEXT[role];
  const showHead = role !== "system";
  return (
    <article
      aria-label={typeof author === "string" ? author : roleText}
      {...rest}
      className={["tl tl-message", className].filter(Boolean).join(" ")}
      data-role={role}
      data-pending={pending || undefined}
    >
      <Tokens />
      <style href="tl-message-92cfe32d" precedence="tl">
        {css}
      </style>
      {showHead && (
        <div className="tl-message__head">
          {avatar != null && (
            <span className="tl-message__avatar" aria-hidden="true">
              {avatar}
            </span>
          )}
          <span className="tl-message__author">{author ?? roleText}</span>
          {timestamp != null && <span className="tl-message__time">{timestamp}</span>}
        </div>
      )}
      <div className="tl-message__body">{children}</div>
      {actions != null && <div className="tl-message__actions">{actions}</div>}
    </article>
  );
}
