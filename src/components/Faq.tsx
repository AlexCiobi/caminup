"use client";
import { useState } from "react";
import { Plus } from "lucide-react";
import { CFG } from "@/lib/data";

const QA: { q: string; a: React.ReactNode }[] = [
  { q: "Ce este căminul?", a: <>Un nou cămin studențesc al POLITEHNICII București, cu spații moderne de locuire, studiu și comunitate. Fundația HIPOLITECH a publicat două estimări: 1.250.000 lei pentru proiectare, avize și autorizații și 100.000.000 lei ca valoare estimată a investiției. Detaliile tehnice pot evolua pe parcursul proiectării.</> },
  { q: "Pentru cine este?", a: <>Conform prezentării publice, prioritar pentru studenții cu rezultate academice deosebite și pentru studenții care au nevoie de sprijin financiar.</> },
  { q: "Donația îmi dă un loc în cămin?", a: <><b className="text-ink">Nu.</b> Donațiile nu conferă drepturi de cazare și nu sunt rezervări sau achiziții. Orice contribuție se adaugă la obiectivul comun de finanțare.</> },
  { q: "Este deductibilă fiscal?", a: <>Nu promitem acest lucru. Regulile fiscale aplicabile se verifică direct cu Fundația, înainte de orice decizie.</> },
  { q: "De ce să donez, dacă există și investiții publice în cazare?", a: <>Pentru că cererea de locuri depășește oferta: la UPB, un studiu ANOSR citat de Antena 3 arată 15.412 cereri de cazare pentru 13.050 de locuri. Campania Fundației strânge contribuții private pentru proiectul ei de cămin.</> },
  { q: "Unde pot dona sau sponsoriza real?", a: <>Aplicația este un prototip și nu primește bani. Informațiile oficiale și modul real de susținere sunt pe <a className="underline text-ink" href={CFG.SURSA} target="_blank" rel="noopener">pagina oficială a campaniei</a>.</> },
  { q: "Am altă întrebare.", a: <>Dacă informația nu este pe pagina oficială, nu o avem nici noi și nu o inventăm. Pentru orice altă întrebare, contactați Fundația prin pagina oficială a campaniei.</> },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(2);
  return (
    <section id="intrebari" className="py-20 md:py-28 scroll-mt-24">
      <div className="max-w-[880px] mx-auto px-5 md:px-12">
        <h2 className="font-h text-3xl md:text-5xl font-bold text-ink text-center">Transparență, <span className="text-lilac-d">nu promisiuni.</span></h2>
        <p className="text-center text-[var(--dim)] mt-4 mb-10">Răspunsuri doar din informațiile publice ale campaniei. Unde nu avem informația, o spunem.</p>
        {QA.map((x, i) => {
          const on = open === i;
          return (
            <div key={x.q} className="border-b border-[var(--line)]">
              <button type="button" onClick={() => setOpen(on ? null : i)} className="w-full flex items-center justify-between gap-4 py-6 text-left group" aria-expanded={on}>
                <span className="font-h text-lg md:text-xl font-semibold text-ink group-hover:text-sun-d transition-colors">{x.q}</span>
                <span className={`w-8 h-8 rounded-lg grid place-items-center shrink-0 border border-[var(--line)] bg-paper transition-transform duration-300 ${on ? "rotate-45" : ""}`}><Plus size={16} /></span>
              </button>
              <div className={`grid transition-all duration-300 ${on ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]"}`}>
                <p className="overflow-hidden text-[15px] leading-relaxed text-[var(--dim)] max-w-[680px]">{x.a}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
