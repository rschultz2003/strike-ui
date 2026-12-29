// Settings, a moving icon from StrikeUI. MIT
import { useEffect, useRef, type SVGProps } from "react";

const css = ".mi-line{overflow:visible}@media (prefers-reduced-motion:reduce){.mi-line *{animation:none!important;transition-duration:.01s!important}}[data-motion=minimal] .mi-line *{animation:none!important}@keyframes mi-spin{0%{transform:none}to{transform:rotate(var(--r))}}.mi-line[data-go] .mi-spin{animation:mi-spin 720ms cubic-bezier(0.65,0,0.35,1) var(--d,0ms) both}";
const body = "<g class=\"mi-spin\" style=\"--r:90deg;transform-origin:12px 12px\"><path d=\"M9.2 12a2.8 2.8 0 1 0 5.6 0a2.8 2.8 0 1 0 -5.6 0Z\"></path><path d=\"M10.21 5.54L10.67 3.1L13.33 3.1L13.79 5.54L15.3 6.17L17.35 4.77L19.23 6.65L17.83 8.7L18.46 10.21L20.9 10.67L20.9 13.33L18.46 13.79L17.83 15.3L19.23 17.35L17.35 19.23L15.3 17.83L13.79 18.46L13.33 20.9L10.67 20.9L10.21 18.46L8.7 17.83L6.65 19.23L4.77 17.35L6.17 15.3L5.54 13.79L3.1 13.33L3.1 10.67L5.54 10.21L6.17 8.7L4.77 6.65L6.65 4.77L8.7 6.17Z\"></path></g>";

type Props = SVGProps<SVGSVGElement> & {
  size?: number;
  /** hover: when somebody points at it, or at the button or link it is in. seen: once, when it comes into view. none: never. */
  play?: "hover" | "seen" | "none";
  /** Read out for people who can't see it. Leave it out where there are words beside it. */
  label?: string;
};

export function SettingsIcon({ size = 24, play = "hover", label, style, className, ...rest }: Props) {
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
      <style href="mi-line-settings" precedence="tl">{css}</style>
      <svg ref={ref} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true, focusable: "false" })} {...rest} className={["mi-line", className].filter(Boolean).join(" ")} style={{ strokeWidth: "var(--mi-w, 1.8)", ...style }} dangerouslySetInnerHTML={{ __html: body }} />
    </>
  );
}
