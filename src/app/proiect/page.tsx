import Link from "next/link";
import Btn from "@/components/Btn";
import { ArrowRight, Megaphone, Rocket, FlaskConical, Trophy } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import CountUp from "@/components/CountUp";
import { CFG } from "@/lib/data";

export const metadata = { title: "Proiectul" };

const PLAN = [
  { I: FlaskConical, luna: "Luna 1", t: "Testăm", d: "Test A/B cu 2 mesaje × 1.000 de absolvenți și 20 de companii pilot. Dacă conversia absolvenților e sub 1%, schimbăm mesajul sau canalul.", c: "bg-tang" },
  { I: Megaphone, luna: "Lunile 2-4", t: "Extindem", d: "Mergem pe varianta câștigătoare: un ambasador pe promoție, întâlniri cu departamentele de HR ale companiilor.", c: "bg-sun" },
  { I: Trophy, luna: "Lunile 5-6", t: "Închidem transparent", d: "Sprint final și eveniment de mulțumire. Raport public cu suma încasată față de cea promisă.", c: "bg-lilac" },
];

const PALNIE = [
  { l: "Vizitatori", w: 100 }, { l: "Au folosit calculatorul", w: 72 }, { l: "Interes exprimat", w: 46 }, { l: "Donații confirmate", w: 26 }, { l: "Sponsorizări încasate", w: 14 },
];

export default function Page() {
  return (
    <>
      <PageHero img="/img/studiu.jpg" kicker="Proiectul" title="Un cămin pentru cei care" accent="au cea mai mare nevoie de el." lead="Fundația HIPOLITECH strânge contribuții private pentru un nou cămin al POLITEHNICII București, cu spații moderne de locuire, studiu și comunitate." props={["Books", "Lamp", "Block"]} />

      <section className="relative z-10 py-14 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4 md:px-10">
          <Reveal stagger className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            {[
              { n: 1250000, l: "lei, prima etapă: proiectare, avize și autorizații", s: "Estimare publicată de Fundație", c: "text-sun-d" },
              { n: 100000000, l: "lei, valoarea estimată a investiției", s: "Estimare publicată de Fundație", c: "text-lilac-d" },
              { n: 250000, l: "lei, țintă de exercițiu în 6 luni (brut)", s: "Ipoteză de concurs", c: "text-tang-d" },
              { n: 15000, l: "lei, buget maxim al campaniei", s: "Ipoteză de concurs", c: "text-tang-d" },
            ].map((x) => (
              <div key={x.l} className="rv card p-5 md:p-6 min-w-0">
                <p className={`font-h text-[22px] sm:text-3xl md:text-4xl font-extrabold tracking-tight ${x.c} break-words`}><CountUp to={x.n} /></p>
                <p className="text-[13px] text-ink mt-2 leading-snug">{x.l}</p>
                <p className="text-[11px] text-ink3 mt-2">{x.s}</p>
              </div>
            ))}
          </Reveal>
          <p className="text-[12px] text-ink3 mt-4">Valorile de concurs nu sunt bugete aprobate, rezultate previzionate sau angajamente ale Fundației. Detaliile tehnice pot evolua pe parcursul proiectării. Sursa: <a className="underline" href={CFG.SURSA} target="_blank" rel="noopener">pagina oficială a campaniei</a>.</p>

          <Reveal className="grid md:grid-cols-2 gap-4 mt-12">
            <div className="card-2 p-7">
              <p className="text-[12px] font-bold tracking-[0.16em] uppercase text-sun-d">Pentru cine</p>
              <p className="font-h text-2xl font-bold text-ink mt-3 leading-snug">Prioritar pentru studenții cu rezultate academice deosebite și pentru cei care au nevoie de sprijin financiar.</p>
              <p className="text-[12px] text-ink3 mt-3">Conform prezentării publice a Fundației</p>
            </div>
            <div className="card-2 p-7">
              <p className="text-[12px] font-bold tracking-[0.16em] uppercase text-lilac-d">Publicul nostru</p>
              <p className="font-h text-2xl font-bold text-ink mt-3 leading-snug">Absolvenții Politehnicii, ca donatori și ambasadori, și companiile care angajează ingineri, ca sponsori.</p>
              <p className="text-[12px] text-ink3 mt-3">Absolvenții decid singuri; la companii decid HR, Employer Branding sau CSR.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-14 md:py-20 border-t border-[var(--line)]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-10">
          <Reveal className="mb-10">
            <p className="text-[12px] font-bold tracking-[0.16em] uppercase text-sun-d">Campania în 6 luni</p>
            <h2 className="font-h text-[34px] md:text-5xl font-extrabold text-ink mt-3 leading-[1.05]">Trei pași. <span className="text-ink2">Măsurați la fiecare pas.</span></h2>
          </Reveal>
          <Reveal stagger className="grid md:grid-cols-3 gap-4 relative">
            {PLAN.map(({ I, luna, t, d, c }, i) => (
              <div key={luna} className="rv card p-7 relative">
                <div className="flex items-center justify-between">
                  <span className={`w-12 h-12 rounded-2xl grid place-items-center text-ink ${c} floaty`} style={{ animationDelay: `${i * 0.8}s` }}><I size={22} strokeWidth={2.1} /></span>
                  <span className="font-h text-5xl font-extrabold text-sand">0{i + 1}</span>
                </div>
                <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-ink2 mt-5">{luna}</p>
                <h3 className="font-h text-2xl font-bold text-ink mt-1">{t}</h3>
                <p className="text-[15px] text-ink2 mt-3 leading-relaxed">{d}</p>
              </div>
            ))}
          </Reveal>

          <Reveal className="card p-7 md:p-9 mt-8">
            <div className="flex items-center gap-2 text-ink font-semibold"><Rocket size={18} className="text-sun-d" /> Ce măsurăm: pâlnia</div>
            <div className="mt-6 flex flex-col gap-2.5">
              {PALNIE.map((p, i) => (
                <div key={p.l} className="flex items-center gap-3">
                  <div className="h-11 rounded-xl flex items-center px-4 text-[13.5px] font-semibold text-ink min-w-0 overflow-hidden whitespace-nowrap" style={{ width: `${Math.max(p.w, 42)}%`, background: ["#F5B83D", "#BCA7F2", "#F2804A", "#E8DCCB", "#D9CBB8"][i] }}>{p.l}</div>
                </div>
              ))}
            </div>
            <p className="text-[12.5px] text-ink3 mt-5">Lățimile sunt ilustrative. Fiecare contribuție se numără o singură dată, pe sursa ei (linkuri UTM). Vizualizarea unei reclame nu e o donație.</p>
          </Reveal>

          <Reveal className="flex flex-col sm:flex-row gap-3 mt-10">
            <Btn href="/simulator" label="Deschide simulatorul" icon={<ArrowRight size={18} />} />
            <Btn href="/intrebari" variant="ghost" label="Întrebări frecvente" icon={<ArrowRight size={18} />} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
