// Star, a moving icon from StrikeUI. MIT
import { useEffect, useRef, type SVGProps } from "react";

const css = ".mi-line{overflow:visible}@media (prefers-reduced-motion:reduce){.mi-line *{animation:none!important;transition-duration:.01s!important}}[data-motion=minimal] .mi-line *{animation:none!important}@keyframes mi-spin{0%{transform:none}to{transform:rotate(var(--r))}}.mi-line[data-go] .mi-spin{animation:mi-spin 720ms cubic-bezier(0.65,0,0.35,1) var(--d,0ms) both}.mi-fills{transform:scale(.5);opacity:0;transition:transform .32s cubic-bezier(0.23,1,0.32,1),opacity .16s}.mi-line:is([data-on],[aria-pressed=true] *,[aria-expanded=true] *,:checked~*) .mi-fills{transform:none;opacity:1}";
const body = "<g class=\"mi-spin\" style=\"--r:72deg;transform-origin:12px 12.300px\"><path d=\"M11.100 3.900a1 1 0 0 1 1.800 0l2.100 4.300 4.700.7a1 1 0 0 1 .6 1.700l-3.500 3.300.9 4.700a1 1 0 0 1-1.500 1.100L12 17.400l-4.200 2.300a1 1 0 0 1-1.500-1.100l.9-4.700-3.500-3.300a1 1 0 0 1 .6-1.700l4.700-.7Z\"></path><g class=\"mi-fills\" style=\"transform-origin:12px 12.300px\"><path fill=\"currentColor\" stroke=\"none\" d=\"M11.100 3.900a1 1 0 0 1 1.800 0l2.100 4.300 4.700.7a1 1 0 0 1 .6 1.700l-3.500 3.300.9 4.700a1 1 0 0 1-1.500 1.100L12 17.400l-4.200 2.300a1 1 0 0 1-1.500-1.100l.9-4.700-3.500-3.300a1 1 0 0 1 .6-1.700l4.700-.7Z\"></path></g></g>";

type Props = SVGProps<SVGSVGElement> & {
  size?: number;
  /** hover: when somebody points at it, or at the button or link it is in. seen: once, when it comes into view. none: never. */
  play?: "hover" | "seen" | "none";
  /** Its second state. Inside a button with aria-pressed or aria-expanded it follows that by itself. */
  on?: boolean;
  /** Read out for people who can't see it. Leave it out where there are words beside it. */
  label?: string;
};

export function StarIcon({ size = 24, play = "hover", on, label, style, className, ...rest }: Props) {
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
      <style href="mi-line-star" precedence="tl">{css}</style>
      <svg ref={ref} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true, focusable: "false" })} {...rest} data-on={on ? "" : undefined} className={["mi-line", className].filter(Boolean).join(" ")} style={{ strokeWidth: "var(--mi-w, 1.8)", ...style }} dangerouslySetInnerHTML={{ __html: body }} />
    </>
  );
}
