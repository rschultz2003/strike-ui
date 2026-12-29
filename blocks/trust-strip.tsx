// SPDX-License-Identifier: MIT
"use client";

import { useEffect, useRef } from "react";
import type { ComponentProps, CSSProperties } from "react";

const css = `
.tlb-trust-strip { position: relative; -webkit-tap-highlight-color: transparent; --b-bg: #f3f5f9; --b-fg: #0c1530; --b-card: #ffffff; --b-firm: var(--b-card); --b-solid: var(--b-card); --b-accent: #1c3fe0; --b-on: #ffffff; --b-round: 26px; --b-pill: 999px; --b-ok: #0f8a45; --b-warn: #b45b00; --b-bad: #cf2f3f; --_press: var(--b-press, 1.04); --_small: calc(1 + (var(--b-press, 1.04) - 1) * 2.4); --_wide: calc(1 + (var(--b-press, 1.04) - 1) * 0.3); --_reach: inset 0 0 0 999px color-mix(in srgb, currentColor var(--b-focus, 22%), transparent); --_typing: inset 0 0 0 999px color-mix(in srgb, var(--b-accent) 15%, transparent); --_fade: opacity, color, background-color, border-color, box-shadow, fill, stroke, clip-path, height, grid-template-rows, grid-template-columns; --_leave: opacity, visibility, height, clip-path, grid-template-rows; --b-soft: cubic-bezier(0.23, 1, 0.32, 1); --b-move: cubic-bezier(0.77, 0, 0.175, 1); --b-sheet: cubic-bezier(0.32, 0.72, 0, 1); --b-open: calc(300ms * var(--b-pace, 1) * var(--b-span, 1)); --b-shut: calc(200ms * var(--b-pace, 1) * var(--b-span, 1)); --b-tone: calc(160ms * var(--b-pace, 1) * var(--b-span, 1)); --b-in: calc(460ms * var(--b-pace, 1) * var(--b-span, 1)); --b-out: calc(260ms * var(--b-pace, 1) * var(--b-span, 1)); --_lift: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)), 0 3px 8px -3px rgba(12, 12, 14, 0.14), 0 32px 60px -30px rgba(12, 12, 14, 0.42); --_raised: var(--b-card); --_quiet: color-mix(in srgb, var(--b-accent) 11%, var(--b-card)); --_soft: color-mix(in srgb, var(--b-fg) 70%, var(--b-bg)); --_line: color-mix(in srgb, var(--b-fg) 11%, transparent); --_wash: color-mix(in srgb, var(--b-accent) 2.5%, color-mix(in srgb, var(--b-fg) 4%, var(--b-bg))); --_tint: color-mix(in srgb, var(--b-accent) 11%, var(--b-bg)); --_ink: color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)); --_ok: color-mix(in srgb, var(--b-ok) 76%, var(--b-fg)); --_deep: #17171c; --_faint: #b9bac4; --_shadow: 0 0 0 1px color-mix(in srgb, var(--b-fg) 10%, var(--b-bg)); padding-block: var(--b-top, 64px) var(--b-bottom, 64px); background: var(--b-back, var(--b-bg)); color: var(--b-fg); font-size: 16px; line-height: 1.5; letter-spacing: normal; text-align: start; -webkit-font-smoothing: antialiased; container-type: inline-size; width: 100%; min-width: 0; }
.tlb-trust-strip[data-scheme="dark"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; }
@media (prefers-color-scheme: dark) { .tlb-trust-strip[data-scheme="auto"] { --_ink: color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)); --b-bg: #0b1120; --b-fg: #eef2fd; --b-card: #161f36; --b-accent: #9db4ff; --b-ok: #3ccf7f; --b-warn: #f2a93b; --b-bad: #ff7a86; color-scheme: dark; } }
/* Black or white on the accent, whichever is easier to read. */
@supports (color: oklch(from red l c h)) { .tlb-trust-strip { --b-on: oklch(from var(--b-accent) clamp(0, (0.66 - l) * 1000, 1) 0 0); } }
/* A panel darker than the page. It is the ink of the page in light, and the page itself, deeper, in dark. So it is never a black that belongs to nobody. */
@supports (color: oklch(from red l c h)) { .tlb-trust-strip { --_deep: oklab(from var(--b-fg) min(l, 0.3) a b); --_faint: color-mix(in srgb, #ffffff 72%, var(--_deep)); } }
/* On a dark page, softer surfaces are the page made lighter in its own colour. Mixing the accent in turns to mud as soon as the two are far apart, like orange on navy. */
@supports (color: oklch(from red l c h)) { .tlb-trust-strip[data-scheme="dark"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } @media (prefers-color-scheme: dark) { .tlb-trust-strip[data-scheme="auto"] { --_raised: color-mix(in srgb, var(--b-fg) 9%, var(--b-card)); --_quiet: color-mix(in srgb, var(--b-fg) 12%, var(--b-card)); --_deep: oklab(from var(--b-bg) calc(l * 0.8) a b); --_wash: oklab(from var(--b-bg) calc(l + 0.1) calc(a * 1.2) calc(b * 1.2)); --_tint: color-mix(in srgb, var(--b-accent) 4%, oklab(from var(--b-bg) calc(l + 0.15) calc(a * 1.7) calc(b * 1.7))); } } }
/* Words in the accent colour stay readable when the accent itself is as light as yellow, or as dark as navy on a dark page. */
@supports (color: oklch(from red l c h)) { .tlb-trust-strip { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 78%, var(--b-fg)) min(l, 0.5) a b); } .tlb-trust-strip[data-scheme="dark"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } @media (prefers-color-scheme: dark) { .tlb-trust-strip[data-scheme="auto"] { --_ink: oklab(from color-mix(in srgb, var(--b-accent) 56%, var(--b-fg)) max(l, 0.74) a b); } } }
/* The look's colour as a painted wall. Most are made deep enough for white words. One as bright as yellow stays as it is and gets dark words, and ink stays ink. */
.tlb-trust-strip { --_wall: color-mix(in srgb, var(--b-accent) 62%, #101014); --_onwall: #ffffff; --_sun: #ffe3a8; --_glad: #ffe3a8;}
@supports (color: oklch(from red l c h)) { .tlb-trust-strip { --_wall: oklab(from var(--b-accent) calc(clamp(0, (l - 0.7) * 1000, 1) * l + (1 - clamp(0, (l - 0.7) * 1000, 1)) * (clamp(0, (0.3 - l) * 1000, 1) * max(l, 0.235) + (1 - clamp(0, (0.3 - l) * 1000, 1)) * clamp(0.34, l * 0.8, 0.42))) calc(a * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1))) calc(b * (0.8 + 0.2 * clamp(0, (l - 0.7) * 1000, 1)))); --_onwall: oklab(from var(--b-accent) calc(1 - 0.79 * clamp(0, (l - 0.7) * 1000, 1)) 0 0); --_sun: oklab(from var(--b-accent) calc(0.925 + 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.01 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.026 * clamp(0, (l - 0.7) * 1000, 1))); --_glad: oklab(from var(--b-accent) calc(0.925 - 0.6 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.01 - 0.05 * clamp(0, (l - 0.7) * 1000, 1)) calc(0.082 - 0.03 * clamp(0, (l - 0.7) * 1000, 1))); } .tlb-trust-strip[data-scheme="dark"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } @media (prefers-color-scheme: dark) { .tlb-trust-strip[data-scheme="auto"] { --_wall: oklab(from var(--b-bg) calc(l + 0.05) calc(a * 1.3) calc(b * 1.3)); --_onwall: #ffffff; --_sun: oklab(from var(--b-accent) max(l, 0.8) a b); --_glad: var(--_sun); } } }
.tlb-trust-strip, .tlb-trust-strip *, .tlb-trust-strip *::before, .tlb-trust-strip *::after { box-sizing: border-box; }
.tlb-trust-strip :where(h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, figure, figcaption, blockquote, fieldset, legend, label, table, th, td, output) { margin: 0; padding: 0; border: 0; min-width: 0; font-size: inherit; line-height: inherit; letter-spacing: inherit; text-transform: none; }
.tlb-trust-strip :where(p, li, dt, dd, label, legend, small, output, td) { font-weight: inherit; } .tlb-trust-strip :where(label) { display: inline; } .tlb-trust-strip :where(table) { box-shadow: none; }
.tlb-trust-strip :where(ul, ol) { list-style: none; }
.tlb-trust-strip :where(button, input, select, textarea) { font: inherit; letter-spacing: inherit; color: inherit; }
.tlb-trust-strip :where(input, select, textarea) { width: auto; min-height: 0; margin: 0; text-transform: none; }
.tlb-trust-strip :where(button) { appearance: none; margin: 0; padding: 0; border: 0; background: none; line-height: inherit; text-transform: none; cursor: pointer; touch-action: manipulation; transition: opacity var(--b-tone) ease, background-color var(--b-tone) ease, color var(--b-tone) ease, box-shadow var(--b-tone) ease; }
.tlb-trust-strip :where(img, svg, video) { display: block; max-width: 100%; } .tlb-trust-strip :where(img, video) { height: auto; }
.tlb-trust-strip [hidden] { display: none !important; }
:where(.tlb-trust-strip) .tlb__in { max-width: var(--b-max, 1120px); margin-inline: auto; --_side: 20px; padding-inline: var(--_side); }
:where(.tlb-trust-strip) .tlb__head { max-width: 860px; margin: 0 0 clamp(28px, 4.4cqi, 52px); }
:where(.tlb-trust-strip) .tlb__head:not(:has(> *)) { display: none; }
:where(.tlb-trust-strip) .tlb__title { font-family: var(--b-heading, inherit); font-size: calc(max(min(38px, 11.4cqi), min(80px, 6.6cqi)) * var(--b-scale, 1)); font-weight: 580; line-height: 1; letter-spacing: -0.04em; color: inherit; text-wrap: balance; }
.tlb-trust-strip ::selection { background: color-mix(in srgb, var(--b-accent) 26%, var(--b-under, var(--b-bg))); color: var(--b-fg); }
.tlb-trust-strip .tlb__text { max-width: 34em; margin-top: 16px; color: var(--_soft); font-size: clamp(17px, 1.7cqi, 20px); line-height: 1.5; text-wrap: pretty; }
.tlb-trust-strip .tlb__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; padding: 0 24px; border-radius: var(--b-pill); background: var(--b-accent); color: var(--b-on); font-size: 16px; font-weight: 550; line-height: 1.2; letter-spacing: -0.01em; text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform 140ms var(--b-soft), background-color var(--b-tone) ease, color var(--b-tone) ease, opacity var(--b-shut) ease; box-shadow: var(--b-gleam, none); }
/* The second button is the first one with the colour turned down. No outline, no underline. */
.tlb-trust-strip .tlb__btn[data-quiet] { background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; }
.tlb-trust-strip .tlb__btn:active { transform: scale(var(--_press)); } .tlb-trust-strip .tlb__btn:disabled { cursor: default; background: color-mix(in srgb, currentColor 8%, transparent); color: var(--_soft); transform: none; }
@media (hover: hover) and (pointer: fine) { .tlb-trust-strip .tlb__btn:not(:disabled, [data-quiet]):hover { background: color-mix(in srgb, var(--b-accent) 86%, var(--b-on)); } .tlb-trust-strip .tlb__btn[data-quiet]:hover { background: color-mix(in srgb, currentColor 15%, transparent); } }
.tlb-trust-strip :is(a, button, summary, select, input, textarea, [tabindex]):focus-visible { outline: none; } .tlb-trust-strip :is(a, button, summary, select, [tabindex], input:is([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_reach) !important; } .tlb-trust-strip :is(input, textarea):not(:where([type=checkbox], [type=radio], [type=range])):focus-visible { box-shadow: var(--_typing); } :where(.tlb-trust-strip :is(a, button, summary, select, input, textarea, [tabindex])):where(:focus-visible) { border-radius: 8px; }
/* Forced colours take every fill away, and somebody who asks for more contrast needs more than a tint. For them, and only them, it is a line round it. */ @media (prefers-contrast: more) { .tlb-trust-strip :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 3px solid currentColor; outline-offset: 2px; } } @media (forced-colors: active) { .tlb-trust-strip :is(a, button, summary, input, select, textarea, label, [tabindex]):is(:focus-visible, :has(> :focus-visible)) { outline: 2px solid Highlight; outline-offset: 2px; } }
:where(.tlb-trust-strip) .tlb__sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 750px) { :where(.tlb-trust-strip) .tlb__in { --_side: 32px; } }
@container (max-width: 310px) { :where(.tlb-trust-strip) .tlb__in { --_side: 14px; } .tlb-trust-strip .tlb__btn { padding-inline: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .tlb-trust-strip, .tlb-trust-strip *, .tlb-trust-strip *::before, .tlb-trust-strip *::after, .tlb-trust-strip *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } .tlb-trust-strip.tlb-trust-strip { --b-span: 0.9; --b-far: 0; --_press: 1; --_small: 1; --_wide: 1; } .tlb-trust-strip :is(a, button, summary, label):active { opacity: 0.76; } }
@media (forced-colors: active) { .tlb-trust-strip .tlb__btn { border: 1px solid ButtonText; } }
.tlb-trust-strip__thing { position: relative; display: block; flex: none; width: clamp(84px, 9cqi, 112px); aspect-ratio: 1; background: center / contain no-repeat; isolation: isolate; } .tlb-trust-strip__thing::after { content: ""; position: absolute; inset: 0; background: var(--_thing, var(--b-accent)); mix-blend-mode: multiply; -webkit-mask: var(--_tint) center / contain no-repeat; mask: var(--_tint) center / contain no-repeat; } .tlb-trust-strip__thing[data-is="card"] { --_tint: url("data:image/webp;base64,UklGRq4DAABXRUJQVlA4WAoAAAAQAAAAfwAAfwAAQUxQSEEDAAARf2AgbdvUHWzZIyKu+ZlvAOTQtm1qz/1to4tt2y5t27ZtV2b3W11s/25tf/jt750/yfvOvee8NiMjov8Q3EhSJLmOYaChcvYL4j8S5b9+UTdDrakEsEZv6W6cZtCV9e3REY6GmANY5TyaFcQvHgX6EXTglY4yZgTzkcvNsVjAvlKuzQzkUgD2Zcl+8zrRpCGT8Hhxdxa1kv/KiYpMzDLjI+hAJ/99clTkn1/hI+hIUw8qlfPm4dWILA1bTou7Ean+4EFEIjaCb7YMd1DUAOplSY56GJmYrWEjOMNRRSPQKuf160QTehl9FDQBR1nMFvszOatsW+YaKNfC7bZcK7dUuTZuuXI2oz/4s4uT6qwBgPXIL5thfzIY/ngvxJCDvzQeu+WwwRjSqLPCRjNbavJfz4SuPuh4N9BMUmv7t9EWvHF3Hk1HeWr9dRproZpLyh0ab6k96GTUAMQV+DTPo/GSOvPXaqSFpt7pVN+DxkPqDjoZdQCwdlJtqEbiJvX8r0FIC7T+4Ubjohabq5EW+P75oDriBycEvtaiFwfpW+DAGp+m4UBhdVSO3dzrIwNaAeLaXM1reNtOPiBl1m2BPc/iSd4rxK58XxQOrKW1DYbY1FxbSU7Twek9QLJark5BA2/bEPXssaMYu09NfDooxq6HWP/CxsRLMXafjnQQc5h4KsduytH9sHpqmInOnRS7px2F/4Y2Klda7OYe7yEa4FoliTM5dmNs4CjmUybRiSM2H+snUVOT6yCndnkpW/fD7SlhJpa20Vm9x912EP4byhm2/WBQr5RjPUQ8w1PPZFqPjClTSG0WzNt+DrdJhuuo8m/MvA157H33SqO0DZFA98xRnAMLktoK9V37gxzUG7vu1+xSW6XmvbCxBNUnu9RWqyF3Kwl2Sza4k/pL9w0/NfJKrbdLbfUvpobZiNIU2obCGrxYSflGxGOpTfnz9QqHTsXFCYaaGmaWHgh9QDktWKrLhUwEeq0NaGozHPoHeujtww46CDFY07UNvppyD++6Kxz8i9VSm7gKDmRgb28zJanNduj5L6SrwEuw19S7JpyLHeZD/0L3MEfRGsNAYVgNuWSSvOY25tA/s8cKgytA/FtUAgBWUDggRgAAAHAGAJ0BKoAAgAA/zebwcz+4MyygiAPwOYlpbuF0kABPbYi8QVHPbEXiCo57Yi8QVHPbEXiCo57Yi8QTYAD+/dwAAAAAAAA=#thing-card-tint"); background-image: url("data:image/avif;base64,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#thing-card"); } .tlb-trust-strip__thing[data-is="parcel"] { --_tint: url("data:image/webp;base64,UklGRnIBAABXRUJQVlA4WAoAAAAQAAAAfwAAfwAAQUxQSAYBAAARf6AgbQMWTsFfRASY126y2Amg3Latajm4uzSLX8I18TKJQXR3b/obHJL/AydDdUnu0V3f+76DnLafoGNE9H8C6F/0gaqkIKToLWY+GGxxRlFOWexEKdFYrHUizD4HizmEGTjL4lU6YUZvsnhoI0zllMW1cMIs0ViccyPMPgeL464EGTjLcqcLQcZtsdzhTJDKKct5TgTZrLGcSZiBKotX6QQazeKVjWAcn1YLCOzKB429cALtVo80k+ANpJq+V5PgY2AvhvdsEXyBngzv0fAeLEIE0L3puzN9t0Ik0IkQY2DHpm/D8s0LsXAZBjZh+sZMX5YDjbIXHGBEJdvciEWBpW1gf2cDVlA4IEYAAABwBgCdASqAAIAAP83m8HM/uDMsoIgD8DmJaW7hdJAAT22IvEFRz2xF4gqOe2IvEFRz2xF4gqOe2IvEE2AA/v3cAAAAAAAA#thing-parcel-tint"); background-image: url("data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAAGGbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAACxpbG9jAAAAAEQAAAIAAQAAAAEAAARvAAAGWAACAAAAAQAAAa4AAALBAAAAQmlpbmYAAAAAAAIAAAAaaW5mZQIAAAAAAQAAYXYwMUNvbG9yAAAAABppbmZlAgAAAAACAABhdjAxQWxwaGEAAAAAGmlyZWYAAAAAAAAADmF1eGwAAgABAAEAAADDaXBycAAAAJ1pcGNvAAAAFGlzcGUAAAAAAAAA0AAAANAAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBAAwAAAAAE2NvbHJuY2x4AAEADQAGgAAAAA5waXhpAAAAAAEIAAAADGF2MUOBABwAAAAAOGF1eEMAAAAAdXJuOm1wZWc6bXBlZ0I6Y2ljcDpzeXN0ZW1zOmF1eGlsaWFyeTphbHBoYQAAAAAeaXBtYQAAAAAAAAACAAEEAQKDBAACBAEFhgcAAAkhbWRhdBIACgYYHfPz+VQytAVEeAPPF4Dvd6DhtGCaZc+LD9zL8bL7UqWTCa6CLRNhUHHOZ0vK3vFRPa+JCbOPJIsOoGDajWiogTXWgPOy49fVkeh9oXJM7dqigShVEKocNcsRLHUL67x8q5KHXAK3WNEObKNRTOZ4tSn7mLO/ZSyGM91JR1sC7gh6OTdgC498+4fYkoRvoIvh4qO4aXB6p82GF1WfXj8k7O6iYGo8H+FuTeI2Ey+WKMiuPDyVPNb4Ya8QjUWaVJbHoSlfFKXw9/H3ILWFhPU3/dxCvYlKkiHSx+9WgCsYkPFV12KI5jslN2tXE+7dFdmsejPiCvu4GPVxXBVTZpzNChnYjK4nO3ix+/9NrPH4qPL7TApygeJtBh1fg6SggWIX8d3WtVP8qE8mrMZ6+O3eOePJxGiyfu5WasKe99OwNxGlq8hK/rj3uCdTgG9aZRHma3Cn828XesLLKfvh2kRgYUxFoBYRKASRyNFZqTyR/yuzjuJ8EOIXHqwAaYfDZ/GNWqTe3Zl8NtA0QdvM6EJ06zmtbJrpMe/HFzW8l1QZiCDFVBQBTXF0J5tiLKaW1bOjjwctcp1PDhfwDJIQDrFBuODXDRNnvam+DujGInaZ3jj02z/emUi464arRUUxdqpLzOR0/EimiJkU/qcRZqmB6Hs5gPXwf1cq/ZFpBFUi1VJ2R91y8NOjoqAsW6IRnDGiEnOTLPFtS9Xx8hj2DQkoRgOmDj3P3S0G9Z+9yuH1POkJtMpE9FsYBN8ArdpMgMgk1FqH5rIO3AVAAd6jq4oWSSG19QEq5KZmFDTUE7qAVu/a0MgEVoSER+D1k7Vp/qJ7ezTU2kUNFYhnd5W+xmV4ylmX9KysS54SqQFmDe/WSHHbElJpBd4UFy+DYKNEggBvfKTsjYdeb3FdE1ua3FWVJ43Di1uYGostuhYrbBIACgoYHfPz2yAhoNCAMscMEkHh4Yhh5ZZppVBIBz0AztAF2HlDjDp8RKbXGeqg5ElOvACxcuj7Wa3qvm/IFiUdBFjh5+QcHsqNV9JrOiFBB8zjznh3xnQeYO/i7gitJmLB3eMiN28sW4j69UXgVZb0pL98/3ZEArl+uWRLEm94maS2jhwqnBDIM2vhskUsoGT6D1/80dHmGkL+0RXtVO72G3kBVJ8XUbW73Yo+uS3QkWSLmrh1F8aRr8OF1/2HD7uxLqEoBWo6R+WjFNPGcDVeFl0uEHfgTDceG/P+lLqhpa6t+627/ZlREb6tYZfEIUFlX0la0V31d+H6zaSWUdNyVuP4pFIzF/kJjJvkClQZ4gSkyAAqhexTtdgHiOYxCIwrLQBIc1xfhz1VH0bX6o/JwXuTADqpCvuDrSnaHqYXQRPmqo/P4qiJWlRTdysTJF02P6po9A239V8Zo+1g3swe5eJIUFv0yd4Ve3el9+E58yL6n6hLFS4jQw5Sn4i7252j84WEuYk2uZLvqvHQMpF68DEpFpl+ubiznlCpv/KRJYVsVcHGFY5hYnKwoQkfFRgP+uOP5TGm13T5opahZQt4gu4S9dgTBUGqUfMmqInOKCcvAZnGrxtDnLA7L/qVm1D7aepqk+KpaR/rdbiVN4TbvdbT29F7+loGYgu8PcFcTUxawDAX8X1pdBJs9XEfBuR4h0z57+TNO8kQU0j4XVkZ3O504FrSfRau32HZeEgqYYRrbOIX1Tdy92dAAYv8MkCNHlEMhWR/tA/ZunI7PNPbE+GjiqcqxC7IAydcW1/OK5mMBjMnt+qE+k3BSSHTmdgFU4HIjVu9brijCFF1C5ue7knSv866Je2KHOdo3ecbnL1JsVIXiADktu8vV+164bfPAfxJub5EFFqd4xgAdRYRvV43lpzRBZCd1+k9Uc0bm5D7yqdHc/WDzm2OTh0z5ko0jxk8Exv0pC4/GPQPfK9dWfdcuOHNkobawAGu0KjUePGNjoxk8pJE4Mbh0QTzgf/J2VGw2m1GabmZWB8IpGYf1HknmYkHdQLG6iBULAPIk8nI47E98XeaSNra2Ij6h52bo2Y0m2Fv24zESOqvOQamJjkYyvlasA4mC9tJD1rQiP6PY2/XJw04WtGsC0ACluSaBAQ05+v1gSU1Gtpl0CCkOY6uVNC/WomMPgXJ3fP/2fUUsJb5ohQQjwp0w07xsqtNB4a5sVVEnEHxOjRuVdUkvNJ4K2Md6aycMch7QI26njA78QVaz9q2hVJhAy2c9Q7PC7/Z3QEfZKfZ8vqDC7kSLrfUgrafKWbTFelA4iH6XPDiENrGHEXcHirQYZu8CGLgTC5SSpDur1/Uvetfv7LbM8BDQjJYmIf/zW1Hw/delQAu50TIVmy7gibnqow/m3fOyhi6k9/XvGYkGku1Qjtg5snMngwRNiLiXvXvdrZ9XjOss6wBU38VC2rOuHTEU9nDJwyLapb+sB2EQh1cXvAQ5AS+zXZ2W1K2nPhqYzXZeXBNc70Hu2brDqjI4QJLe75pCZxc6QgHx4lKb/AQPFmTy/yjwzDusnbXo0RCIMiDFdVTYT5Cti/3e5xDjvbKIQQimn0rpFtU6AdY1xYwkit878GxFRcFiJFBxLslcUqXN4scIsboSG6qJTxqI098VYywiulitsWrfme6t1tau3BAbsRR9qA6vs5IpMQm5rcbxN4E3M1teqH8OhrM3s+fzHwj7SsmX9TX0OBe58oKGVu0ByYS9lbP64Q3xVnH5BVy2PVUK9O5rR6rxcxJP7PjfaKCqGCRfZojWwqcr13Tq9l9bVXDBxXvAFV/IVNGQAV4WvK2t5Dy/kShc//6g4X8feX7mb5BZqo+ZM4+SKQK0FnUPKRk0jbxtBKHrJ2qG50qMqVO/NZ5DBr0Rz7r4a1loS9bUX2nvy0BtdWdNrpILI7EpPu+zug3U24PyIgNFXWNrSAOnI0YVwxoIIWrmuunKNDa/sXj5MmARR85cY6uw8cEKkeKXh0IV3aQp2KoRFOX8c2fpFhhIW9MKPf6AG6+rhVjnKUXS+muw2Ic434amkL8LmXOTJWAb1GfIJbtloXJmzDtP4iT2qy/tvxe3LcnOu0U7hK9odetEDfBNDxt6Lk0act23hQb6pWfUhvxkDzqUAL6MVu7KQw=#thing-parcel"); } .tlb-trust-strip__thing[data-is="back"] { --_tint: url("data:image/webp;base64,UklGRmwEAABXRUJQVlA4WAoAAAAQAAAAfwAAfwAAQUxQSAAEAAARf6CgbRs2VQI7SSMictKjD1QHdGBrWx43r2B5C4VRmT/MmjCDscuMVIUTs105WocrZjR0QcnhmOQwR+sw7WjM7DDDVyzvSv8tvn//D1QmRUT/J0D+w56ZcvPj772/4sFL92mOzI07QqK/W3V2wr/ZO9DV7r7dIbD6GN+eD2FP38oVD95yyy0PvLIL1JUJnzKfg/pgxXvvf7Nrd98HKx584JW/4dGUP5mtsOfbXSET/9u34m94JuXNFmB3iGFfAyopTz7B/jNJL+4gtvo3jMVCH04Zn0itWjDtyCNOm/vS3zE434NfmPCRoxMSHdzz10Sq1VkP0bVzJHbwVhhFJeFqNKq6n5je3YjiAkfLiaykxXxWPUqlnWTGImppsTmrEcF1Tsro6gCxuyiMoM3FaMQFYvv1qNsd9KCXEtbktwja7A1EtIn9U+oRRWuZhlYUl8sjaLFVRm91IiMRF9ka0oridmZELWEnCLU2RzKk0WmnDFAS1zMjbrczoHU5kyFNpazUAZV0d4fGoTYKAEXxcExbbKNX6/JhnaaSFgYAlfLhlBCg08IYUBIvh7S8WRACOT/WalWzHoB2P4IQoMWoF1BJP2RY6zbqB6ri6TpthtEwkPeloFWNxoGsL1IHVMogCIEObwYB2g0mAaS9Wa9lDXoAlfCmR8sblIGqWA6ONAtCoGTQCyy2lNmqVt26n4GMATWDH4CipS0AB5kMAKTi9QMX2/kM4DwxXa+1xRsEclbeALhEjMtaZ7whIGvjdYCFYj5Ty8YbBrotLAuB2xIWTtFy8UaALrO7QqCSFJt1YIZZp9GiBlBNi9UxYLFZh8nMBlBrEbvDQMVVoQ58d4BYHgSqZp3xThkHOF5s9wM1R2WA88X6j8B3iVhDQJdZSeyvB1TSqNvsYkekYg0AWbOcg16zfiAXbwlwsU8/APmm6gVub6oyUPJNJWPdAdR8Wm9WAFQy1h2OfgC+S8QKQqDVo36gJvHrQKdR3sEAUDUYAQ6L1eNoCCgZDAAzPBoFbjdYD1Q8qgN5gyWASnoThEDOYBJAmzcFgEMNMg0gG2emmyVah4GMAEVv1mstJj8C3yV8GQRU0mQJQJsvY0BFTE/Rclra3SkhUDSSMaAiIsvzWgGYYe0OgJxZP0BaJtVvd7de6zRboh0qw2qxu2EtbRaEwOLXoKRNcpFpADWxOASohg+BVrSxluiKM/kZyNo4JURpVXenjEObDRlht0HRmkzaUUtYWatCreaBBPuI1deIjDjFkeVJjajvEs0yQpO9xoSqSQqNGEkRyWz3royBBDfuXOyXfDGBIqWJZKZ7Jjf8DQogHdWEp3xJZPOI3F3XWppIJm1rNsnc02gykcmvJJvs/zYBVlA4IEYAAABwBgCdASqAAIAAP83m8HM/uDMsoIgD8DmJaW7hdJAAT22IvEFRz2xF4gqOe2IvEFRz2xF4gqOe2IvEE2AA/v3cAAAAAAAA#thing-back-tint"); background-image: url("data:image/avif;base64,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#thing-back"); } .tlb-trust-strip__thing[data-is="headset"] { --_tint: url("data:image/webp;base64,UklGRs4CAABXRUJQVlA4WAoAAAAQAAAAfwAAfwAAQUxQSGECAAARf6AgbQMWTsFfRASiJ2G8aRXkXNu2OMqbyawb7u7uVq3vVoZDtylxUuJJhzu0Kx3u7n8ggtO527qRZJ5iZr583/dW6Ino/wTQXy1HLN25e0VvPj2OfQOAxr0mkxEv4BoZx2LEJwje68fhGUTDe0z9GiB+dpWh24yEU+j0re8AsHe+bu9gPzfPQzTyeAJ4ucXUq9CybTfIsegnEFnp0eodABzwkOuMn8C+/jrNsABEvCRYmMDLPR6N6gFgIAk3AHczNCoEcJCS7MTLWo2oA0hLZqEFK02jhYmDlPR7oEAjWpSS3EIg4tFIageQwesQUM2LYggwe4M6Zv7GCcxoDP0i9ffnNGL2LXPheEYzvgBpxPkTUEWcG4BGL6sYUE2cDwFIY9UGRIhzjzhQwMoHIJPVAwAmq1a8DBPrLiCgQY8FCmJAgQYXG1NphimnhwVkO4xWEsP9Vdfue6UUAsh0qFARhGNAykIAabYZBSranJAhwwfAtPmnq4i7BGR5bRdyFSyEa6Mhp9GwRTMVPHBDhoSFQKPH9sBU0CYwTEKh20JS+EWgWsIIC42GTeWIEMIuAQkUB7yq/N+xNu5UJ6MTMFXVW9jkcl/GGyBN1SM0noCCIJCpqh2wXCIyeiQwTFUXBKXQY9SoionclzIiHlHUIyFyXgpdRKqaEZbIQTnUna+mEKIbJQUbU5T4hKol0ZVaQ4VfaJosKlZySChbmlqxdBb1Qia3lx4Wh0TqiGVQpICHTySLx0IRk8cIy+08MY27TeXS5WZyeeNSQ1yDTi9NNj1itnB/4nvYCm8uN4jzSIP+OxEAVlA4IEYAAABwBgCdASqAAIAAP83m8HM/uDMsoIgD8DmJaW7hdJAAT22IvEFRz2xF4gqOe2IvEFRz2xF4gqOe2IvEE2AA/v3cAAAAAAAA#thing-headset-tint"); background-image: url("data:image/avif;base64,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#thing-headset"); }
.tlb-trust-strip [data-pays] { display: flex; flex-wrap: wrap; gap: 8px; } .tlb-trust-strip [data-pays] li { display: block; } .tlb-trust-strip svg[data-pay], .tlb-trust-strip [data-pays] svg { display: block; width: auto; height: 30px; border-radius: 4px; }
.tlb-trust-strip__box { padding: clamp(24px, 3.6cqi, 52px); border-radius: calc(var(--b-round) * 1.25); background: var(--b-pane, var(--b-card)); -webkit-backdrop-filter: var(--b-lens, none); backdrop-filter: var(--b-lens, none); box-shadow: var(--b-rim, none); }
.tlb-trust-strip__row { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 32px clamp(20px, 3cqi, 48px); } .tlb-trust-strip__thing { margin: -8px 0 12px -12px; } .tlb-trust-strip__row b { display: block; font-family: var(--b-heading, inherit); font-size: calc(clamp(19px, 1.9cqi, 23px) * var(--b-scale, 1)); font-weight: 600; line-height: 1.16; letter-spacing: -0.026em; text-wrap: balance; } .tlb-trust-strip__row span { display: block; margin-top: 8px; color: var(--_soft); font-size: 17px; line-height: 1.42; text-wrap: pretty; }
.tlb-trust-strip [data-pays] { margin-top: clamp(28px, 3.4cqi, 44px); padding-top: clamp(20px, 2.4cqi, 32px); border-top: 1px solid color-mix(in srgb, var(--b-fg) 11%, transparent); }
@container (min-width: 760px) { .tlb-trust-strip__row { grid-template-columns: none; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); } }
@container (max-width: 759.98px) { .tlb-trust-strip__row > :last-child:nth-child(odd) { grid-column: 1 / -1; } }
@container (max-width: 330px) { .tlb-trust-strip__row { grid-template-columns: minmax(0, 1fr); } }
/* How much moves: data-motion="minimal" or "advanced", here or on anything round it. */
.tlb-trust-strip:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { --b-span: 0.9; --b-far: 0; } .tlb-trust-strip:is([data-motion="advanced"], [data-motion="advanced"] :not([data-motion])) { --b-span: 1.25; --b-far: 1.6; }
.tlb-trust-strip:is([data-motion="minimal"], [data-motion="minimal"] :not([data-motion])) { &, & *, & *::before, & *::after, & *::backdrop { animation-duration: 0.01ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-property: var(--_fade) !important; transition-duration: 240ms !important; transition-delay: 0ms !important; } }
`;

/** What the block does when someone uses it. Works on the markup below, and stops when `signal` aborts. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function behave(root: any, signal: AbortSignal) {
    // Soft movement that works in every browser. A visitor who asks for less motion gets fades: nothing slides, and nothing snaps either.
    const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
    // How much moves: data-motion on the piece, or on anything round it. Minimal, advanced, or nothing for in between.
    const level = () => (still() ? "minimal" : root.closest("[data-motion]")?.dataset.motion);
    const slow = (ms: number) => ms * (parseFloat(getComputedStyle(root).getPropertyValue("--b-pace")) || 1) * (level() === "minimal" ? 0.7 : level() === "advanced" ? 1.25 : 1);
    const SOFT = "cubic-bezier(0.23, 1, 0.32, 1)";
    // Advanced motion only. Headings rise out of their line, pictures are uncovered like a sheet pulled aside, and things in a row follow each other.
    const arrive = () => {
      if (level() !== "advanced" || !("IntersectionObserver" in window)) return;
      const eye = new IntersectionObserver((seen) => seen.forEach((e: any) => { if (!e.isIntersecting && e.boundingClientRect.bottom > 0) return; eye.unobserve(e.target); e.target.coming?.forEach((x: any) => x.play()); e.target.coming = null; }), { rootMargin: "0px 0px 30px" });
      signal.addEventListener("abort", () => eye.disconnect());
      const come = (x: any, frames: any[], ms: number, wait = 0, easing = SOFT) => {
        // What waits off to the side, such as the next photo in a row, is not arriving. It is there when somebody slides to it.
        const at = x.getBoundingClientRect();
        for (let p = x.parentElement; p && root.contains(p); p = p.parentElement) { const box = getComputedStyle(p).overflowX !== "visible" && p.getBoundingClientRect(); if (box && (at.right <= box.left || at.left >= box.right)) return; }
        const move = x.animate(frames, { duration: slow(ms), delay: slow(wait), easing, fill: "both" });
        move.pause();
        move.onfinish = () => move.cancel();
        (x.coming ??= []).push(move);
        eye.observe(x);
      };
      let n = 0;
      const see = (x: any): void => {
        const s = getComputedStyle(x), { width: w, height: h } = x.getBoundingClientRect(), kids = [...x.children].filter((k: any) => !k.matches("script, style, dialog, [hidden], [inert], input[type=radio], input[type=checkbox]") && k.getClientRects().length) as any[];
        if (!w || !h || s.position === "fixed" || s.opacity === "0") return;
        const wait = Math.min(n, 5) * 80;
        if (x !== root && s.position === "absolute") { if (w > 90 && h > 90) come(x, [{ opacity: 0, offset: 0 }], 900, wait); return; }
        n++;
        if (/^H[1-3]$/.test(x.tagName)) return come(x, [{ clipPath: "inset(0 -6% 106% -6%)", translate: "0 0.5em" }, { clipPath: "inset(-16% -6% -26% -6%)", translate: "0 0" }], 780, wait);
        if (/^(IMG|svg|VIDEO|CANVAS|PICTURE)$/.test(x.tagName) && w > 150 && h > 100) return come(x, [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)" }], 900, wait, "cubic-bezier(0.32, 0.72, 0, 1)");
        if (kids.length > 2 && h > 90 && kids.every((k) => k.tagName === kids[0].tagName && getComputedStyle(k).position !== "absolute")) return kids.forEach((k, i) => come(k, [{ opacity: 0, translate: "0 28px", offset: 0 }], 640, wait + Math.min(i, 7) * 60));
        if (kids.length === 1 || (kids.length > 1 && h > 170 && !x.matches("form, fieldset, table, button, a"))) return kids.forEach(see);
        come(x, [{ opacity: 0, translate: "0 20px", offset: 0 }], 640, wait);
      };
      see(root);
    };
    // After the piece has put its own things in place, and before anybody sees it.
    Promise.resolve().then(arrive);
    // An iPhone shows that something is pressed only where somebody listens for touches.
    root.addEventListener("touchstart", () => {}, { passive: true, signal });
}

export type TrustStripProps = Omit<ComponentProps<"section">, "children" | "title1" | "line1" | "title2" | "line2" | "title3" | "line3" | "title4" | "line4" | "pay"> & {
  /** Promise 1. */
  title1?: string;
  /** Guarantee 1: text. Leave empty to hide it. */
  line1?: string;
  /** Promise 2. */
  title2?: string;
  /** Guarantee 2: text. Leave empty to hide it. */
  line2?: string;
  /** Promise 3. Leave empty to hide it. */
  title3?: string;
  /** Guarantee 3: text. Leave empty to hide it. */
  line3?: string;
  /** Promise 4. Leave empty to hide it. */
  title4?: string;
  /** Guarantee 4: text. Leave empty to hide it. */
  line4?: string;
  /** Payment methods. Only the ones you take. There are Visa, Mastercard, American Express, Apple Pay, Google Pay, Shop Pay, PayPal, Afterpay, Klarna, Zip, UnionPay. Leave empty to hide it. */
  pay?: string;
  /** Main colour. Any CSS colour. Black or white text on it is chosen for you. */
  accent?: string;
  /** Light, dark, or auto to follow the visitor. */
  scheme?: "light" | "dark" | "auto";
  /** How much moves. Minimal only fades, advanced also brings every part in once. Leave it out for in between, or for what the page around it says. */
  motion?: "minimal" | "smooth" | "advanced";
};

export function TrustStrip({
  title1 = "Flexible payment",
  line1 = "Card, Apple Pay or Afterpay",
  title2 = "Fast shipping",
  line2 = "Same-day dispatch before 2 pm",
  title3 = "30-day returns",
  line3 = "Change of mind is fine",
  title4 = "Customer support",
  line4 = "Weekdays, 9 to 5: 0400 000 000",
  pay = "Visa, Mastercard, American Express, Apple Pay, Google Pay, PayPal, Afterpay",
  accent,
  scheme = "light",
  motion,
  className,
  style,
  ...rest
}: TrustStripProps) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const stop = new AbortController();
    if (ref.current) behave(ref.current, stop.signal);
    return () => stop.abort();
  }, [title1, line1, title2, line2, title3, line3, title4, line4, pay]);
  return (
    <section {...rest} ref={ref} data-scheme={scheme} data-motion={motion} className={["tlb tlb-trust-strip", className].filter(Boolean).join(" ")} style={{ ...(accent ? { "--b-accent": accent, "--b-mix": "initial", "--b-two": "initial" } : null), ...style } as CSSProperties}>
      <style href="tlb-trust-strip-80fc2e2e" precedence="tlb">
        {css}
      </style>
      <div className="tlb__in">
        <div className="tlb-trust-strip__box">
          <ul className="tlb-trust-strip__row">
            {title1 ? (
              <li>
                <i className="tlb-trust-strip__thing" data-is="card" aria-hidden="true"></i>
                <b>{title1}</b>
                {line1 ? (
                  <span>{line1}</span>
                ) : null}
              </li>
            ) : null}
            {title2 ? (
              <li>
                <i className="tlb-trust-strip__thing" data-is="parcel" aria-hidden="true"></i>
                <b>{title2}</b>
                {line2 ? (
                  <span>{line2}</span>
                ) : null}
              </li>
            ) : null}
            {title3 ? (
              <li>
                <i className="tlb-trust-strip__thing" data-is="back" aria-hidden="true"></i>
                <b>{title3}</b>
                {line3 ? (
                  <span>{line3}</span>
                ) : null}
              </li>
            ) : null}
            {title4 ? (
              <li>
                <i className="tlb-trust-strip__thing" data-is="headset" aria-hidden="true"></i>
                <b>{title4}</b>
                {line4 ? (
                  <span>{line4}</span>
                ) : null}
              </li>
            ) : null}
          </ul>
          {pay ? (
            <ul data-pays="" aria-label="Ways to pay">
              {/(^|,)(?:visa)(,|$)/.test(pay.toLowerCase().replace(/[^a-z,]/g, "")) ? (
                <li>
                  <svg data-pay="" role="img" aria-label="Visa" width="38" height="24" fill="none" viewBox="0 0 38 24">
                    <rect width="37" height="23" x=".5" y=".5" stroke="#000" strokeOpacity=".07" rx="2.5" />
                    <path fill="#142fbd" d="M35 0H3C1.3 0 0 1.3 0 3v18a3 3 0 0 0 3 3h32c1.7 0 3-1.3 3-3V3a3 3 0 0 0-3-3" />
                    <path fill="#1532cb" d="M35 1a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3c0-1.1.9-2 2-2z" />
                    <path fill="#fff" d="M29.6 10.22h-.32c-.42 1.05-.74 1.58-1.06 3.16h2c-.3-1.58-.3-2.32-.63-3.16m3.06 6.22h-1.8c-.1 0-.1 0-.21-.1l-.21-.95-.1-.21H27.8c-.1 0-.21 0-.21.2l-.32.96c0 .1-.1.1-.1.1h-2.22l.21-.52 3.06-7.18c0-.53.32-.74.85-.74h1.58c.1 0 .21 0 .21.21l1.48 6.86c.1.42.21.74.21 1.16.1.1.1.1.1.21m-14.15-.31.42-1.9a4 4 0 0 0 2.43.53c.21 0 .53-.11.74-.22.53-.2.53-.73.1-1.16-.2-.2-.52-.31-.84-.52-.42-.22-.84-.43-1.16-.74-1.27-1.06-.84-2.54-.1-3.28.63-.42.94-.84 1.79-.84 1.27 0 2.64 0 3.27.21h.1c-.1.63-.2 1.16-.42 1.8a4 4 0 0 0-1.58-.43c-.32 0-.63 0-.95.1-.21 0-.32.11-.42.22a.5.5 0 0 0 0 .74l.53.42c.42.21.84.42 1.16.63a2.26 2.26 0 0 1 .21 3.91c-.53.42-.74.63-1.48.63-1.48 0-2.64.1-3.59-.2-.1.2-.1.2-.2.1m-3.7.31c.11-.73.11-.73.22-1.05a169 169 0 0 0 1.48-7.07c.1-.21.1-.32.31-.32h1.9a32 32 0 0 1-.74 3.38 77 77 0 0 1-1.05 4.75c0 .2-.1.2-.32.2zM5 8.21c0-.1.21-.21.32-.21H8.9c.52 0 .95.32 1.05.84l.95 4.65c0 .1 0 .1.1.21 0-.1.11-.1.11-.1l2.22-5.39c-.1-.1 0-.21.1-.21h2.22c0 .1 0 .1-.1.21l-3.28 7.7c-.1.22-.1.32-.2.43s-.32 0-.54 0H9.96c-.1 0-.21 0-.21-.21L8.06 9.58a2 2 0 0 0-.95-.63 7 7 0 0 0-2-.53z" />
                  </svg>
                </li>
              ) : null}
              {/(^|,)(?:mastercard|master)(,|$)/.test(pay.toLowerCase().replace(/[^a-z,]/g, "")) ? (
                <li>
                  <svg data-pay="" role="img" aria-label="Mastercard" width="38" height="24" fill="none" viewBox="0 0 38 24">
                    <rect width="37" height="23" x=".5" y=".5" stroke="#000" strokeOpacity=".07" rx="2.5" />
                    <path fill="#1c1c1c" d="M35 0H3C1.3 0 0 1.3 0 3v18a3 3 0 0 0 3 3h32c1.7 0 3-1.3 3-3V3a3 3 0 0 0-3-3" />
                    <path fill="#232323" d="M35 1a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3c0-1.1.9-2 2-2z" />
                    <path fill="#eb001b" d="M14.64 19.27a7.64 7.64 0 1 0 0-15.27 7.64 7.64 0 0 0 0 15.27" />
                    <path fill="#f79e1b" d="M23.36 19.27a7.64 7.64 0 1 0 0-15.27 7.64 7.64 0 0 0 0 15.27" />
                    <path fill="#ff5f00" d="M22.27 11.64c0-2.62-1.3-4.91-3.27-6.22a7.8 7.8 0 0 0-3.27 6.22c0 2.5 1.3 4.9 3.27 6.21a7.5 7.5 0 0 0 3.27-6.21" />
                  </svg>
                </li>
              ) : null}
              {/(^|,)(?:americanexpress|amex)(,|$)/.test(pay.toLowerCase().replace(/[^a-z,]/g, "")) ? (
                <li>
                  <svg data-pay="" role="img" aria-label="American Express" width="38" height="24" fill="none" viewBox="0 0 38 24">
                    <rect width="37" height="23" x=".5" y=".5" stroke="#000" strokeOpacity=".07" rx="2.5" />
                    <path fill="#0071ce" d="M35 0H3C1.3 0 0 1.3 0 3v18a3 3 0 0 0 3 3h32c1.7 0 3-1.3 3-3V3a3 3 0 0 0-3-3" />
                    <path stroke="#000" strokeOpacity=".07" d="M3 .5h32A2.5 2.5 0 0 1 37.5 3v18c0 1.42-1.08 2.5-2.5 2.5H3A2.5 2.5 0 0 1 .5 21V3C.5 1.58 1.58.5 3 .5Z" />
                    <path fill="#fff" d="M25.87 6.33V3H31l.87 2.53.86-2.53H37v11.2h-.2l-1.93 2.07 1.93 2.09h.2v2.9h-3.4l-1.67-1.86-1.73 1.87H19.47v-8.6H16L20.27 3h4.13zM20.6 20.27H27v-1.74h-4.33V17.4h4.2v-1.73h-4.2v-1.14H27V12.8h-6.4zm9.93-3.74L27 20.27h2.6l2.27-2.4 2.2 2.4h2.66l-3.53-3.8 3.53-3.67h-2.6l-2.26 2.4-2.14-2.4H27zm-12.86-4.8h2.26l.6-1.53H24l.67 1.53H27L23.67 4.2H21zM33.6 4.2l-1.67 4.67L30.2 4.2H27v7.47h2.07V6.4L31 11.67h1.8l1.93-5.27v5.27h2V4.13zM23.27 8.47h-2l1-2.47z" />
                  </svg>
                </li>
              ) : null}
              {/(^|,)(?:applepay)(,|$)/.test(pay.toLowerCase().replace(/[^a-z,]/g, "")) ? (
                <li>
                  <svg data-pay="" role="img" aria-label="Apple Pay" width="38" height="24" viewBox="0 0 165.52 105.97">
                    <path d="M150.7 0H13.12q-.71 0-1.42.03-1.57.01-3.12.27a11 11 0 0 0-2.96.97 10 10 0 0 0-4.35 4.35A11 11 0 0 0 .3 8.58a21 21 0 0 0-.28 3.12L0 13.13v78.01l.02 3.13q.03 1.56.28 3.11a11 11 0 0 0 .97 2.96 10 10 0 0 0 1.83 2.52 10 10 0 0 0 2.52 1.83q1.41.7 2.96.98c1.03.18 2.08.24 3.12.27a85 85 0 0 0 3.12.02H152.4l1.43-.02a21 21 0 0 0 3.1-.27 11 11 0 0 0 2.97-.98 10 10 0 0 0 4.35-4.35q.71-1.41.97-2.96c.19-1.03.25-2.07.28-3.11l.02-1.43V13.12l-.03-1.42a21 21 0 0 0-.27-3.12 10 10 0 0 0-.97-2.96 10 10 0 0 0-4.35-4.35 11 11 0 0 0-2.96-.97 21 21 0 0 0-3.11-.27L152.39 0z" />
                    <path fill="#fff" d="M150.7 3.53h1.67l1.36.03c.8.02 1.72.06 2.58.22.75.13 1.38.34 1.99.64a6.4 6.4 0 0 1 2.8 2.81c.3.6.51 1.23.65 1.98.15.86.2 1.79.21 2.58q.03.67.02 1.36v79.67l-.01 1.35c-.03.8-.07 1.73-.23 2.6a7 7 0 0 1-.64 1.97 6.4 6.4 0 0 1-2.8 2.8q-.89.46-1.98.65c-.88.16-1.85.2-2.57.22l-1.38.02H13.14l-1.35-.02a18 18 0 0 1-2.58-.22 7 7 0 0 1-1.99-.65 6 6 0 0 1-1.62-1.18 6 6 0 0 1-1.18-1.62 7 7 0 0 1-.65-1.99 18 18 0 0 1-.22-2.58l-.02-1.35V13.15l.02-1.36c.03-.79.07-1.71.23-2.58a7 7 0 0 1 .64-1.99q.46-.9 1.18-1.62a6 6 0 0 1 1.63-1.18 7 7 0 0 1 1.98-.64c.86-.16 1.79-.2 2.58-.22q.67-.02 1.36-.02H150.7" />
                    <path d="M43.5 35.77a9 9 0 0 0 2.11-6.52 9 9 0 0 0-6 3.11c-1.31 1.5-2.47 3.96-2.17 6.27 2.31.2 4.62-1.15 6.07-2.86m2.08 3.31c-3.35-.2-6.2 1.9-7.8 1.9s-4.05-1.8-6.7-1.75a9.9 9.9 0 0 0-8.4 5.1c-3.59 6.2-.94 15.4 2.56 20.45 1.7 2.5 3.75 5.25 6.44 5.15 2.55-.1 3.55-1.65 6.65-1.65s4 1.65 6.7 1.6c2.8-.05 4.55-2.5 6.24-5 1.95-2.85 2.75-5.6 2.8-5.75-.05-.05-5.4-2.1-5.45-8.25-.05-5.15 4.2-7.6 4.4-7.75-2.4-3.55-6.14-3.95-7.44-4.05m33.38-6.97c7.28 0 12.35 5.02 12.35 12.32 0 7.33-5.17 12.37-12.53 12.37h-8.06v12.82h-5.82V32.11zm-8.24 19.8h6.68c5.07 0 7.96-2.72 7.96-7.45s-2.89-7.44-7.93-7.44h-6.7zm22.03 9.94c0-4.81 3.67-7.57 10.43-7.98l7.25-.44v-2.08c0-3.04-2-4.7-5.56-4.7-2.94 0-5.07 1.5-5.51 3.81H94.1c.16-4.86 4.74-8.4 10.92-8.4 6.66 0 11 3.49 11 8.9v18.66h-5.38v-4.5h-.13c-1.54 2.94-4.92 4.78-8.58 4.78-5.4 0-9.18-3.22-9.18-8.05m17.68-2.42v-2.1l-6.47.41c-3.64.23-5.54 1.58-5.54 3.95 0 2.29 1.98 3.77 5.07 3.77 3.95 0 6.94-2.52 6.94-6.03m10.55 20.22v-4.5c.36.06 1.24.1 1.71.1 2.57 0 4.03-1.08 4.91-3.89l.52-1.66-9.85-27.3h6.08l6.87 22.15h.13l6.86-22.15h5.92l-10.21 28.67c-2.34 6.58-5.02 8.74-10.68 8.74-.45 0-1.88-.05-2.27-.16" />
                  </svg>
                </li>
              ) : null}
              {/(^|,)(?:googlepay|gpay)(,|$)/.test(pay.toLowerCase().replace(/[^a-z,]/g, "")) ? (
                <li>
                  <svg data-pay="" role="img" aria-label="Google Pay" width="38" height="24" viewBox="0 0 38 24">
                    <path d="M35 0H3C1.3 0 0 1.3 0 3v18a3 3 0 0 0 3 3h32c1.7 0 3-1.3 3-3V3a3 3 0 0 0-3-3" opacity=".07" />
                    <path fill="#fff" d="M35 1a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3c0-1.1.9-2 2-2z" />
                    <path fill="#5f6368" d="M18.1 11.98v3.2h-1.03v-7.9h2.7a2.5 2.5 0 0 1 1.74.69 2.3 2.3 0 0 1 .11 3.22l-.1.12c-.48.45-1.1.69-1.75.67zm0-3.74v2.8h1.7q.58 0 1-.41a1.4 1.4 0 0 0-1-2.36zm6.48 1.35c.65-.03 1.28.19 1.78.62.44.42.68 1.02.64 1.64v3.34h-.96v-.77h-.05a1.9 1.9 0 0 1-1.68.93 2.2 2.2 0 0 1-1.5-.53 1.7 1.7 0 0 1-.6-1.32 1.6 1.6 0 0 1 .6-1.34 2.8 2.8 0 0 1 1.7-.52q.8-.03 1.5.34v-.21a1.1 1.1 0 0 0-.42-.9 1.4 1.4 0 0 0-.98-.37 1.6 1.6 0 0 0-1.32.72l-.9-.57a2.5 2.5 0 0 1 2.19-1.06m-1.29 3.93a.8.8 0 0 0 .34.66q.35.27.78.27a1.64 1.64 0 0 0 1.63-1.58 2 2 0 0 0-1.33-.37 1.7 1.7 0 0 0-1.03.29.9.9 0 0 0-.39.73m9.29-3.75-3.4 7.79h-1.04l1.28-2.73-2.23-5.06h1.1l1.62 3.89 1.57-3.89z" />
                    <path fill="#4285f4" d="M13.99 11.28q0-.45-.08-.92H9.62v1.75h2.45a2 2 0 0 1-.9 1.37v1.14h1.47a4.4 4.4 0 0 0 1.35-3.34" />
                    <path fill="#34a853" d="M9.63 15.72a4.4 4.4 0 0 0 3-1.1l-1.46-1.14a2.75 2.75 0 0 1-4.1-1.44h-1.5v1.17a4.5 4.5 0 0 0 4.06 2.51" />
                    <path fill="#fbbc04" d="M7.08 12.05a2.7 2.7 0 0 1 0-1.73V9.15h-1.5a4.5 4.5 0 0 0 0 4.07z" />
                    <path fill="#ea4335" d="M9.63 8.44a2.5 2.5 0 0 1 1.74.68l1.3-1.3A4.4 4.4 0 0 0 9.6 6.65a4.5 4.5 0 0 0-4.02 2.5l1.5 1.17a2.7 2.7 0 0 1 2.55-1.87" />
                  </svg>
                </li>
              ) : null}
              {/(^|,)(?:shoppay|shopifypay)(,|$)/.test(pay.toLowerCase().replace(/[^a-z,]/g, "")) ? (
                <li>
                  <svg data-pay="" role="img" aria-label="Shop Pay" width="38" height="24" viewBox="0 0 38 24">
                    <path d="M35 0H3C1.3 0 0 1.3 0 3v18a3 3 0 0 0 3 3h32c1.7 0 3-1.3 3-3V3a3 3 0 0 0-3-3" opacity=".07" />
                    <path fill="#5a31f4" d="M35.89 0C37.05 0 38 .98 38 2.18v19.64c0 1.2-.95 2.18-2.11 2.18H2.1A2.15 2.15 0 0 1 0 21.82V2.18C0 .98.95 0 2.11 0z" />
                    <path fill="#fff" d="M9.35 11.37c-1.02-.22-1.47-.31-1.47-.7q0-.57.92-.56.8 0 1.23.7a.1.1 0 0 0 .1.03l1.14-.58a.1.1 0 0 0 .04-.12c-.48-.83-1.36-1.29-2.51-1.29-1.52 0-2.47.76-2.47 1.96 0 1.28 1.15 1.6 2.17 1.82s1.48.31 1.48.7q0 .6-1 .59a1.4 1.4 0 0 1-1.34-.83.1.1 0 0 0-.1-.04l-1.15.57a.1.1 0 0 0-.03.11c.45.92 1.38 1.44 2.62 1.44 1.59 0 2.54-.74 2.54-1.98s-1.15-1.6-2.17-1.82m6.14-2.51q-1 .01-1.64.64a.04.04 0 0 1-.06-.03V6.83a.1.1 0 0 0-.08-.08h-1.44a.1.1 0 0 0-.08.08v8.2a.1.1 0 0 0 .08.08h1.43a.1.1 0 0 0 .08-.08v-3.6c0-.7.53-1.22 1.24-1.22s1.23.52 1.23 1.22v3.6a.1.1 0 0 0 .08.08h1.43a.1.1 0 0 0 .08-.08v-3.6c0-1.5-.98-2.57-2.35-2.57m5.26-.24c-.77 0-1.5.24-2.03.59a.1.1 0 0 0-.02.1l.63 1.1a.1.1 0 0 0 .1.02 2.5 2.5 0 0 1 1.33-.36c1.25 0 2.17.89 2.17 2.07 0 1-.74 1.74-1.67 1.74-.76 0-1.3-.44-1.3-1.08q-.02-.54.56-.86a.1.1 0 0 0 .03-.11l-.6-1.02a.1.1 0 0 0-.1-.04c-.8.3-1.35 1.02-1.35 1.99 0 1.46 1.15 2.55 2.76 2.55a3.1 3.1 0 0 0 3.22-3.2c0-2.02-1.57-3.49-3.73-3.49m7.93.22c-.73 0-1.38.27-1.85.75q-.06.03-.07-.03v-.57a.1.1 0 0 0-.08-.08h-1.4a.1.1 0 0 0-.08.08v8.18a.1.1 0 0 0 .08.08h1.44a.1.1 0 0 0 .08-.08v-2.68q.01-.07.07-.03a2.6 2.6 0 0 0 1.8.7c1.69 0 3-1.38 3-3.16s-1.31-3.16-3-3.16m-.28 4.93c-.95 0-1.68-.77-1.68-1.78s.73-1.78 1.68-1.78c.96 0 1.68.75 1.68 1.78s-.7 1.78-1.68 1.78" />
                  </svg>
                </li>
              ) : null}
              {/(^|,)(?:paypal)(,|$)/.test(pay.toLowerCase().replace(/[^a-z,]/g, "")) ? (
                <li>
                  <svg data-pay="" role="img" aria-label="PayPal" width="38" height="24" viewBox="0 0 38 24">
                    <path d="M35 0H3C1.3 0 0 1.3 0 3v18a3 3 0 0 0 3 3h32c1.7 0 3-1.3 3-3V3a3 3 0 0 0-3-3" opacity=".07" />
                    <path fill="#fff" d="M35 1a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3c0-1.1.9-2 2-2z" />
                    <path fill="#003087" d="M23.9 8.3c.2-1 0-1.7-.6-2.3-.6-.7-1.7-1-3.1-1h-4.1c-.3 0-.5.2-.6.5L14 15.6c0 .2.1.4.3.4H17l.4-3.4 1.8-2.2z" />
                    <path fill="#3086c8" d="m23.9 8.3-.2.2c-.5 2.8-2.2 3.8-4.6 3.8H18c-.3 0-.5.2-.6.5l-.6 3.9-.2 1c0 .2.1.4.3.4H19c.3 0 .5-.2.5-.4v-.1l.4-2.4v-.1c0-.2.3-.4.5-.4h.3c2.1 0 3.7-.8 4.1-3.2.2-1 .1-1.8-.4-2.4-.1-.5-.3-.7-.5-.8" />
                    <path fill="#012169" d="M23.3 8.1c-.1-.1-.2-.1-.3-.1s-.2 0-.3-.1c-.3-.1-.7-.1-1.1-.1h-3c-.1 0-.2 0-.2.1-.2.1-.3.2-.3.4l-.7 4.4v.1c0-.3.3-.5.6-.5h1.3c2.5 0 4.1-1 4.6-3.8v-.2c-.1-.1-.3-.2-.5-.2z" />
                  </svg>
                </li>
              ) : null}
              {/(^|,)(?:afterpay|clearpay)(,|$)/.test(pay.toLowerCase().replace(/[^a-z,]/g, "")) ? (
                <li>
                  <svg data-pay="" role="img" aria-label="Afterpay" width="38" height="24" viewBox="0 0 38 24">
                    <path fill="#b2fce4" d="M35 0H3C1.3 0 0 1.3 0 3v18a3 3 0 0 0 3 3h32c1.7 0 3-1.3 3-3V3a3 3 0 0 0-3-3" />
                    <path d="m27.4 6.8-2.7-1.6L22 3.6c-1.8-1-4.1.3-4.1 2.4v.4c0 .2.1.4.3.5l1.3.7c.4.2.8-.1.8-.5v-.8c0-.4.4-.7.8-.5l2.5 1.4L26 8.7c.4.2.4.7 0 .9L23.5 11 21 12.6c-.4.2-.8-.1-.8-.5v-.4c0-2.1-2.3-3.4-4.1-2.4l-2.7 1.6-2.7 1.6c-1.8 1-1.8 3.7 0 4.7l2.7 1.6 2.7 1.6c1.8 1 4.1-.3 4.1-2.4v-.4c0-.2-.1-.4-.3-.5l-1.3-.7c-.4-.2-.8.1-.8.5v.8c0 .4-.4.7-.8.5l-2.5-1.4-2.5-1.5c-.4-.2-.4-.7 0-.9l2.5-1.4 2.5-1.4c.4-.2.8.1.8.5v.4c0 2.1 2.3 3.4 4.1 2.4l2.7-1.6 2.7-1.6c1.9-1.2 1.9-3.8.1-4.9" />
                  </svg>
                </li>
              ) : null}
              {/(^|,)(?:klarna)(,|$)/.test(pay.toLowerCase().replace(/[^a-z,]/g, "")) ? (
                <li>
                  <svg data-pay="" role="img" aria-label="Klarna" width="38" height="24" fill="none" viewBox="0 0 38 24">
                    <rect width="38" height="24" fill="#ffa8cd" rx="2" />
                    <rect width="37" height="23" x=".5" y=".5" stroke="#000" strokeOpacity=".07" rx="1.5" />
                    <path fill="#0b051d" d="M30.62 14.76a1.2 1.2 0 0 1-1.18-1.23c0-.67.52-1.23 1.18-1.23s1.18.56 1.18 1.23a1.2 1.2 0 0 1-1.18 1.23m-.33 1.29c.57 0 1.29-.22 1.69-1.07l.04.02c-.18.47-.18.74-.18.81v.11h1.42v-4.78h-1.42v.1c0 .07 0 .35.18.82l-.04.02a1.8 1.8 0 0 0-1.7-1.07c-1.35 0-2.3 1.09-2.3 2.52s.95 2.52 2.3 2.52zm-4.79-5.04c-.64 0-1.15.23-1.56 1.07l-.04-.02c.18-.47.18-.75.18-.81v-.11h-1.42v4.78h1.46V13.4c0-.66.38-1.08 1-1.08q.9 0 .9 1.07v2.53h1.47v-3.04c0-1.1-.84-1.87-1.99-1.87m-4.96 1.07-.04-.02c.18-.47.18-.75.18-.81v-.11h-1.43v4.78h1.46l.01-2.3c0-.67.36-1.08.93-1.08q.22 0 .43.06v-1.46c-.64-.14-1.22.1-1.54.94m-4.65 2.68a1.2 1.2 0 0 1-1.18-1.23c0-.67.52-1.23 1.18-1.23s1.18.56 1.18 1.23a1.2 1.2 0 0 1-1.18 1.23m-.33 1.29c.56 0 1.28-.22 1.68-1.07l.04.02c-.17.47-.17.74-.17.81v.11h1.42v-4.78h-1.42v.1c0 .07 0 .35.17.82l-.04.02A1.8 1.8 0 0 0 15.56 11c-1.36 0-2.31 1.09-2.31 2.52s.95 2.52 2.3 2.52m-4.35-.13h1.46V9H11.2zM10.14 9h-1.5c0 1.24-.75 2.34-1.89 3.13l-.45.32V9H4.75v6.92H6.3V12.5l2.57 3.43h1.89l-2.47-3.28A4.4 4.4 0 0 0 10.14 9" />
                  </svg>
                </li>
              ) : null}
              {/(^|,)(?:zip|zippay)(,|$)/.test(pay.toLowerCase().replace(/[^a-z,]/g, "")) ? (
                <li>
                  <svg data-pay="" role="img" aria-label="Zip" width="38" height="24" viewBox="0 0 38 24">
                    <path fill="#fff" d="M34.9 23H3.1a2 2 0 0 1-2-2V3c0-1.1.9-2 2-2h31.8a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2" />
                    <path fill="#1a0826" d="m6.5 14.7.2 1.9h8l-.2-2.2h-3.8v-.2l3.4-2.4-.2-1.9h-8l.3 2.1h3.7v.3z" />
                    <path fill="#aa8fff" d="m14.8 9.9.9 6.7h8l-.8-6.7z" />
                    <path fill="#1a0826" d="M32.1 12.3c-.2-1.5-1.4-2.4-3-2.4h-5.3l.8 6.7H27l-.2-1.3h2.5c2.1-.1 3-1.3 2.8-3m-3 1.1h-2.5l-.2-1.6h2.5c.6 0 .9.3.9.8.1.2 0 .8-.7.8" />
                    <ellipse cx="16.4" cy="8.2" fill="#1a0826" rx="1.1" ry="1.3" transform="rotate(-46.77 16.35 8.16)" />
                    <path d="M34.9 1a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3.1a2 2 0 0 1-2-2V3c0-1.1.9-2 2-2zm0-1H3.1c-1.7 0-3 1.3-3 3v18c0 1.7 1.3 3 3 3h31.8c1.7 0 3-1.3 3-3V3a3 3 0 0 0-3-3" opacity=".07" />
                  </svg>
                </li>
              ) : null}
              {/(^|,)(?:unionpay)(,|$)/.test(pay.toLowerCase().replace(/[^a-z,]/g, "")) ? (
                <li>
                  <svg data-pay="" role="img" aria-label="UnionPay" width="38" height="24" viewBox="-36 25 38 24">
                    <path fill="#005b9a" d="M-36 46.8v.7zM-18.3 25v24h-7.2c-1.3 0-2.1-1-1.8-2.3l4.4-19.4c.3-1.3 1.9-2.3 3.2-2.3zm12.6 0c-1.3 0-2.9 1-3.2 2.3l-4.5 19.4c-.3 1.3.5 2.3 1.8 2.3h-4.9V25z" />
                    <path fill="#e9292d" d="M-19.7 25c-1.3 0-2.9 1.1-3.2 2.3l-4.4 19.4c-.3 1.3.5 2.3 1.8 2.3h-8.9c-.8 0-1.5-.6-1.5-1.4v-21c0-.8.7-1.6 1.5-1.6z" />
                    <path fill="#0e73b9" d="M-5.7 25c-1.3 0-2.9 1.1-3.2 2.3l-4.4 19.4c-.3 1.3.5 2.3 1.8 2.3H-26h.5c-1.3 0-2.1-1-1.8-2.3l4.4-19.4c.3-1.3 1.9-2.3 3.2-2.3z" />
                    <path fill="#059da4" d="M2 26.6v21c0 .8-.6 1.4-1.5 1.4h-12.1a1.8 1.8 0 0 1-1.8-2.3l4.5-19.4C-8.6 26-7 25-5.7 25H.5c.9 0 1.5.7 1.5 1.6" />
                    <path fill="#fff" d="M-21.12 38.65h.14c.14 0 .28-.07.28-.14l.42-.63h1.19l-.21.34h1.4l-.21.64h-1.68q-.3.42-.7.42h-.84zm-.2.9h3l-.2.7h-1.2l-.2.7h1.19l-.21.7h-1.2l-.27 1.06c-.07.14 0 .28.28.2h.98l-.21.7h-1.9q-.53 0-.34-.62l.35-1.33h-.77l.2-.7h.78l.2-.7h-.7zm4.83-1.74v.41s.56-.41 1.12-.41h1.96l-.77 2.65c-.07.29-.35.5-.77.5h-2.24l-.5 1.89c0 .07 0 .14.15.14h.42l-.14.56h-1.12c-.42 0-.56-.14-.5-.35l1.48-5.4zm1.68.76h-1.75l-.21.7s.28-.2.77-.2h1.05zm-.63 1.69c.14 0 .2 0 .2-.14l.15-.35h-1.75l-.14.55zm-1.2.84h.99v.42h.28q.2-.02.2-.14l.08-.28h.84l-.14.49c-.07.35-.35.49-.77.56h-.56v.77c0 .14.07.2.35.2h.49l-.14.57h-1.2q-.5.02-.48-.5zm4.2-2.45.22-.84h1.19l-.07.27s.56-.27 1.05-.27h1.47l-.21.83H-9l-1.12 3.86h.2l-.2.77h-.21l-.07.35h-1.2l.08-.35h-2.17l.2-.77h.22l1.12-3.85zm1.26 0-.28 1.05s.49-.22.9-.29c.08-.34.22-.76.22-.76zm-.5 1.54-.27 1.12s.56-.29.98-.29c.14-.42.2-.77.2-.77zm.22 2.3.2-.76h-.83l-.21.77zm2.87-4.68h1.12l.07.42q0 .12.2.14h.22l-.21.7h-.77c-.28 0-.5-.07-.5-.35zm-.35 1.47h3.57l-.21.77h-1.2l-.2.7h1.12l-.21.77h-1.26l-.28.42h.63l.14.84q0 .12.2.14h.22l-.21.7h-.7c-.35 0-.56-.07-.56-.35l-.14-.77-.56.84a.7.7 0 0 1-.63.35h-1.05l.2-.7h.36c.14 0 .2-.07.35-.21l.84-1.26h-1.05l.2-.77h1.2l.2-.7h-1.18zm-19.74-5.04a2.3 2.3 0 0 1-.91 1.54q-.74.54-1.9.56c-.7 0-1.25-.21-1.53-.56a1.5 1.5 0 0 1-.35-.98q-.02-.23.07-.56l.84-3.92h1.19l-.77 3.92v.28q.02.29.14.49.2.29.7.28c.5-.01.7-.07.9-.28.22-.21.43-.42.5-.77l.77-3.92h1.19zm1.12-1.54h.84l-.07.49.14-.14q.42-.42 1.05-.42.54.02.77.35.22.3.14.9l-.5 2.39h-.9l.42-2.17c.07-.28.07-.5 0-.56-.07-.14-.21-.14-.35-.14a.8.8 0 0 0-.56.2 1 1 0 0 0-.28.64l-.42 2.03h-.91zm9.8 0h.84l-.07.49.14-.14q.42-.42 1.05-.42.54.02.77.35c.23.33.2.49.14.9l-.5 2.39h-.9l.42-2.24a.6.6 0 0 0-.07-.5c-.07-.13-.21-.13-.35-.13a.8.8 0 0 0-.56.2 1 1 0 0 0-.28.64l-.42 2.03h-.91zm-5.81 0h.98l-.77 3.5h-.98zm.35-1.33h.98l-.21.84h-.98zm1.4 4.55a1.4 1.4 0 0 1-.35-.98v-.21c0-.07 0-.21.07-.28.14-.56.35-1.05.7-1.33.35-.35.84-.5 1.33-.5.42 0 .77.15 1.05.36.2.2.35.56.35.98v.2c0 .08 0 .22-.07.29a2.7 2.7 0 0 1-.7 1.33c-.35.35-.84.49-1.33.49q-.52-.02-1.05-.35m1.89-.7q.23-.32.35-.84v-.36q-.02-.29-.14-.49a.6.6 0 0 0-.5-.2c-.27 0-.48.06-.62.27q-.23.32-.35.84v.29q.02.29.14.49.2.2.49.2c.28.08.42 0 .63-.2m6.5-4.7h2.53c.49 0 .84.15 1.12.36s.35.56.35.9v.29c0 .07 0 .2-.07.28a2.06 2.06 0 0 1-2.1 1.75H-13l-.42 2.03h-1.2zm.56 2.59h1.12q.4 0 .7-.21.23-.21.35-.63V32q0-.32-.21-.42a1.5 1.5 0 0 0-.7-.14h-.91zm8.68 3.7c-.35.78-.7 1.27-.91 1.48s-.63.7-1.61.7l.07-.63c.84-.28 1.26-1.4 1.54-1.96l-.28-3.78h1.19l.07 2.38.9-2.31h1.06zm-2.94-3.85-.42.28c-.42-.35-.84-.56-1.54-.21-.98.49-1.9 4.13.9 2.94l.15.2h1.12l.7-3.28zm-.56 1.82c-.21.56-.56.84-.91.77-.28-.14-.35-.63-.21-1.2.2-.55.56-.83.9-.76.29.14.36.63.22 1.19" />
                  </svg>
                </li>
              ) : null}
            </ul>
          ) : null}
        </div>
      </div>
    </section>
  );
}
