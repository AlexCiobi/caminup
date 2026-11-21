"use client";
import { useRef, useState } from "react";
import { ArrowRight, Check, Copy, MessageCircle, Share2, ShieldCheck } from "lucide-react";
import Btn from "../Btn";
import Err from "../Err";
import { CFG, FACULTATI, FAC_ALTA, fmt, lei, mesaj, parseNum, pct, type Promo as P, type Ton } from "@/lib/data";

type Errs = Partial<Record<"fac" | "an" | "suma" | "colegi", string>>;

export default function Promo() {
  const [fac, setFac] = useState("");
  const [an, setAn] = useState("");
  const [suma, setSuma] = useState("100");
  const [colegi, setColegi] = useState("");
  const [errs, setErrs] = useState<Errs>({});
  const [res, setRes] = useState<P | null>(null);
  const [ton, setTon] = useState<Ton>("prietenos");
  const [copied, setCopied] = useState(false);
  const resRef = useRef<HTMLDivElement>(null);

  const clear = (k: keyof Errs) => errs[k] && setErrs((e) => ({ ...e, [k]: undefined }));

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const er: Errs = {};
    if (!fac) er.fac = "Alege facultatea.";
    const a = Number(an.trim());
    if (an.trim() === "") er.an = "Completează anul absolvirii.";
    else if (!Number.isInteger(a) || a < CFG.AN_MIN || a > CFG.AN_MAX) er.an = `Anul trebuie să fie între ${CFG.AN_MIN} și ${CFG.AN_MAX}.`;
    const s = parseNum(suma);
    if (suma.trim() === "") er.suma = "Completează suma demonstrativă.";
    else if (Number.isNaN(s)) er.suma = "Suma trebuie să fie un număr (ex. 100).";
    else if (s <= 0) er.suma = "Suma trebuie să fie mai mare decât 0.";
    else if (s > CFG.SUMA_MAX) er.suma = "Suma maximă în demo este 1.000.000 lei.";
    const c = Number(colegi.trim());
    if (colegi.trim() === "") er.colegi = "Completează numărul de colegi.";
    else if (!Number.isInteger(c) || c < 1 || c > CFG.COLEGI_MAX) er.colegi = "Numărul de colegi trebuie să fie între 1 și 1.000.";
    setErrs(er);
    if (Object.keys(er).length) { setRes(null); return; }
    setRes({ fac, an: a, suma: s, colegi: c });
    setTimeout(() => resRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
  }

  const total = res ? res.suma * res.colegi : 0;
  const p = (total / CFG.ETAPA1) * 100;
  const n = total ? Math.ceil(CFG.ETAPA1 / total) : 0;
  const text = res ? mesaj(ton, res) : "";

  async function copy() {
    try { await navigator.clipboard.writeText(text); } catch {
      const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove();
    }
    setCopied(true); setTimeout(() => setCopied(false), 1600);
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-6">
      <form onSubmit={submit} noValidate className="card p-6 md:p-8">
        <p className="text-xs uppercase tracking-[0.14em] text-[var(--xdim)] font-semibold">Provocarea Promoției</p>
        <h3 className="font-h text-2xl font-bold text-ink mt-2">Cât ar aduna promoția ta?</h3>
        <p className="text-sm text-[var(--dim)] mt-2">Sumele sunt exclusiv demonstrative. Nu se face nicio plată.</p>

        <label htmlFor="fac" className="block text-sm font-medium text-ink mt-6 mb-2">Facultatea absolvită</label>
        <select id="fac" className={`field ${errs.fac ? "bad" : ""}`} value={fac} onChange={(e) => { setFac(e.target.value); clear("fac"); }}>
          <option value="">Alege facultatea…</option>
          {FACULTATI.map((f) => <option key={f}>{f}</option>)}
          <option>{FAC_ALTA}</option>
        </select>
        <Err msg={errs.fac} />

        <div className="grid grid-cols-2 gap-3 mt-4">
          <div>
            <label htmlFor="an" className="block text-sm font-medium text-ink mb-2">Anul absolvirii</label>
            <input id="an" className={`field ${errs.an ? "bad" : ""}`} inputMode="numeric" placeholder="ex. 2012" value={an} onChange={(e) => { setAn(e.target.value); clear("an"); }} />
          </div>
          <div>
            <label htmlFor="colegi" className="block text-sm font-medium text-ink mb-2">Colegi participanți</label>
            <input id="colegi" className={`field ${errs.colegi ? "bad" : ""}`} inputMode="numeric" placeholder="1 - 1.000" value={colegi} onChange={(e) => { setColegi(e.target.value); clear("colegi"); }} />
          </div>
        </div>
        <Err msg={errs.an} /><Err msg={errs.colegi} />

        <label htmlFor="suma" className="block text-sm font-medium text-ink mt-4 mb-2">Suma demonstrativă de persoană</label>
        <div className="flex gap-2 mb-2">
          {["50", "100", "200"].map((v) => (
            <button key={v} type="button" onClick={() => { setSuma(v); clear("suma"); }}
              className={`flex-1 min-h-11 rounded-full text-sm font-semibold transition-all duration-300 active:scale-95 ${suma.trim() === v ? "bg-ink text-bg scale-[1.03]" : "border-[1.5px] border-[var(--line-2)] hover:border-ink"}`}>{v} lei</button>
          ))}
        </div>
        <input id="suma" className={`field ${errs.suma ? "bad" : ""}`} inputMode="decimal" placeholder="sau scrie altă sumă" value={suma} onChange={(e) => { setSuma(e.target.value); clear("suma"); }} />
        <Err msg={errs.suma} />

        <Btn type="submit" block label="Calculează contribuția" icon={<ArrowRight size={18} />} className="mt-6" />
      </form>

      <div ref={resRef} className="flex flex-col gap-6 scroll-mt-32 min-w-0">
        {!res ? (
          <div className="card p-8 flex-1 grid place-items-center text-center dotgrid min-h-[260px]">
            <div>
              <p className="font-h text-lg text-ink">Rezultatul apare aici</p>
              <p className="text-sm text-[var(--dim)] mt-2 max-w-xs">Completează câmpurile din stânga. Încearcă și cu un câmp gol: aplicația îți spune exact ce lipsește.</p>
            </div>
          </div>
        ) : (
          <>
            <div className="card p-6 md:p-8 fade-up">
              <p className="text-xs text-[var(--xdim)]">Rezultat demonstrativ, nu o donație</p>
              <p className="font-h text-5xl font-bold text-ink mt-2 tracking-tight">{lei(total)}</p>
              <p className="text-sm text-[var(--dim)] mt-1">{res.colegi} {res.colegi === 1 ? "coleg" : "colegi"} × {lei(res.suma)} · promoția {res.an}</p>
              <div className="h-2 rounded-full bg-sand overflow-hidden mt-6">
                <div className="h-full rounded-full bg-sun transition-[width] duration-700" style={{ width: `${Math.max(0.6, Math.min(100, p))}%` }} />
              </div>
              <div className="flex justify-between text-xs text-[var(--dim)] mt-2"><span className="text-ink font-semibold">{pct(p)}</span><span>din 1.250.000 lei, prima etapă</span></div>
              <p className="text-[15px] text-ink mt-5">
                {p >= 100 ? "Într-un astfel de scenariu, promoția ta ar acoperi singură estimarea primei etape." : <>Ar fi nevoie de <b className="font-h text-xl">{fmt(n)}</b> promoții ca a ta pentru a acoperi estimarea primei etape.</>}
              </p>
              <p className="text-xs text-[var(--xdim)] mt-4">O sumă exprimată ca intenție, într-un scenariu. Nu înseamnă bani încasați.</p>
            </div>

            <div className="card p-6 md:p-8 fade-up">
              <h4 className="font-h text-lg font-bold text-ink">Mesaj de ambasador pentru colegi</h4>
              <div className="flex gap-1 p-1 rounded-full bg-bg border border-[var(--line)] mt-4 w-fit max-w-full overflow-x-auto">
                {([["prietenos", "Prietenos"], ["formal", "Formal"], ["scurt", "Scurt"]] as [Ton, string][]).map(([k, l]) => (
                  <button key={k} type="button" onClick={() => setTon(k)} className={`px-4 py-2 rounded-full text-[13px] font-semibold whitespace-nowrap transition-all duration-300 active:scale-95 ${ton === k ? "bg-sun text-ink" : "text-[var(--dim)] hover:text-ink"}`}>{l}</button>
                ))}
              </div>
              <p className="mt-4 whitespace-pre-wrap [overflow-wrap:anywhere] text-[14.5px] leading-relaxed text-[var(--text)] rounded-xl p-4 bg-bg border border-[var(--line)]">{text}</p>
              <div className="grid grid-cols-2 gap-2 mt-4 [&>*:first-child]:col-span-2">
                <Btn onClick={copy} variant="ghost" size="sm" block label={copied ? "Copiat" : "Copiază"} lead={copied ? <Check size={15} /> : <Copy size={15} />} />
                <Btn href={`https://wa.me/?text=${encodeURIComponent(text)}`} external variant="ghost" size="sm" block label="WhatsApp" lead={<MessageCircle size={15} />} />
                <Btn href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(CFG.SURSA)}`} external variant="ghost" size="sm" block label="LinkedIn" lead={<Share2 size={15} />} />
              </div>
              <p className="flex items-start gap-2 text-xs text-[var(--dim)] mt-4"><ShieldCheck size={15} className="shrink-0 mt-px" style={{ color: "var(--mint)" }} /> Verificat automat: mesajul nu promite camere, locuri garantate sau deduceri fiscale.</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
