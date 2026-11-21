import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Promo from "@/components/tools/Promo";
export const metadata = { title: "Absolvenți" };
export default function Page() {
  return (
    <>
      <PageHero img="/img/absolvent.jpg" kicker="Pentru absolvenți" title="Promoția ta poate deschide drumul" accent="unui nou cămin." lead="Calculează cât ar aduna promoția ta pentru prima etapă, apoi trimite colegilor un mesaj verificat. Totul e demonstrativ: nu se face nicio plată." props={["Cap", "Bubble", "Trophy"]} />
      <section className="relative z-10 max-w-[1200px] mx-auto px-4 md:px-10 py-8 md:py-16"><Reveal><Promo /></Reveal></section>
    </>
  );
}
