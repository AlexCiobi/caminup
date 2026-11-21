"use client";
import { useMemo, useState } from "react";
import { AlertTriangle } from "lucide-react";
import Err from "../Err";
import { CFG, SCENARII, SIM_FIELDS, fmt, fmt2, lei, pct, simuleaza, type ScenKey, type SimKey } from "@/lib/data";

const defaults = () => Object.fromEntries(SIM_FIELDS.map((f) => [f.k, String(f.v)])) as Record<SimKey, string>;

export default function Simulator() {
  const [vals, setVals] = useState<Record<SimKey, string>>(defaults);
  const [scen, setScen] = useState<ScenKey | null>("ref");

  function apply(k: ScenKey) {
    const base = defaults();
    for (const [key, v] of Object.entries(SCENARII[k].s)) base[key as SimKey] = String(v);
    setVals(base); setScen(k);
  }
  const set = (k: SimKey, v: string) => { setVals((o) => ({ ...o, [k]: v })); setScen(null); };

  const { errs, nums } = useMemo(() => {
    const errs: Partial<Record<SimKey, string>> = {};
    const nums = {} as Record<SimKey, number>;
    for (const f of SIM_FIELDS) {
      const raw = vals[f.k].trim().replace(",", ".");
      const x = Number(raw);
      if (raw === "") errs[f.k] = "Câmp gol: completează o valoare.";
      else if (Number.isNaN(x)) errs[f.k] = "Valoarea trebuie să fie un număr.";
      else if (x < 0) errs[f.k] = "Valoarea nu poate fi negativă.";
      else if (f.pct && x > 100) errs[f.k] = "Procentul nu poate depăși 100%.";
      nums[f.k] = x;
    }
    if (!errs.cost && !errs.costAbs && nums.costAbs > nums.cost) errs.costAbs = "Nu poate depăși costul total.";
    return { errs, nums };
  }, [vals]);

  const ok = Object.keys(errs).length === 0;
  const r = ok ? simuleaza(nums) : null;

  const warn: string[] = [];
  if (r) {
    if (nums.cost > CFG.BUGET) warn.push(`Costul depășește bugetul maxim al concursului (${lei(CFG.BUGET)}).`);
    if (r.netIncasat < 0) warn.push("Fondurile nete încasate sunt negative: campania ar costa mai mult decât aduce.");
  }

  const group = (g: "abs" | "comp" | "cost", title: string) => (
    <div className="mb-6 last:mb-0">
      <p className="text-xs uppercase tracking-[0.14em] text-[var(--xdim)] font-semibold mb-3">{title}</p>
      <div className="flex flex-col gap-4">
        {SIM_FIELDS.filter((f) => f.g === g).map((f) => {
          const num = Number(vals[f.k].replace(",", "."));
          return (
            <div key={f.k}>
              <div className="flex items-center justify-between gap-3">
                <label htmlFor={`s-${f.k}`} className="text-[14px] text-[var(--text)]">{f.l}</label>
                <div className="flex items-center gap-1.5">
                  <input id={`s-${f.k}`} inputMode="decimal" value={vals[f.k]} onChange={(e) => set(f.k, e.target.value)}
                    className={`field !py-1.5 !px-2.5 !w-[104px] text-right !text-[15px] font-semibold ${errs[f.k] ? "bad" : ""}`} />
                  <span className="text-xs text-[var(--xdim)] w-6">{f.unit ?? ""}</span>
                </div>
              </div>
              <input type="range" aria-label={f.l} className="rng mt-3" min={f.min} max={f.max} step={f.step}
                value={Number.isNaN(num) ? f.min : Math.min(f.max, Math.max(f.min, num))} onChange={(e) => set(f.k, e.target.value)} />
              <Err msg={errs[f.k]} />
            </div>
          );
        })}
      </div>
    </div>
  );

  const Row = ({ l, v, strong, promis }: { l: string; v: string; strong?: boolean; promis?: boolean }) => (
    <div className="flex items-baseline justify-between gap-4 py-2.5 border-b border-[var(--line)] last:border-0">
      <span className={`text-[14px] ${strong ? "text-ink font-medium" : "text-[var(--dim)]"}`}>{l}</span>
      <span className={`font-h tabular-nums whitespace-nowrap ${strong ? "text-ink text-lg font-bold" : "text-ink font-semibold"}`} style={promis ? { color: "var(--lilac)" } : undefined}>{v}</span>
    </div>
  );

  return (
    <div>
      <div className="flex gap-1 p-1 rounded-full bg-bg border border-[var(--line)] w-fit max-w-full overflow-x-auto mb-6">
        {(Object.keys(SCENARII) as ScenKey[]).map((k) => (
          <button key={k} type="button" onClick={() => apply(k)}
            className={`px-4 py-2 rounded-full text-[13px] font-semibold whitespace-nowrap transition-all duration-300 active:scale-95 ${scen === k ? "bg-sun text-ink" : "text-[var(--dim)] hover:text-ink"}`}>{SCENARII[k].n}</button>
        ))}
        {scen === null && <span className="px-3 py-2 text-[13px] text-[var(--xdim)] whitespace-nowrap">personalizat</span>}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.05fr] gap-6 items-start">
        <div className="card p-6 md:p-8">
          {group("abs", "Absolvenți")}
          {group("comp", "Companii")}
          {group("cost", "Costuri")}
        </div>

        <div className="card p-6 md:p-8 lg:sticky lg:top-28" aria-live="polite">
          {!r ? (
            <div className="flex gap-3 rounded-xl p-4" style={{ background: "rgba(194,65,12,0.08)", border: "1px solid rgba(194,65,12,0.3)" }}>
              <AlertTriangle size={18} style={{ color: "var(--err)" }} className="shrink-0 mt-0.5" />
              <p className="text-sm text-ink">Corectează câmpurile marcate cu roșu. Rezultatele nu se calculează din date invalide.</p>
            </div>
          ) : (
            <>
              <p className="text-xs text-[var(--xdim)]">Contribuții brute încasate în 6 luni</p>
              <p className="font-h text-5xl font-bold text-ink tracking-tight mt-1">{lei(r.brutIncasat)}</p>
              <div className="h-2 rounded-full bg-sand overflow-hidden mt-5">
                <div className="h-full bg-sun rounded-full transition-[width] duration-500" style={{ width: `${Math.min(100, r.pIncasat)}%` }} />
              </div>
              <div className="flex justify-between text-xs text-[var(--dim)] mt-2"><span className="text-ink font-semibold">{pct(r.pIncasat)}</span><span>din ținta de exercițiu, 250.000 lei</span></div>

              <div className="mt-6">
                <Row l="Donatori (contactați × conversie)" v={fmt(r.donatori)} />
                <Row l="Donații individuale" v={lei(r.donatii)} />
                <Row l="Sponsori (companii × conversie)" v={fmt(r.sponsori)} />
                <Row l="Sponsorizări promise" v={lei(r.spPromis)} promis />
                <Row l="Sponsorizări încasate" v={lei(r.spIncasat)} />
                <Row l="Brut promis" v={lei(r.brutPromis)} promis />
                <Row l="Cost campanie" v={`− ${lei(nums.cost)}`} />
                <Row l="Net promis" v={lei(r.netPromis)} promis />
                <Row l="Net încasat" v={lei(r.netIncasat)} strong />
                <Row l="Cost per donator individual" v={r.cpd === null ? "n/a" : `${fmt2(r.cpd)} lei`} />
                <Row l="Cost per contributor" v={r.cpc === null ? "n/a" : `${fmt2(r.cpc)} lei`} />
                <Row l="Pondere companii în brutul promis" v={pct(r.pondereComp)} />
              </div>
              <p className="text-xs mt-4 flex items-center gap-2" style={{ color: "var(--lilac)" }}><span className="w-2 h-2 rounded-full" style={{ background: "var(--lilac)" }} /> promis, încă neîncasat (afișat separat)</p>
              {warn.map((w) => (
                <p key={w} className="flex gap-2 text-sm mt-3 rounded-xl p-3" style={{ background: "rgba(188,167,242,0.08)", border: "1px solid rgba(188,167,242,0.3)", color: "var(--lilac)" }}><AlertTriangle size={16} className="shrink-0 mt-0.5" />{w}</p>
              ))}
            </>
          )}
          <p className="text-[11.5px] text-[var(--xdim)] mt-5 leading-relaxed">Formule: donații = donatori × donație medie · sponsorizări = sponsori × sponsorizare medie · brut = donații + sponsorizări · net = brut − cost · cost per donator = cheltuieli pe canale pentru absolvenți / donatori. Aceleași formule ca în modelul Excel. Ipoteze, nu rezultate.</p>
        </div>
      </div>

      <div className="card p-6 md:p-8 mt-6">
        <p className="font-h text-xl font-bold text-ink">Comparație între scenarii</p>
        <p className="text-sm text-[var(--dim)] mt-1">Brut încasat față de ținta de 250.000 lei, cu ipotezele de referință.</p>
        <div className="mt-6 flex flex-col gap-4">
          {(Object.keys(SCENARII) as ScenKey[]).map((k, i) => {
            const base = Object.fromEntries(SIM_FIELDS.map((f) => [f.k, f.v])) as Record<SimKey, number>;
            const x = simuleaza({ ...base, ...SCENARII[k].s });
            const w = Math.min(100, (x.brutIncasat / CFG.TINTA) * 100);
            return (
              <button key={k} type="button" onClick={() => apply(k)} className="text-left group">
                <div className="flex justify-between text-[13.5px] mb-1.5"><span className={scen === k ? "text-sun-d font-semibold" : "text-ink"}>{SCENARII[k].n}</span><span className="font-h font-bold text-ink tabular-nums">{lei(x.brutIncasat)}</span></div>
                <div className="h-4 rounded-full bg-bg overflow-hidden border border-[var(--line)]">
                  <div className="h-full rounded-full transition-[width] duration-1000" style={{ width: `${w}%`, background: ["#F2804A", "#F5B83D", "#BCA7F2", "#4A2A3D"][i] }} />
                </div>
              </button>
            );
          })}
        </div>
        <p className="text-[12px] text-[var(--xdim)] mt-5">Concluzie: 80% din bani vin de la companii, deci acolo e riscul principal. Atinge un scenariu ca să-l încarci în simulator.</p>
      </div>
    </div>
  );
}
