// Bin, a moving icon from StrikeUI. MIT
import { useEffect, useRef, type SVGProps } from "react";

const css = ".mi-line{overflow:visible}@media (prefers-reduced-motion:reduce){.mi-line *{animation:none!important;transition-duration:.01s!important}}[data-motion=minimal] .mi-line *{animation:none!important}@keyframes mi-tilt{0%,to{transform:none}42%{transform:rotate(var(--r))}}.mi-line[data-go] .mi-tilt{animation:mi-tilt 560ms ease-in-out var(--d,0ms) both}";
const body = "<path d=\"M6 7.500l.8 11.200A2 2 0 0 0 8.800 20.500h6.400a2 2 0 0 0 2-1.800L18 7.500\"></path><path d=\"M10 11.500v5M14 11.500v5\"></path><g class=\"mi-tilt\" style=\"--r:-16deg;transform-origin:5px 7.500px\"><path d=\"M4.500 7.500h15M9 7.500V5.300a1.300 1.300 0 0 1 1.300-1.300h3.400A1.300 1.300 0 0 1 15 5.300v2.200\"></path></g>";

type Props = SVGProps<SVGSVGElement> & {
  size?: number;
  /** hover: when somebody points at it, or at the button or link it is in. seen: once, when it comes into view. none: never. */
  play?: "hover" | "seen" | "none";
  /** Read out for people who can't see it. Leave it out where there are words beside it. */
  label?: string;
};

export function TrashIcon({ size = 24, play = "hover", label, style, className, ...rest }: Props) {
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
      <style href="mi-line-trash" precedence="tl">{css}</style>
      <svg ref={ref} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true, focusable: "false" })} {...rest} className={["mi-line", className].filter(Boolean).join(" ")} style={{ strokeWidth: "var(--mi-w, 1.8)", ...style }} dangerouslySetInnerHTML={{ __html: body }} />
    </>
  );
}
