// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { ComponentProps, ReactNode } from "react";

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
/* One clear question, in large words. The state is said above it, the exact action below it, and
   the answer is two buttons. Once answered it settles to a record. */
.tl-approval-prompt { --_in: var(--_sunken); --_in-pad: 16px; --_in-round: 18px; --_tone: var(--_warn); display: grid; gap: 16px; min-inline-size: 0; transition: opacity 200ms ease; }
@starting-style { .tl-approval-prompt[data-state="pending"] { opacity: 0; } }
.tl-approval-prompt[data-risk="high"] { --_tone: var(--_danger); }
.tl-approval-prompt[data-state="approved"] { --_tone: var(--_ok); }
.tl-approval-prompt[data-state="denied"], .tl-approval-prompt[data-state="expired"] { --_tone: var(--_muted); }
.tl-approval-prompt__band { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 10px; font-size: 1rem; }
.tl-approval-prompt__band:focus-visible { outline-offset: -2px; }
.tl-approval-prompt__band-label { color: var(--_tone); font-size: 1rem; font-weight: 500; white-space: nowrap; transition: opacity 200ms ease, color 160ms ease; }
@starting-style { .tl-approval-prompt__band-label[data-animate] { opacity: 0; } }
/* A signal lamp: steady, with a slow dip, for as long as someone is being waited on. */
.tl-approval-prompt__stop { flex: none; inline-size: 9px; block-size: 9px; border-radius: 999px; background: var(--_tone); animation: tl-approval-prompt-lamp 2.4s ease-in-out infinite alternate; }
@keyframes tl-approval-prompt-lamp { to { opacity: 0.35; } }
.tl-approval-prompt__risk { color: var(--_muted); }
.tl-approval-prompt__resolution { color: var(--_muted); font-weight: 400; }
.tl-approval-prompt__main { display: grid; gap: 20px; }
.tl-approval-prompt__text { display: grid; gap: 8px; min-inline-size: 0; }
.tl-approval-prompt__by { color: var(--_muted); font-size: 1rem; }
.tl-approval-prompt__title { margin: 0; font-size: 1.75rem; font-weight: 550; line-height: 1.05; letter-spacing: -0.035em; overflow-wrap: anywhere; text-wrap: balance; }
.tl .tl-approval-prompt .tl-approval-prompt__title { font-size: 1.25rem; line-height: 1.15; }
.tl-approval-prompt__desc { margin: 0; max-inline-size: 52ch; color: var(--_muted); font-size: 1.0625rem; line-height: 1.4; overflow-wrap: anywhere; }
.tl-approval-prompt__detail { padding: 12px 16px; border-radius: 14px; background: color-mix(in srgb, var(--_fg) 5%, transparent); font-family: var(--_mono); font-size: 0.9375rem; min-inline-size: 0; overflow: auto; max-block-size: 220px; }
/* The buttons leave by folding away, so what is below moves up smoothly, not in a jump. */
.tl-approval-prompt__foot { display: grid; grid-template-rows: 1fr; transition: grid-template-rows 300ms var(--_soft), opacity 200ms ease; }
.tl-approval-prompt__foot[data-leaving] { grid-template-rows: 0fr; opacity: 0; }
.tl-approval-prompt__clip { min-block-size: 0; overflow: hidden; }
.tl-approval-prompt__actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding-block: 8px 2px; }
.tl-approval-prompt__btn { appearance: none; margin: 0; font: inherit; font-size: 1.0625rem; font-weight: 500; letter-spacing: -0.01em; cursor: pointer; min-block-size: 48px; padding-block: 4px; padding-inline: 24px; border: 1px solid transparent; border-radius: 999px; background: color-mix(in srgb, var(--_fg) 8%, transparent); color: var(--_fg); transition: background-color var(--_dur) ease, opacity var(--_dur) ease; }
.tl-approval-prompt__btn:hover { background: color-mix(in srgb, var(--_fg) 14%, transparent); }
.tl-approval-prompt__btn[data-kind="approve"] { order: -1; background: var(--_accent); color: var(--_on-accent); }
.tl-approval-prompt__btn[data-kind="approve"]:hover { background: color-mix(in srgb, var(--_accent) 82%, var(--_bg)); }
.tl-approval-prompt[data-risk="high"] .tl-approval-prompt__btn[data-kind="approve"] { background: var(--_danger); color: var(--_bg); }
.tl-approval-prompt[data-risk="high"] .tl-approval-prompt__btn[data-kind="approve"]:hover { background: color-mix(in srgb, var(--_danger) 88%, var(--_fg)); }
.tl-approval-prompt__btn[data-kind="always"] { order: 1; margin-inline-start: auto; background: none; color: var(--_muted); padding-inline: 6px; }
.tl-approval-prompt__btn[data-kind="always"]:hover { color: var(--_fg); background: none; }
.tl-approval-prompt__btn:disabled { cursor: default; opacity: 0.5; }
.tl-approval-prompt__error { margin: 0; color: var(--_danger); font-size: 1rem; }
@media (pointer: coarse) { .tl-approval-prompt__btn { min-block-size: 44px; } }
@media (forced-colors: active) { .tl-approval-prompt__btn { border: 1px solid CanvasText; } .tl-approval-prompt__btn[data-kind="approve"] { border-color: Highlight; } }
`;

export type ApprovalState = "pending" | "approved" | "denied" | "expired";
export type ApprovalRisk = "low" | "medium" | "high";

export type ApprovalPromptLabels = {
  /** Header text while a decision is needed. */
  pending: string;
  approve: string;
  deny: string;
  always: string;
  approved: string;
  denied: string;
  expired: string;
  working: string;
  failed: string;
  risk: Record<ApprovalRisk, string>;
};

const LABELS: ApprovalPromptLabels = {
  pending: "Needs approval",
  approve: "Allow",
  deny: "Deny",
  always: "Always allow",
  approved: "Allowed",
  denied: "Denied",
  expired: "Expired",
  working: "Working",
  failed: "That did not go through. Try again.",
  risk: { low: "Low risk", medium: "Check before allowing", high: "High risk" },
};

type Handler = () => void | Promise<unknown>;

export type ApprovalPromptProps = Omit<ComponentProps<"div">, "title" | "children"> & {
  /** The action in plain words, for example "Delete 3 files in src/legacy". */
  title: ReactNode;
  /** Why the agent wants to do it, or what will happen. */
  description?: ReactNode;
  /** Who is asking, for example the agent name. */
  requester?: ReactNode;
  /** How careful the person should be. `high` turns the header and the allow button to the danger colour. */
  risk?: ApprovalRisk;
  /** Current state. Buttons show only while `pending`. */
  state?: ApprovalState;
  /** Extra line shown with a resolved state, for example "by Reuben, 2 min ago". */
  resolution?: ReactNode;
  /** The exact thing being approved: a command, a diff, a recipient list. */
  children?: ReactNode;
  /** Called on allow. Return a promise to show a busy state until it settles. */
  onApprove?: Handler;
  /** Called on deny. Return a promise to show a busy state until it settles. */
  onDeny?: Handler;
  /** When set, shows a third button for a standing permission. */
  onAlwaysAllow?: Handler;
  /** Translated button, outcome and risk text. */
  labels?: Partial<Omit<ApprovalPromptLabels, "risk">> & { risk?: Partial<Record<ApprovalRisk, string>> };
};

export function ApprovalPrompt({
  title,
  description,
  requester,
  risk = "medium",
  state = "pending",
  resolution,
  children,
  onApprove,
  onDeny,
  onAlwaysAllow,
  labels,
  className,
  ref: outerRef,
  ...rest
}: ApprovalPromptProps) {
  const id = useId();
  const [busy, setBusy] = useState<null | "approve" | "deny" | "always">(null);
  const [failed, setFailed] = useState(false);
  const text = { ...LABELS, ...labels, risk: { ...LABELS.risk, ...labels?.risk } };
  const root = useRef<HTMLDivElement | null>(null);
  const outcomeRef = useRef<HTMLDivElement | null>(null);
  const hadFocus = useRef(false);
  const prevState = useRef(state);
  const firstState = useRef(state);
  const [footMounted, footLeaving] = usePresence(state === "pending", 320);

  // The buttons unmount when the request is resolved. If focus was on one of them, move it to
  // the outcome so keyboard and screen reader users are not dropped at the top of the page.
  useEffect(() => {
    if (prevState.current === "pending" && state !== "pending" && hadFocus.current) {
      // Only when focus was actually dropped by the buttons unmounting. If the person has
      // since moved on to something else, leave them where they are.
      const active = document.activeElement;
      if (!active || active === document.body || root.current?.contains(active)) outcomeRef.current?.focus();
    }
    hadFocus.current = false;
    prevState.current = state;
  }, [state]);

  const run = (kind: "approve" | "deny" | "always", handler?: Handler) => async () => {
    if (!handler || busy) return;
    setFailed(false);
    let pending: void | Promise<unknown>;
    try {
      pending = handler();
    } catch {
      setFailed(true);
      return;
    }
    if (!pending || typeof (pending as Promise<unknown>).then !== "function") return;
    setBusy(kind);
    try {
      await pending;
    } catch {
      setFailed(true);
    } finally {
      setBusy(null);
    }
  };

  const outcome = state === "approved" ? text.approved : state === "denied" ? text.denied : state === "expired" ? text.expired : null;

  return (
    <div
      role="group"
      aria-labelledby={`${id}-title`}
      aria-describedby={description != null ? `${id}-desc` : undefined}
      data-card="" {...rest}
      ref={(el) => {
        root.current = el;
        if (typeof outerRef === "function") return outerRef(el);
        if (outerRef) outerRef.current = el;
      }}
      className={["tl tl-approval-prompt", className].filter(Boolean).join(" ")}
      data-state={state}
      data-risk={risk}
      onFocus={(e) => {
        hadFocus.current = true;
        rest.onFocus?.(e);
      }}
      onBlur={(e) => {
        // Focus leaving for another element clears the flag. Focus lost because the button
        // unmounted has no relatedTarget, so the flag survives for the effect above.
        if (e.relatedTarget && !root.current?.contains(e.relatedTarget as Node)) hadFocus.current = false;
        rest.onBlur?.(e);
      }}
    >
      <Tokens />
      <style href="tl-approval-prompt-a42e0033" precedence="tl">
        {css}
      </style>
      {state === "pending" ? (
        <div className="tl-approval-prompt__band">
          <span className="tl-approval-prompt__stop" aria-hidden="true" />
          <span className="tl-approval-prompt__band-label">{risk === "high" ? text.risk.high : text.pending}</span>
          {risk === "medium" && <span className="tl-approval-prompt__risk">{text.risk.medium}</span>}
        </div>
      ) : (
        <div className="tl-approval-prompt__band" ref={outcomeRef} tabIndex={-1}>
          <span className="tl-approval-prompt__band-label" key={state} data-animate={state !== firstState.current || undefined}>
            {outcome}
            {resolution != null && <span className="tl-approval-prompt__resolution"> {resolution}</span>}
          </span>
        </div>
      )}
      <div className="tl-approval-prompt__main">
        <div className="tl-approval-prompt__text">
          {requester != null && <span className="tl-approval-prompt__by">{requester}</span>}
          <p className="tl-approval-prompt__title" id={`${id}-title`}>
            {title}
          </p>
          {description != null && (
            <p className="tl-approval-prompt__desc" id={`${id}-desc`}>
              {description}
            </p>
          )}
        </div>
        {children != null && children !== false && <div className="tl-approval-prompt__detail">{children}</div>}
      </div>
      {footMounted && (
        <div className="tl-approval-prompt__foot" data-leaving={footLeaving || undefined} inert={footLeaving}>
        <div className="tl-approval-prompt__clip">
        {/* aria-busy is on the buttons only, so the status region below is never held back by it. */}
        <div className="tl-approval-prompt__actions" aria-busy={busy ? true : undefined}>
          {onAlwaysAllow && (
            <button type="button" className="tl-approval-prompt__btn" data-kind="always" disabled={busy !== null} onClick={run("always", onAlwaysAllow)}>
              {text.always}
            </button>
          )}
          <button type="button" className="tl-approval-prompt__btn" data-kind="deny" disabled={busy !== null} onClick={run("deny", onDeny)}>
            {text.deny}
          </button>
          <button type="button" className="tl-approval-prompt__btn" data-kind="approve" disabled={busy !== null} onClick={run("approve", onApprove)}>
            {text.approve}
          </button>
        </div>
        </div>
        </div>
      )}
      <div role="status" className={failed ? undefined : "tl-sr"}>
        {failed ? <p className="tl-approval-prompt__error">{text.failed}</p> : busy ? text.working : state !== "pending" ? outcome : null}
      </div>
    </div>
  );
}
