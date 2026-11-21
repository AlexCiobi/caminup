"use client";
import { useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, CircleCheck, Info } from "lucide-react";
import Btn from "../Btn";
import Err from "../Err";
import { CFG, DOMENII, MARIMI, OBIECTIVE, verificaText, type Domeniu, type Marime, type Obiectiv } from "@/lib/data";

type Res = { nume: string; d: Domeniu; m: Marime; o: Obiectiv };

export default function Sponsor() {
  const [nume, setNume] = useState("");
  const [d, setD] = useState<Domeniu | "">("");
  const [m, setM] = useState<Marime | "">("");
  const [o, setO] = useState<Obiectiv | "">("");
  const [errs, setErrs] = useState<Record<string, string | undefined>>({});
  const [res, setRes] = useState<Res | null>(null);
  const resRef = useRef<HTMLDivElement>(null);

  // cerere de discuție (demo)
  const [dn, setDn] = useState(""); const [dr, setDr] = useState(""); const [de, setDe] = useState(""); const [di, setDi] = useState("");
  const [derr, setDerr] = useState<Record<string, string | undefined>>({});
  const [sent, setSent] = useState(false);

  const clear = (k: string) => errs[k] && setErrs((e) => ({ ...e, [k]: undefined }));
  const dclear = (k: string) => { setSent(false); if (derr[k]) setDerr((e) => ({ ...e, [k]: undefined })); };

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (!nume.trim()) er.nume = "Completează numele companiei (poate fi fictiv).";
    else if (nume.trim().length < 2) er.nume = "Numele e prea scurt.";
    if (!d) er.d = "Alege domeniul.";
    if (!m) er.m = "Alege mărimea companiei.";
    if (!o) er.o = "Alege obiectivul.";
    setErrs(er);
    if (Object.keys(er).length || !d || !m || !o) { setRes(null); return; }
    setRes({ nume: nume.trim(), d, m, o });
    setTimeout(() => resRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
  }

  function submitDisc(e: React.FormEvent) {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (!dn.trim()) er.dn = "Completează numele (poate fi fictiv).";
    if (!dr) er.dr = "Alege rolul.";
    if (!de.trim()) er.de = "Completează emailul.";
    else if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(de.trim())) er.de = "Adresa de email nu este validă (ex. nume@firma.ro).";
    if (!di) er.di = "Alege intervalul.";
    setDerr(er);
    setSent(Object.keys(er).length === 0);
  }

  const args = res ? [DOMENII[res.d].a, OBIECTIVE[res.o].a, MARIMI[res.m].a].filter(verificaText) : [];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-6">
      <form onSubmit={submit} noValidate className="card p-6 md:p-8 self-start">
        <p className="text-xs uppercase tracking-[0.14em] text-[var(--xdim)] font-semibold">Potrivire sponsori</p>
        <h3 className="font-h text-2xl font-bold text-ink mt-2">O prezentare făcută pentru compania ta</h3>
        <p className="text-sm text-[var(--dim)] mt-2">Folosește un nume fictiv. Nu există sponsorizări confirmate.</p>

        <label htmlFor="cnume" className="block text-sm font-medium text-ink mt-6 mb-2">Numele companiei <span className="text-[var(--xdim)] font-normal">(fictiv)</span></label>
        <input id="cnume" maxLength={60} className={`field ${errs.nume ? "bad" : ""}`} placeholder="ex. TechNova SRL" value={nume} onChange={(e) => { setNume(e.target.value); clear("nume"); }} />
        <Err msg={errs.nume} />

        <label htmlFor="cdom" className="block text-sm font-medium text-ink mt-4 mb-2">Domeniul</label>
        <select id="cdom" className={`field ${errs.d ? "bad" : ""}`} value={d} onChange={(e) => { setD(e.target.value as Domeniu); clear("d"); }}>
          <option value="">Alege domeniul…</option>
          {Object.entries(DOMENII).map(([k, v]) => <option key={k} value={k}>{v.n}</option>)}
        </select>
        <Err msg={errs.d} />

        <div className="grid sm:grid-cols-2 gap-3 mt-4">
          <div>
            <label htmlFor="cmar" className="block text-sm font-medium text-ink mb-2">Mărimea</label>
            <select id="cmar" className={`field ${errs.m ? "bad" : ""}`} value={m} onChange={(e) => { setM(e.target.value as Marime); clear("m"); }}>
              <option value="">Alege…</option>
              {Object.entries(MARIMI).map(([k, v]) => <option key={k} value={k}>{v.n}</option>)}
            </select>
            <Err msg={errs.m} />
          </div>
          <div>
            <label htmlFor="cob" className="block text-sm font-medium text-ink mb-2">Obiectivul</label>
            <select id="cob" className={`field ${errs.o ? "bad" : ""}`} value={o} onChange={(e) => { setO(e.target.value as Obiectiv); clear("o"); }}>
              <option value="">Alege…</option>
              {Object.entries(OBIECTIVE).map(([k, v]) => <option key={k} value={k}>{v.n}</option>)}
            </select>
            <Err msg={errs.o} />
          </div>
        </div>
        <Btn type="submit" block label="Generează prezentarea" icon={<ArrowRight size={18} />} className="mt-6" />
      </form>

      <div ref={resRef} className="flex flex-col gap-6 scroll-mt-32 min-w-0">
        {!res ? (
          <div className="card p-8 grid place-items-center text-center dotgrid min-h-[260px]">
            <div>
              <p className="font-h text-lg text-ink">Prezentarea apare aici</p>
              <p className="text-sm text-[var(--dim)] mt-2 max-w-xs">Trei argumente adaptate domeniului și obiectivului, plus un nivel orientativ de contribuție.</p>
            </div>
          </div>
        ) : (
          <>
            <div className="card p-6 md:p-8 fade-up">
              <p className="text-xs text-[var(--xdim)]">Prezentare demonstrativă · companie fictivă</p>
              <h4 className="font-h text-2xl font-bold text-ink mt-2">{res.nume}</h4>
              <p className="text-sm text-[var(--dim)]">{DOMENII[res.d].n} · {OBIECTIVE[res.o].n}</p>
              <ul className="mt-5 flex flex-col gap-3">
                {args.map((a) => (
                  <li key={a} className="flex gap-3 text-[14.5px] text-[var(--text)] leading-relaxed"><CircleCheck size={18} className="shrink-0 mt-0.5" style={{ color: "var(--mint)" }} />{a}</li>
                ))}
              </ul>
              <p className="text-sm font-semibold text-ink mt-6 mb-3">Nivel orientativ de contribuție</p>
              <div className="grid grid-cols-3 gap-2">
                {(Object.keys(MARIMI) as Marime[]).map((k) => (
                  <div key={k} className={`rounded-xl p-3 text-center border transition-all ${k === res.m ? "bg-sun text-ink border-ink" : "border-[var(--line)] text-[var(--dim)]"}`}>
                    <p className="font-h text-[13px] font-bold">{MARIMI[k].tier}</p>
                    <p className="text-xs mt-0.5">{MARIMI[k].suma}</p>
                  </div>
                ))}
              </div>
              <p className="text-[14px] text-[var(--dim)] mt-5"><span className="text-ink font-medium">Vizibilitate pe care Fundația ar putea-o propune:</span> {OBIECTIVE[res.o].v}.</p>
              <p className="flex gap-2 text-xs text-[var(--xdim)] mt-5 leading-relaxed"><Info size={14} className="shrink-0 mt-px" /> Nivelurile și vizibilitatea sunt propuneri de discutat cu Fundația, nu promisiuni. Contribuția se adaugă la obiectivul comun de finanțare. Regimul fiscal se verifică direct cu Fundația.</p>
            </div>

            <form onSubmit={submitDisc} noValidate className="card p-6 md:p-8 fade-up">
              <h4 className="font-h text-lg font-bold text-ink">Cere o discuție <span className="text-[var(--xdim)] font-normal text-sm">(demo)</span></h4>
              <p className="text-sm text-[var(--dim)] mt-1">Date fictive. Nimic nu se salvează și nimic nu se trimite.</p>
              <div className="grid sm:grid-cols-2 gap-3 mt-4">
                <div>
                  <input aria-label="Nume" className={`field ${derr.dn ? "bad" : ""}`} placeholder="Nume (fictiv)" value={dn} onChange={(e) => { setDn(e.target.value); dclear("dn"); }} />
                  <Err msg={derr.dn} />
                </div>
                <div>
                  <select aria-label="Rol" className={`field ${derr.dr ? "bad" : ""}`} value={dr} onChange={(e) => { setDr(e.target.value); dclear("dr"); }}>
                    <option value="">Rolul tău…</option>
                    {["HR / Recrutare", "Employer Branding", "CSR", "Management", "Altul"].map((r) => <option key={r}>{r}</option>)}
                  </select>
                  <Err msg={derr.dr} />
                </div>
                <div>
                  <input aria-label="Email" type="email" inputMode="email" className={`field ${derr.de ? "bad" : ""}`} placeholder="Email (fictiv)" value={de} onChange={(e) => { setDe(e.target.value); dclear("de"); }} />
                  <Err msg={derr.de} />
                </div>
                <div>
                  <select aria-label="Interval" className={`field ${derr.di ? "bad" : ""}`} value={di} onChange={(e) => { setDi(e.target.value); dclear("di"); }}>
                    <option value="">Interval preferat…</option>
                    {["Săptămâna aceasta", "Săptămâna viitoare", "Luna aceasta"].map((r) => <option key={r}>{r}</option>)}
                  </select>
                  <Err msg={derr.di} />
                </div>
              </div>
              <Btn type="submit" variant="ghost" size="md" block label="Trimite cererea (demo)" icon={<ArrowRight size={16} />} className="mt-4" />
              {sent && (
                <div className="mt-4 rounded-xl p-4 fade-up" style={{ background: "rgba(242,128,74,0.08)", border: "1px solid rgba(242,128,74,0.25)" }}>
                  <p className="text-sm text-ink font-semibold">Demo: datele NU au fost trimise nicăieri.</p>
                  <p className="text-sm text-[var(--dim)] mt-1">Pentru un contact real, folosește pagina oficială a Fundației.</p>
                  <Btn href={CFG.SURSA} external size="sm" label="Pagina oficială" icon={<ArrowUpRight size={14} />} className="mt-3" />
                </div>
              )}
            </form>
          </>
        )}
      </div>
    </div>
  );
}
