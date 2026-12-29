// Bookmark, a moving icon from StrikeUI. MIT
import { useEffect, useRef, type SVGProps } from "react";

const css = ".mi-line{overflow:visible}@media (prefers-reduced-motion:reduce){.mi-line *{animation:none!important;transition-duration:.01s!important}}[data-motion=minimal] .mi-line *{animation:none!important}@keyframes mi-drop{0%{transform:none;opacity:1}16%{transform:none;opacity:0}16.1%{transform:translateY(calc(var(--y)*-1));opacity:0;animation-timing-function:cubic-bezier(0.5,0,0.8,0.5)}52%{transform:none;opacity:1;animation-timing-function:cubic-bezier(0.2,0.6,0.4,1)}73%{transform:translateY(calc(var(--y)*-.22));animation-timing-function:cubic-bezier(0.6,0,0.8,0.4)}to{transform:none;opacity:1}}.mi-line[data-go] .mi-drop{animation:mi-drop 640ms linear var(--d,0ms) both}.mi-fills{transform:scale(.5);opacity:0;transition:transform .32s cubic-bezier(0.23,1,0.32,1),opacity .16s}.mi-line:is([data-on],[aria-pressed=true] *,[aria-expanded=true] *,:checked~*) .mi-fills{transform:none;opacity:1}";
const body = "<g class=\"mi-drop\" style=\"--y:4px\"><path d=\"M7 4.500h10a1.500 1.500 0 0 1 1.500 1.500v14.500L12 16.200 5.500 20.500V6A1.500 1.500 0 0 1 7 4.500Z\"></path><g class=\"mi-fills\" style=\"transform-origin:12px 11px\"><path fill=\"currentColor\" stroke=\"none\" d=\"M7 4.500h10a1.500 1.500 0 0 1 1.500 1.500v14.500L12 16.200 5.500 20.500V6A1.500 1.500 0 0 1 7 4.500Z\"></path></g></g>";

type Props = SVGProps<SVGSVGElement> & {
  size?: number;
  /** hover: when somebody points at it, or at the button or link it is in. seen: once, when it comes into view. none: never. */
  play?: "hover" | "seen" | "none";
  /** Its second state. Inside a button with aria-pressed or aria-expanded it follows that by itself. */
  on?: boolean;
  /** Read out for people who can't see it. Leave it out where there are words beside it. */
  label?: string;
};

export function BookmarkIcon({ size = 24, play = "hover", on, label, style, className, ...rest }: Props) {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const svg = ref.current;
    if (!svg || play === "none") return;
    const stop = new AbortController();
    const { signal } = stop;
    // It always finishes what it began, also when the pointer is long gone.
    const go = () => {
      if (svg.hasAttribute("data-go")) return;
      svg.setAttribute("data-go", "");
      Promise.all(svg.getAnimations({ subtree: true }).map((a) => a.finished.catch(() => null))).then(() => svg.removeAttribute("data-go"));
    };
    if (play === "seen") {
      const eye = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { eye.disconnect(); go(); } }, { threshold: 0.6 });
      eye.observe(svg);
      return () => eye.disconnect();
    }
    const host = svg.closest("a, button, label, summary, [role=button], [data-icons]") ?? svg;
    host.addEventListener("pointerenter", (e) => { if ((e as PointerEvent).pointerType !== "touch") go(); }, { signal });
    host.addEventListener("pointerdown", (e) => { if ((e as PointerEvent).pointerType === "touch") go(); }, { signal });
    host.addEventListener("focusin", go, { signal });
    return () => stop.abort();
  }, [play]);
  return (
    <>
      <style href="mi-line-bookmark" precedence="tl">{css}</style>
      <svg ref={ref} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true, focusable: "false" })} {...rest} data-on={on ? "" : undefined} className={["mi-line", className].filter(Boolean).join(" ")} style={{ strokeWidth: "var(--mi-w, 1.8)", ...style }} dangerouslySetInnerHTML={{ __html: body }} />
    </>
  );
}
