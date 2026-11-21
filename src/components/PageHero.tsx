import Props3DMount from "./Props3DMount";
import ImgReveal from "./ImgReveal";
import type { PropName } from "./Props3D";

/* Antet de subpagină. Obiectele 3D au banda lor, pe fundal simplu; poza
   (randată pe PC, AI, ilustrativă) stă separat și nu are nimic peste ea. */
export default function PageHero({ img, kicker, title, accent, lead, props }: { img: string; kicker: string; title: string; accent: string; lead: string; props: [PropName, PropName, PropName] }) {
  return (
    <section className="relative pt-[72px] md:pt-28">
      <div className="max-w-[1200px] mx-auto px-4 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-6 lg:gap-12 items-center">
          <div>
            <div className="relative h-28 md:h-40 -mx-2 mb-1" aria-hidden><Props3DMount props={props} fixed={false} band /></div>
            <p className="hero-in text-[12px] font-bold tracking-[0.16em] uppercase text-tang-d">{kicker}</p>
            <h1 className="hero-in-2 font-h text-[40px] leading-[1.02] md:text-6xl font-extrabold text-ink mt-3 tracking-tight">{title} <span className="text-lilac-d">{accent}</span></h1>
            <p className="hero-in-3 text-[16px] md:text-lg text-ink2 mt-4 max-w-[520px] leading-relaxed">{lead}</p>
          </div>
          <ImgReveal src={img} />
        </div>
      </div>
    </section>
  );
}
