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
    paper: (x: number, y: number, w: number, h: number) => <image href="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAAGGbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAACxpbG9jAAAAAEQAAAIAAQAAAAEAAANxAAAD8wACAAAAAQAAAa4AAAHDAAAAQmlpbmYAAAAAAAIAAAAaaW5mZQIAAAAAAQAAYXYwMUNvbG9yAAAAABppbmZlAgAAAAACAABhdjAxQWxwaGEAAAAAGmlyZWYAAAAAAAAADmF1eGwAAgABAAEAAADDaXBycAAAAJ1pcGNvAAAAFGlzcGUAAAAAAAAC+AAAA9QAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBBQwAAAAAE2NvbHJuY2x4AAEADQAGgAAAAA5waXhpAAAAAAEIAAAADGF2MUOBBRwAAAAAOGF1eEMAAAAAdXJuOm1wZWc6bXBlZ0I6Y2ljcDpzeXN0ZW1zOmF1eGlsaWFyeTphbHBoYQAAAAAeaXBtYQAAAAAAAAACAAEEAQKDBAACBAEFhgcAAAW+bWRhdBIACgcZZm9/T5VAMrUDFV0AgUTgAJQAnMnnotnKNNb1++0UuvwCf5uMkjvXHEKKkWaQwyYu7zSCjv38fSp4gi3PEdHjNW1qVL1k04JPd2wQkntux1c7xRQFYfc3Hz4QCBIyuSUSRC6Q65gTJf+xX7giiOoFalI4D0RGDShxX0weUVJUYMdvMhoqu84hPNlxm//8DzRgPFVhOluVHxIHqtIrZS0VYAIbqvERcsRIZSaU7jKQsRySnf5LfZaErrU/sObkh4lKMe3vf1WL/kJhrQC7rvuZRPF4x0OzqmEYRMGvhwnUvhMLRdmxC00FB4nIam2ht//Y288Am1Qx0x1HVaug1YI32m1Zu25lpNEUmpj2edw/C03ntADZyi81QOTUm/S5rl4TtmC1+EJtkfNVTXVlL3ktLg+0JJZeprJZ+wIp+vgnTCGSxQ/nib9uC+H3edlFUyZIHR6XP82I/qMBYMM/qoYNBbIbceXfgrkTnaDubQE5ytAwMJhxOO5Pzh9Ki9trF1IXiIJBGI0rSfV8VH8VXFUPlf2sVUZkQlMn80RTThY0kSWDLf17AoEKiMUl/zc8GK6j/a/Ephga0Z99zyrIobESAAoKGWZvf02yAhoNCDLiB0VYx4eGIYSAAIaQAAAAIADCAcIQRgLUgi4nUwA3/W2Kz5LM8ndu0GojHDMuxotVXcI3S17qF2b7mtRXy+VbQ1L3em2Rqzpiesd9HSCpKKK4GDuV4IwUVD+nKVFbipoEcXi8ArnkjL+St30F/wt1jpeV6xMUemqQHlHbDvwlGe8bPURGAMUO5BclFAk6JS/w2IYRbr9nmib9pEEY8q/t9h22gB4f85+Zo5h2apaJrjVZUuoTu4nXcnsCiFsBV8urhapeO8/C+KvZ7Mz0W7wjnRNoRQR4P4/t385DPppn961w4Bj4BT1yAuD+StPAUee+X+7hg3gYsrtTBcHxyiczLJR9w6dT3U5BIO3KhwsFJe2pHgATmhuTbuZ+96ic2hcrk3EcHL05MSdwfeU4caxTL1aQNYg1FdYEoBp0PHsmVFXPNMHiX3ElCk8adNazHZWR91YHJPL3lcy1vNKWiP9zPZoH7sWTiMvDdZW4waWPSZNWfL8LigvjZJc4PaXtE6QEqS6znNfjukxaQJw7ie+gDhkq4cyRu7hoJGYdWyMYJz1f3+0DyG6imeTzGowPCu5oACCtfgujTxxo3gOVjm3iCsbkl0iRBE9iyS1CjfVx9Aolm31tkpDSmCEMEqLw715JA10qOdtML7zzhyVEjO2QnOUfzDH02xVQdvyVw52b75IslLWSa/2+DyJMDOhu5H0xUP/V9SsstosIxTyKdicgXT5Fssxu02OD3LqvM2AKXttYtKVM8llNio9qK9SnDF50xi5T9Rg15QtZvLIwXp5PNh1TlKeJSZPjcJxz2c7QLHOtplEy/9QYY1AfTNmT20NTZXkJ2mbw3fRUKHAn84CZ76CS9pXhtfJHv+mi//uqw93z7Npf8EpLucTqBf7KnvgSSicNTNEzgzIepa+VHSazk4+Qx04Sbukz1awBTSAS5tNPmGPMJ+piJWNq69OCnq2mJxbpwhqp/iaFF1h+dT13YQdJbscL0/b9xTSdypFZv9Fq7VBYeUTxBwGlnz8UwzA4Cqtiz+x1tEcP5keaEEs0H5HP8LDyNfVx9vEsVwe6gR0lSwueLi7pDq6/l8AR8EZkLSlqHnd5BE0aYiNcsasvQrHm59DY3e29gcJiu22hfPi4Gu1SZ/f+eEhuXrODEkBu59guMx3UnJs1Bt7eMr7wzk1bjKxhDDIJRprILBIU6ed/EYd6LKQqYqyREgIl3uL5Qz5QFsqP7hfVEp7i5junSyTuX67nVYhZ4+5hd3P/ew4FQYkyf6il2SVq6Vz6rZkdxtAC7XjNLQQ0pmag/7YoZpmUahlaK/2zFjecTELJC0XGp0Q=" x={x - w * 0.05} y={y - h * 0.04} width={w * 1.2} height={h * 1.16} preserveAspectRatio="none" />,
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
  A card is held to a reader, the payment clears, and a receipt feeds out. The card then goes back
  to where it came from.
*/
const css = `
.tl-checkout-tap__amount { fill: #ffffff; }
.tl-checkout-tap__near { fill: none; stroke: #ffffff; stroke-width: 2.500; }
.tl-checkout-tap__check { fill: none; stroke: #4fe0a5; stroke-width: 6; stroke-linecap: round; stroke-linejoin: round; }
.tl-checkout-tap__card { isolation: isolate; } .tl-checkout-tap__hue { mix-blend-mode: multiply; }
@media (forced-colors: active) { .tl-checkout-tap { forced-color-adjust: auto; } }
${scene.main("checkout-tap", "#16263b")}`;

const motion = timeline("checkout-tap", 8)
  .keys("card", [[0, "transform: rotate(-7deg)"], [0.7, "transform: rotate(-7deg)", "cubic-bezier(0.5, 0, 0.1, 1)"], [2.3, "transform: translate(92px, 26px) rotate(3deg)"], [3.4, "transform: translate(92px, 26px) rotate(3deg)", "cubic-bezier(0.6, 0, 0.15, 1)"], [5.2, "transform: rotate(-7deg)"], [8, "transform: rotate(-7deg)"]], "transform-box: view-box; transform-origin: 126px 132px;")
  .pulse("near", [2.2, 2.75], 1.8, 1.1)
  .keys("amount", [[0, "opacity: 0; transform: translateY(58%)"], [0.4, "opacity: 0; transform: translateY(58%)", SOFT], [1.25, "opacity: 1; transform: none"], [3, "opacity: 1; transform: none", "cubic-bezier(0.4, 0, 0.6, 1)"], [3.38, "opacity: 0; transform: translateY(-58%)"], [8, "opacity: 0; transform: translateY(-58%)"]])
  .draw("check", 3.4, 0.8)
  .show("word", 3.8, "translateY(12px)", 1.3)
  .keys("feed", [[0, "transform: none"], [0.4, "transform: translateY(74px)"], [4, "transform: translateY(74px)", "cubic-bezier(0.3, 0, 0.3, 1)"], [5.9, "transform: none"], [8, "transform: none"]])
  .text();

export type CheckoutTapProps = Omit<ComponentProps<"div">, "children"> & {
  /** The amount on the screen and the receipt, already formatted. */
  amount?: string;
  /** The name printed on the card. */
  cardholder?: string;
  /** Shown on the screen once the payment clears. */
  paid?: string;
  /** Any CSS colour for the card. Dark blue when left out. */
  cardColor?: string;
  /** Read to screen readers in place of the picture. */
  label?: string;
  /** Name of the pause button that shows on hover and focus. */
  pauseLabel?: string;
};

export function CheckoutTap({ amount = "$48.00", cardholder = "MIA CHEN", paid = "Paid", cardColor, label, pauseLabel = "Pause animation", className, ...rest }: CheckoutTapProps) {
  const id = useId();
  const k = sceneKit(id);
  const styles = (
    <>
      <Tokens />
      <style href="tl-checkout-tap-e150c5de" precedence="tl">
        {css + motion}
      </style>
    </>
  );

  return (
    <SceneFrame {...rest} tone="coral" className={["tl tl-scene tl-checkout-tap", className].filter(Boolean).join(" ")} styles={styles} picture={label ?? `A card is tapped on a reader, ${amount} is paid, and a receipt prints.`} pauseLabel={pauseLabel}>
      {k.defs({}, (
        <>
          <clipPath id={`${id}-slot`}>
            <rect x="296" y="0" width="120" height="82" />
          </clipPath>
          <mask id={`${id}-hue`} maskUnits="userSpaceOnUse" x="18" y="59" width="230" height="164">
            <image href="data:image/webp;base64,UklGRpgEAABXRUJQVlA4WAoAAAAQAAAAWAEA9QAAQUxQSKoDAAARf6C4bRQ2xre3AyIiiIGHDZbfBw3K0/YpbqOfWPGpFSZX6RzUOZzcOPoHDNcw02kU2LP3xswyLPNomVdTpfJ1ybCMZrbmVzXd0Uy37c9sR/QfoiLbdZs5oCBV19w+rZp8AS0VlpAvEayj0P1thESocksh4dOxUNtW64TSVEptlIT/pxaaAIceeL/wgV0o2E0f2HZRnXnrtqPss+W+gu04Bcf2RqfoNeClUCw6juzDKXqjT5Te/NrQjH1rtTni3vc89dN22JirP7iMIEcNufyiyxiyxYgDD5cZhLaYCW+XGUYuGJD9h4Ekoe8rbxPOl0yZkeiK6HqGsWSbriEwLE3pMhhdYT05RpOknlY4qvX0w3FSzzAcDXrG4CjpVbpwtGkVZhhPIlqnJ0CiOuoBiWkNMyzWuD9kk7bYL0iHC+KirzgybREa9QWtbBP9AnUL5WB6mbkrknZBLp9Pl5lX0DDIoUpW7KNfQKoVXkUDPQ1SW8iraAtlUf59T9IIcyztAhxeHWLeQf1y4xi+M0lX4mlmiz5hrqZhfEqyokQ5WTgIcDlBo9wVyTLXUR/Ao+k+GmCOZ1yvqBPglgv0i1eYLnMDteKjfm1WiHF+ij4BuPyq/NpUBRFD5TV5Khn3GvgU5sTzFER1cksC5pZqeYuPKRf6BaC4vBmFDzCfpD58PiZv/8eUk6eoAXy61j8tb0ifKgcokEfT7eaPplM7CXnoj6Zds6b68TSUZYxOiAeZLZj/qCZD/bLyF5QPV8Q4cxLmwxV+mLktnHGBPhCsoxwDVUW/AFUK0xhQdeIiA9UW/3WCtTSqeaSxMd/Y+Gg+31jkyZyG8Yl1PkQB8jtP6kyormiwNx6iUO/v46DvhkA1WEHfx4XKhWkADaJYNmYmO5kdihtVB3YyV8Ca1U4mwYWGsBqcfbsw4x6GZoaTGSwroGFUPg5oFBWOBuwOlppQAOJ3FOo5QJrzjzbmH8k3Ksk3PtrY+B3jGMxkIY/44rYL1c/4JnPOW5a0Klt88fRyia4zSf18/M0oPlcwic0ViOrIYCXKcHRFtIzDUSKtjMDxlJ4BOE7qaYWjWs9FOJJ60mgKu8J6aAgMizR9BsZmXRkXza1IN4NQ1JEHZ3GCCOiLRQZkXRjaYibQczDsIjN5C4SjZIh4oYzgo4fJXA4+ZDtTO/ap1WQ2KaIQicrf5wodpSq3p6ynvF4qN3lfZyIke1CaU1pLqQ2oHam9pEJUoUcRkl2IkEgR1iz7b7klBFZQOCDIAAAAEBYAnQEqWQH2AD/N5vFzv7gzrKAoA/A5iWlu4XdhG0AJ7APfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32rAA/v+VAAAAAAAAAAAAAAA=" x="18" y="59" width="230" height="164" />
          </mask>
        </>
      ))}
      {k.sun(250, -40, 1.5)}
      <text className="tl-scene__huge tl-checkout-tap__word" x="28" y="288" fontSize={scene.sized(paid, 230, 74)}>
        {scene.fit(paid, 240, 74)}
      </text>
      <g clipPath={`url(#${id}-slot)`}>
        <g className="tl-checkout-tap__feed">
          <path d="M308 14l7 6 7-6 7 6 7-6 7 6 7-6 7 6 7-6 7 6 7-6 7 6 6-5V100H308Z" fill="var(--_paper)" />
          <text className="tl-scene__print tl-checkout-tap__sum" x="353" y="62" fontSize={scene.sized(amount, 78, 17)} textAnchor="middle">
            {amount}
          </text>
        </g>
      </g>
      <g clipPath={k.url("field")}>
        <image href="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAAGGbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAACxpbG9jAAAAAEQAAAIAAQAAAAEAAASTAAATRgACAAAAAQAAAa4AAALlAAAAQmlpbmYAAAAAAAIAAAAaaW5mZQIAAAAAAQAAYXYwMUNvbG9yAAAAABppbmZlAgAAAAACAABhdjAxQWxwaGEAAAAAGmlyZWYAAAAAAAAADmF1eGwAAgABAAEAAADDaXBycAAAAJ1pcGNvAAAAFGlzcGUAAAAAAAAB6wAAAskAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBBAwAAAAAE2NvbHJuY2x4AAEADQAGgAAAAA5waXhpAAAAAAEIAAAADGF2MUOBBBwAAAAAOGF1eEMAAAAAdXJuOm1wZWc6bXBlZ0I6Y2ljcDpzeXN0ZW1zOmF1eGlsaWFyeTphbHBoYQAAAAAeaXBtYQAAAAAAAAACAAEEAQKDBAACBAEFhgcAABYzbWRhdBIACgcZIn1WRyqAMtcFFF0AowWgAA8CfjY1Q2TtwCu3TjzEMrorjVdYe00xS4CBl7N9crg7swGDpDfszhEEHv/8u1TvYmKupIDDUGdi6uIMYYZei0iCrrB8neSCg/5trJ/HOunXJVo02bj7Y/QqgrClwn3CKSuuLjtmZnnN6Q6rAJOdIPpjskXt5KC/1FugnEKLJJ9X80s2UDxtN86m/niIA2Xz7dJ7uI5hIumc4UeTMQO+Ga+PdNZRsICOp0wWZXJgPXym+u33Dr3jO1loLvPxr3He0P5zZNn+PpcmY9KEfSvIpb3pksexbtNjTFH7iPKZx8UnCgY6RBe1mnjCd0h/IISkBQh4baX1jd8vENSwI9+30htB4oEHRPXEopfrRGA2WmDPF9aFVs9A7fXj2NTXa8x8/MY+Gijsa6XyPCwhMvh5cb8414oFDjoCHwzYuwscUHTi0A8M0MJ+DrmSItSHoi6Bp4xvwTCDm/5nwIC78DFmKjfVT7D6ZMQjKf6y+QAdA1VFemwKtCj2a9fovyySUNSomYOP8oKWMtV4HtGAg1Fyl5jyPWOH13CTPrCgI9G6GrUgY3Y1N4sNO7YjNulb4hRBQjAVNISFZFozRRaSiWvyDNWCDo/B2eD82OvpdJvMHPOMhuEHHz3NdOlHOhcaqMX0oP+4lRF5Sai/tlKiT8dSEvA/keWc++IPbF1qFUI8j9e3HL9FvAvwxtYFmJDXdXppyo5w0XKjg77HLj5Bn6r///N01y1OtNhI+nNQ98Q6pC0AtC7IvN9qX6wZ3f9qvvMRRdRtMQWFNgMJXyZOnIf7U9TXPSpwV0JCc06n4+qS+3QLnNxxSP5gVtRWhQTJ1FgJc+Vlr8ildLtWZv0885Bjg8XK0s9sGi02C4fCqCJKpyxOF1tZDoiYnVDgw5sqT88UQ2Zb26b7b3nutmAmkII/2aARBvGXhdHNSo1iEN1f4o/uBumeB1J+ZL71gurLFwtWcBIACgoZIn1WQ2QENBoQMrUmRVjHh4YhhZ5BppAAAA+0AJgFg9gjKuqz4guDdKbG5kuwIvWPnMJrLjjvoygOAY6Fuho77R03R/Q02AWZO5g+2qV9gIBzzmalJg5fbgL7ijxFrzH46i1lTGAfkD/WhmQssqK3E2hY8x8vjA7pzf0Ka+DAuc+2/YxDUKMPqym/7yUI+1bY6OQCD7p99L85wA1oCzi+XVVBMgZnp2R3LXCrM4/ndigXRb/eYKj6QRKMxMNMbdSmspmbVkSSqipyLeMK0dGkQ1cC+aVa1wM26odbr6bT4zpfG9vdcvu0mcR9XAPvAJJ4MjYo4JTa/Ki1WNQC4dRB7ZcF8YK+14k/zI9v/578+XBZZKNerboMoqa1YCfkRMO03F3/K4+7SB23O+JbQB4HL6sLygOVDxgGipXI/Ae/+aA+R9gjepipxCqCVpSBBrGNDxeEtsIM2FpflCHW0rFrEFNDIlScBIQQK8bQFctTHGvGsD3yzTbcAtB71dNy+wEH5mdUdJI2kJNMZk1lRCrm8ZcszrfHpvyZA1NaBZohGTiAxEN+Q0bv6vLHG4O16c+7pG46NXFEZj9jxiUE71QFr1pLBR1z15xf0HRC8gdBLzMsanRB/zAN/jCWGoiIrayQPU7vPIImdB8wCT9EgsNn2O4FjASra4yegC8fo+N3vH8zbj4v0lElY0c3AHPJNs5HLDFpgZF4s+zpGW3AsK7FmVjEtNAE5b3kVNiOGvfyK3JjitPmobZ5lcNQs9BQrV6cLoCzaUnURrR0AqBHH0ZcAxMlJDqYh+XV7O/X/DXIuM3eKsdj9G5bCowcKkHBr1holC3fB489w1Tudei63Dpq+MJvR8L+A2AsOG7lRYlDBqFyYQ5TDIZOIEabFy9T8BmB+TUlqV6iWZM8FS2z/oL8vI6eAgJJn/rJjfvd0799s48CpcQL8InnBt0V0Vk4E+ixnO0pnZI/wMpf5R0RIWYp8WKqpwjvWum1pYBCbnO2o6bvl5HeTIBaasDLE0R3odfnVu/AGWmg89wEt0nj0uzVbloUIEWRgHjHlFOMVoNL45bnqM6xneoDEcGQzP65Gq1Ck3upgCR6kGGjr104BSdhhurPj5wJ5M9BusvunLfPfbsta8wqWLS4EHK0768euzBp2KiPYPfP9MGe16t5NEteFghWmmt2fxtp6BqPjNboilJBTMTy0mEEWOuu13AVWwOcDnbbpQzlEn5mZL5mbFvXfMTrzb2PD0Z+5hXD6VykoOyllWx2usKTLazTpTTGc0TPx0Yid57WEcbNr0oLc7NIuzVNoDasRZ5eh8YreXBy+PoDagM2Y6i8DwdzdUIoIj9Y8y8PMspydBNztXH9i9JgCAEvZg3ZBSfq0XVIrpcgj1eGqEBsl1IusNDowVeIpPrCMtTCFlYFsJgCQfasnaKVwz4IQjGoEC39hGCAG9aWxUhBJv+yU3BXeFmsqtkMEVu50xq4lDvfALkxf/I+M4vRwbo3YNGSwb4Sdbc5oyAya0RyUfQ16Udt5Vh3fJUGJgONlUoCCgdDpj2k7cXxk+PcptN39sOUXl8KJTXO8UHQIWSOymHHtEkFgTFGJ6rTNfEjbEQNPtBOTxYuLXjVIn2d+0APHqKmsnT4dq+m8asLPX+CK8jx9yc8CVmDVxQx4G1+GMqzifkGTpO89gzQcLu5M3bDOr4FHj8llcxZVGA8Wo3KPEWsK0alL+4lRC9vWczFzydwVQyT/6yc1XyFtRZd3rLkkLC/TuqZlKD1PpfFCqz4OYMVxv8UqiLv8WL1PjQk9JlClroNyS4XDLPvpTRVb9kNaWtFA2AKxrrO61liRcDz59rwQNJ10sXEZSyo9eqW/26BttZd6B3g+0SGvQz2Zq9Z6MOX+M2CnREG0xxrW2jRq2uX4cMyDfWO7S1tfJS1Jpn4OefwsCBZVE1s1UsG1iK6DS00c4DcX8ceUFx3S/WOCMtbqSLpAQ1a1q3uQfv4RSwhUxOuXJbdEAeFs2R+9ghJkqQTk5CF9PtX4pDIles7O1j2exeLXP/k8Xkgw6rXWzwtq4+p1VPUx693DsjmBeqkaBJMSeSg7co3wqhn5CDajq955GfV0OlswXLOyL8MNhfu0KrPvD6+juACtxMLXMKsSUwDQ/o80joNwiqyw4IeDHAsybBxzr9jp3Ke5P8Q7dsxXZ4ArkIueZRJVJpJIC4sdkHBUA8Sf1iSjKx1R2FrMm3A7kQdPLrvtVPhUZiSjwHFS7J6We53GsjffaCJ1OX87Q1h3WWho37XKNygIvBsUIWZxFO+a3GSDoFC5iyGSKfL8WMds5nIc/8XF9CNy21MZEoKmsIX+D83mddg+6gTaqOD3cv4l43dJPFeS2D2QRAn4DBsYpXOIknsmcYyWBNgT/wS/dP+XkaKItm1dBZgFCRUQ/9NvPitkYpMhJI7b6MgFYoNAjQYfirCAmuw5anGkeefHhTZEmw+UZgCvJHdFFpPg9jCwwn4fn+Hfo2VyjArL7Edae40zQ+d4qc/B7aLugTnq5K56awIdrnf1sepQsiASiexs7x0z4FTIr/gng9L8BOOYv+z0CtO90wht+OA+5eRq7r8Z2dwekZWpBgIYV+ZWGdb8AMN3TjFiQg597/zB5XFRorJxEsH7YHI9lPe93o3PAuA8WFl9eUqGLcTmv1dUfpFi8fJCChh63Rq1T8vY/5Cv7LTh5lmc20K0zMK5yCoKUDhry0I9IqV/P1GPvSwtRzvcH+Wlz6tVjgW6gz0jIFSLsk6ODR5Fe5ed8+cmQii2ycgCCK3SbGjuiYkoI+F+SVtyQ24BOp/8kdcnw2PVuRKrp4OfLfSokws6QoUOCSPJJW8LHk3PO86OFK0V8lPoF2UKyuLogUzX1vxQbmeZlh0M2CRG96bHKAkAA7PCIuW48nNyyW4/WHprUZradun+KtGMFz3HCCmmB7Tx+VMG0P79cv3lK9eALvOanfWbxGVfDsYh10W3g76qF4zs2f6EuLHsN8tKoSwt1YPS6qqiNwEPQEPA23Q7Ne3m6bPcbMcYtnGIGCR8WH99wy4DCZhtyhcpOGjQhMqTjHFAHn86Z2aCv1IJ5u64ZkbXNnng7FShS31iWqRSu5V/1mfBjOCuug6jsieZqFF3BKMHrOCSImFurcUpsSuF6zYySS0IepgjPyp1TXA5FsAXlZbcKT79UoVE672CZkJhrfZsLSdpJG6EYJdClHKdBv8kmyg92d6mjFlMs/wfdZUxpRTdYKayRrrb6Udu6Ew2+vOfItk75VAMtJG4M77JttKhXWny9g7spu9vvRIaRuBmsAGh0Jiaw6GlOt4xEjsrzZcfi2LDZmbCOY6RjT4nMJxd5LmjIP3CS2WGIVAz3ZitliPebLTl3XTWOM/SXt8kakK6vP6QNdSuOCAvpR570Xjhq9dDbDxdoBlLQGghptgDGTfq5gDBgbWSgDCAt/CBtldV0VFVGIw1GQ3sEJbwrbn8QD5N7e60UgAHUhm+wjGIsQfVs/2wFm9LDkWRTthJlJ1Ox+VMMi1z9KxqtTfWcPX4A/6U6q+XLkBh0nCNkv911xfazk4MG9rRyeTWqUh8SG08+87j+ZKfAH49U4AOLZqGGR+HRHcpBZ++ZtpTT5p+opHUyfiZGtMzJ+QIjxv9aH1+M5bH/1HOcrjLpVaoNJ8JwAMc3E8G7QK2aSaLEmNkNzfsYubKpZdPZ6gkYIXM8NyYz+NzLYnTC+IkrAGKNPl9LnevewxGjwhgxRGQwdAs44zqrx7RXu4iA3BMnAB78uBugnxNOeBbIcXxmiZy+UrudO4RfqzxpxtTyHHCPoThuQyCSn+nri/xqLkqlsRO3+ZVH9AUFj86IwF4M05k6ZNyLJ76INY0qP8nojtNYF96rhwhTI8PrvwfmQsn9WvruuBhJKtMRT/Q6z1QxfiiDULONTj4fWWHOOGOMHxuzLsEDUPVroZ86lxx9+UmEOTujZ3VsVd6wENzRW7Im/QOnQow2nc+ezO7YT6iMb5oiKlvMHOjQXhKfOB9ehXsA4iNDu42ifhIH8oAGUrKY3jOiwaYEZgY8x753rPeVNnqSrZ1p3S8B03zVpz2GpLNYwpxO9QXFtXBasKSQBHf4GDsx73Y3vY8/UZOyztJ1S7NFk4ug4SYgxXPeMNNvShaEJehQq7/eF7fPIt4yh209zlfIWoXhanbN7LXxAa8FgdsvV3SofUc+6xmmdgXbbHk0UTzGNGHsYm2ex5iRuawKS08NnDeZNKfuo5b9p90chD0UBS1JzqHPbXZ2x93eTURKgCCicWEG1RQQCsuBdINgD4GnbAHsxoufHzd0R6iEjPYinaA2imAZXdmqog1yseNwT5MR3wYRNbBfU76mrW75BZ6bf14m2peiV/MPKIuvdTj6NrqAD43z7sCXEHSJjwOljbypDWVTneU6mn6Te0CcO+SzcRvfcacdNVdQkwnu2aS7OFdBapmYSMSMT3zfezSaMyNUGaTiEGROaHl2XdvS00otSQYi1lys50mVmcsDEa03oDqvcY8hBJmNuIrwqbFxk6cGTn7xbjq0sKkP8QRlTSqKoj+uU1xlnZALsoJ3PgHVeYV3QLPI7iSBf1vWZSdUNWRl+jbQIRlb+nDqOwYZ6jUz46JapQ84iWXlAJMAqt15pMA36C24T+YMuUSo9ZXs2rOrrDl67SAmWc6sh6Zk3GUVN3qLle9KaDMEV53My3NO1GhvdxVftdb3wd4R3727sLvALMfY6m8kEaqAjMVvf3MlpV/QruNHQVybH+/L7CgjPiuWIzP1Vaz4K2ce6fjovrZXDrSCu7xgX38MzY89+0R6bjctF73MTSXA7yKrCKOn/peMs/1VN+7oPzpDD6GwTPaU7OHz5dXAceSiJefTb0J/E08Sz0V9SL2UYzwCa5dhA6ycez4Iu4mDI9a+i/LeMPNO2j+TLnQFyNVL3fpOe2NMgfgcKCCJcc8byfsM1Imfnauiu2/MQ3+wKEz174qbtLBF/bxvR1dJoq5mq0S/kpIqqdxH00nkUhKzOSbyOsuxO7R4iXwxqd2HHhCFxVuH9esIRTM8uY+yMzAxZjwJfkKO8gQXFKyVtrn1yM+T2IBLSPbFFRjBnJwrXCNQeEVmbdldwj02Qq/8VwQbih4g/i3ryQD0rWWYfPI5Ofc6YUPmIZdaF1pVequZxCK8VMwdCk/oPGMcIwT2B8g4Owry0qd/UNAPagR4asc4eqHsKbE04LHnuja7gi+3hofxKCp9sHpYpL40yqpdI+MBFNtV/S19d6Q+vuqNNmOhL1UftuNy9hUCPaVCWSrKduToEL/9yYvkwSU2WynomosGRuQCutXE4PFfhMvYT2v7r0sUVS8E2XICQfSUCmi1em2HUYzTQ2umgJfwKlO3KzDqgRVX+4+FBWM6V5y0NaEMxj4eJET7dKwN8mnmFPD79SHv47QFAwJfctr97/JX/Tblnxe6uS29RV9qJB5IXSQ6i6Pjx5oqtDgP8u4xDq1wJqDyuKT7b9efgX/2O7XJ9xl7K4guRV0ovpiyzGit7Sq1GotCjubWOnJIalzWslx3l78Yd2A+N73cIFyJN/y0aOekwc0Kn48MxNchlUAZf2g7ygWV7TZq5oi3UZzm22LtLI6QZMhHYpxiDUl41Zn6Q89CPKn7XIojpWRNgekeA2xbfWNQuI0hmbXVhBw/yTSJNfxN8R5jlM/VzIOYPNZvc7oX3LLFZj2hIfc40RkYPGd+8iAPYuksxHtC1wefHKEPGT8e0lqIlwHgJSMwKqdSCWJfFQ//lUTquIWdlKIYYjlIhyr706hTd64uBYZe8bIbtt26tJErcxuPJOfjfZQArzwSIIao8Bp847dnBg1FhlCnG+jYq20OlDN5N7OEjZAeBIiZHsxeOBBbzJPa4LMR/mFDlcwUQGVKp6tPwO+uXEj4kDSDhV+Mli+/MnDZzqD0FmU62PvYrm9rYPBxvWSnSCoWiPKfziK3PRAWcjETSJDqi/cvVEjREHQDGB7lM5GqhlyobbC8w1L7/4mwF+HRrmLOkp6r4/jtI8sHxMdOCXDHmHUTVmOh8zGRutgF4iAa5AkNE7M/jImLV4avpxZe7JES+18lT0iNQ0pZaOLflVB40c1ApxJr2TlHQ5AhkWwjZVi48x4VLIKJDsPzLC7ARm1fCspZtC4PhxfCXhXI4uaRJOgY9Pbr/zvj7C66y1z38arEcSbAXsqUAn1ogpcs0yzOy8zMnOvn2diNe59Hl9nLYoMu5juQ/Pf4rKF6Qo9y8niKkLL9bzcD3tgtfvU2z5btxf8q0g88ZGig+dgo3smcaYo9OG3+xFaQ3EoAPyXYSXGrLhp5+vwc72bVlXWKqCVu7JVAizmpDeI7kIsmKX9inKPRITomgphPaIe88nXrPgmukrnNC7TtgD4sSjbxQ16/DBoqCBv2x6KHL+u8UNgieoBXms7ykskh00c6jcOqcDz7rp0Itjuh/E2HsA5NwppIGrLzt6PCC0BjIGP5NEpqpt2G/emXFBqa37TRWhKf0SyUaNPufZ5pOi2hANq6rTfSvG/PyCVrwTPEGQ1MaEQisg+1TXQqpUVy6y" x="273" y="62" width="186" height="270" />
      </g>
      <text className="tl-scene__print tl-checkout-tap__amount" x="353" y="153" fontSize={scene.sized(amount, 96, 25)} textAnchor="middle">
        {amount}
      </text>
      <path className="tl-checkout-tap__check" d="M332 145l14 14 28-31" pathLength="1" />
      <g className="tl-checkout-tap__card">
        <circle className="tl-checkout-tap__near" cx="188" cy="97" r="24" />
        <image href="data:image/avif;base64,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" x="18" y="59" width="230" height="164" />
        <rect className={cardColor ? "tl-checkout-tap__hue" : "tl-scene__main tl-checkout-tap__hue"} x="18" y="59" width="230" height="164" fill={cardColor} mask={`url(#${id}-hue)`} />
        <text className="tl-scene__on-main" x="46" y="172" fontSize="17">
          {scene.fit(cardholder, 156, 17)}
        </text>
      </g>
    </SceneFrame>
  );
}
