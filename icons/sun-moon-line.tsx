// Light and dark, a moving icon from StrikeUI. MIT
import { useEffect, useRef, type SVGProps } from "react";

const css = ".mi-line{overflow:visible}@media (prefers-reduced-motion:reduce){.mi-line *{animation:none!important;transition-duration:.01s!important}}[data-motion=minimal] .mi-line *{animation:none!important}.mi-from{transition:transform .28s cubic-bezier(0.23,1,0.32,1),opacity .14s}.mi-line:is([data-on],[aria-pressed=true] *,[aria-expanded=true] *,:checked~*) .mi-from{transform:scale(.6);opacity:0}@keyframes mi-spin{0%{transform:none}to{transform:rotate(var(--r))}}.mi-line[data-go] .mi-spin{animation:mi-spin 720ms cubic-bezier(0.65,0,0.35,1) var(--d,0ms) both}.mi-into{transform:scale(.6);opacity:0;transition:transform .28s cubic-bezier(0.23,1,0.32,1),opacity .14s}.mi-line:is([data-on],[aria-pressed=true] *,[aria-expanded=true] *,:checked~*) .mi-into{transform:none;opacity:1}";
const body = "<g class=\"mi-from\" style=\"transform-origin:12px 12px\"><g class=\"mi-spin\" style=\"--r:45deg;transform-origin:12px 12px\"><path d=\"M8.2 12a3.8 3.8 0 1 0 7.6 0a3.8 3.8 0 1 0 -7.6 0Z\"></path><path d=\"M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600l1.400 1.400M17 17l1.400 1.400M18.400 5.600L17 7M7 17l-1.400 1.400\"></path></g></g><g class=\"mi-into\" style=\"transform-origin:12px 12px\"><path d=\"M19.500 14.300A8 8 0 0 1 9.700 4.500a8 8 0 1 0 9.800 9.800Z\"></path></g>";

type Props = SVGProps<SVGSVGElement> & {
  size?: number;
  /** hover: when somebody points at it, or at the button or link it is in. seen: once, when it comes into view. none: never. */
  play?: "hover" | "seen" | "none";
  /** Its second state. Inside a button with aria-pressed or aria-expanded it follows that by itself. */
  on?: boolean;
  /** Read out for people who can't see it. Leave it out where there are words beside it. */
  label?: string;
};

export function SunMoonIcon({ size = 24, play = "hover", on, label, style, className, ...rest }: Props) {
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
      <style href="mi-line-sun-moon" precedence="tl">{css}</style>
      <svg ref={ref} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true, focusable: "false" })} {...rest} data-on={on ? "" : undefined} className={["mi-line", className].filter(Boolean).join(" ")} style={{ strokeWidth: "var(--mi-w, 1.8)", ...style }} dangerouslySetInnerHTML={{ __html: body }} />
    </>
  );
}
