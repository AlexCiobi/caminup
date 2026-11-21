import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Sponsor from "@/components/tools/Sponsor";
export const metadata = { title: "Companii" };
export default function Page() {
  return (
    <>
      <PageHero img="/img/companie.jpg" kicker="Pentru companii" title="Viitorii tăi ingineri" accent="au nevoie de un loc unde să studieze." lead="Spune-ne domeniul și obiectivul companiei și primești o prezentare adaptată, cu un nivel orientativ de contribuție. Companii fictive, nicio sponsorizare confirmată." props={["Briefcase", "Megaphone", "Coin"]} />
      <section className="relative z-10 max-w-[1200px] mx-auto px-4 md:px-10 py-8 md:py-16"><Reveal><Sponsor /></Reveal></section>
    </>
  );
}
