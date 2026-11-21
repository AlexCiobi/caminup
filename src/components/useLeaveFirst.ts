"use client";
/* Portat din receptio.ro (HeroStage): secțiunea e mai înaltă decât ecranul,
   scena stă lipită, iar la primul scroll textul urcă și se stinge; abia apoi
   totul se derulează normal. Doar transform și opacity (fără blur/scale, care
   sacadau), iar textul se apropie lin de poziția cerută de scroll. */
import { useEffect, useRef } from "react";

export function useLeaveFirst(span = 0.45, exit = false) {
  const stage = useRef<HTMLElement>(null);
  const copy = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = stage.current, el = copy.current;
    if (!section || !el) return;
    const veil = section.querySelector<HTMLElement>("[data-veil]");
    const fades = section.querySelectorAll<HTMLElement>("[data-fade]");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0, shown = -1, last = 0;

    const target = () => {
      // exit: secțiune normală (nu lipită); progresul = cât a urcat din ecran
      const travel = exit ? section.offsetHeight : section.offsetHeight - window.innerHeight;
      const p = travel > 0 ? Math.min(1, Math.max(0, -section.getBoundingClientRect().top / travel)) : 0;
      const t = Math.min(1, p / span);
      return t * t * (3 - 2 * t);
    };
    const paint = (now: number) => {
      const goal = target();
      if (shown < 0 || still) shown = goal;
      else {
        const dt = last ? Math.min(64, Math.max(0, now - last)) : 16.7;
        const k = 1 - Math.pow(0.0001, dt / 900);
        shown += (goal - shown) * k;
        if (Math.abs(goal - shown) < 0.0005) shown = goal;
      }
      last = now;
      el.style.opacity = String(1 - shown);
      if (!still) el.style.transform = `translate3d(0, ${(-shown * 18).toFixed(3)}vh, 0)`;
      el.style.pointerEvents = shown > 0.6 ? "none" : "";
      if (veil) veil.style.opacity = String(1 - shown * 0.75);
      fades.forEach((f) => { f.style.opacity = String(Math.max(0, 1 - shown * 1.6)); });
      frame = shown === goal ? 0 : requestAnimationFrame(paint);
    };
    const wake = () => { if (!frame) { last = 0; frame = requestAnimationFrame(paint); } };
    el.style.willChange = "transform, opacity";
    paint(performance.now());
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => { window.removeEventListener("scroll", wake); window.removeEventListener("resize", wake); if (frame) cancelAnimationFrame(frame); };
  }, [span, exit]);

  return { stage, copy };
}
