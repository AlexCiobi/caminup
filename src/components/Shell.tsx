"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, BarChart3, Building2, GraduationCap, HelpCircle, Home, Info, Menu, RotateCcw, X } from "lucide-react";
import Logo from "./Logo";
import Btn from "./Btn";

export const NAV = [
  { href: "/", l: "Acasă", I: Home },
  { href: "/absolventi", l: "Absolvenți", I: GraduationCap },
  { href: "/companii", l: "Companii", I: Building2 },
  { href: "/simulator", l: "Simulator", I: BarChart3 },
  { href: "/proiect", l: "Proiectul", I: Info },
];

export default function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const cur = (h: string, p: string) => (h === "/" ? p === "/" : p.startsWith(h));
  const active = (h: string) => cur(h, path);
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const [pending, setPending] = useState<string | null>(null);
  useEffect(() => { setPending(null); }, [path]);
  useEffect(() => { ["/", "/absolventi", "/companii", "/simulator", "/proiect", "/intrebari"].forEach((h) => router.prefetch(h)); }, [router]);
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);
  // logo / „Acasă”: mereu pe pagina principală, sus de tot (și când ești deja pe ea)
  const goHome = (e: React.MouseEvent) => {
    setOpen(false);
    if (path === "/") { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }
  };
  const MENU = [...NAV, { href: "/intrebari", l: "Întrebări", I: HelpCircle }];

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-[1000]">
        <div className={`flex items-center justify-between gap-3 px-4 md:px-10 transition-all duration-300 ${scrolled ? "py-2.5 bg-bg border-b border-[var(--line)]" : "py-3.5 bg-transparent border-b border-transparent"}`}>
          <Link href="/" scroll onClick={goHome} aria-label="CăminUP acasă" className="shrink-0"><Logo height={28} /></Link>
          <nav className="hidden md:flex items-center gap-1">
            {NAV.slice(1).map((n) => (
              <Link key={n.href} href={n.href} className={`navlink text-[14px] font-medium px-4 py-2 rounded-full transition-colors ${active(n.href) ? "bg-ink text-bg" : "text-ink2 hover:text-ink"}`}>{n.l}</Link>
            ))}
            <Link href="/intrebari" className={`navlink text-[14px] font-medium px-4 py-2 rounded-full transition-colors ${active("/intrebari") ? "bg-ink text-bg" : "text-ink2 hover:text-ink"}`}>Întrebări</Link>
          </nav>
          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden md:block"><Btn href="/absolventi" size="sm" label="Calculează contribuția" icon={<ArrowUpRight size={15} />} /></span>
            {/* meniul cu trei dungi, ca pe receptio.ro pe telefon */}
            <button type="button" onClick={() => setOpen((o) => !o)} aria-label={open ? "Închide meniul" : "Deschide meniul"} aria-expanded={open}
              data-open={open} className="burger md:hidden">
              <span /><span /><span />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div key="menu" className="md:hidden absolute top-full left-0 right-0 h-[calc(100dvh-100%)] overflow-y-auto bg-bg border-t border-[var(--line)] px-6 pt-6 pb-10 flex flex-col gap-3"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
              <nav className="flex flex-col gap-3" aria-label="Meniu">
                {MENU.map(({ href, l }, i) => (
                  <motion.div key={href} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.03 + i * 0.03, duration: 0.25 }}>
                    <Link href={href} onClick={(e) => (href === "/" ? goHome(e) : setOpen(false))}
                      className={`menu-link block text-[15px] font-medium py-2 transition-colors ${active(href) ? "is-on text-ink" : "text-ink2"}`}><span className="menu-u">{l}</span></Link>
                  </motion.div>
                ))}
              </nav>
              <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.22, duration: 0.25 }} className="mt-2">
                <Btn href="/absolventi" block size="md" label="Calculează contribuția" />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="relative pb-24 md:pb-0">{children}</main>

      <footer className="border-t border-[var(--line)] pb-28 md:pb-0">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10 py-12 grid md:grid-cols-[1fr_1fr] gap-8">
          <div>
            <Logo height={28} />
            <p className="text-sm text-ink2 mt-4 max-w-sm">Proiect realizat pentru Start Your StartUP 2026. Nu este site-ul oficial al Fundației: donațiile reale se fac doar pe pagina Fundației HIPOLITECH.</p>
          </div>
          <div className="text-sm text-ink2 min-w-0">
            <p className="text-ink font-semibold mb-2">Sursa oficială</p>
            <a href="https://fundatia.upb.ro/proiecte-si-evenimente/un-loc-in-camin-poate-schimba-un-destin/" target="_blank" rel="noopener" className="break-all underline decoration-[var(--line-2)] hover:text-sun-d">fundatia.upb.ro/proiecte-si-evenimente/un-loc-in-camin-poate-schimba-un-destin/</a>
            <p className="text-[12px] text-ink3 mt-4">AI-Powered Business Challenge · Start Your StartUP 2026 · Provocarea HIPOLITECH</p>
          </div>
        </div>
      </footer>

      {/* Bara de jos, ca într-o aplicație: aici se face testul, pe telefon */}
      <nav className="tabbar md:hidden fixed bottom-0 inset-x-0 z-[1000] bg-bg border-t border-[var(--line)] grid grid-cols-5" style={{ paddingBottom: "env(safe-area-inset-bottom)" }} aria-label="Navigare">
        {NAV.map(({ href, l, I }) => {
          const on = cur(href, pending ?? path);
          return (
            <Link key={href} href={href} prefetch onPointerDown={() => setPending(href)} onClick={href === "/" ? goHome : undefined} className="flex flex-col items-center justify-center gap-1 py-2.5 min-h-[62px]">
              <span className={`tab-pill grid place-items-center w-11 h-7 rounded-full ${on ? "bg-sun text-ink" : "text-ink2"}`}><I size={19} strokeWidth={2} /></span>
              <span className={`text-[11px] font-semibold ${on ? "text-ink" : "text-ink3"}`}>{l}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
