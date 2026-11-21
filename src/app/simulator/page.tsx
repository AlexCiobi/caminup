import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Simulator from "@/components/tools/Simulator";
export const metadata = { title: "Simulator" };
export default function Page() {
  return (
    <>
      <PageHero img="/img/simulator.jpg" kicker="Model financiar, 6 luni" title="Ce se întâmplă dacă" accent="ipotezele nu se adeveresc?" lead="Aceleași formule ca în modelul nostru Excel. Schimbă ipotezele sau alege un scenariu și vezi brut, net, promis și încasat. Ipoteze, nu rezultate." props={["Chart", "Calculator", "Pencil"]} />
      <section className="relative z-10 max-w-[1200px] mx-auto px-4 md:px-10 py-8 md:py-16"><Reveal><Simulator /></Reveal></section>
    </>
  );
}
