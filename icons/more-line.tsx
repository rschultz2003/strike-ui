// More, a moving icon from StrikeUI. MIT
import { useEffect, useRef, type SVGProps } from "react";

const css = ".mi-line{overflow:visible}@media (prefers-reduced-motion:reduce){.mi-line *{animation:none!important;transition-duration:.01s!important}}[data-motion=minimal] .mi-line *{animation:none!important}@keyframes mi-nudge{0%,to{transform:none}42%{transform:translate(var(--x),var(--y))}}.mi-line[data-go] .mi-nudge{animation:mi-nudge 480ms ease-in-out var(--d,0ms) both}";
const body = "<g class=\"mi-nudge\" style=\"--x:0px;--y:-3.500px\"><path fill=\"currentColor\" stroke=\"none\" d=\"M3.3 12a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0 -3.4 0Z\"></path></g><g class=\"mi-nudge\" style=\"--x:0px;--y:-3.500px;--d:90ms\"><path fill=\"currentColor\" stroke=\"none\" d=\"M10.3 12a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0 -3.4 0Z\"></path></g><g class=\"mi-nudge\" style=\"--x:0px;--y:-3.500px;--d:180ms\"><path fill=\"currentColor\" stroke=\"none\" d=\"M17.3 12a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0 -3.4 0Z\"></path></g>";

type Props = SVGProps<SVGSVGElement> & {
  size?: number;
  /** hover: when somebody points at it, or at the button or link it is in. seen: once, when it comes into view. none: never. */
  play?: "hover" | "seen" | "none";
  /** Read out for people who can't see it. Leave it out where there are words beside it. */
  label?: string;
};

export function MoreIcon({ size = 24, play = "hover", label, style, className, ...rest }: Props) {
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
      <style href="mi-line-more" precedence="tl">{css}</style>
      <svg ref={ref} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true, focusable: "false" })} {...rest} className={["mi-line", className].filter(Boolean).join(" ")} style={{ strokeWidth: "var(--mi-w, 1.8)", ...style }} dangerouslySetInnerHTML={{ __html: body }} />
    </>
  );
}
