// Heart, a moving icon from StrikeUI. MIT
import { useEffect, useRef, type SVGProps } from "react";

const css = ".mi-line{overflow:visible}@media (prefers-reduced-motion:reduce){.mi-line *{animation:none!important;transition-duration:.01s!important}}[data-motion=minimal] .mi-line *{animation:none!important}@keyframes mi-beat{0%,28%,to{transform:none}14%{transform:scale(var(--s))}44%{transform:scale(calc(var(--s)*1.04))}}.mi-line[data-go] .mi-beat{animation:mi-beat 760ms ease-in-out var(--d,0ms) both}.mi-fills{transform:scale(.5);opacity:0;transition:transform .32s cubic-bezier(0.23,1,0.32,1),opacity .16s}.mi-line:is([data-on],[aria-pressed=true] *,[aria-expanded=true] *,:checked~*) .mi-fills{transform:none;opacity:1}";
const body = "<g class=\"mi-beat\" style=\"--s:1.1;transform-origin:12px 12.500px\"><path d=\"M12 20.300C7.200 16.600 3.500 13.300 3.500 9.200a4.600 4.600 0 0 1 8.500-2.500 4.600 4.600 0 0 1 8.500 2.500c0 4.100-3.700 7.400-8.500 11.100Z\"></path><g class=\"mi-fills\" style=\"transform-origin:12px 12.500px\"><path fill=\"currentColor\" stroke=\"none\" d=\"M12 20.300C7.200 16.600 3.500 13.300 3.500 9.200a4.600 4.600 0 0 1 8.500-2.500 4.600 4.600 0 0 1 8.500 2.500c0 4.100-3.700 7.400-8.500 11.100Z\"></path></g></g>";

type Props = SVGProps<SVGSVGElement> & {
  size?: number;
  /** hover: when somebody points at it, or at the button or link it is in. seen: once, when it comes into view. none: never. */
  play?: "hover" | "seen" | "none";
  /** Its second state. Inside a button with aria-pressed or aria-expanded it follows that by itself. */
  on?: boolean;
  /** Read out for people who can't see it. Leave it out where there are words beside it. */
  label?: string;
};

export function HeartIcon({ size = 24, play = "hover", on, label, style, className, ...rest }: Props) {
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
      <style href="mi-line-heart" precedence="tl">{css}</style>
      <svg ref={ref} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true, focusable: "false" })} {...rest} data-on={on ? "" : undefined} className={["mi-line", className].filter(Boolean).join(" ")} style={{ strokeWidth: "var(--mi-w, 1.8)", ...style }} dangerouslySetInnerHTML={{ __html: body }} />
    </>
  );
}
