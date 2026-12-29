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
.tl-sources { display: grid; gap: 10px; min-inline-size: 0; }
.tl-sources__label { margin: 0; font-size: 1.375rem; font-weight: 550; line-height: 1.15; letter-spacing: -0.025em; }
.tl-sources__list { list-style: none; margin: 0; padding: 0; display: grid; }
.tl-sources__row { display: grid; grid-template-columns: 20px minmax(0, 1fr); column-gap: 10px; align-items: baseline; padding-block: 16px; border-block-start: 1px solid var(--_line); color: inherit; text-decoration: none; }
a.tl-sources__row { transition: color var(--_dur) ease; }
a.tl-sources__row:hover { color: color-mix(in srgb, var(--_fg) 66%, var(--_bg)); }
a.tl-sources__row:hover .tl-sources__title { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 4px; }
/* Footnote numerals, set as numerals. */
.tl-sources__index { color: var(--_live); font-size: 1rem; }
.tl-citation { display: inline-grid; place-items: center; padding: 4px 2px; color: var(--_live); font-size: 0.8125rem; font-weight: 550; line-height: 1; text-decoration: none; }
.tl-sources__main { display: grid; gap: 1px; min-inline-size: 0; }
.tl-sources__title { font-size: 1.0625rem; font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.tl-sources__site { color: var(--_muted); font-size: 0.9375rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.tl-sources__snippet { color: var(--_muted); font-size: 0.9375rem; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.tl-citation { vertical-align: 0.3em; font-family: var(--tl-font, inherit); }
a.tl-citation { transition: opacity var(--_dur) ease; }
a.tl-citation:hover { opacity: 0.6; }
@media (forced-colors: active) { .tl-sources__index { color: CanvasText; } .tl-citation { color: LinkText; } }
`;

/** Only http and https links are rendered as links. Model output can contain anything. */
function safeHref(url: string | undefined): string | undefined {
  if (!url) return undefined;
  if (url.startsWith("#")) return url;
  try {
    const u = new URL(url);
    return u.protocol === "http:" || u.protocol === "https:" ? u.href : undefined;
  } catch {
    return undefined;
  }
}

function hostOf(url: string | undefined): string | undefined {
  try {
    return url ? new URL(url).hostname.replace(/^www\./, "") : undefined;
  } catch {
    return undefined;
  }
}

export type Source = {
  /** Stable id. Used for the row element id so a Citation can link to it. */
  id?: string;
  title: string;
  /** Absolute http or https address. Anything else is shown as plain text, not a link. */
  url?: string;
  /** Publisher or site name. Falls back to the host of `url`. */
  site?: string;
  /** One or two lines of supporting text. */
  snippet?: ReactNode;
};

export type SourcesProps = Omit<ComponentProps<"div">, "children"> & {
  /** The sources to list, in citation order. */
  items: Source[];
  /** Heading above the list. */
  label?: ReactNode;
  /** Number given to the first source. */
  start?: number;
  /** Open external links in a new tab. Links to `#id` on the same page never do. */
  newTab?: boolean;
};

export function Sources({ items, label = "Sources", start = 1, newTab = true, className, ...rest }: SourcesProps) {
  if (!items.length) return null;
  return (
    // A plain div, not a section: an answer list can hold many of these, and repeated
    // landmark regions with the same name make a page harder to navigate.
    <div data-card="" {...rest} className={["tl tl-sources", className].filter(Boolean).join(" ")}>
      <Tokens />
      <style href="tl-sources-fb6ae71e" precedence="tl">
        {css}
      </style>
      <p className="tl-sources__label">{label}</p>
      <ol className="tl-sources__list" role="list" start={start} aria-label={typeof label === "string" ? label : "Sources"}>
        {items.map((item, i) => {
          const href = safeHref(item.url);
          const blank = newTab && href !== undefined && !href.startsWith("#");
          const site = item.site ?? hostOf(href);
          const inner = (
            <>
              <span className="tl-sources__index" aria-hidden="true">
                {start + i}
              </span>
              <span className="tl-sources__main">
                <span className="tl-sources__title">{item.title}</span>
                {site && <span className="tl-sources__site">{site}</span>}
                {item.snippet != null && <span className="tl-sources__snippet">{item.snippet}</span>}
              </span>
            </>
          );
          return (
            <li key={item.id ?? i} id={item.id}>
              {href ? (
                <a className="tl-sources__row" href={href} target={blank ? "_blank" : undefined} rel={blank ? "noopener noreferrer" : undefined}>
                  {inner}
                </a>
              ) : (
                <span className="tl-sources__row">{inner}</span>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export type CitationProps = Omit<ComponentProps<"a">, "children" | "title"> & {
  /** The source number shown in the marker. */
  index: number;
  /** Source title. Read by screen readers and shown as a tooltip. */
  title?: string;
  /** Where the marker goes: the source address, or `#id` of a row in Sources. */
  href?: string;
  /** Word used in the accessible name, for example "Source 2: Title". */
  label?: string;
};

/** An inline numbered marker that points at a source. */
export function Citation({ index, title, href, label = "Source", className, ref, ...rest }: CitationProps) {
  const safe = safeHref(href);
  const name = title ? `${label} ${index}: ${title}` : `${label} ${index}`;
  const classes = ["tl tl-citation", className].filter(Boolean).join(" ");
  const styles = (
    <>
      <Tokens />
      <style href="tl-sources-fb6ae71e" precedence="tl">
        {css}
      </style>
    </>
  );
  if (!safe) {
    return (
      <span {...(rest as ComponentProps<"span">)} ref={ref as ComponentProps<"span">["ref"]} className={classes} title={title} role="img" aria-label={name}>
        {styles}
        {index}
      </span>
    );
  }
  const external = !safe.startsWith("#");
  return (
    <a target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} {...rest} ref={ref} className={classes} href={safe} title={title} aria-label={name}>
      {styles}
      {index}
    </a>
  );
}
