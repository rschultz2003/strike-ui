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
  Three things land on a shelf one after another. The total adds itself up, and the edge of the shelf
  fills as far as the free shipping amount says it should.
*/
const css = `
.tl-cart-build__free { fill: var(--_on); font-weight: 550; letter-spacing: -0.02em; }
@media (forced-colors: active) { .tl-cart-build { forced-color-adjust: auto; } }
${scene.main("cart-build", "#0c1a2b")}`;

const REST = "transform: translateX(calc((var(--_f3) - 1) * 100%))";
const lands = (at: number): Step[] => [[0, "opacity: 1; transform: none"], [0.4, "opacity: 0; transform: none"], [0.41, "opacity: 0; transform: translateY(-34px)"], [at, "opacity: 0; transform: translateY(-34px)", SOFT], [at + 0.35, "opacity: 1", SOFT], [at + 1.2, "opacity: 1; transform: none"], [9, "opacity: 1; transform: none"]];
const motion = timeline("cart-build", 9)
  .keys("item-0", lands(0.7))
  .keys("item-1", lands(2.4))
  .keys("item-2", lands(4.1))
  .show("row-0", 1.1, "translateY(6px)")
  .show("row-1", 2.8, "translateY(6px)")
  .show("row-2", 4.5, "translateY(6px)")
  .count("total", [0.2, 1.5, 3.2, 4.9])
  .keys("fill", [[0, REST], [0.4, "transform: translateX(-100%)"], [1.4, "transform: translateX(-100%)", SOFT], [2.7, "transform: translateX(calc((var(--_f1) - 1) * 100%))"], [3.1, "transform: translateX(calc((var(--_f1) - 1) * 100%))", SOFT], [4.4, "transform: translateX(calc((var(--_f2) - 1) * 100%))"], [4.8, "transform: translateX(calc((var(--_f2) - 1) * 100%))", SOFT], [6.3, REST], [9, REST]])
  .roll("ship", [0.2, 6])
  .press("pay", [7.1], 0.95)
  .text();

export type CartBuildProps = Omit<ComponentProps<"div">, "children"> & {
  /** The three products, in the order they are added. */
  items?: [CartBuildItem, CartBuildItem, CartBuildItem];
  /** What someone has to spend to get free shipping, written like the prices. The bar fills to match. */
  goal?: string;
  /** Four totals: empty, then after each product. Added up from the prices when left out. */
  totals?: [string, string, string, string];
  /** Heading of the cart. */
  title?: string;
  /** The words before the goal, over the bar while it fills. */
  progress?: string;
  /** Line over the bar when the goal is reached. */
  unlocked?: string;
  /** The words after what is still missing, shown when the goal is not reached. */
  short?: string;
  /** Text of the button. */
  button?: string;
  /** Read to screen readers in place of the picture. */
  label?: string;
  /** Name of the pause button that shows on hover and focus. */
  pauseLabel?: string;
};

export type CartBuildItem = {
  /** Product name, up to about 13 characters. */
  name: string;
  /** Price, already formatted. */
  price: string;
  /** Address of a square product photo. Leave out to use the drawn product. */
  image?: string;
};

export function CartBuild({ items = [{ name: "Slow roast", price: "$32" }, { name: "Fig candle", price: "$28" }, { name: "Stone mug", price: "$24" }], goal = "$75", totals, title = "Your cart", progress = "Free shipping over", unlocked = "You’ve got free shipping", short = "away from free shipping", button = "Check out", label, pauseLabel = "Pause animation", className, style, ...rest }: CartBuildProps) {
  const id = useId();
  const k = sceneKit(id);
  const styles = (
    <>
      <Tokens />
      <style href="tl-cart-build-ff292e77" precedence="tl">
        {css + motion}
      </style>
    </>
  );
  const sums = items.reduce<number[]>((list, item) => [...list, list.at(-1)! + scene.amount(item.price)], [0]);
  const shown = totals ?? sums.map((n) => scene.like(items[0].price, n));
  const needed = scene.amount(goal);
  const filled = sums.slice(1).map((n) => (Number.isFinite(n / needed) ? Math.min(1, n / needed) : 1));
  const reached = filled[2]! >= 1;
  const lines = [`${progress} ${goal}`, reached ? unlocked : `${scene.like(goal, needed - sums[3]!)} ${short}`];
  // A bag of coffee, a candle and a mug, each standing on the bottom of an 88 by 88 square.
  const goods = [
    <image key="bag" href="data:image/avif;base64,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" x="13" y="-5" width="62" height="93" />,
    <image key="candle" href="data:image/avif;base64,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" x="-7" y="-8" width="128" height="102" />,
    <image key="mug" href="data:image/avif;base64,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" x="-9" y="-8" width="142" height="102" />,
  ];

  return (
    <SceneFrame {...rest} style={{ "--_f1": filled[0]!.toFixed(3), "--_f2": filled[1]!.toFixed(3), "--_f3": filled[2]!.toFixed(3), ...style } as CSSProperties} tone="amber" className={["tl tl-scene tl-cart-build", className].filter(Boolean).join(" ")} styles={styles} picture={label ?? `${items.map((i) => i.name).join(", ")} go into a cart. The total reaches ${shown[3]}: ${lines[1]}.`} pauseLabel={pauseLabel}>
      {k.defs({}, (
        <clipPath id={`${id}-bar`}>
          <rect x="30" y="213" width="420" height="6" rx="3" />
        </clipPath>
      ))}
      <text className="tl-scene__soft" x="30" y="40" fontSize="18">
        {scene.fit(title, 220, 18)}
      </text>
      {k.count("total", shown, { of: "tl-cart-build", x: 27, y: 107, size: scene.sized(shown[3]!, 270, 72), className: "tl-scene__huge" })}
      <g className="tl-cart-build__pay">
        <rect className="tl-scene__main" x="318" y="30" width="132" height="46" rx="23" />
        <text className="tl-scene__on-main" x="384" y="59" fontSize="17" textAnchor="middle">
          {scene.fit(button, 116, 17)}
        </text>
      </g>
      {items.map((item, i) => (
        <g key={i} className={`tl-cart-build__item-${i}`}>
          <g transform={`translate(${30 + i * 146} 122)`}>
            <g id={`${id}-art-${i}`}>{item.image ? <image href={item.image} x="0" y="0" width="88" height="88" preserveAspectRatio="xMidYMid slice" /> : goods[i]}</g>
          </g>
        </g>
      ))}
      <g clipPath={k.url("field")}>
        <image href="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAAGGbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAACxpbG9jAAAAAEQAAAIAAQAAAAEAAAKKAAACggACAAAAAQAAAa4AAADcAAAAQmlpbmYAAAAAAAIAAAAaaW5mZQIAAAAAAQAAYXYwMUNvbG9yAAAAABppbmZlAgAAAAACAABhdjAxQWxwaGEAAAAAGmlyZWYAAAAAAAAADmF1eGwAAgABAAEAAADDaXBycAAAAJ1pcGNvAAAAFGlzcGUAAAAAAAADpwAAAH8AAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBAAwAAAAAE2NvbHJuY2x4AAEADQAGgAAAAA5waXhpAAAAAAEIAAAADGF2MUOBABwAAAAAOGF1eEMAAAAAdXJuOm1wZWc6bXBlZ0I6Y2ljcDpzeXN0ZW1zOmF1eGlsaWFyeTphbHBoYQAAAAAeaXBtYQAAAAAAAAACAAEEAQKDBAACBAEFhgcAAANmbWRhdBIACgYYJbpv3KoyzwFE6AIOLwC6OB3bVN9f9cHBYdPNfjIB7XxElp33//I450jV7V1caDrIYh5OO9kfwr/TAkEc1vp5Jmt2OlLZaojf0pTnaoUDhnaOZu1qLzWPT29kIlst65eWUhPwL/zLy4YdFR9Q6Lm2S/Qa6TE4EKahKAwzKqu4VLchvtASIEYhCknuBgSG9EFl7woXZcjIP5djK3YyxX0l9BDriYlXzGuhVTdk1s4BQFdgFv9dAnVWNONGKbyaOLDUYl6ceBdFZA91qg+3jMBR0g7GPzbU86YSAAoKGCW6b82QENBoQDLxBBIx4eGIYQMEAaQAAAAI490+0QciF1wFWyJ/7////9LXC/JNIhzUUio9xzISzV5N70RRFR7Fk2Om9ZBREy2wv2xzh6pUbvZNrDCM6EQNRwC9EjTgNYdEU7RMVgt4rH/au2R9AREHcRZ6DIJwXJXEMpROTXKLHFcODvG4iQDN33qL0Ee2CBuYPpJXYPHurF7avNQygNA9BnqcHxMB3uCpq4vO57lLU+vnCKQtAyEoKl4uwZOFuWvViA0/ISfe8TQkH6J1fFofSUPOAtG1H/80W1hMbU9tfW+uz1+tCVya+cjWoK1ipEHD5BJgDsWenI8ZR3W/J3R0HKwQE3KcMux+JNEzyfPlPnSVLpUSkhEcn9lwhgIGOW0J5yMmO0z9dTqzH/oYOp+D2skTQS5QKs6UJ/MpR1U3XcP25K6hB8Zkmk2p55iSbuwIGLl+wh8t4+QZ1sYkHfOLtNcE/7sRkn3Q66tLnv2xZNjxPra9UGZl3uMFQPAQfiisjP5HOW+5M/YIDdP/tXnljy/oUHM1U/He/E+YN6WCZtd+KvqiBkUrklwEpti2dpxCd8SMi59AMJo0CNEMEquQiz57gQ+KMYDTe5Og36K8f4KIrvMuFRyRUeNLfQQf6OOLbPeSbJBy19FSZ2yKDkhLkIZ6ZPXfOVTOaBd9+ues0QEqBRPfDeBRC6+IwvMKqi+Vzg8jHR1HXgE/K+h5Eke3g9Dfh6WGRkkS72iYMnNlL2aOpwoNoWx/+9ky5LIITqeiPvY/QxJyYNZM4415HCCkcCp8BdwldDdNZZ5ItUkN3Y3YGvS+Yc3wbcMvyd5m4jE1+qPHnLE5PcfBgIA=" x="-24" y="208" width="640" height="48" preserveAspectRatio="none" />
      </g>
      <rect x="30" y="213" width="420" height="6" rx="3" fill="#dfe3e6" />
      <g clipPath={`url(#${id}-bar)`}>
        <rect className="tl-scene__main tl-cart-build__fill" x="30" y="213" width="420" height="6" />
      </g>
      {items.map((item, i) => (
        <g key={i} className={`tl-cart-build__row-${i}`}>
          <text className="tl-scene__strong" x={30 + i * 146} y="250" fontSize="17">
            {scene.fit(item.name, 130, 17)}
          </text>
          <text className="tl-scene__soft" x={30 + i * 146} y="271" fontSize={scene.sized(item.price, 110, 17)}>
            {item.price}
          </text>
        </g>
      ))}
      {lines.map((line, i) => (
        <text key={i} className={i ? "tl-cart-build__free tl-cart-build__ship-1" : "tl-scene__soft tl-cart-build__ship-0"} x="30" y="302" fontSize="18">
          {scene.fit(line, 420, 18)}
        </text>
      ))}
    </SceneFrame>
  );
}
