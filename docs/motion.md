# Motion

Every animation in the library answers one question: what just changed? If nothing changed, nothing moves.

## Rules

1. A change of state is a transition between two drawings, never a swap. The status stop keeps every shape in one SVG: the ring closes and a tick is drawn when a step finishes, the cross is drawn stroke by stroke when one fails.
2. Ink travels. When a step finishes, the solid line runs down from its stop to the next one. The stop fills first, then the line moves, so the eye reads "arrived, then onward". Under a running step the dashes move toward the next stop.
3. What is happening now arrives; history is simply there. A tool call, reasoning block, approval or sub-agent that is live when it first appears eases in. One that is already finished, such as a transcript loaded from the server, doesn’t move at all. Nothing fades in on page load because it is new to the page.
4. Height is animated for real. Panels open and close by animating their actual height, with the content clipped, not by fading in at full size. What is underneath moves with them.
5. Quick to answer, soft to land. A press answers within 160 ms, a panel opens within 300 and closes within 200, and a window or a drawer takes up to 460 to arrive and 260 to leave. Exits are always quicker than entrances. Content that is leaving is inert straight away, so it can’t be clicked or focused while it goes.
6. Only actions a person takes animate a disclosure. A tool call that is open by default is simply open.
7. Streamed text has a soft leading edge: the newest characters fade up over about 260 ms while the pacing evens out uneven token arrival.
8. Three curves for movement. What arrives, opens or answers a press uses `cubic-bezier(0.23, 1, 0.32, 1)`. What glides from one place to another uses `cubic-bezier(0.77, 0, 0.175, 1)`. Drawers, sheets and notices use `cubic-bezier(0.32, 0.72, 0, 1)`. Colour uses plain ease. Nothing eases in, and nothing overshoots.
9. Only use loops for live states: the ping around a running stop, the moving dashes, the lamp on a pending approval, the packet on a handoff. No loop in a component is decorative. Scenes are the exception and the point: they are pictures that tell a story on a loop, they carry a pause button, and they rest while off screen. Their rules are in SPEC section 10.
10. Less motion isn’t no motion. With `prefers-reduced-motion: reduce` nothing travels, grows or goes round by itself, and nothing snaps either: whatever would have moved fades in a quarter of a second. It’s the same as minimal, below.

11. Nothing snaps. This one has no exceptions. Something new grows or fades into its place. Something that leaves fades while the rest closes the gap. When one thing takes the place of another, both are there for a moment. Things that change places glide. A number that changes rolls to its new value, one place at a time (`roll()` in a block, `Ticker` in React, `p.rolling()` in an ad, `Roll` on the site). Words fade over the words before them. Colours take their time.
12. The same in every browser. Safari can’t animate to an automatic height, so heights go through the Web Animations API, not a style that only Chrome understands.

13. Movement is made with transform, opacity and clip-path, which cost the page nothing. The one exception is the height of a panel that pushes what is under it.
14. Longer than half a second only for what explains something, loops, or happens once: a van on its way, words taking turns, the scenes and the ads.
15. A whole page changes its look like this: the old words go, the colours glide over, the new words come. Two sets of words on top of each other look broken, so they never meet.

A test holds blocks to rules 4, 10, 11 and 12. It presses everything that can be pressed, reads each frame, and fails when something jumps, pops or vanishes, or when words or a colour change in a single frame. `LESS=1` runs it on a device that asks for less motion.

## Three amounts

How much moves is one choice, on a piece or on anything round it: `data-motion="minimal"`, nothing, or `data-motion="advanced"`. Every section, widget, scene, icon, ad and component reads it.

| | Minimal | Smooth (nothing set) | Advanced |
| --- | --- | --- | --- |
| Opens, closes, changes | Fades where it is | Slides a short way | Slides further, a quarter slower |
| Goes round by itself | Rests | Moves | Moves |
| Arrives on the page | Is there | Is there | Each part comes in once, the first time it is seen |

Rule 10 stands above all three. Rules 3 and 4 hold for minimal and smooth; advanced is the choice of someone who wants the page to arrive.

A block uses `far()` for how far something goes, `slow()` for how long it takes and `rests()` before it starts a loop. In CSS those are `--b-far` and `--b-span`.

## Timings of a block

Set in `blocks/motion.mjs`, all multiplied by `--b-pace`.

| What | Variable | Duration |
| --- | --- | --- |
| Opens, grows, changes places | `--b-open` | 300 ms |
| Closes, leaves | `--b-shut` | 200 ms |
| Colour, shade | `--b-tone` | 160 ms |
| A window, a drawer, a notice arrives | `--b-in` | 460 ms |
| And leaves | `--b-out` | 260 ms |

The curves are `--b-soft`, `--b-move` and `--b-sheet`, in the order of rule 8.

## Timings of a component

| What | Duration | Curve |
| --- | --- | --- |
| Colour, a button | 160 ms | ease |
| Mark changes shape, opacity | 200 ms | ease |
| Panel opens, thumb or marker glides, meter fills | 300 ms | as in rule 8 |
| Panel closes | 200 ms | arrives softly |
| A chart draws itself the first time | 500 ms | arrives softly |

Change the base with `--tl-duration`, and the curves with `--tl-ease`, `--tl-soft` and `--tl-move`.

## Browser support

Arrivals use `@starting-style` (Chrome 117, Safari 17.5, Firefox 129). In older browsers items simply appear; nothing breaks. Height animation uses grid row transitions, which every current browser supports.

## Figures, thumbs and rank changes

A figure that changes doesn’t roll. The characters that are different go soft and come back into focus, and the ones that stay don’t move.

Thumbs, markers and rings glide on `--tl-move`, which starts and ends at rest.

When a ranked list changes order, each row is measured, placed back where it was with a transform, and released, so it slides to its new rank. Only transforms move; the list never animates layout.
