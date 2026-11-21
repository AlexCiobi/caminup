"use client";
/* Prima pagină, ca pe receptio.ro:
   1) intro-ul aplicației, pe fundal crem, cu obiectele 3D: la primul scroll
      textul pleacă, apoi secțiunea se derulează normal;
   2) filmul din cămin, randat pe PC, pe tot ecranul: textul despre problemă
      pleacă primul, vălul se ridică, filmul rămâne o clipă curat și pleacă. */
import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import Props3DMount from "./Props3DMount";
import Btn from "./Btn";
import { useLeaveFirst } from "./useLeaveFirst";

const WORD = "CăminUP";
// clipul vertical intră doar după ce trece verificarea cadru cu cadru
const MOBILE_FILM = true;

function Film() {
  const v = useRef<HTMLVideoElement>(null);
  const h = useRef<HTMLVideoElement>(null);
  // Safari pornește singur doar un video „muted” din markup: îl pornim de mână
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const vids = [v.current, h.current].filter(Boolean) as HTMLVideoElement[];
    vids.forEach((x) => { x.muted = true; });
    // filmul rulează doar cât e pe ecran
    const io = new IntersectionObserver(([e]) => vids.forEach((x) => (e.isIntersecting && x.offsetParent !== null ? x.play().catch(() => {}) : x.pause())));
    if (box.current) io.observe(box.current);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={box} className="absolute inset-0 overflow-hidden md:[mask-image:linear-gradient(180deg,#000_78%,transparent)]" aria-hidden>
      <img src="/img/dorm_h.jpg" alt="" className="hidden md:block absolute inset-0 w-full h-full object-cover" />
      <img src="/img/dorm_v_poster.jpg" alt="" className="md:hidden absolute inset-0 w-full h-full object-cover" />
      <video ref={h} className="hidden md:block absolute inset-0 w-full h-full object-cover" src="/img/dorm_h.mp4" muted loop playsInline disablePictureInPicture />
      {MOBILE_FILM && <video ref={v} className="md:hidden absolute inset-0 w-full h-full object-cover" src="/img/dorm_v.mp4" muted loop playsInline disablePictureInPicture />}
      <div data-veil className="absolute inset-0 bg-ink/60 will-change-[opacity]" />
    </div>
  );
}

export default function IntroScroll() {
  const intro = useLeaveFirst(0.55, true);
  const film = useLeaveFirst(0.45);

  return (
    <>
      {/* 1. INTRO */}
      <section ref={intro.stage} className="relative h-[100vh] h-[100svh]">
        <div className="relative h-full overflow-hidden">
          {/* desktop: obiectele plutesc pe tot ecranul */}
          <div data-fade className="hidden md:block absolute inset-0 pointer-events-none">
            <Props3DMount props={["Block", "Laptop", "Heart"]} fixed={false} />
          </div>
          {/* telefon: coloană care umple ecranul — banda 3D sus, apoi textul și butoanele */}
          <div className="absolute inset-0 flex flex-col md:items-center md:justify-center px-5 pt-[64px] pb-[86px] md:p-0">
            <div data-fade className="md:hidden relative flex-1 min-h-[70px] max-h-[140px] -mx-2 pointer-events-none" aria-hidden>
              <Props3DMount props={["Block", "Laptop", "Heart"]} fixed={false} band />
            </div>
            <div ref={intro.copy} className="text-center max-w-[760px] relative z-10 my-auto md:my-0">

              <h1 className="flex items-center justify-center gap-[0.17em] text-[clamp(44px,8.5svh,64px)] sm:text-[110px] lg:text-[150px]" aria-label={WORD}>
                <motion.img src="/brand/mark.png" alt="" aria-hidden draggable={false} className="h-[1em] w-auto select-none"
                  initial={{ opacity: 0, y: -70, rotate: -14, scale: 0.6 }} animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
                  transition={{ type: "spring", stiffness: 220, damping: 14, delay: 0.2 }} />
                <motion.img src="/brand/word.png" alt="" aria-hidden draggable={false} className="h-[0.78em] w-auto select-none"
                  initial={{ clipPath: "inset(0 100% 0 0)", x: -20 }} animate={{ clipPath: "inset(0 0% 0 0)", x: 0 }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.5 }} />
              </h1>
              <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.8 }}
                className="font-h text-[clamp(18px,3.2svh,22px)] md:text-3xl font-semibold text-ink mt-3 md:mt-4 leading-tight">
                Absolvenții de ieri.<br className="sm:hidden" /> <span className="text-lilac-d">Căminul studenților de mâine.</span>
              </motion.p>
              <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1 }}
                className="text-[clamp(14px,2.2svh,16px)] md:text-lg text-ink2 mt-3 md:mt-4 max-w-[520px] mx-auto leading-relaxed">
                Aplicația care îi aduce pe absolvenți și pe companii alături de noul cămin al Politehnicii: calculezi, înțelegi, distribui. Fără plăți, fără promisiuni goale.
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.2 }}
                className="mt-5 md:mt-7 flex flex-col sm:flex-row gap-2.5 sm:gap-3 justify-center">
                <Btn href="/absolventi" label="Sunt absolvent" icon={<ArrowRight size={18} />} />
                <Btn href="/companii" variant="ghost" label="Reprezint o companie" icon={<ArrowRight size={18} />} />
              </motion.div>
            </div>
          </div>
          <div data-fade className="hidden md:flex absolute bottom-8 inset-x-0 flex-col items-center gap-1 text-ink2 text-[12px] font-semibold pointer-events-none">
            Derulează
            <motion.span animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}><ArrowDown size={18} /></motion.span>
          </div>
        </div>
      </section>

      {/* 2. FILMUL: problema */}
      <section ref={film.stage} className="relative h-[190vh] h-[190svh]">
        <div className="sticky top-0 h-[100vh] h-[100svh] flex items-center overflow-hidden">
          <Film />
          <div className="relative w-full max-w-[1200px] mx-auto px-5 md:px-10">
            <div ref={film.copy} className="mx-auto max-w-[940px] text-center">
              <p className="hero-in text-[12px] font-bold tracking-[0.2em] uppercase text-sun">Problema</p>
              <h2 className="hero-in font-h font-extrabold tracking-[-0.035em] text-bg mt-4 text-[44px] leading-[0.98] sm:text-7xl lg:text-[96px]">
                Cererea depășește<br />locurile.
              </h2>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <span className="rounded-2xl bg-sun text-ink px-5 py-3 font-h font-extrabold text-2xl md:text-3xl">15.412 cereri</span>
                <span className="rounded-2xl bg-lilac text-ink px-5 py-3 font-h font-extrabold text-2xl md:text-3xl">13.050 locuri</span>
              </div>
              <p className="text-[15px] md:text-lg text-sand mt-6 max-w-[46ch] mx-auto leading-relaxed">Pentru un student fără sprijin, diferența dintre cămin și chirie poate decide dacă rămâne la facultate.</p>
              <p className="text-[11.5px] text-sand/80 mt-4">La UPB, studiu ANOSR citat de Antena 3</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
