// Picture, a moving icon from StrikeUI. MIT
import { useEffect, useRef, type SVGProps } from "react";

const css = ".mi-line{overflow:visible}@media (prefers-reduced-motion:reduce){.mi-line *{animation:none!important;transition-duration:.01s!important}}[data-motion=minimal] .mi-line *{animation:none!important}@keyframes mi-grow{0%{transform:none;opacity:1;animation-timing-function:ease-in}30%{transform:scale(0);opacity:0}to{transform:none;opacity:1}}.mi-line[data-go] .mi-grow{animation:mi-grow 520ms cubic-bezier(0.23,1,0.32,1) var(--d,0ms) both}.mi-draw>*{stroke-dasharray:1}@keyframes mi-draw{0%{stroke-dashoffset:0;opacity:1}18%{stroke-dashoffset:0;opacity:0}18.1%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(0.65,0,0.35,1)}24%{opacity:1}to{stroke-dashoffset:0;opacity:1}}.mi-line[data-go] .mi-draw>*{animation:mi-draw 600ms linear var(--d,0ms) both}";
const body = "<path d=\"M6 4.5h12a2.5 2.5 0 0 1 2.5 2.5v10a2.5 2.5 0 0 1 -2.5 2.5h-12a2.5 2.5 0 0 1 -2.5 -2.5v-10a2.5 2.5 0 0 1 2.5 -2.5Z\"></path><g class=\"mi-grow\" style=\"--d:120ms;transform-origin:8.700px 9.500px\"><path d=\"M7.2 9.5a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0Z\"></path></g><g class=\"mi-draw\"><path pathLength=\"1\" d=\"M4 17l4.700-4.300a1.500 1.500 0 0 1 2 0l2.600 2.400 1.800-1.600a1.500 1.500 0 0 1 2 0l3.200 2.900\"></path></g>";

type Props = SVGProps<SVGSVGElement> & {
  size?: number;
  /** hover: when somebody points at it, or at the button or link it is in. seen: once, when it comes into view. none: never. */
  play?: "hover" | "seen" | "none";
  /** Read out for people who can't see it. Leave it out where there are words beside it. */
  label?: string;
};

export function ImageIcon({ size = 24, play = "hover", label, style, className, ...rest }: Props) {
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
      <style href="mi-line-image" precedence="tl">{css}</style>
      <svg ref={ref} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true, focusable: "false" })} {...rest} className={["mi-line", className].filter(Boolean).join(" ")} style={{ strokeWidth: "var(--mi-w, 1.8)", ...style }} dangerouslySetInnerHTML={{ __html: body }} />
    </>
  );
}
