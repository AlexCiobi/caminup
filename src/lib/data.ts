/* Toate datele despre proiect vin DOAR din cerințele concursului (PDF-ul
   Fundației HIPOLITECH) și din planul echipei. Nimic luat de pe internet. */

export const CFG = {
  ETAPA1: 1_250_000,
  TOTAL: 100_000_000,
  TINTA: 250_000,
  BUGET: 15_000,
  SURSA: "https://fundatia.upb.ro/proiecte-si-evenimente/un-loc-in-camin-poate-schimba-un-destin/",
  SURSA_SCURT: "fundatia.upb.ro/proiecte-si-evenimente/un-loc-in-camin-poate-schimba-un-destin/",
  AN_MIN: 1950,
  AN_MAX: new Date().getFullYear(),
  SUMA_MAX: 1_000_000,
  COLEGI_MAX: 1000,
} as const;

export const FACULTATI = [
  "Inginerie Electrică",
  "Energetică",
  "Automatică și Calculatoare",
  "Electronică, Telecomunicații și Tehnologia Informației",
  "Inginerie Mecanică și Mecatronică",
  "Inginerie Industrială și Robotică",
  "Ingineria Sistemelor Biotehnice",
  "Transporturi",
  "Inginerie Aerospațială",
  "Ingineria și Știința Materialelor",
  "Chimie Aplicată și Știința Materialelor",
  "Inginerie în Limbi Străine",
  "Științe Aplicate",
  "Inginerie Medicală",
  "Antreprenoriat, Ingineria și Managementul Afacerilor",
];
export const FAC_ALTA = "Altă facultate / alt centru UPB";

/* Filtru anti-exagerare: niciun text generat nu are voie să conțină
   formulările interzise de regulament. */
const INTERZIS = /camer[aăe]|loc(ul)? garantat|rezerv[aăe]|deductibil|cărămid|cumpără un loc/i;
export const verificaText = (t: string) => !INTERZIS.test(t);

const nf = new Intl.NumberFormat("ro-RO", { maximumFractionDigits: 0 });
const nf2 = new Intl.NumberFormat("ro-RO", { maximumFractionDigits: 2 });
export const fmt = (v: number) => nf.format(Math.round(v));
export const fmt2 = (v: number) => nf2.format(v);
export const lei = (v: number) => `${fmt(v)} lei`;
export const pct = (v: number) => `${fmt2(v)}%`;

/** "1.000", "1 000", "100,5" -> număr; gol -> NaN */
export function parseNum(s: string): number {
  const t = s.trim().replace(/\s/g, "").replace(/\./g, "").replace(",", ".");
  return t === "" ? NaN : Number(t);
}

/* ---------- Mesaje de ambasador (șabloane verificate) ---------- */
export type Ton = "prietenos" | "formal" | "scurt";
export type Promo = { fac: string; an: number; suma: number; colegi: number };

export function mesaj(ton: Ton, p: Promo): string {
  const alta = p.fac === FAC_ALTA;
  const fac = alta ? "Politehnica București" : p.fac;
  const facF = alta ? "POLITEHNICII București" : `Facultății de ${p.fac}`;
  const t: Record<Ton, string> = {
    prietenos: `Salut, colegi de la ${fac} (promoția ${p.an})! 👋\n\nFundația Politehnicii, HIPOLITECH, strânge fonduri pentru un nou cămin studențesc, gândit prioritar pentru studenții cu rezultate foarte bune și pentru cei care au nevoie de sprijin financiar.\n\nPrima etapă (proiectare, avize și autorizații) are o estimare publică de 1.250.000 lei. Dacă ne strângem ${p.colegi} din promoție, contribuția noastră s-ar adăuga la obiectivul comun de finanțare.\n\nDetaliile oficiale sunt aici: ${CFG.SURSA}`,
    formal: `Stimați colegi, absolvenți ai ${facF}, promoția ${p.an},\n\nFundația Universității POLITEHNICA din București (HIPOLITECH) desfășoară campania „Un loc în cămin poate schimba un destin!”, pentru construirea unui nou cămin studențesc destinat prioritar studenților performanți și celor cu nevoi reale de sprijin.\n\nEtapa inițială, proiectarea și obținerea avizelor și autorizațiilor, este estimată de Fundație la 1.250.000 lei. Vă invit să consultați informațiile oficiale și să analizați dacă doriți să contribuiți la obiectivul comun de finanțare:\n${CFG.SURSA}`,
    scurt: `Promoția ${p.an}, ${fac}: Fundația Politehnicii strânge fonduri pentru un nou cămin studențesc (prima etapă: 1.250.000 lei, proiectare și avize). Detalii oficiale: ${CFG.SURSA}`,
  };
  const out = t[ton];
  return verificaText(out) ? out : "Mesajul nu a trecut verificarea de formulări interzise și nu a fost afișat.";
}

/* ---------- Potrivire sponsori ---------- */
export const DOMENII = {
  it: { n: "IT și software", a: "Studenții UPB de la calculatoare, electronică și automatică sunt o parte importantă din viitorii specialiști IT; un cămin modern înseamnă condiții mai bune de studiu pentru ei." },
  energie: { n: "Energie", a: "Energia are nevoie de ingineri electricieni și energeticieni; companiile din domeniu pot sprijini direct condițiile în care se formează acești studenți." },
  constructii: { n: "Construcții și arhitectură", a: "Un cămin este un proiect de construcție vizibil; o companie din domeniu își asociază expertiza cu un obiectiv concret al comunității academice." },
  auto: { n: "Auto și industrie", a: "Industria auto recrutează ingineri mecanici, de transporturi și de robotică, adică exact profilurile formate la Politehnică." },
  telecom: { n: "Telecom", a: "Telecomunicațiile depind de absolvenții de electronică și telecomunicații; sprijinul pentru cămin arată investiție în generațiile viitoare din domeniu." },
  bancar: { n: "Bancar și financiar", a: "Băncile angajează tot mai mulți ingineri și specialiști în date; sprijinul pentru studenții cu nevoi de sprijin se aliniază cu programele de educație și incluziune." },
  altul: { n: "Alt domeniu", a: "Politehnica formează ingineri pentru aproape toate industriile; un cămin pentru studenți performanți și pentru cei cu nevoi de sprijin are impact în toată comunitatea." },
} as const;
export type Domeniu = keyof typeof DOMENII;

export const OBIECTIVE = {
  recrutare: { n: "Recrutare de talente", a: "Asocierea cu un proiect pentru studenți performanți poate face compania mai cunoscută printre viitorii absolvenți.", v: "o prezentare a companiei la un eveniment pentru studenți, organizat împreună cu Fundația" },
  csr: { n: "Responsabilitate socială (CSR)", a: "Proiectul are un scop clar, cifre publice și o sursă oficială, deci raportarea de responsabilitate socială e ușor de documentat.", v: "mențiunea companiei în raportul public al campaniei" },
  brand: { n: "Imagine de angajator", a: "Sprijinul pentru accesul la educație este un mesaj de angajator ușor de înțeles, fără a exagera impactul.", v: "logo-ul companiei într-o secțiune de susținători, dacă Fundația decide astfel" },
  angajati: { n: "Implicarea angajaților", a: "Angajații, mulți dintre ei absolvenți ai Politehnicii, pot fi implicați într-o campanie internă de contribuții.", v: "o campanie internă pentru angajați, cu materiale puse la dispoziție de Fundație" },
} as const;
export type Obiectiv = keyof typeof OBIECTIVE;

export const MARIMI = {
  mica: { n: "Mică (sub 50 de angajați)", tier: "Susținător", suma: "5.000 lei", a: "Un nivel de pornire de 5.000 lei permite unei companii mici să se implice fără un angajament mare." },
  medie: { n: "Medie (50-250 de angajați)", tier: "Partener", suma: "10.000 lei", a: "Nivelul de 10.000 lei corespunde ipotezei de sponsorizare medie din modelul nostru financiar." },
  mare: { n: "Mare (peste 250 de angajați)", tier: "Partener principal", suma: "25.000+ lei", a: "O companie mare poate avea rolul de partener principal, cu o contribuție orientativă de peste 25.000 lei." },
} as const;
export type Marime = keyof typeof MARIMI;

/* ---------- Simulator (valorile implicite = scenariul de referință din Excel) ---------- */
export type SimKey =
  | "contactati" | "convAbs" | "donMed"
  | "companii" | "convComp" | "spMed" | "incasare"
  | "cost" | "costAbs";

export const SIM_FIELDS: { k: SimKey; g: "abs" | "comp" | "cost"; l: string; v: number; min: number; max: number; step: number; pct?: boolean; unit?: string }[] = [
  { k: "contactati", g: "abs", l: "Absolvenți contactați", v: 25000, min: 0, max: 100000, step: 500 },
  { k: "convAbs", g: "abs", l: "Conversie absolvenți", v: 2, min: 0, max: 100, step: 0.1, pct: true, unit: "%" },
  { k: "donMed", g: "abs", l: "Donație medie", v: 100, min: 0, max: 5000, step: 10, unit: "lei" },
  { k: "companii", g: "comp", l: "Companii abordate", v: 200, min: 0, max: 2000, step: 10 },
  { k: "convComp", g: "comp", l: "Conversie companii", v: 10, min: 0, max: 100, step: 0.5, pct: true, unit: "%" },
  { k: "spMed", g: "comp", l: "Sponsorizare medie", v: 10000, min: 0, max: 100000, step: 500, unit: "lei" },
  { k: "incasare", g: "comp", l: "Promisiuni încasate în 6 luni", v: 80, min: 0, max: 100, step: 5, pct: true, unit: "%" },
  { k: "cost", g: "cost", l: "Cost total campanie", v: 15000, min: 0, max: 30000, step: 500, unit: "lei" },
  { k: "costAbs", g: "cost", l: "din care canale pentru absolvenți", v: 5500, min: 0, max: 30000, step: 500, unit: "lei" },
];

export const SCENARII = {
  ref: { n: "Referință", s: {} as Partial<Record<SimKey, number>> },
  don30: { n: "Donație −30%", s: { donMed: 70 } as Partial<Record<SimKey, number>> },
  sp2: { n: "Sponsori ÷2", s: { convComp: 5 } as Partial<Record<SimKey, number>> },
  pes: { n: "Pesimist", s: { donMed: 70, convComp: 5 } as Partial<Record<SimKey, number>> },
};
export type ScenKey = keyof typeof SCENARII;

export function simuleaza(v: Record<SimKey, number>) {
  const donatori = Math.round((v.contactati * v.convAbs) / 100);
  const donatii = donatori * v.donMed;
  const sponsori = Math.round((v.companii * v.convComp) / 100);
  const spPromis = sponsori * v.spMed;
  const spIncasat = (spPromis * v.incasare) / 100;
  const brutPromis = donatii + spPromis;
  const brutIncasat = donatii + spIncasat;
  return {
    donatori, donatii, sponsori, spPromis, spIncasat, brutPromis, brutIncasat,
    netPromis: brutPromis - v.cost,
    netIncasat: brutIncasat - v.cost,
    cpd: donatori > 0 ? v.costAbs / donatori : null,
    cpc: donatori + sponsori > 0 ? v.cost / (donatori + sponsori) : null,
    pIncasat: (brutIncasat / CFG.TINTA) * 100,
    pPromis: (brutPromis / CFG.TINTA) * 100,
    pondereComp: brutPromis > 0 ? (spPromis / brutPromis) * 100 : 0,
  };
}
