// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useRef, useState } from "react";
import type { ComponentProps, CSSProperties, PointerEvent, ReactNode } from "react";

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

// @tl:shared ticker
// A number that rolls when it changes, one place at a time, the way a counter does. Every place is a
// strip of the ten digits behind a small window with soft edges. The strips slide, the furthest left
// a little later. A number that gets longer or shorter opens or closes its places. With less motion
// asked for, the old number fades into the new one. Screen readers get the plain value.
const tickerCss = `
.tl-ticker { display: inline-flex; white-space: pre; font-variant-numeric: tabular-nums; }
.tl-ticker__row { display: inline-flex; align-items: baseline; }
.tl-ticker__c { display: inline-grid; grid-template-columns: 1fr; margin-block: calc((1lh - 1.4em) / 2); overflow: clip; transition: grid-template-columns 420ms cubic-bezier(0.23, 1, 0.32, 1), opacity 240ms ease; }
.tl-ticker__c > span { display: block; min-inline-size: 0; block-size: 1.4em; line-height: 1.4; }
.tl-ticker__c[data-gone] { grid-template-columns: 0fr; opacity: 0; }
@starting-style { .tl-ticker[data-on] .tl-ticker__c { grid-template-columns: 0fr; opacity: 0; } }
.tl-ticker__d { overflow: clip; -webkit-mask-image: linear-gradient(#0000 4%, #000 20%, #000 80%, #0000 96%); mask-image: linear-gradient(#0000 4%, #000 20%, #000 80%, #0000 96%); }
.tl-ticker__s { display: block; transform: translateY(calc(var(--n) * -10%)); transition: transform var(--_roll, 500ms) cubic-bezier(0.23, 1, 0.32, 1) calc(var(--p) * var(--_roll-gap, 28ms)); }
.tl-ticker__s > i { display: block; block-size: 1.4em; font-style: normal; text-align: center; } .tl-ticker__s > i::before { content: attr(data-n); }
@media (prefers-reduced-motion: reduce) { .tl-ticker__s { transition: none; } .tl-ticker__c { transition-property: opacity; } }
`;
const DIGITS = [..."0123456789"];

function Ticker({ value }: { value: string }) {
  // The sign and the unit stay where they are. Only what is between the first digit and the last one rolls.
  const [, lead = "", middle = "", tail = ""] = /^(\D*)(.*?)(\D*)$/s.exec(value) ?? [];
  const chars = [...middle];
  // The most places it has had. The spare ones stay, closed, so a shorter number closes up instead of jumping.
  const [most, setMost] = useState(chars.length);
  if (chars.length > most) setMost(chars.length);
  const last = useRef<Record<number, string>>({});
  const [on, setOn] = useState(false);
  useEffect(() => setOn(true), []);
  return (
    <span className="tl-ticker" data-on={on || undefined}>
      <style href="tl-ticker-92e2d63a" precedence="tl">
        {tickerCss}
      </style>
      <span className="tl-sr">{value}</span>
      <span aria-hidden="true" className="tl-ticker__row">
        {lead && <span>{lead}</span>}
        {Array.from({ length: Math.max(most, chars.length) }, (_, n) => {
          const place = Math.max(most, chars.length) - n;
          const ch = chars[chars.length - place];
          if (ch !== undefined) last.current[place] = ch;
          const shown = ch ?? last.current[place] ?? "";
          return (
            <span key={place} className="tl-ticker__c" data-gone={ch === undefined ? "" : undefined}>
              {DIGITS.includes(shown)
                ? <span className="tl-ticker__d"><span className="tl-ticker__s" style={{ "--n": shown, "--p": Math.min(6, place - 1) } as CSSProperties}>{DIGITS.map((d) => <i key={d} data-n={d} />)}</span></span>
                : <span>{shown}</span>}
            </span>
          );
        })}
        {tail && <span>{tail}</span>}
      </span>
    </span>
  );
}
// @tl:end ticker

const css = `
.tl-product-card { display: grid; gap: 20px; min-inline-size: 0; }
.tl-product-card__media { position: relative; aspect-ratio: 4 / 5; border-radius: var(--_r); background: var(--_sunken); overflow: clip; display: grid; place-items: center; }
/* The picture leans a little toward the pointer, as if you tilted it to look. */
.tl-product-card__image { grid-area: 1 / 1; inline-size: 100%; block-size: 100%; display: grid; place-items: center; transition: transform 300ms var(--_soft), opacity 200ms ease; }
.tl-product-card__image > :is(img, svg, picture) { inline-size: 100%; block-size: 100%; object-fit: cover; display: block; }
@media (hover: hover) and (pointer: fine) { .tl-product-card:hover .tl-product-card__image { transform: translate(calc(var(--_px, 0) * -8px), calc(var(--_py, 0) * -6px)) scale(1.05); transition: transform 300ms var(--_soft), opacity 200ms ease; } }
@starting-style { .tl-product-card__image[data-animate] { opacity: 0; transform: scale(1.04); } }
.tl-product-card__badge { position: absolute; inset-block-start: 16px; inset-inline-start: 16px; padding-block: 6px; padding-inline: 16px; border-radius: 999px; background: var(--_bg); font-size: 0.9375rem; font-weight: 500; }
.tl-product-card__save-btn { appearance: none; margin: 0; padding: 0; border: 0; cursor: pointer; position: absolute; inset-block-start: 8px; inset-inline-end: 8px; display: grid; place-items: center; inline-size: 44px; block-size: 44px; border-radius: 999px; background: var(--_bg); color: var(--_fg); transition: color 160ms ease; }
.tl-product-card__save-btn[aria-pressed="true"] { color: var(--_danger); }
.tl-product-card__heart { fill: currentColor; fill-opacity: 0; stroke: currentColor; transition: fill-opacity 160ms ease; }
.tl-product-card__save-btn[aria-pressed="true"] .tl-product-card__heart { fill-opacity: 1; }
.tl-product-card__body { display: grid; gap: 10px; }
.tl-product-card__title { margin: 0; font-size: 1.375rem; font-weight: 550; letter-spacing: -0.03em; line-height: 1.1; text-wrap: balance; }
.tl-product-card__title a { color: inherit; text-decoration: none; }
.tl-product-card__title a:hover { text-decoration: underline; text-underline-offset: 3px; }
.tl-product-card__rating { display: flex; align-items: center; gap: 4px; color: var(--_muted); font-size: 0.9375rem; }
.tl-product-card__rating svg { color: var(--_fg); }
.tl-product-card__rating strong { color: var(--_fg); font-weight: 550; }
.tl-product-card__prices { display: flex; align-items: baseline; flex-wrap: wrap; gap: 8px; }
.tl-product-card__price { font-size: 1.25rem; font-weight: 500; letter-spacing: -0.025em; }
.tl-product-card__was { color: var(--_muted); font-size: 1rem; text-decoration: line-through; }
.tl-product-card__save { color: var(--_live); font-size: 1rem; }
.tl-product-card__stock { margin: 0; color: var(--_live); font-size: 1rem; }
.tl-product-card__options { display: flex; flex-wrap: wrap; align-items: center; gap: 4px; border: 0; margin: 0; margin-inline-start: -4px; padding: 0; min-inline-size: 0; }
.tl-product-card__option { appearance: none; position: relative; margin: 0; padding: 0; cursor: pointer; inline-size: 34px; block-size: 34px; border: 0; border-radius: 999px; background: none; display: grid; place-items: center; }
.tl-product-card__swatch { inline-size: 26px; block-size: 26px; border-radius: 999px; background: var(--_swatch, var(--_line-strong)); box-shadow: inset 0 0 0 1px var(--_ring); transition: transform 300ms var(--_soft); }
.tl-product-card__option::after { content: ""; position: absolute; inset: 1px; border-radius: 999px; box-shadow: 0 0 0 1.5px var(--_fg); opacity: 0; transition: opacity 200ms ease; }
.tl-product-card__option[aria-checked="true"]::after { opacity: 1; }
.tl-product-card__option[aria-checked="true"] .tl-product-card__swatch { transform: scale(0.8); }
.tl-product-card__option:hover .tl-product-card__swatch { transform: scale(0.9); }
.tl-product-card__chosen { display: grid; margin-inline-start: 6px; color: var(--_muted); font-size: 0.9375rem; }
.tl-product-card__chosen > span { grid-area: 1 / 1; justify-self: start; transition: opacity 200ms ease; }
@starting-style { .tl-product-card__chosen > span[data-animate] { opacity: 0; } }
.tl-product-card__chosen > [data-under] { opacity: 0; animation: tl-product-card-under 160ms ease both; }
@keyframes tl-product-card-under { from { opacity: 1; } to { opacity: 0; } }
.tl-product-card__action { display: grid; min-block-size: 52px; }
.tl-product-card__add, .tl-product-card__stepper { grid-area: 1 / 1; min-block-size: 52px; border-radius: 999px; transition: opacity 200ms ease; }
.tl-product-card__add { appearance: none; margin: 0; border: 0; cursor: pointer; font: inherit; font-size: 1.0625rem; font-weight: 500; letter-spacing: -0.01em; display: flex; align-items: center; justify-content: center; background: var(--_accent); color: var(--_on-accent); transition: opacity 200ms ease, background-color var(--_dur) ease; }
.tl-product-card__add:hover { background: color-mix(in srgb, var(--_accent) 82%, var(--_bg)); }
.tl-product-card__add:disabled { cursor: default; opacity: 0.45; }
.tl-product-card__stepper { display: grid; grid-template-columns: 52px minmax(0, 1fr) 52px; align-items: center; box-shadow: inset 0 0 0 1px var(--_line-strong); }
.tl-product-card__step { appearance: none; margin: 0; padding: 0; border: 0; background: none; color: inherit; cursor: pointer; inline-size: 52px; block-size: 52px; border-radius: 999px; display: grid; place-items: center; transition: opacity var(--_dur) ease; }
.tl-product-card__step:hover { opacity: 0.55; }
.tl-product-card__step:disabled { cursor: default; opacity: 0.35; }
.tl-product-card__count { text-align: center; font-size: 1.0625rem; font-weight: 500; }
.tl-product-card__count > span + span { color: var(--_muted); font-weight: 400; margin-inline-start: 6px; }
.tl-product-card__total { color: var(--_muted); font-weight: 500; margin-inline-start: 8px; }
/* The button and the stepper trade places: one settles in as the other lets go. */
@starting-style { .tl-product-card__add[data-animate], .tl-product-card__stepper[data-animate] { opacity: 0; } }
.tl-product-card__add[data-leaving], .tl-product-card__stepper[data-leaving] { opacity: 0; }
@media (pointer: coarse) { .tl-product-card__option { inline-size: 44px; block-size: 44px; } }
@media (forced-colors: active) { .tl-product-card__add, .tl-product-card__stepper, .tl-product-card__save-btn, .tl-product-card__badge { border: 1px solid CanvasText; } .tl-product-card__option[aria-checked="true"]::after { box-shadow: 0 0 0 2px Highlight; } .tl-product-card__swatch { forced-color-adjust: none; } }
`;

export type ProductOption = {
  /** Name of the option, for example a colour. Read by screen readers and shown when chosen. */
  name: string;
  /** Any CSS colour for the swatch. */
  swatch?: string;
  /** The picture for this option. The frame fades to it when the option is chosen. */
  image?: ReactNode;
};

export type ProductCardLabels = {
  add: string;
  soldOut: string;
  inCart: string;
  increase: string;
  decrease: string;
  options: string;
  /** Name of the heart button before it is pressed. */
  saveForLater: string;
  /** Name of the heart button once pressed. */
  saved: string;
  /** `{count}` is replaced. Shown when stock is low. */
  lowStock: string;
  /** `{rating}` and `{count}` are replaced. */
  rating: string;
  /** `{percent}` is replaced. */
  save: string;
};

const LABELS: ProductCardLabels = { add: "Add to cart", soldOut: "Sold out", inCart: "in cart", increase: "Add one more", decrease: "Remove one", options: "Colour", saveForLater: "Save for later", saved: "Saved", lowStock: "Only {count} left", rating: "Rated {rating} out of 5 from {count} reviews", save: "Save {percent}" };

export type ProductCardProps = Omit<ComponentProps<"article">, "children" | "title"> & {
  /** Product name. */
  title: string;
  /** Current price. */
  price: number;
  /** Earlier price. When higher than `price` it is struck through and the saving is shown. */
  compareAt?: number;
  /** ISO 4217 currency code. */
  currency?: string;
  /** The picture: an img, picture or svg element. It fills a 4 by 3 frame. An option's own picture takes its place when chosen. */
  image?: ReactNode;
  /** Short flag over the picture, for example "New". */
  badge?: ReactNode;
  /** Average rating from 0 to 5. */
  rating?: number;
  /** Number of reviews behind the rating. */
  reviews?: number;
  /** Variants to choose between, shown as swatches. */
  options?: ProductOption[];
  /** Controlled name of the chosen option. */
  option?: string;
  /** Chosen option when uncontrolled. Defaults to the first. */
  defaultOption?: string;
  /** Called with the name of the option the person picks. */
  onOptionChange?: (name: string) => void;
  /** Controlled number in the cart. Zero shows the add button; more shows the stepper. */
  quantity?: number;
  /** Number in the cart when uncontrolled. */
  defaultQuantity?: number;
  /** Called with the new number in the cart. */
  onQuantityChange?: (quantity: number) => void;
  /** Most that can be added. Zero marks the product sold out. */
  max?: number;
  /** Units left. At or under `lowStockAt` a warning line is shown, and it caps what can be added. */
  stock?: number;
  /** The stock level at which the warning appears. */
  lowStockAt?: number;
  /** Controlled state of the heart button. Passing this, `defaultSaved` or `onSavedChange` shows the button. */
  saved?: boolean;
  /** State of the heart button when uncontrolled. */
  defaultSaved?: boolean;
  /** Called when the person saves or unsaves the product. */
  onSavedChange?: (saved: boolean) => void;
  /** Makes the title a link to the product page. */
  href?: string;
  /** BCP 47 locale for number formatting. Fixed by default so server and client render the same text. */
  locale?: string;
  /** Translated button text and accessible names. */
  labels?: Partial<ProductCardLabels>;
};

export function ProductCard({ title, price, compareAt, currency = "USD", image, badge, rating, reviews, options, option, defaultOption, onOptionChange, quantity, defaultQuantity = 0, onQuantityChange, max = 99, stock, lowStockAt = 5, saved, defaultSaved, onSavedChange, href, locale = "en-US", labels, className, ...rest }: ProductCardProps) {
  const text = { ...LABELS, ...labels };
  const [innerOption, setInnerOption] = useState(defaultOption ?? options?.[0]?.name);
  const [innerQty, setInnerQty] = useState(defaultQuantity);
  const [innerSaved, setInnerSaved] = useState(defaultSaved ?? false);
  const [touched, setTouched] = useState(false);
  const chosen = option ?? innerOption;
  const limit = Math.max(0, Math.min(max, typeof stock === "number" && Number.isFinite(stock) ? stock : max));
  const qty = Math.max(0, Math.min(limit, quantity ?? innerQty));
  const isSaved = saved ?? innerSaved;
  const canSave = saved !== undefined || defaultSaved !== undefined || onSavedChange !== undefined;
  // The two controls only animate when they trade places, never on first render.
  const wasInCart = useRef(qty > 0);
  const swapped = useRef(false);
  if (wasInCart.current !== qty > 0) {
    wasInCart.current = qty > 0;
    swapped.current = true;
  }
  const firstOption = useRef(chosen);
  const media = useRef<HTMLDivElement>(null);
  let money: (v: number) => string;
  try {
    const f = new Intl.NumberFormat(locale, { style: "currency", currency });
    money = (v) => f.format(v);
  } catch {
    money = (v) => `${v.toFixed(2)} ${currency}`;
  }
  const saving = typeof compareAt === "number" && compareAt > price && compareAt > 0 ? 1 - price / compareAt : 0;
  const setQty = (next: number) => {
    const value = Math.max(0, Math.min(limit, next));
    if (quantity === undefined) setInnerQty(value);
    onQuantityChange?.(value);
  };
  const pick = (name: string) => {
    if (option === undefined) setInnerOption(name);
    onOptionChange?.(name);
  };
  const toggleSaved = () => {
    setTouched(true);
    if (saved === undefined) setInnerSaved(!isSaved);
    onSavedChange?.(!isSaved);
  };
  // Written straight to the element so following the pointer never re-renders the card.
  const onLean = (e: PointerEvent<HTMLDivElement>) => {
    const el = media.current;
    if (!el || e.pointerType === "touch") return;
    const box = el.getBoundingClientRect();
    if (!box.width || !box.height) return;
    el.style.setProperty("--_px", (((e.clientX - box.left) / box.width) * 2 - 1).toFixed(3));
    el.style.setProperty("--_py", (((e.clientY - box.top) / box.height) * 2 - 1).toFixed(3));
  };
  const picture = options?.find((o) => o.name === chosen)?.image ?? image;
  // The old picture and name stay underneath while the new ones fade in over them.
  const face = options?.some((o) => o.image != null) ? (chosen ?? "image") : "image";
  const [layer, setLayer] = useState<{ face: string; name?: string; picture: ReactNode; under: { name?: string; picture: ReactNode } | null }>({ face, name: chosen, picture, under: null });
  if (layer.name !== chosen) setLayer({ face, name: chosen, picture, under: { name: layer.name, picture: layer.face === face ? null : layer.picture } });
  useEffect(() => {
    if (!layer.under) return;
    const timer = setTimeout(() => setLayer((l) => ({ ...l, under: null })), 300);
    return () => clearTimeout(timer);
  }, [layer]);
  const [addMounted, addLeaving] = usePresence(qty === 0, 220);
  const [stepMounted, stepLeaving] = usePresence(qty > 0, 220);
  const lastQty = useRef(qty);
  if (qty > 0) lastQty.current = qty;
  const shownQty = qty || lastQty.current;
  const low = typeof stock === "number" && stock > 0 && stock <= lowStockAt;

  return (
    <article aria-label={title} {...rest} className={["tl tl-product-card", className].filter(Boolean).join(" ")}>
      <Tokens />
      <style href="tl-product-card-cc449ab9" precedence="tl">
        {css}
      </style>
      <div className="tl-product-card__media" ref={media} onPointerMove={onLean}>
        {layer.under?.picture != null && (
          <div className="tl-product-card__image" aria-hidden="true">
            {layer.under.picture}
          </div>
        )}
        <div className="tl-product-card__image" key={face} data-animate={chosen !== firstOption.current || undefined}>
          {picture}
        </div>
        {badge != null && <span className="tl-product-card__badge">{badge}</span>}
        {canSave && (
          <button type="button" className="tl-product-card__save-btn" aria-pressed={isSaved} aria-label={isSaved ? text.saved : text.saveForLater} data-animate={touched || undefined} onClick={toggleSaved}>
            <svg viewBox="0 0 20 20" width="24" height="24" aria-hidden="true" focusable="false">
              <path className="tl-product-card__heart" d="M10 16.6S3.4 12.9 3.4 8.1A3.5 3.5 0 0 1 10 6.5a3.5 3.5 0 0 1 6.6 1.6c0 4.8-6.6 8.5-6.6 8.5Z" strokeWidth="1.6" strokeLinejoin="round" style={{ transformOrigin: "center", transformBox: "fill-box" }} />
            </svg>
          </button>
        )}
      </div>
      <div className="tl-product-card__body">
        <h3 className="tl-product-card__title">{href ? <a href={href}>{title}</a> : title}</h3>
        {typeof rating === "number" && (
          <div className="tl-product-card__rating">
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false">
              <path d="M8 1.6l1.9 4 4.4.5-3.3 3 .9 4.3L8 11.3l-3.9 2.1.9-4.3-3.3-3 4.4-.5z" fill="currentColor" />
            </svg>
            <span className="tl-sr">{text.rating.replace(/\{(rating|count)\}/g, (_m, k: string) => (k === "rating" ? rating.toFixed(1) : String(reviews ?? 0)))}</span>
            <span aria-hidden="true">
              <strong>{rating.toFixed(1)}</strong>
              {typeof reviews === "number" && ` (${new Intl.NumberFormat(locale).format(reviews)})`}
            </span>
          </div>
        )}
        <div className="tl-product-card__prices">
          <span className="tl-product-card__price">{money(price)}</span>
          {saving > 0 && (
            <>
              <s className="tl-product-card__was">{money(compareAt!)}</s>
              <span className="tl-product-card__save">{text.save.replace("{percent}", () => new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 0 }).format(saving))}</span>
            </>
          )}
        </div>
        {low && <p className="tl-product-card__stock">{text.lowStock.replace("{count}", () => String(stock))}</p>}
        {options && options.length > 0 && (
          <div className="tl-product-card__options" role="radiogroup" aria-label={text.options}>
            {options.map((o) => (
              <button key={o.name} type="button" role="radio" aria-checked={chosen === o.name} aria-label={o.name} className="tl-product-card__option" onClick={() => pick(o.name)}>
                <span className="tl-product-card__swatch" style={o.swatch ? { ["--_swatch" as string]: o.swatch } : undefined} />
              </button>
            ))}
            {chosen && (
              <span className="tl-product-card__chosen">
                {layer.under?.name && (
                  <span data-under="" aria-hidden="true" key={`${layer.under.name} under`}>
                    {layer.under.name}
                  </span>
                )}
                <span key={chosen} data-animate={chosen !== firstOption.current || layer.under != null || undefined}>
                  {chosen}
                </span>
              </span>
            )}
          </div>
        )}
      </div>
      <div className="tl-product-card__action">
        {addMounted && (
          <button key="add" type="button" className="tl-product-card__add" data-animate={swapped.current || undefined} data-leaving={addLeaving || undefined} inert={addLeaving} aria-hidden={addLeaving || undefined} disabled={limit <= 0} onClick={() => setQty(1)}>
            {limit <= 0 ? text.soldOut : text.add}
          </button>
        )}
        {stepMounted && (
          <div key="stepper" className="tl-product-card__stepper" data-animate={swapped.current || undefined} data-leaving={stepLeaving || undefined} inert={stepLeaving} aria-hidden={stepLeaving || undefined} role="group" aria-label={`${shownQty} ${text.inCart}`}>
            <button type="button" className="tl-product-card__step" aria-label={text.decrease} onClick={() => setQty(qty - 1)}>
              <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
                <path d="M4 8h8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
              </svg>
            </button>
            <span className="tl-product-card__count" aria-live="polite">
              <Ticker value={String(shownQty)} />
              <span>{text.inCart}</span>
              <span className="tl-product-card__total">
                <Ticker value={money(shownQty * price)} />
              </span>
            </span>
            <button type="button" className="tl-product-card__step" aria-label={text.increase} disabled={qty >= limit} onClick={() => setQty(qty + 1)}>
              <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
                <path d="M4 8h8M8 4v8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
