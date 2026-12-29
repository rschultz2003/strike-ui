// SPDX-License-Identifier: MIT
"use client";

import { useId } from "react";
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

// @tl:shared scene
const sceneCss = `
/* Every scene is one painted wall with something standing on it in the sun. Words are read off the wall itself: dark on a pale one, light on a deep one, whatever colour it is given. */
.tl-scene {
  --_loops: var(--tl-scene-loops, infinite);
  --_wall: var(--tl-scene-ground, var(--_tone));
  --_on: var(--_words); --_quiet: color-mix(in srgb, var(--_on) 82%, var(--_wall)); --_hair: color-mix(in srgb, var(--_on) 22%, var(--_wall)); --_dim: color-mix(in srgb, var(--_on) 13%, var(--_wall));
  --_paper: #fffdf8; --_print: #0c1a2b; --_print-quiet: #5a6472; --_print-hair: #dde2e7; --_on-main: #0c1a2b;
  display: grid;
  content-visibility: auto;
  contain-intrinsic-size: 0px; aspect-ratio: 3 / 2;
}
.tl-scene__ink { --_tone: #0c1a2b; --_words: #ffffff; } .tl-scene__teal { --_tone: #0d4a58; --_words: #ffffff; } .tl-scene__coral { --_tone: #c93a20; --_words: #ffffff; } .tl-scene__green { --_tone: #15704f; --_words: #ffffff; } .tl-scene__indigo { --_tone: #373cb8; --_words: #ffffff; }
.tl-scene__amber { --_tone: #f6b52e; --_words: #0c1a2b; } .tl-scene__mist { --_tone: light-dark(#eaf1f5, #17232c); --_words: light-dark(#0c1a2b, #ffffff); }
/* The wall is mixed: its colour melts into two of its neighbours. The sums are explained in blocks/pool.mjs. */
.tl-scene { --_m1: var(--_wall); --_m2: var(--_wall); } @supports (color: oklch(from red l c h)) { .tl-scene { --_m1: oklch(from var(--_wall) calc(l + (0.05 + 0.12 * clamp(0, (0.03 - c) * 999, 1) * clamp(0, (0.7 - l) * 999, 1)) * clamp(0, (0.95 - l) * 999, 1)) calc(c + (0.035 + 0.07 * clamp(0, (0.03 - c) * 999, 1) * clamp(0, (0.7 - l) * 999, 1)) * clamp(0, (0.95 - l) * 999, 1)) calc((1 - clamp(0, (0.03 - c) * 999, 1)) * (h + 30 * clamp(-1, (h - 60) * 999, 1) * clamp(-1, (h - 120) * 999, 1) * clamp(-1, (h - 215) * 999, 1) * clamp(-1, (h - 290) * 999, 1)) + clamp(0, (0.03 - c) * 999, 1) * 42)); --_m2: oklch(from var(--_wall) calc(l + (0.02 - 0.05 * clamp(0, (0.7 - l) * 999, 1) + 0.145 * clamp(0, (0.03 - c) * 999, 1) * clamp(0, (0.7 - l) * 999, 1)) * clamp(0, (0.95 - l) * 999, 1)) calc(c + (0.012 + 0.008 * clamp(0, (0.7 - l) * 999, 1) + 0.03 * clamp(0, (0.03 - c) * 999, 1) * clamp(0, (0.7 - l) * 999, 1)) * clamp(0, (0.95 - l) * 999, 1)) calc((1 - clamp(0, (0.03 - c) * 999, 1)) * (h - 54 * clamp(-1, (h - 120) * 999, 1) * clamp(-1, (h - 215) * 999, 1)) + clamp(0, (0.03 - c) * 999, 1) * 205)); } }
.tl-scene__pool--1 { stop-color: var(--_m1); } .tl-scene__pool--2 { stop-color: var(--_m2); }
@supports (color: oklab(from red l a b)) { .tl-scene { --_on: light-dark(oklab(from var(--_wall) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000 + max(0, 0.5 - alpha) * 100000, 1)) 0 0 / 1), oklab(from var(--_wall) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0 / 1)); --_on-main: oklab(from var(--_main) calc(1 - 0.79 * clamp(0, (l - 0.64) * 1000, 1)) 0 0); } }
/* A fixed size, so a page that changes the root font size cannot move anything measured in em. */
.tl.tl-scene { font-size: 14px; letter-spacing: normal; }
.tl-scene__svg { grid-area: 1 / 1; display: block; inline-size: 100%; block-size: auto; overflow: visible; -webkit-font-smoothing: antialiased; }
.tl-scene__ground { fill: var(--_wall); } .tl-scene__ground, .tl-scene__field { rx: var(--tl-scene-round, 26px); }
.tl-scene__strong { fill: var(--_on); font-weight: 550; letter-spacing: -0.035em; }
.tl-scene__huge { fill: var(--_on); font-weight: 550; letter-spacing: -0.04em; }
.tl-scene__soft { fill: var(--_quiet); font-weight: 400; letter-spacing: -0.01em; }
.tl-scene__bright { fill: var(--_main); font-weight: 550; letter-spacing: -0.03em; }
.tl-scene__print { fill: var(--_print); font-weight: 550; letter-spacing: -0.035em; } .tl-scene__print--soft { fill: var(--_print-quiet); font-weight: 400; letter-spacing: -0.01em; } .tl-scene__print--rule { stroke: var(--_print-hair); stroke-width: 1.2; fill: none; }
.tl-scene__hair { stroke: var(--_hair); stroke-width: 1.2; fill: none; }
.tl-scene__main { fill: var(--_main); } .tl-scene__on-main { fill: var(--_on-main); font-weight: 550; letter-spacing: -0.025em; } .tl-scene__dim { fill: var(--_dim); } .tl-scene__line { fill: none; stroke: var(--_main); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; }
.tl-scene__sun { fill: #ffffff; opacity: 0.1; } .tl-scene__shade { fill: #06101c; opacity: 0.22; }
/* A way to stop the loop that needs no script. A small button for a mouse or a keyboard; on touch the whole picture is the button, so nothing sits on the artwork. */
.tl-scene__pause { grid-area: 1 / 1; align-self: end; justify-self: end; z-index: 1; display: grid; place-items: center; inline-size: 34px; block-size: 34px; margin: 10px; border-radius: 999px; cursor: pointer; color: var(--_wall); background: var(--_on); opacity: 0; transition: opacity 420ms ease; }
.tl-scene:hover .tl-scene__pause, .tl-scene__pause:focus-within, .tl-scene__pause:has(:checked) { opacity: 1; }
.tl-scene__pause:focus-within { outline: none; box-shadow: inset 0 0 0 999px color-mix(in srgb, var(--_focus) 18%, transparent); }
.tl-scene__pause > svg { grid-area: 1 / 1; pointer-events: none; }
.tl-scene__toggle { appearance: none; grid-area: 1 / 1; inline-size: 34px; block-size: 34px; min-block-size: 0; margin: 0; border: 0; opacity: 0; cursor: pointer; }
.tl-scene__play { display: none; }
.tl-scene__toggle:checked ~ .tl-scene__play { display: block; }
.tl-scene__toggle:checked ~ .tl-scene__stop { display: none; }
.tl-scene:has(.tl-scene__toggle:checked) .tl-scene__svg * { animation-play-state: paused !important; }
@media (hover: none) {
  .tl-scene__pause, .tl-scene:hover .tl-scene__pause { align-self: stretch; justify-self: stretch; place-items: end; inline-size: auto; block-size: auto; margin: 0; padding: 16px; border-radius: 0; background: none; box-shadow: none; opacity: 0; }
  .tl-scene__pause:has(:checked), .tl-scene:hover .tl-scene__pause:has(:checked) { opacity: 1; }
  .tl-scene__toggle { place-self: stretch; inline-size: auto; block-size: auto; }
}
@media (prefers-reduced-motion: reduce) { .tl-scene__pause { display: none; } }
[data-motion="minimal"] .tl-scene__pause { display: none; }
@media (forced-colors: active) { .tl-scene__pause { border: 1px solid CanvasText; } }
`;

type Tone = "ink" | "teal" | "coral" | "amber" | "mist" | "green" | "indigo";
type Step = [seconds: number, css: string, ease?: string];

const SWIFT = "cubic-bezier(0.5, 0, 0.15, 1)";
// A film explains something, so it may take its time: this one leaves from rest and lands without a bounce.
const SPRING = "linear(0, 0.044, 0.143, 0.262, 0.382, 0.493, 0.591, 0.674, 0.743, 0.799, 0.844, 0.88, 0.908, 0.93, 0.947, 0.96, 0.97, 0.978, 0.984, 0.988, 0.992, 0.994, 0.996, 0.997, 0.999, 0.999, 1)";
const SOFT = "cubic-bezier(0.32, 0.72, 0, 1)";

const NUMBER = /\d[\d.,\s\u00a0']*\d|\d/;

/** Small helpers for words, numbers and colour. */
const scene = {
  /** Shortens text to the room it has. Counts widths, not letters: a W takes three times the room of an l. */
  fit(text: string, room: number, size: number) {
    const wide = (c: string) => (/[MW@%]/.test(c) ? 0.92 : /[A-Zmw&]/.test(c) ? 0.7 : /[ fijlrtI.,:;'!|()\-]/.test(c) ? 0.33 : /[^\u0000-\u024f]/.test(c) ? 1 : 0.59);
    const letters = [...text];
    let used = 0;
    let keep = 0;
    for (const c of letters) {
      used += wide(c) * size * 0.94;
      if (used <= room - size * 0.6) keep++;
    }
    return used <= room ? text : `${letters.slice(0, keep).join("").trimEnd()}…`;
  },
  /** The size at which a number fits its place. Numbers are never cut: half a price is a wrong price. */
  sized: (text: string, room: number, size: number) => Math.min(size, Math.round((room / Math.max(1, text.length * 0.6)) * 10) / 10),
  /** Reads an amount out of text such as "$1,299.95", "1.299,95 €" or "12.4k". */
  amount(text: string) {
    const raw = NUMBER.exec(text)?.[0];
    if (!raw) return Number.NaN;
    const cents = /[.,](\d{1,2})$/.exec(raw);
    const whole = (cents ? raw.slice(0, cents.index) : raw).replace(/\D/g, "");
    const scale = /\d\s*k\b/i.test(text) ? 1e3 : /\d\s*m\b/i.test(text) ? 1e6 : 1;
    return Number(`${whole || 0}.${cents?.[1] ?? 0}`) * scale;
  },
  /** Writes an amount the way another one is written: same sign, same side, same marks. */
  like(sample: string, amount: number) {
    const found = NUMBER.exec(sample);
    if (!found || !Number.isFinite(amount)) return sample;
    const comma = /,\d{1,2}$/.test(found[0]);
    const places = Math.abs(amount - Math.round(amount)) > 0.004 ? 2 : 0;
    const [whole = "0", rest] = amount.toFixed(places).split(".");
    const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, comma ? "." : ",");
    return sample.slice(0, found.index).replace(/^\+/, "") + grouped + (rest ? (comma ? "," : ".") + rest : "") + sample.slice(found.index + found[0].length);
  },
  /** The one bright colour of a scene, unless a person picks another. */
  main: (slug: string, colour: string) => `.tl-${slug} { --_main: var(--tl-scene-main-b, ${colour}); }\n`,
};

/**
 * Writes a scene's keyframes from times in seconds. Frame 0 is the finished picture, and so is the
 * last one: that is what a still, a film poster and reduced motion show. It is cleared in the first
 * 0.4s, and the first loop starts just after that, so nobody sees the ending first.
 */
function timeline(slug: string, seconds: number) {
  const rules = [`.tl-${slug} { --_t: var(--tl-scene-duration, ${seconds}s); }`];
  const pct = (s: number) => `${Number(((Math.min(s, seconds) / seconds) * 100).toFixed(2))}%`;
  const HIDE = 0.4;
  const skip = (0.41 / seconds).toFixed(4);
  const api = {
    keys(name: string, steps: Step[], extra = "") {
      rules.push(`.tl-${slug}__${name} { animation: tl-${slug}-${name} var(--_t) linear calc(var(--_t) * -${skip}) var(--_loops) both; transform-box: fill-box; transform-origin: center; ${extra} }`);
      rules.push(`@keyframes tl-${slug}-${name} { ${steps.map(([s, css, ease]) => `${pct(s)} { ${css}${ease ? `; animation-timing-function: ${ease}` : ""} }`).join(" ")} }`);
      return api;
    },
    /** Arrives and stays until the loop ends. */
    show(name: string, at: number, from = "translateY(7px)", dur = 1.1, ease = SOFT, extra = "") {
      return api.keys(name, [[0, "opacity: 1; transform: none", "ease-in-out"], [HIDE, "opacity: 0; transform: none"], [HIDE + 0.01, `opacity: 0; transform: ${from}`], [at, `opacity: 0; transform: ${from}`, ease], [at + dur, "opacity: 1; transform: none"], [seconds, "opacity: 1; transform: none"]], extra);
    },
    /** Arrives, waits, and leaves again. */
    pass(name: string, at: number, until: number, from = "translateY(7px)", to = "translateY(-6px)", extra = "") {
      return api.keys(name, [[0, `opacity: 0; transform: ${from}`], [at, `opacity: 0; transform: ${from}`, SOFT], [at + 0.9, "opacity: 1; transform: none"], [until, "opacity: 1; transform: none", "ease-in-out"], [until + 0.4, `opacity: 0; transform: ${to}`], [seconds, `opacity: 0; transform: ${to}`]], extra);
    },
    /** Draws a path that has pathLength="1". */
    draw(name: string, at: number, dur = 0.6, ease = SWIFT) {
      return api.keys(name, [[0, "stroke-dashoffset: 0; opacity: 1"], [HIDE, "stroke-dashoffset: 0; opacity: 0"], [HIDE + 0.01, "stroke-dashoffset: 1; opacity: 0"], [at, "stroke-dashoffset: 1; opacity: 0"], [at + 0.01, "stroke-dashoffset: 1; opacity: 1", ease], [at + dur, "stroke-dashoffset: 0; opacity: 1"], [seconds, "stroke-dashoffset: 0; opacity: 1"]], "stroke-dasharray: 1;");
    },
    /** A short stroke that travels the whole of a path with pathLength="1", bending with it. */
    run(name: string, at: number, dur = 0.8) {
      return api.keys(name, [[0, "stroke-dashoffset: 0.2; opacity: 0"], [at, "stroke-dashoffset: 0.2; opacity: 0"], [at + 0.01, "stroke-dashoffset: 0.2; opacity: 1", "cubic-bezier(0.45, 0, 0.35, 1)"], [at + dur, "stroke-dashoffset: -1; opacity: 1"], [at + dur + 0.01, "stroke-dashoffset: -1; opacity: 0"], [seconds, "stroke-dashoffset: -1; opacity: 0"]], "stroke-dasharray: 0.2 1.3;");
    },
    /** Sends something along its offset-path, once per loop. */
    fly(name: string, at: number, dur = 1.1, ease = SWIFT) {
      return api.keys(name, [[0, "offset-distance: 0%; opacity: 0"], [at, "offset-distance: 0%; opacity: 0", ease], [at + dur * 0.12, "opacity: 1"], [at + dur * 0.9, "opacity: 1"], [at + dur, "offset-distance: 100%; opacity: 0"], [seconds, "offset-distance: 100%; opacity: 0"]], "transform-box: view-box; transform-origin: 0 0;");
    },
    /** A ring that spreads and fades, once at each time given. */
    pulse(name: string, times: number[], scale = 2, dur = 1) {
      const rest = "opacity: 0; transform: none";
const part = 1 + (scale - 1) * 0.28;
      return api.keys(name, [[0, rest], ...times.flatMap((at, i): Step[] => {
        const end = Math.min(at + dur * 1.25, (times[i + 1] ?? seconds) - 0.02);
        return [[at, rest, "ease-out"], [at + dur * 0.2, `opacity: 0.8; transform: scale(${part.toFixed(3)})`, "cubic-bezier(0.3, 0.5, 0.4, 1)"], [end, `opacity: 0; transform: scale(${scale})`], [end + 0.01, rest]];
      }), [seconds, rest]]);
    },
    /** Dips and springs back, as if pressed or struck, once at each time given. */
    press(name: string, times: number[], scale = 0.95) {
      return api.keys(name, [[0, "transform: none"], ...times.flatMap((at): Step[] => [[at, "transform: none", SWIFT], [at + 0.2, `transform: scale(${scale})`, SPRING], [at + 1.05, "transform: none"]]), [seconds, "transform: none"]]);
    },
    /** Visible only between two times. */
    during(name: string, from: number, until: number) {
      return api.keys(name, [[0, "opacity: 0"], [from, "opacity: 0", "ease-in-out"], [from + 0.3, "opacity: 1"], [until, "opacity: 1", "ease-in-out"], [until + 0.3, "opacity: 0"], [seconds, "opacity: 0"]]);
    },
    /** Comes on and stays on, with no movement. */
    light(name: string, at: number, dur = 0.8) {
      return api.keys(name, [[0, "opacity: 1", "ease-in-out"], [HIDE, "opacity: 0"], [at, "opacity: 0", "ease-in-out"], [at + dur, "opacity: 1"], [seconds, "opacity: 1"]]);
    },
    /** Several words in one place: one goes up and out, then the next comes up. Named name-0, name-1 and so on. */
    roll(name: string, times: number[]) {
      const under = "opacity: 0; transform: translateY(42%)", on = "opacity: 1; transform: none", over = "opacity: 0; transform: translateY(-42%)";
      times.forEach((from, i) => {
        // It waits until the one before is out of the way: two words on top of each other cannot be read.
        const at = i ? from + 0.24 : Math.max(from, HIDE + 0.05), next = times[i + 1], end = Math.min(at + 0.8, (next ?? seconds) - 0.05);
        if (next === undefined) api.keys(`${name}-${i}`, [[0, on, "ease-in-out"], [HIDE, "opacity: 0; transform: none"], [HIDE + 0.01, under], [at, under, SOFT], [end, on], [seconds, on]]);
        else api.keys(`${name}-${i}`, [[0, under], [at, under, SOFT], [end, on], [next - 0.04, on, "ease-in-out"], [next + 0.26, over], [seconds, over]]);
      });
      return api;
    },
    /** A number that goes through several values, digit by digit, like a counter. Drawn by kit.count, which says how far every place has to turn.
     *  A place that was not there before shows itself once the others have made room for it. */
    count(name: string, times: number[]) {
      const end = times.length - 1, digit = (v: number) => `opacity: var(--o${v}); transform: translateY(calc(var(--s${v}) * -1.2em))`, group = (v: number) => `transform: translateX(var(--m${v}))`;
      const run = (state: (v: number) => string, hidden: (v: number) => string): Step[] => [[0, state(end), "ease-in-out"], [HIDE, hidden(end)], [HIDE + 0.01, hidden(0)], [Math.max(times[0]!, HIDE + 0.05), hidden(0), "ease-in-out"], [Math.max(times[0]!, HIDE + 0.05) + 0.5, state(0)], ...times.slice(1).flatMap((at, i): Step[] => [[at, state(i), "cubic-bezier(0.45, 0, 0.15, 1)"], ...(state === digit ? [[at + 0.5, `opacity: var(--o${i})`, "ease-out"] as Step] : []), [at + 1.05, state(i + 1)]]), [seconds, state(end)]];
      // For a number that is not known yet, such as one a shop fills in later: then the whole of it goes up, and the next comes.
      api.roll(name, times);
      api.keys(`${name}-d`, run(digit, (v) => digit(v).replace(/opacity: [^;]+/, "opacity: 0")), digit(end));
      api.keys(`${name}-g`, run(group, group), group(end));
      api.keys(`${name}-s`, [[0, "opacity: 1", "ease-in-out"], [HIDE, "opacity: 0"], [Math.max(times[0]!, HIDE + 0.05), "opacity: 0", "ease-in-out"], [Math.max(times[0]!, HIDE + 0.05) + 0.5, "opacity: 1"], [seconds, "opacity: 1"]]);
      return api;
    },
    text: () => rules.join("\n"),
  };
  return api;
}

/** What every scene is built from. Plain functions that return SVG, so there is nothing to learn. */
function sceneKit(id: string) {
  const url = (name: string) => `url(#${id}-${name})`;
  const stop = (offset: number, color: string) => <stop key={offset} offset={offset} style={{ stopColor: color }} />;
  return {
    url,
    /** Paints for things with the sun on them: each is one colour turned round a form, lit from the left. */
    defs: (lit: Record<string, string> = {}, extra?: ReactNode) => (<>
      <defs>
        {[[100, 0, 78], [0, 104, 72]].map(([x, y, r], n) => (
          <radialGradient key={n} id={`${id}-pool${n}`} cx={`${x}%`} cy={`${y}%`} r={`${r}%`}>
            {[[0, 1], [0.3, 0.72], [0.55, 0.38], [0.77, 0.13], [1, 0]].map(([at, much]) => <stop key={at} className={`tl-scene__pool--${n + 1}`} offset={at} stopOpacity={much} />)}
          </radialGradient>
        ))}
        {Object.entries(lit).map(([name, c]) => (
          <linearGradient key={name} id={`${id}-${name}`}>
            {stop(0, `color-mix(in srgb, ${c} 94%, #ffffff)`)}
            {stop(0.2, `color-mix(in srgb, ${c} 74%, #fffaf0)`)}
            {stop(0.58, c)}
            {stop(1, `color-mix(in srgb, ${c} 62%, #1a1008)`)}
          </linearGradient>
        ))}
        <clipPath id={`${id}-field`}>
          <rect className="tl-scene__field" width="480" height="320" rx="26" />
        </clipPath>
        {extra}
      </defs>
      {[0, 1].map((n) => <rect key={n} className="tl-scene__field" width="480" height="320" rx="26" fill={url(`pool${n}`)} />)}
    </>),
    /** Sun through a window, thrown on the wall. */
    sun: (x: number, y: number, s = 1) => <path className="tl-scene__sun" clipPath={url("field")} d={[[0, 0], [76, 0], [0, 92], [76, 92]].map(([a, b]) => { const at = (u: number, v: number) => `${(x + (u - v * 0.2) * s).toFixed(1)} ${(y + (v + u * 0.3) * s).toFixed(1)}`; return `M${at(a!, b!)}L${at(a! + 68, b!)} ${at(a! + 68, b! + 84)} ${at(a!, b! + 84)}Z`; }).join("")} />,
    /**
     * The number for timeline.count. Every place is a strip of digits behind one window with soft edges. Where a place stands is found by
     * writing what comes before it unseen, so it is right in any font. `texts` are the values it goes through, written out, and `of` is the class of the scene.
     */
    count(name: string, texts: string[], { of, x, y, size, className, tight = -0.04 }: { of: string; x: number; y: number; size: number; className: string; tight?: number }) {
      const cut = texts.map((t) => /^(\D*)(.*?)(\D*)$/s.exec(t) ?? ["", "", "", t]), mids = cut.map((c) => c[2]!), full = mids.reduce((a, b) => (b.length > a.length ? b : a)), lead = cut.at(-1)![1]!, tail = cut.at(-1)![3]!;
      // Not a number that can be taken apart: it changes as a whole.
      if (texts.some((t) => !/\d/.test(t))) return texts.length === 2 && texts[0] === texts[1]
        ? <text className={`${className} ${of}__${name}-s`} x={x} y={y} fontSize={size}>{texts[0]}</text>
        : <>{texts.map((t, i) => <text key={i} className={`${className} ${of}__${name}-${i}`} x={x} y={y} fontSize={size} aria-hidden={i < texts.length - 1 || undefined}>{t}</text>)}</>;
      const worth = (m: string) => Number(m.replace(/\D/g, "")), short = mids.map((m) => full.length - m.length), pre: CSSProperties = { fontSize: size, whiteSpace: "pre", fontVariantNumeric: "tabular-nums" };
      const write = (before: string, shown: string, down: number, key?: number) => <text key={key} x={x} y={Math.round((y + down * size * 1.2) * 10) / 10} style={pre}>{before && <tspan fillOpacity="0">{before}</tspan>}{shown}</text>;
      return (
        <>
          <linearGradient id={`${id}-${name}-edge`} x1="0" x2="0" y1="0" y2="1">{[[0, 0], [0.15, 1], [0.91, 1], [1, 0]].map(([at, much]) => <stop key={at} offset={at} stopColor="#fff" stopOpacity={much} />)}</linearGradient>
          <mask id={`${id}-${name}-window`} maskUnits="userSpaceOnUse" x="0" y={y - size * 0.9} width="480" height={size}><rect x="0" y={y - size * 0.9} width="480" height={size} fill={url(`${name}-edge`)} /></mask>
          <g className={className} fontSize={size} mask={url(`${name}-window`)} aria-hidden="true">
            <g className={`${of}__${name}-s`}>{write("", lead, 0)}</g>
            <g className={`${of}__${name}-g`} style={Object.fromEntries(short.map((k, v) => [`--m${v}`, `calc(${[...full.slice(0, k)].map((c) => (/\d/.test(c) ? `-1ch - ${tight}em` : `-0.27em - ${tight}em`)).join(" + ") || "0em"})`])) as CSSProperties}>
              {[...full].map((c, i) => {
                // A number that grows turns one way, and one that shrinks turns back: the digits on the way are put after or before what is there.
                const strip: string[] = [], at: number[] = [];
                mids.forEach((m, v) => {
                  const to = i < short[v]! ? (/\d/.test(c) ? "0" : c) : m[i - short[v]!]!, was = strip[at[v - 1] ?? -1], back = v > 0 && worth(m) < worth(mids[v - 1]!), turn = back ? -1 : 1;
                  if (was === undefined) { strip.push(to); at.push(0); return; }
                  if (was === to) { at.push(at[v - 1]!); return; }
                  const far = /\d/.test(was) && /\d/.test(to) ? ((Number(to) - Number(was)) * turn + 10) % 10 : 1, way = Array.from({ length: Math.min(4, far) }, (_, k) => k).reverse().map((k) => (k ? String((Number(to) - k * turn + 10) % 10) : to));
                  const from = at[v - 1]!, rest = back ? strip.slice(0, from) : strip.slice(from + 1);
                  // Already on the strip from an earlier turn: use it again, or start a fresh run past the end.
                  if (rest.length) { const n = back ? strip.slice(0, from).lastIndexOf(to) : strip.indexOf(to, from + 1); if (n >= 0 && Math.abs(n - from) <= 5) { at.push(n); return; } }
                  if (back) { const more = [...way].reverse(); strip.unshift(...more); at.forEach((n, k) => { at[k] = n + more.length; }); at.push(0); } else { strip.push(...way); at.push(strip.length - 1); }
                });
                return <g key={i} className={`${of}__${name}-d`} style={Object.fromEntries(at.flatMap((n, v) => [[`--s${v}`, n], [`--o${v}`, i < short[v]! ? 0 : 1]])) as CSSProperties}>{strip.map((d, n) => write(lead + full.slice(0, i), d, n, n))}</g>;
              })}
              {tail && <g className={`${of}__${name}-s`}>{write(lead + full, tail, 0)}</g>}
            </g>
          </g>
        </>
      );
    },
    /** A sheet of paper and the soft shadow it throws. */
    paper: (x: number, y: number, w: number, h: number) => <image href="data:image/avif;base64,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" x={x - w * 0.05} y={y - h * 0.04} width={w * 1.2} height={h * 1.16} preserveAspectRatio="none" />,
  };
}

/** The frame round every scene: styles, one labelled picture, and a pause button. */
/** `styles` sits outside the svg: React only shares a style element between copies when it is HTML. */
function SceneFrame({ styles, tone, picture, pauseLabel, className, children, ...rest }: ComponentProps<"div"> & { styles: ReactNode; tone: Tone; picture: string; pauseLabel: string }) {
  return (
    <div {...rest} className={`${className} tl-scene__${tone}`}>
      <style href="tl-scene-dfc3e0b1" precedence="tl">
        {sceneCss}
      </style>
      {styles}
      <svg className="tl-scene__svg" viewBox="0 0 480 320" role="img" aria-label={picture} focusable="false">
        <rect className="tl-scene__ground" width="480" height="320" rx="26" />
        {children}
      </svg>
      <label className="tl-scene__pause">
        <input className="tl-scene__toggle" type="checkbox" aria-label={pauseLabel} />
        <svg className="tl-scene__stop" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
          <path d="M5.500 3.500v9M10.500 3.500v9" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" />
        </svg>
        <svg className="tl-scene__play" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
          <path d="M5 3.200v9.600L12.800 8Z" fill="currentColor" stroke="currentColor" strokeWidth="1.200" strokeLinejoin="round" />
        </svg>
      </label>
    </div>
  );
}
// @tl:end scene

/*
  An agent’s work rolls up to a gate and stops. A person reads what will happen, says yes, and only
  then does the bar go up.
*/
const css = `
.tl-approval-gate__quiet { fill: var(--_dim); } .tl-approval-gate__floor { fill: color-mix(in srgb, #7a3a00 16%, var(--_wall)); }
@media (forced-colors: active) { .tl-approval-gate { forced-color-adjust: auto; } }
${scene.main("approval-gate", "#0c1a2b")}`;

const motion = timeline("approval-gate", 8.5)
  .keys("crate", [[0, "transform: translateX(256px)"], [0.4, "transform: translateX(256px); opacity: 1"], [0.7, "transform: translateX(256px); opacity: 0"], [0.71, "transform: translateX(-110px); opacity: 0"], [0.9, "transform: translateX(-110px); opacity: 1", SOFT], [2.5, "transform: none; opacity: 1"], [5.3, "transform: none; opacity: 1", "cubic-bezier(0.5, 0, 0.2, 1)"], [7.2, "transform: translateX(256px); opacity: 1"], [8.5, "transform: translateX(256px); opacity: 1"]])
  .keys("arm", [[0, "transform: rotate(84deg)"], [0.5, "transform: rotate(84deg)", SOFT], [1.6, "transform: none"], [4.4, "transform: none", "cubic-bezier(0.5, 0, 0.2, 1)"], [5.9, "transform: rotate(84deg)"], [8.5, "transform: rotate(84deg)"]], "transform-box: view-box; transform-origin: 318px 204px;")
  .keys("ask", [[0, "opacity: 0"], [0.4, "opacity: 0", "ease-in-out"], [1.1, "opacity: 1"], [3.9, "opacity: 1", "ease-in-out"], [4.3, "opacity: 0"], [8.5, "opacity: 0"]])
  .press("yes", [3.5], 0.94)
  .show("said", 4.3, "translateY(6px)", 1)
  .show("done", 6.8, "translateY(12px)", 1.3)
  .text();

export type ApprovalGateProps = Omit<ComponentProps<"div">, "children"> & {
  /** The question on the card, up to about 24 characters. */
  question?: string;
  /** The quieter line under it: what exactly will happen. */
  detail?: string;
  /** Text of the button that says yes. */
  allow?: string;
  /** Text of the button that says no. */
  deny?: string;
  /** Shown on the card once the answer is yes. */
  approved?: string;
  /** Shown over the destination once the work arrives. */
  done?: string;
  /** Read to screen readers in place of the picture. */
  label?: string;
  /** Name of the pause button that shows on hover and focus. */
  pauseLabel?: string;
};

export function ApprovalGate({ question = "Publish the new pricing?", detail = "14 files changed by your agent", allow = "Allow", deny = "Not yet", approved = "Approved by you", done = "Live", label, pauseLabel = "Pause animation", className, ...rest }: ApprovalGateProps) {
  const id = useId();
  const k = sceneKit(id);
  const styles = (
    <>
      <Tokens />
      <style href="tl-approval-gate-0ca7dcdd" precedence="tl">
        {css + motion}
      </style>
    </>
  );

  return (
    <SceneFrame {...rest} tone="amber" className={["tl tl-scene tl-approval-gate", className].filter(Boolean).join(" ")} styles={styles} picture={label ?? `An agent stops and asks: ${question} A person answers ${allow}, and the work goes ahead.`} pauseLabel={pauseLabel}>
      {k.defs()}
      <text className="tl-scene__strong" x="30" y="60" fontSize="31">
        {scene.fit(question, 424, 31)}
      </text>
      <text className="tl-scene__soft" x="30" y="88" fontSize="18">
        {scene.fit(detail, 420, 18)}
      </text>
      <g className="tl-approval-gate__ask">
        <g className="tl-approval-gate__yes">
          <rect className="tl-scene__main" x="30" y="108" width="104" height="44" rx="22" />
          <text className="tl-scene__on-main" x="82" y="136" fontSize="17" textAnchor="middle">
            {scene.fit(allow, 94, 17)}
          </text>
        </g>
        <rect className="tl-approval-gate__quiet" x="140" y="108" width="104" height="44" rx="22" />
        <text className="tl-scene__strong" x="192" y="136" fontSize="17" textAnchor="middle">
          {scene.fit(deny, 94, 17)}
        </text>
      </g>
      <text className="tl-scene__strong tl-approval-gate__said" x="30" y="138" fontSize="20">
        {scene.fit(approved, 300, 20)}
      </text>
      <text className="tl-scene__huge tl-approval-gate__done" x="27" y="272" fontSize={scene.sized(done, 230, 78)}>
        {done}
      </text>
      <path className="tl-approval-gate__floor" clipPath={k.url("field")} d="M0 280H480V320H0Z" />
      <g className="tl-approval-gate__crate">
        <image href="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAAGGbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAACxpbG9jAAAAAEQAAAIAAQAAAAEAAAL2AAAFBAACAAAAAQAAAa4AAAFIAAAAQmlpbmYAAAAAAAIAAAAaaW5mZQIAAAAAAQAAYXYwMUNvbG9yAAAAABppbmZlAgAAAAACAABhdjAxQWxwaGEAAAAAGmlyZWYAAAAAAAAADmF1eGwAAgABAAEAAADDaXBycAAAAJ1pcGNvAAAAFGlzcGUAAAAAAAABkQAAATgAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBAAwAAAAAE2NvbHJuY2x4AAEADQAGgAAAAA5waXhpAAAAAAEIAAAADGF2MUOBABwAAAAAOGF1eEMAAAAAdXJuOm1wZWc6bXBlZ0I6Y2ljcDpzeXN0ZW1zOmF1eGlsaWFyeTphbHBoYQAAAAAeaXBtYQAAAAAAAAACAAEEAQKDBAACBAEFhgcAAAZUbWRhdBIACgYYIjITflUyuwJMdAj0wCbz+F4B1OsB8IynZmohgq6Wkbsyj/OXXP2V1Pok1rh2kh2QPZW4Aq28m1v+S/hL/KFILCVdItsQR8Ar3Lc4IfkeFuHRgLdKTcQAzb18k65kVGCCFjo8EehBwVDK4xDtZimFcuyLFs4xdtXorJDN4XjhuN0YIeArkY10tugmrqtIeiQjzlqdxH/6Xtowzc/uyqhOUmmFnDvgXP6L2AUyKxAUYQ1R3d7KQ2JHJRXCrJP913Tw470bMge0LiyxD0PMKuwvct2+k1uFYm0CSLaF8jZAxYhRQ+ylPBCTNpVMO87EHkz0/tzxrltSMDUwQLtgfKNiY52bGyy3xD6v0CRC2WcDga9Zjtlg4UUvCVRNCohWJRzN0v7dCZPWGVR/D3x6Cd+jCnlsIcJd6l2smGqfL4Nyt1pEX2oSAAoKGCIyE3bICGg0IDLzCRIx4eGIYeWUQaQAAAP9AIp+F5UsPAG5qWAbxfocLOVQDvegyL3uBgMtVDvi4stkmnYR8+4bQqDCqMDcwOLyTiYxmmNtaVGgP/DESbCYMA65UTF8YnpVuURdKTyWG4LPX2npnfag/9Jr73LCkoxlDNfjYjtv9Vn5X3zg4C4srzgjPY9utyucqB8aWf666sBpfd+DLHEiXc5s/To9Ugz/uyqDXcG9Yzwb34kRgoBDQ/9A76CPAIBS5iFq1T+zJxPZELmc/vHreJWAM8BoHk6fhGeHXNmD33YddLS0I6t3ks3HUhUS/piOy3ieOsUwrr9WE+mn73ukLbbH77mLx9VPHYJzABVu4sPytGMPoVjS+hKKujf3WrmtswCI+3pFH05MjEevMAJIL1fmaM3EizQfa/AvWZOx/WYpAK0SEgeL/8Oa0yfZ6CR9fYwpKL0LxDpaJs+Wg4MCu0Mad0U4gEcxEa9GYe2OWMD/pAvoMzgbmf+9qMMPLURIuPphEiz3/hCod8rueRlmNskCmykJNY0i35QrdVRfEi26OPNBoc4jOa0+GkP/apXr7wIrXPIY/6dCcvL3efMy56UIrmjeHMgdplevKutfkrw/pq/+N8RQ7UxpxrFd1Q8S9gBa2G+loFXEHKtLSby7urBHVgBPZ8OpCmOaLqsJlrdkVIYgMfaiU7ZwYqpnPXJLOv/TnAzcusGgs1ojn+L6XZ0O/JNpMigwAFBK/nKkSrAbdngWDOSc8MWiJlXj/mEDefI0KtvNKcGU3a12IqJ3I+/p6ScsFgm8t6k51+Nv0vF8fVRUawL3D/pDPoRdnD7+I1R+3gz+IF02YedDWDEQyZYPlwUjzy56AhFInHU3k2HyxRdao7+Ws+tHRZlMv1KOWl9sOnieu8XKAywnulHFY0oTowvnA/mdhDCVyS4t4z5ShnIq//gXjyGdKktETdUopdC7xXownqo9ak1czoCoDB3+5oXJ3M1u83U5DLPj5QotqFpHWlq05Yy8CBKT5ZSg4kOTbZS51zoRcatwd6memOs2o3ZK31vGUddlV00Vah0NwkFMZxEawKH6qEyroCgO8ghFj0dTOfhv2yDOd3tnJORzmEPtvMZGaPnsnjMCE94hCiLx83QpSF5lcElRIqG8wwLHn2ExY/lGcoUxGi91F5WVwYIHkx5tPMOD3b3tYDMvSxNemPEDlQaglcUuHox2Favc3RoTqIEUW3CMRwve4NidUufFcGVhM3GlReIHU/oNr/qVq5FHD7rdtcD55gTn0LCwtkqSmpQ5R1xRdeOZyqJEOX/9ycMP8Srcl0ckH6Ijon7hXEJNosJibLmj6snnbpFEwVGsveyldO1UXS3TQvqKljV18UmpfleyEcguPIdS16rwd0icnSQG+T74UDnzFgAe2QpdXKPh8pGlQlmGGaUl5asnWl+WViQ4vE9sjcXANvpKAM8g5fXZed4KvaUFtkiYmkm0Ma50x8GFkonqdtTtq073O4dFx8CLQUoJ62TSygvW/Le7/R7J/H26EBM2OfY2M9dUwN+6q7fFMFffiHGAOaE9UgRpYHEks1Nu0mvBCVdg18jsr1eyHTO68WTN/Wkz0lkn87fTtaEfYkJN1zSXwcNkcDUVx9gIUrDIxq0AERaCSq4lZ5Pt0gnKfnUC+NM3tFP9NnTuehWw9w+O5IJI6WogNZ/Tf9baatg=" x="74" y="189" width="129" height="100" />
      </g>
      <image href="data:image/avif;base64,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" x="276" y="144" width="104" height="144" />
      <g className="tl-approval-gate__arm">
        <image href="data:image/avif;base64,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" x="172" y="174" width="188" height="72" />
      </g>
    </SceneFrame>
  );
}
