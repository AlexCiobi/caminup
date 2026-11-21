"use client";
/* Obiecte 3D plutitoare, în stilul paginilor de industrii de pe receptio.ro:
   lucioase, cu margini teșite, care se leagănă lângă text și ies din scenă
   la scroll. Aici: blocul (abstract, nu proiectul real), toca de absolvent,
   teancul de cărți, moneda de contribuție, servieta companiei, graficul. */
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, RoundedBox } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

const PINE = "#2B1421", SUN = "#F5B83D", LILAC = "#BCA7F2", MINT = "#F2804A", CREAM = "#F3ECE1", APRICOT = "#E8DCCB";

// pe telefon: material standard (fără clearcoat), mult mai ieftin de randat
const LOW = typeof window !== "undefined" && window.matchMedia("(max-width: 1023px)").matches;
const glossy = (color: string, rough = 0.25, metal = 0.1) =>
  LOW ? <meshStandardMaterial color={color} roughness={rough + 0.05} metalness={metal} />
      : <meshPhysicalMaterial color={color} roughness={rough} metalness={metal} clearcoat={1} clearcoatRoughness={0.15} />;

function Block() {
  const win = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    win.current?.children.forEach((c, i) => {
      const m = (c as THREE.Mesh).material as THREE.MeshStandardMaterial;
      const on = Math.sin(clock.elapsedTime * 0.7 + i * 1.7) > 0.1;
      m.emissiveIntensity = THREE.MathUtils.lerp(m.emissiveIntensity, on ? 2.2 : 0.05, 0.08);
    });
  });
  const wins = useMemo(() => {
    const a: [number, number, number][] = [];
    for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) a.push([-0.42 + c * 0.42, -0.95 + r * 0.45, 0.42]);
    return a;
  }, []);
  return (
    <group>
      <RoundedBox args={[1.5, 2.6, 0.8]} radius={0.12} smoothness={6}>{glossy("#F6EADB", 0.3)}</RoundedBox>
      <RoundedBox args={[1.7, 0.16, 1.0]} radius={0.06} position={[0, 1.38, 0]}>{glossy("#FD680A", 0.3)}</RoundedBox>
      <group ref={win}>
        {wins.map((p, i) => (
          <mesh key={i} position={p}><boxGeometry args={[0.26, 0.26, 0.04]} /><meshStandardMaterial color={PINE} emissive={"#FD680A"} emissiveIntensity={0.5} toneMapped={false} /></mesh>
        ))}
      </group>
      <RoundedBox args={[0.42, 0.5, 0.06]} radius={0.04} position={[0, -1.1, 0.42]}>{glossy(PINE, 0.4)}</RoundedBox>
    </group>
  );
}

function Cap() {
  return (
    <group rotation={[0.35, 0, 0]}>
      <RoundedBox args={[2, 0.12, 2]} radius={0.05} rotation={[0, Math.PI / 4, 0]}>{glossy(PINE, 0.35)}</RoundedBox>
      <mesh position={[0, -0.32, 0]}><cylinderGeometry args={[0.62, 0.7, 0.55, 48]} />{glossy(PINE, 0.35)}</mesh>
      <mesh position={[0, 0.1, 0]}><cylinderGeometry args={[0.09, 0.09, 0.08, 24]} />{glossy(SUN, 0.2, 0.6)}</mesh>
      <mesh position={[0.62, -0.05, 0.62]} rotation={[0, 0, 0]}><cylinderGeometry args={[0.025, 0.025, 0.9, 12]} />{glossy(SUN, 0.2, 0.6)}</mesh>
      <mesh position={[0.62, -0.55, 0.62]}><cylinderGeometry args={[0.07, 0.11, 0.28, 16]} />{glossy(SUN, 0.3, 0.4)}</mesh>
    </group>
  );
}

function Books() {
  const book = (y: number, color: string, rot: number, w = 1.7) => (
    <group position={[0, y, 0]} rotation={[0, rot, 0]}>
      <RoundedBox args={[w, 0.32, 1.2]} radius={0.05}>{glossy(color, 0.3)}</RoundedBox>
      <mesh position={[0.05, 0, 0]}><boxGeometry args={[w - 0.08, 0.24, 1.21]} /><meshStandardMaterial color={CREAM} roughness={0.9} /></mesh>
    </group>
  );
  return <group>{book(-0.36, LILAC, 0.1)}{book(0, SUN, -0.12, 1.55)}{book(0.36, MINT, 0.22, 1.45)}</group>;
}

function Coin() {
  return (
    <group rotation={[Math.PI / 2, 0, 0]}>
      <mesh><cylinderGeometry args={[0.9, 0.9, 0.18, 64]} />{glossy(SUN, 0.18, 0.75)}</mesh>
      <mesh position={[0, 0.095, 0]} rotation={[-Math.PI / 2, 0, 0]}><torusGeometry args={[0.7, 0.04, 16, 64]} />{glossy(SUN, 0.15, 0.85)}</mesh>
      <mesh position={[0, 0.1, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.32, 32]} /><meshStandardMaterial color={PINE} /></mesh>
    </group>
  );
}

function Briefcase() {
  return (
    <group>
      <RoundedBox args={[2, 1.35, 0.6]} radius={0.12} smoothness={6}>{glossy(MINT, 0.28)}</RoundedBox>
      <mesh position={[0, 0.8, 0]}><torusGeometry args={[0.32, 0.07, 16, 40, Math.PI]} />{glossy(PINE, 0.3)}</mesh>
      <RoundedBox args={[2.02, 0.14, 0.62]} radius={0.03} position={[0, 0.15, 0]}>{glossy(PINE, 0.4)}</RoundedBox>
      <RoundedBox args={[0.3, 0.22, 0.1]} radius={0.03} position={[0, 0.15, 0.32]}>{glossy(SUN, 0.2, 0.6)}</RoundedBox>
    </group>
  );
}

function Chart() {
  const bars = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    bars.current?.children.forEach((b, i) => {
      const h = 0.6 + (Math.sin(clock.elapsedTime * 0.9 + i * 1.3) * 0.5 + 0.5) * 1.3;
      b.scale.y = THREE.MathUtils.lerp(b.scale.y, h, 0.06);
      b.position.y = -0.9 + b.scale.y * 0.5;
    });
  });
  const cols = [MINT, SUN, LILAC, APRICOT];
  return (
    <group>
      <RoundedBox args={[2.3, 0.12, 1]} radius={0.04} position={[0, -0.96, 0]}>{glossy(CREAM, 0.4)}</RoundedBox>
      <group ref={bars}>
        {cols.map((c, i) => (
          <mesh key={i} position={[-0.8 + i * 0.53, -0.4, 0]}><boxGeometry args={[0.36, 1, 0.5]} />{glossy(c, 0.3)}</mesh>
        ))}
      </group>
    </group>
  );
}


const ORANGE = "#FD680A";

function Lamp() {
  return (
    <group position={[0, -0.2, 0]}>
      <mesh position={[0, -1.05, 0]}><cylinderGeometry args={[0.6, 0.7, 0.18, 48]} />{glossy(PINE, 0.35)}</mesh>
      <mesh position={[0.18, -0.35, 0]} rotation={[0, 0, -0.35]}><cylinderGeometry args={[0.06, 0.06, 1.4, 16]} />{glossy(SUN, 0.2, 0.6)}</mesh>
      <mesh position={[0.15, 0.45, 0]} rotation={[0, 0, 0.9]}><cylinderGeometry args={[0.06, 0.06, 1.1, 16]} />{glossy(SUN, 0.2, 0.6)}</mesh>
      <group position={[-0.45, 0.8, 0]} rotation={[0, 0, 2.3]}>
        <mesh><coneGeometry args={[0.55, 0.7, 40, 1, true]} />{glossy(ORANGE, 0.3)}</mesh>
        <mesh position={[0, -0.15, 0]}><sphereGeometry args={[0.2, 24, 24]} /><meshStandardMaterial color={SUN} emissive={SUN} emissiveIntensity={2.5} toneMapped={false} /></mesh>
      </group>
    </group>
  );
}

function Laptop() {
  return (
    <group rotation={[0.25, -0.4, 0]}>
      <RoundedBox args={[2.2, 0.1, 1.45]} radius={0.04} position={[0, -0.6, 0.2]}>{glossy(CREAM, 0.35, 0.3)}</RoundedBox>
      <group position={[0, -0.55, -0.5]} rotation={[-0.25, 0, 0]}>
        <RoundedBox args={[2.2, 1.45, 0.08]} radius={0.04} position={[0, 0.72, 0]}>{glossy(PINE, 0.3)}</RoundedBox>
        <mesh position={[0, 0.72, 0.045]}><planeGeometry args={[1.95, 1.2]} /><meshStandardMaterial color={ORANGE} emissive={ORANGE} emissiveIntensity={0.9} toneMapped={false} /></mesh>
        <mesh position={[-0.45, 0.85, 0.05]}><planeGeometry args={[0.7, 0.12]} /><meshBasicMaterial color={CREAM} /></mesh>
        <mesh position={[0.1, 0.6, 0.05]}><planeGeometry args={[1.2, 0.1]} /><meshBasicMaterial color={SUN} /></mesh>
      </group>
    </group>
  );
}

function Bubble() {
  return (
    <group>
      <RoundedBox args={[2.1, 1.4, 0.5]} radius={0.35} smoothness={8}>{glossy(LILAC, 0.25)}</RoundedBox>
      <mesh position={[-0.6, -0.8, 0]} rotation={[0, 0, 0.6]}><coneGeometry args={[0.28, 0.6, 3]} />{glossy(LILAC, 0.25)}</mesh>
      {[-0.5, 0, 0.5].map((x) => <mesh key={x} position={[x, 0, 0.27]}><sphereGeometry args={[0.14, 20, 20]} />{glossy(PINE, 0.3)}</mesh>)}
    </group>
  );
}

function Trophy() {
  return (
    <group position={[0, -0.1, 0]}>
      <RoundedBox args={[1.2, 0.3, 1.2]} radius={0.06} position={[0, -1.1, 0]}>{glossy(PINE, 0.35)}</RoundedBox>
      <mesh position={[0, -0.75, 0]}><cylinderGeometry args={[0.12, 0.3, 0.45, 24]} />{glossy(SUN, 0.15, 0.85)}</mesh>
      <mesh position={[0, 0.1, 0]}><cylinderGeometry args={[0.75, 0.2, 1.2, 48]} />{glossy(SUN, 0.15, 0.85)}</mesh>
      {[-1, 1].map((d) => <mesh key={d} position={[d * 0.78, 0.25, 0]} rotation={[0, 0, d * 0.2]}><torusGeometry args={[0.28, 0.07, 12, 32]} />{glossy(SUN, 0.15, 0.85)}</mesh>)}
    </group>
  );
}

function Megaphone() {
  return (
    <group rotation={[0, 0, 0.35]}>
      <mesh position={[0.35, 0, 0]} rotation={[0, 0, -Math.PI / 2]}><cylinderGeometry args={[0.85, 0.3, 1.5, 40, 1]} />{glossy(ORANGE, 0.3)}</mesh>
      <mesh position={[1.12, 0, 0]} rotation={[0, 0, -Math.PI / 2]}><torusGeometry args={[0.83, 0.06, 12, 40]} />{glossy(CREAM, 0.3)}</mesh>
      <mesh position={[-0.65, 0, 0]} rotation={[0, 0, -Math.PI / 2]}><cylinderGeometry args={[0.32, 0.32, 0.5, 24]} />{glossy(PINE, 0.35)}</mesh>
      <RoundedBox args={[0.25, 0.8, 0.25]} radius={0.06} position={[-0.3, -0.6, 0]}>{glossy(PINE, 0.35)}</RoundedBox>
    </group>
  );
}

function Calculator() {
  return (
    <group rotation={[0.3, 0.25, 0]}>
      <RoundedBox args={[1.5, 2.2, 0.3]} radius={0.12} smoothness={6}>{glossy(PINE, 0.3)}</RoundedBox>
      <mesh position={[0, 0.65, 0.16]}><planeGeometry args={[1.15, 0.5]} /><meshStandardMaterial color={SUN} emissive={SUN} emissiveIntensity={0.6} toneMapped={false} /></mesh>
      {Array.from({ length: 12 }).map((_, i) => (
        <RoundedBox key={i} args={[0.26, 0.22, 0.08]} radius={0.04} position={[-0.42 + (i % 3) * 0.42, 0.1 - Math.floor(i / 3) * 0.3, 0.17]}>
          {glossy(i % 3 === 2 ? ORANGE : CREAM, 0.35)}
        </RoundedBox>
      ))}
    </group>
  );
}

function Pencil() {
  return (
    <group rotation={[0, 0, -0.7]}>
      <mesh><cylinderGeometry args={[0.22, 0.22, 2.2, 6]} />{glossy(SUN, 0.3)}</mesh>
      <mesh position={[0, -1.3, 0]} rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.22, 0.45, 6]} />{glossy(CREAM, 0.5)}</mesh>
      <mesh position={[0, -1.47, 0]} rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.07, 0.12, 12]} />{glossy(PINE, 0.4)}</mesh>
      <mesh position={[0, 1.18, 0]}><cylinderGeometry args={[0.23, 0.23, 0.18, 16]} />{glossy(CREAM, 0.2, 0.7)}</mesh>
      <mesh position={[0, 1.38, 0]}><cylinderGeometry args={[0.21, 0.21, 0.25, 16]} />{glossy(ORANGE, 0.4)}</mesh>
    </group>
  );
}

function Heart() {
  const geo = useMemo(() => {
    const sh = new THREE.Shape();
    sh.moveTo(0, -0.9);
    sh.bezierCurveTo(-0.2, -0.65, -1.1, -0.2, -1.1, 0.3);
    sh.bezierCurveTo(-1.1, 0.85, -0.45, 1.05, 0, 0.55);
    sh.bezierCurveTo(0.45, 1.05, 1.1, 0.85, 1.1, 0.3);
    sh.bezierCurveTo(1.1, -0.2, 0.2, -0.65, 0, -0.9);
    const g = new THREE.ExtrudeGeometry(sh, { depth: 0.35, bevelEnabled: true, bevelThickness: 0.18, bevelSize: 0.14, bevelSegments: 8, curveSegments: 32 });
    g.center(); return g;
  }, []);
  return <mesh geometry={geo}>{glossy(ORANGE, 0.22)}</mesh>;
}

const REG = { Block, Cap, Books, Coin, Briefcase, Chart, Lamp, Laptop, Bubble, Trophy, Megaphone, Calculator, Pencil, Heart };
export type PropName = keyof typeof REG;

function Floater({ position, scale, phase, exit, drift, children }: { position: [number, number, number]; scale: number; phase: number; exit: number; drift: number; children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.elapsedTime + phase;
    ref.current.rotation.set(Math.sin(t * 0.3) * 0.25, Math.sin(t * 0.42) * 0.55, Math.sin(t * 0.2) * 0.12);
    ref.current.position.set(position[0] + Math.sin(t * 0.35) * 0.12, position[1] + Math.cos(t * 0.3) * 0.15 + exit * drift, position[2]);
  });
  return <group ref={ref} scale={scale}>{children}</group>;
}

function Rig() {
  useFrame(({ camera, pointer }) => {
    camera.position.x += (pointer.x * 0.5 - camera.position.x) * 0.04;
    camera.position.y += (pointer.y * 0.3 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function Props3D({ props, fixed = true, band = false }: { props: [PropName, PropName, PropName]; fixed?: boolean; band?: boolean }) {
  const [wide, setWide] = useState<boolean | null>(null);
  const [exit, setExit] = useState(0);
  const [inView, setInView] = useState(true);
  const [ready, setReady] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    setWide(mq.matches);
    // pornim scena 3D după ce s-a terminat tranziția paginii, ca să nu se calce
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    const t = idle ? idle(() => setReady(true), { timeout: 450 }) : window.setTimeout(() => setReady(true), 300);
    const onMq = () => setWide(mq.matches);
    mq.addEventListener("change", onMq);
    // scena se oprește complet când nu e pe ecran
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: "80px" });
    if (wrap.current) io.observe(wrap.current);
    let last = -1;
    const onScroll = () => {
      const n = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.7)));
      if (Math.abs(n - last) > 0.004) { last = n; setExit(n); }
    };
    if (fixed) { onScroll(); window.addEventListener("scroll", onScroll, { passive: true }); }
    return () => { io.disconnect(); mq.removeEventListener("change", onMq); window.removeEventListener("scroll", onScroll); if (!idle) clearTimeout(t as number); };
  }, [fixed]);
  if (wide === null) return null;

  // pe telefon: în benzile goale de sus și de jos, nu peste text
  const layout: { position: [number, number, number]; scale: number; drift: number }[] = band
    ? (wide
      ? [{ position: [-4.2, 0, 0], scale: 1.45, drift: 0 }, { position: [0, 0.1, 0], scale: 1.45, drift: 0 }, { position: [4.2, -0.05, 0], scale: 1.45, drift: 0 }]
      : [{ position: [-4.0, 0, 0], scale: 1.3, drift: 0 }, { position: [0, 0.1, 0], scale: 1.3, drift: 0 }, { position: [4.0, -0.05, 0], scale: 1.3, drift: 0 }])
    : wide
    ? [{ position: [-3.7, 0.5, 0], scale: 0.52, drift: -3 }, { position: [3.7, 1.0, -0.5], scale: 0.46, drift: -2 }, { position: [3.1, -1.55, 0], scale: 0.4, drift: -4 }]
    : [{ position: [-0.95, 1.6, 0], scale: 0.34, drift: -2.6 }, { position: [0, 1.75, -0.2], scale: 0.36, drift: -1.6 }, { position: [0.95, 1.6, 0], scale: 0.34, drift: -3 }];

  return (
    <div ref={wrap} aria-hidden className={`${fixed ? "fixed" : "absolute"} inset-0 pointer-events-none z-[1]`}
      style={{ opacity: ready ? 1 - exit : 0, visibility: exit >= 1 ? "hidden" : "visible", transition: "opacity .5s ease" }}>
      {ready && (
      <Canvas frameloop={exit >= 1 || !inView ? "never" : "always"} dpr={[1, 2]} camera={{ position: [0, 0, band ? 10.5 : wide ? 9.4 : 10.5], fov: 32 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}>
        <Rig />
        {wide && (
          <Environment resolution={wide ? 128 : 32} frames={1}>
          <Lightformer intensity={2.4} position={[0, 4, 2]} scale={[10, 6, 1]} color={CREAM} />
          <Lightformer intensity={1.4} position={[-5, 1, 1]} scale={[6, 8, 1]} color={SUN} />
          <Lightformer intensity={1.1} position={[5, -2, 2]} scale={[6, 6, 1]} color={LILAC} />
          <Lightformer intensity={0.8} form="ring" position={[0, 0, -6]} scale={8} color={MINT} />
        </Environment>
        )}
        <ambientLight intensity={wide ? 0.6 : 1.1} />
        {!wide && <hemisphereLight args={["#FFF4E6", "#E8C9A8", 1.2]} />}
        <directionalLight position={[5, 7, 9]} intensity={2.4} color={CREAM} />
        <directionalLight position={[-6, -2, 5]} intensity={0.9} color={SUN} />
        <pointLight position={[2, 1, 4]} intensity={8} color={SUN} distance={13} />
        {props.map((name, i) => {
          const P = REG[name];
          return <Floater key={name + i} {...layout[i]} phase={i * 4.2} exit={exit}><P /></Floater>;
        })}
      </Canvas>
      )}
    </div>
  );
}
