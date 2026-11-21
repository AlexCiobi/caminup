"use client";
/* Parcursul donatorului, legat de scroll: pașii avansează pe măsură ce cardul
   trece prin ecran și se opresc pe final. Fără buclă infinită. Cadrul urmărește
   lin poziția cerută de scroll (ca hero-ul de pe receptio.ro). */
import { useEffect, useRef } from "react";
import { Player, type PlayerRef } from "@remotion/player";
import Journey, { JOURNEY_FRAMES } from "./Journey";

export default function JourneyPlayer() {
  const ref = useRef<PlayerRef>(null);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0, shown = 0, last = 0;
    const target = () => {
      const el = box.current; if (!el) return 0;
      const r = el.getBoundingClientRect(), vh = window.innerHeight;
      // începe când cardul intră de jos, termină când ajunge în treimea de sus
      const p = (vh * 0.85 - r.top) / (vh * 0.85 + vh * 0.05);
      return Math.min(1, Math.max(0, p)) * (JOURNEY_FRAMES - 1);
    };
    const paint = (now: number) => {
      const goal = target();
      const dt = last ? Math.min(64, now - last) : 16.7; last = now;
      shown += (goal - shown) * (1 - Math.pow(0.002, dt / 1000));
      if (Math.abs(goal - shown) < 0.3) shown = goal;
      ref.current?.seekTo(Math.round(shown));
      raf = shown === goal ? 0 : requestAnimationFrame(paint);
    };
    const wake = () => { if (!raf) { last = 0; raf = requestAnimationFrame(paint); } };
    wake();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => { window.removeEventListener("scroll", wake); window.removeEventListener("resize", wake); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div ref={box} className="rounded-[1.25rem] overflow-hidden border border-[var(--line)]">
      <Player ref={ref} component={Journey} durationInFrames={JOURNEY_FRAMES} fps={60} compositionWidth={1080} compositionHeight={1350}
        style={{ width: "100%", aspectRatio: "1080 / 1350" }} controls={false} clickToPlay={false} initiallyMuted acknowledgeRemotionLicense />
    </div>
  );
}
