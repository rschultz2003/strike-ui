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
  A month on paper. One day gets a circle drawn round it by hand, and that is the booking made.
*/
const css = `
.tl-booking-made__month { fill: #ffffff; } .tl-booking-made__circle { fill: none; stroke: var(--_main); stroke-width: 4.500; stroke-linecap: round; }
@media (forced-colors: active) { .tl-booking-made { forced-color-adjust: auto; } }
${scene.main("booking-made", "#e4502f")}`;

const motion = timeline("booking-made", 7.5)
  .draw("circle", 0.9, 1.5, "cubic-bezier(0.45, 0, 0.3, 1)")
  .keys("hand", [[0, "offset-distance: 100%; opacity: 0; transform: translate(40px, -30px)"], [0.3, "offset-distance: 0%; opacity: 0; transform: translate(40px, -30px)", SOFT], [0.9, "offset-distance: 0%; opacity: 1; transform: none", "cubic-bezier(0.45, 0, 0.3, 1)"], [2.4, "offset-distance: 100%; opacity: 1; transform: none", "ease-in-out"], [3.2, "offset-distance: 100%; opacity: 0; transform: translate(40px, -30px)"], [7.5, "offset-distance: 100%; opacity: 0; transform: translate(40px, -30px)"]], "transform-box: view-box; transform-origin: 0 0;")
  .show("title", 2.2, "translateY(10px)", 1.3)
  .show("slot", 2.7, "translateY(8px)", 1.2)
  .show("note", 3.6, "translateY(8px)", 1.2)
  .text();

export type BookingMadeProps = Omit<ComponentProps<"div">, "children" | "month" | "days" | "title" | "slot" | "reminder"> & {
  /** Name over the calendar. */
  month?: string;
  /** One letter for each column. */
  days?: string[];
  /** Headline of the confirmation. */
  title?: string;
  /** The day and time that was chosen. */
  slot?: string;
  /** The small line with the bell. */
  reminder?: string;
  /** Read to screen readers in place of the picture. */
  label?: string;
  /** Name of the pause button that shows on hover and focus. */
  pauseLabel?: string;
};

export function BookingMade({ month = "November", days = ["M", "T", "W", "T", "F"], title = "You’re booked", slot = "Thursday, 9:30", reminder = "Reminder set", label, pauseLabel = "Pause animation", className, ...rest }: BookingMadeProps) {
  const id = useId();
  const k = sceneKit(id);
  const styles = (
    <>
      <Tokens />
      <style href="tl-booking-made-bdd48b3c" precedence="tl">
        {css + motion}
      </style>
    </>
  );

  const round = "M176 154C162 148 147 155 146 168S155 189 169 187 185 174 182 163 168 148 152 155";

  return (
    <SceneFrame {...rest} tone="green" className={["tl tl-scene tl-booking-made", className].filter(Boolean).join(" ")} styles={styles} picture={label ?? `${month}: a free time is picked. ${title}: ${slot}. ${reminder}.`} pauseLabel={pauseLabel}>
      {k.defs({})}
      {k.sun(270, -60, 1.9)}
      <image href="data:image/avif;base64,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" x="19" y="4" width="238" height="292" />
      <text className="tl-scene__print tl-booking-made__month" x="131" y="62" fontSize="22" textAnchor="middle">
        {scene.fit(month, 170, 22)}
      </text>
      {[0, 1, 2, 3, 4].map((c) => (
        <text key={c} className="tl-scene__print tl-scene__print--soft" x={60 + c * 35.500} y="98" fontSize="15" textAnchor="middle">
          {scene.fit(days[c] ?? "", 30, 15)}
        </text>
      ))}
      <path className="tl-scene__print--rule" d="M46 108H216" />
      {Array.from({ length: 20 }, (_, i) => (
        <text key={i} className={i === 8 ? "tl-scene__print" : "tl-scene__print tl-scene__print--soft"} x={60 + (i % 5) * 35.500} y={136 + Math.floor(i / 5) * 38} fontSize="18" textAnchor="middle">
          {2 + Math.floor(i / 5) * 7 + (i % 5)}
        </text>
      ))}
      <path className="tl-booking-made__circle" pathLength="1" d={round} />
      <g className="tl-booking-made__hand" style={{ offsetPath: `path("${round}")`, offsetRotate: "0deg" }}>
        <image href="data:image/avif;base64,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" x="-12" y="-118" width="154" height="158" />
      </g>
      <text className="tl-scene__strong tl-booking-made__title" x="258" y="150" fontSize="28">
        {scene.fit(title, 206, 28)}
      </text>
      <text className="tl-scene__strong tl-booking-made__slot" x="258" y="180" fontSize="20" fontWeight="400">
        {scene.fit(slot, 206, 20)}
      </text>
      <text className="tl-scene__soft tl-booking-made__note" x="258" y="208" fontSize="17">
        {scene.fit(reminder, 206, 17)}
      </text>
    </SceneFrame>
  );
}
