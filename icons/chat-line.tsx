// Chat, a moving icon from StrikeUI. MIT
import { useEffect, useRef, type SVGProps } from "react";

const css = ".mi-line{overflow:visible}@media (prefers-reduced-motion:reduce){.mi-line *{animation:none!important;transition-duration:.01s!important}}[data-motion=minimal] .mi-line *{animation:none!important}@keyframes mi-pop{0%,to{transform:none}40%{transform:scale(var(--s))}72%{transform:scale(calc(2 - var(--s)*.98))}}.mi-line[data-go] .mi-pop{animation:mi-pop 440ms ease-in-out var(--d,0ms) both}@keyframes mi-grow{0%{transform:none;opacity:1;animation-timing-function:ease-in}30%{transform:scale(0);opacity:0}to{transform:none;opacity:1}}.mi-line[data-go] .mi-grow{animation:mi-grow 520ms cubic-bezier(0.23,1,0.32,1) var(--d,0ms) both}";
const body = "<g class=\"mi-pop\" style=\"--s:1.06;transform-origin:6px 20px\"><path d=\"M6.500 4.500h11a3 3 0 0 1 3 3v6.500a3 3 0 0 1-3 3h-5.700L7.500 20.500V17h-1a3 3 0 0 1-3-3V7.500a3 3 0 0 1 3-3Z\"></path></g><g class=\"mi-grow\" style=\"--d:60ms;transform-origin:8.500px 10.800px\"><path fill=\"currentColor\" stroke=\"none\" d=\"M7.35 10.8a1.15 1.15 0 1 0 2.3 0a1.15 1.15 0 1 0 -2.3 0Z\"></path></g><g class=\"mi-grow\" style=\"--d:150ms;transform-origin:12px 10.800px\"><path fill=\"currentColor\" stroke=\"none\" d=\"M10.85 10.8a1.15 1.15 0 1 0 2.3 0a1.15 1.15 0 1 0 -2.3 0Z\"></path></g><g class=\"mi-grow\" style=\"--d:240ms;transform-origin:15.500px 10.800px\"><path fill=\"currentColor\" stroke=\"none\" d=\"M14.35 10.8a1.15 1.15 0 1 0 2.3 0a1.15 1.15 0 1 0 -2.3 0Z\"></path></g>";

type Props = SVGProps<SVGSVGElement> & {
  size?: number;
  /** hover: when somebody points at it, or at the button or link it is in. seen: once, when it comes into view. none: never. */
  play?: "hover" | "seen" | "none";
  /** Read out for people who can't see it. Leave it out where there are words beside it. */
  label?: string;
};

export function ChatIcon({ size = 24, play = "hover", label, style, className, ...rest }: Props) {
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
      <style href="mi-line-chat" precedence="tl">{css}</style>
      <svg ref={ref} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true, focusable: "false" })} {...rest} className={["mi-line", className].filter(Boolean).join(" ")} style={{ strokeWidth: "var(--mi-w, 1.8)", ...style }} dangerouslySetInnerHTML={{ __html: body }} />
    </>
  );
}
