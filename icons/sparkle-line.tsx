// Sparkle, a moving icon from StrikeUI. MIT
import { useEffect, useRef, type SVGProps } from "react";

const css = ".mi-line{overflow:visible}@media (prefers-reduced-motion:reduce){.mi-line *{animation:none!important;transition-duration:.01s!important}}[data-motion=minimal] .mi-line *{animation:none!important}@keyframes mi-pop{0%,to{transform:none}40%{transform:scale(var(--s))}72%{transform:scale(calc(2 - var(--s)*.98))}}.mi-line[data-go] .mi-pop{animation:mi-pop 440ms ease-in-out var(--d,0ms) both}@keyframes mi-blink{0%,to{opacity:1}40%{opacity:.12}}.mi-line[data-go] .mi-blink{animation:mi-blink 620ms ease-in-out var(--d,0ms) both}";
const body = "<g class=\"mi-pop\" style=\"--s:1.16;transform-origin:10.500px 12.500px\"><path d=\"M10.500 5l1.800 5.200a.8.800 0 0 0 .5.500L18 12.500l-5.200 1.800a.8.800 0 0 0-.5.500L10.500 20l-1.800-5.200a.8.800 0 0 0-.5-.5L3 12.500l5.200-1.800a.8.800 0 0 0 .5-.5Z\"></path></g><g class=\"mi-blink\" style=\"--d:60ms\"><path d=\"M18.500 3.500v4M16.500 5.500h4\"></path></g><g class=\"mi-blink\" style=\"--d:170ms\"><path d=\"M19 17v3M17.500 18.500h3\"></path></g>";

type Props = SVGProps<SVGSVGElement> & {
  size?: number;
  /** hover: when somebody points at it, or at the button or link it is in. seen: once, when it comes into view. none: never. */
  play?: "hover" | "seen" | "none";
  /** Read out for people who can't see it. Leave it out where there are words beside it. */
  label?: string;
};

export function SparkleIcon({ size = 24, play = "hover", label, style, className, ...rest }: Props) {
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
      <style href="mi-line-sparkle" precedence="tl">{css}</style>
      <svg ref={ref} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true, focusable: "false" })} {...rest} className={["mi-line", className].filter(Boolean).join(" ")} style={{ strokeWidth: "var(--mi-w, 1.8)", ...style }} dangerouslySetInnerHTML={{ __html: body }} />
    </>
  );
}
