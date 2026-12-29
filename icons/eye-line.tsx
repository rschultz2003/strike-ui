// Eye, a moving icon from StrikeUI. MIT
import { useEffect, useRef, type SVGProps } from "react";

const css = ".mi-line{overflow:visible}@media (prefers-reduced-motion:reduce){.mi-line *{animation:none!important;transition-duration:.01s!important}}[data-motion=minimal] .mi-line *{animation:none!important}@keyframes mi-shut{0%,to{transform:none}46%{transform:scaleY(.08)}}.mi-line[data-go] .mi-shut{animation:mi-shut 420ms ease-in-out var(--d,0ms) both}.mi-on>*{stroke-dasharray:1;stroke-dashoffset:1;opacity:0;transition:stroke-dashoffset .28s ease-in-out,opacity .1s .18s}.mi-line:is([data-on],[aria-pressed=true] *,[aria-expanded=true] *,:checked~*) .mi-on>*{stroke-dashoffset:0;opacity:1;transition-delay:.06s,.06s}";
const body = "<g class=\"mi-shut\" style=\"transform-origin:12px 12px\"><path d=\"M2.800 12S6 5.500 12 5.500 21.200 12 21.200 12 18 18.500 12 18.500 2.800 12 2.800 12ZM9.200 12a2.800 2.800 0 1 0 5.600 0 2.800 2.800 0 1 0-5.600 0Z\"></path></g><g class=\"mi-on\"><path pathLength=\"1\" d=\"M4 4l16 16\"></path></g>";

type Props = SVGProps<SVGSVGElement> & {
  size?: number;
  /** hover: when somebody points at it, or at the button or link it is in. seen: once, when it comes into view. none: never. */
  play?: "hover" | "seen" | "none";
  /** Its second state. Inside a button with aria-pressed or aria-expanded it follows that by itself. */
  on?: boolean;
  /** Read out for people who can't see it. Leave it out where there are words beside it. */
  label?: string;
};

export function EyeIcon({ size = 24, play = "hover", on, label, style, className, ...rest }: Props) {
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
      <style href="mi-line-eye" precedence="tl">{css}</style>
      <svg ref={ref} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true, focusable: "false" })} {...rest} data-on={on ? "" : undefined} className={["mi-line", className].filter(Boolean).join(" ")} style={{ strokeWidth: "var(--mi-w, 1.8)", ...style }} dangerouslySetInnerHTML={{ __html: body }} />
    </>
  );
}
