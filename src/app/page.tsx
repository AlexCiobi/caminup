import Link from "next/link";
import { ArrowRight, Ban, BarChart3, Building2, GraduationCap, ShieldCheck } from "lucide-react";
import Reveal from "@/components/Reveal";
import CountUp from "@/components/CountUp";
import IntroScroll from "@/components/IntroScroll";
import JourneyMount from "@/components/remotion/JourneyMount";
import { CFG, FACULTATI } from "@/lib/data";

const PROBLEME = [
  { img: "/img/cereri.jpg", n: 15412, after: "cereri", vs: "pentru 13.050 de locuri la UPB", s: "Studiu ANOSR, citat de Antena 3", c: "text-sun-d" },
  { img: "/img/dorm_h.jpg", n: 5, after: "studenți", vs: "pe un loc de cămin în București, până la atât", s: "Euronews", c: "text-lilac-d" },
  { img: "/img/chirie.jpg", n: 400, after: "€ / lună", vs: "costă în medie o garsonieră în București", s: "ZF / imobiliare.ro", c: "text-tang-d" },
];

const DRUMURI = [
  { href: "/absolventi", img: "/img/absolvent.jpg", I: GraduationCap, t: "Sunt absolvent", d: "Calculează contribuția demonstrativă a promoției și trimite colegilor un mesaj verificat.", c: "bg-sun" },
  { href: "/companii", img: "/img/companie.jpg", I: Building2, t: "Reprezint o companie", d: "Primește o prezentare adaptată domeniului și obiectivului companiei tale.", c: "bg-lilac" },
  { href: "/simulator", img: "/img/simulator.jpg", I: BarChart3, t: "Simulator campanie", d: "Schimbă ipotezele și vezi brut, net, promis și încasat pe 6 luni.", c: "bg-tang" },
];

export default function Home() {
  return (
    <>
      <IntroScroll />

      {/* PROBLEMA, în trei poze */}
      <section className="py-20 md:py-28">
        <div className="max-w-[1200px] mx-auto px-4 md:px-10">
          <Reveal className="max-w-[720px] mb-10">
            <p className="text-[12px] font-bold tracking-[0.16em] uppercase text-sun-d">În cifre</p>
            <h2 className="font-h text-[34px] md:text-5xl font-extrabold text-ink mt-3 leading-[1.05]">Trei cifre care explică <span className="text-ink2">de ce contează un loc.</span></h2>
            <p className="text-ink2 mt-4">Pentru un student fără sprijin, diferența dintre cămin și chirie poate decide dacă rămâne la facultate.</p>
          </Reveal>
          <Reveal stagger className="grid md:grid-cols-3 gap-4 md:gap-5">
            {PROBLEME.map((p) => (
              <article key={p.after} className="rv card overflow-hidden flex flex-col">
                <div className="relative aspect-[4/3] overflow-hidden"><img src={p.img} alt="" className="kenburns absolute inset-0 w-full h-full object-cover" /></div>
                <div className="p-6">
                  <p className={`font-h text-5xl font-extrabold tracking-tight ${p.c}`}>{p.after.startsWith("€") ? "~" : ""}<CountUp to={p.n} /> <span className="text-2xl text-ink">{p.after}</span></p>
                  <p className="text-ink mt-2 text-[15px]">{p.vs}</p>
                  <p className="text-[11.5px] text-ink3 mt-3">{p.s}</p>
                </div>
              </article>
            ))}
          </Reveal>
          <p className="text-[12px] text-ink3 mt-5">Cifre din presă, din ani diferiți. Sunt context, nu date ale Fundației.</p>
        </div>
      </section>

      {/* COMUNITATEA: 15 facultăți */}
      <section className="py-10 border-y border-[var(--line)] overflow-hidden" aria-label="Facultățile UPB">
        <div className="flex w-max marquee gap-3">
          {[...FACULTATI, ...FACULTATI].map((f, i) => (
            <span key={i} className={`shrink-0 rounded-full px-5 py-2.5 text-[14px] font-semibold ${["bg-sun text-ink", "bg-lilac text-ink", "bg-tang text-ink", "bg-sand text-ink"][i % 4]}`}>{f}</span>
          ))}
        </div>
        <p className="text-center text-ink2 text-sm mt-6 px-4">O singură comunitate de absolvenți. Fiecare promoție poate deveni ambasador.</p>
      </section>

      {/* CUM FUNCȚIONEAZĂ, animat cu Remotion */}
      <section className="py-20 md:py-28">
        <div className="max-w-[1200px] mx-auto px-4 md:px-10 grid lg:grid-cols-2 gap-10 items-center">
          <Reveal>
            <p className="text-[12px] font-bold tracking-[0.16em] uppercase text-sun-d">Cum ajută CăminUP</p>
            <h2 className="font-h text-[34px] md:text-5xl font-extrabold text-ink mt-3 leading-[1.05]">Transformă atenția în încredere, <span className="text-lilac-d">încrederea în contribuții.</span></h2>
            <p className="text-ink2 mt-4 leading-relaxed">Obstacolul principal al donatorului e încrederea: „unde ajung banii?”. Fiecare cifră din aplicație are sursa lângă ea, sumele promise sunt separate de cele încasate, iar donația reală se face doar pe pagina Fundației.</p>
            <div className="grid grid-cols-2 gap-3 mt-7">
              {[["1.250.000 lei", "prima etapă: proiectare, avize, autorizații"], ["100.000.000 lei", "valoarea estimată a investiției"]].map(([v, l]) => (
                <div key={v} className="card-2 p-4"><p className="font-h text-xl md:text-2xl font-extrabold text-sun-d">{v}</p><p className="text-[12.5px] text-ink2 mt-1 leading-snug">{l}</p></div>
              ))}
            </div>
            <p className="text-[11.5px] text-ink3 mt-3">Estimări publicate de Fundație. Sursa: <a className="underline" href={CFG.SURSA} target="_blank" rel="noopener">pagina oficială a campaniei</a>.</p>
          </Reveal>
          <Reveal className="w-full max-w-[460px] mx-auto"><JourneyMount /></Reveal>
        </div>
      </section>

      {/* ALEGE-ȚI DRUMUL */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-4 md:px-10">
          <Reveal className="mb-10">
            <h2 className="font-h text-[34px] md:text-5xl font-extrabold text-ink leading-[1.05]">Alege cine ești.</h2>
            <p className="text-ink2 mt-3">Trei instrumente legate între ele: același model, aceleași cifre.</p>
          </Reveal>
          <Reveal stagger className="grid md:grid-cols-3 gap-4 md:gap-5">
            {DRUMURI.map(({ href, img, I, t, d, c }) => (
              <Link key={href} href={href} className="rv group card overflow-hidden flex flex-col active:scale-[.99] transition-transform">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img src={img} alt="" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className={`absolute left-4 top-4 w-11 h-11 rounded-2xl grid place-items-center text-ink ${c}`}><I size={21} strokeWidth={2.1} /></span>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-h text-2xl font-bold text-ink">{t}</h3>
                  <p className="text-ink2 text-[15px] mt-2 flex-1">{d}</p>
                  <span className="inline-flex items-center gap-1.5 text-sun-d font-semibold text-[15px] mt-4">Deschide <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></span>
                </div>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      {/* CE NU PROMITEM */}
      <section className="pb-20 md:pb-28">
        <div className="max-w-[1200px] mx-auto px-4 md:px-10">
          <Reveal className="grid md:grid-cols-2 gap-4">
            <div className="card p-7">
              <p className="flex items-center gap-2 font-semibold text-tang-d"><ShieldCheck size={19} /> Ce face aplicația</p>
              <ul className="mt-4 flex flex-col gap-2.5 text-[15px] text-ink list-disc pl-5 marker:text-tang-d">
                <li>Folosește doar cifre din sursa oficială, cu sursa lângă ele.</li>
                <li>Separă sumele promise de cele încasate.</li>
                <li>Merge fără AI la rulare: reguli și șabloane verificate.</li>
              </ul>
            </div>
            <div className="card p-7">
              <p className="flex items-center gap-2 font-semibold text-tang-d"><Ban size={19} /> Ce nu promite niciodată</p>
              <ul className="mt-4 flex flex-col gap-2.5 text-[15px] text-ink list-disc pl-5 marker:text-tang-d">
                <li>Că o sumă cumpără un loc sau o cameră.</li>
                <li>Drept de cazare în schimbul unei donații.</li>
                <li>Deduceri fiscale neverificate. Nu se fac plăți.</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
