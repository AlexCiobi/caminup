import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

/* Parcursul donatorului, animat cu Remotion. Culori plate, fără gradiente. */
const PINE = "#2B1D26", PINE2 = "#3A2833", PINE3 = "#4E3845", CREAM = "#F3ECE1", SAGE = "#CDBFC5", SUN = "#F5B83D", LILAC = "#BCA7F2", MINT = "#F2804A";

const STEPS = [
  { n: "01", t: "Afli proiectul", d: "Doar din sursa oficială a Fundației", c: MINT, icon: "📖" },
  { n: "02", t: "Calculezi", d: "Contribuția demonstrativă a promoției", c: SUN, icon: "🧮" },
  { n: "03", t: "Distribui", d: "Un mesaj verificat, fără exagerări", c: LILAC, icon: "💬" },
  { n: "04", t: "Donezi real", d: "Numai pe pagina oficială a Fundației", c: CREAM, icon: "🏛️" },
];
export const PER = 46; // 60 fps: ~0,77 s pe pas
export const JOURNEY_FRAMES = STEPS.length * PER + 70; // rulează o singură dată și se oprește pe final

export default function Journey() {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const active = Math.min(STEPS.length - 1, Math.floor(f / PER));
  const line = interpolate(f, [0, STEPS.length * PER], [0, 1], { extrapolateRight: "clamp", easing: (t) => 1 - Math.pow(1 - t, 2) });
  const endIn = spring({ frame: f - STEPS.length * PER, fps, config: { damping: 11, stiffness: 220, mass: 0.6 } });

  return (
    <AbsoluteFill style={{ background: PINE, fontFamily: "var(--font-bricolage), system-ui, sans-serif", padding: 64 }}>
      <div style={{ color: SAGE, fontSize: 36, fontWeight: 700, letterSpacing: 1 }}>PARCURSUL DONATORULUI</div>
      <div style={{ color: CREAM, fontSize: 68, fontWeight: 800, lineHeight: 1.02, marginTop: 10 }}>De la „ce e asta?”<br />la o contribuție reală.</div>

      <div style={{ position: "relative", marginTop: 34 }}>
        <div style={{ position: "absolute", left: 41, top: 20, bottom: 40, width: 6, background: PINE3, borderRadius: 6 }} />
        <div style={{ position: "absolute", left: 41, top: 20, width: 6, height: `${line * 88}%`, background: SUN, borderRadius: 6 }} />
        {STEPS.map((s, i) => {
          const sp = spring({ frame: f - i * PER, fps, config: { damping: 12, stiffness: 210, mass: 0.55 } });
          const on = i <= active;
          return (
            <div key={s.n} style={{ display: "flex", alignItems: "center", gap: 34, marginBottom: 18, opacity: interpolate(sp, [0, 1], [0.25, 1]), transform: `translateX(${interpolate(sp, [0, 1], [90, 0])}px) scale(${interpolate(sp, [0, 1], [0.9, 1])})` }}>
              <div style={{ width: 88, height: 88, borderRadius: 26, background: on ? s.c : PINE2, border: `3px solid ${on ? s.c : PINE3}`, display: "grid", placeItems: "center", fontSize: 46, transform: `scale(${i === active && f < STEPS.length * PER ? 1.06 + Math.sin(f / 6) * 0.04 : 1}) rotate(${i === active && f < STEPS.length * PER ? Math.sin(f / 8) * 3 : 0}deg)` }}>{s.icon}</div>
              <div style={{ flex: 1, background: i === active ? PINE3 : PINE2, borderRadius: 28, padding: "18px 28px", border: `2px solid ${i === active ? s.c : "transparent"}` }}>
                <div style={{ color: s.c, fontSize: 32, fontWeight: 800 }}>{s.n}</div>
                <div style={{ color: CREAM, fontSize: 52, fontWeight: 800, marginTop: 2 }}>{s.t}</div>
                <div style={{ color: SAGE, fontSize: 34, marginTop: 4, lineHeight: 1.15, fontFamily: "var(--font-dm-sans), system-ui" }}>{s.d}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ marginTop: "auto", background: SUN, color: PINE, borderRadius: 999, padding: "24px 36px", fontSize: 40, fontWeight: 800, textAlign: "center", transform: `scale(${interpolate(endIn, [0, 1], [0.6, 1])})`, opacity: endIn }}>
        Nicio plată în aplicație. Niciun loc promis.
      </div>
    </AbsoluteFill>
  );
}
