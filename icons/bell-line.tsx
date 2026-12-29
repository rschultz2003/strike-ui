// Bell, a moving icon from StrikeUI. MIT
import { useEffect, useRef, type SVGProps } from "react";

const css = ".mi-line{overflow:visible}@media (prefers-reduced-motion:reduce){.mi-line *{animation:none!important;transition-duration:.01s!important}}[data-motion=minimal] .mi-line *{animation:none!important}@keyframes mi-swing{0%,to{transform:none}16%{transform:rotate(var(--r))}38%{transform:rotate(calc(var(--r)*-.7))}60%{transform:rotate(calc(var(--r)*.4))}80%{transform:rotate(calc(var(--r)*-.16))}}.mi-line[data-go] .mi-swing{animation:mi-swing 900ms ease-in-out var(--d,0ms) both}.mi-on>*{stroke-dasharray:1;stroke-dashoffset:1;opacity:0;transition:stroke-dashoffset .28s ease-in-out,opacity .1s .18s}.mi-line:is([data-on],[aria-pressed=true] *,[aria-expanded=true] *,:checked~*) .mi-on>*{stroke-dashoffset:0;opacity:1;transition-delay:.06s,.06s}";
const body = "<g class=\"mi-swing\" style=\"--r:15deg;transform-origin:12px 4px\"><path d=\"M6 16.500V11a6 6 0 0 1 12 0v5.500l1.300 1.700H4.700Z\"></path><path d=\"M12 5V3.500\"></path></g><g class=\"mi-swing\" style=\"--r:-11deg;transform-origin:12px 4px\"><path d=\"M9.900 21a2.400 2.400 0 0 0 4.200 0\"></path></g><g class=\"mi-on\"><path pathLength=\"1\" d=\"M4 4l16 16\"></path></g>";

type Props = SVGProps<SVGSVGElement> & {
  size?: number;
  /** hover: when somebody points at it, or at the button or link it is in. seen: once, when it comes into view. none: never. */
  play?: "hover" | "seen" | "none";
  /** Its second state. Inside a button with aria-pressed or aria-expanded it follows that by itself. */
  on?: boolean;
  /** Read out for people who can't see it. Leave it out where there are words beside it. */
  label?: string;
};

export function BellIcon({ size = 24, play = "hover", on, label, style, className, ...rest }: Props) {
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
      <style href="mi-line-bell" precedence="tl">{css}</style>
      <svg ref={ref} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true, focusable: "false" })} {...rest} data-on={on ? "" : undefined} className={["mi-line", className].filter(Boolean).join(" ")} style={{ strokeWidth: "var(--mi-w, 1.8)", ...style }} dangerouslySetInnerHTML={{ __html: body }} />
    </>
  );
}
