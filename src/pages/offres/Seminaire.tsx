import OfferDetail from "@/components/OfferDetail";
import { Band, H2, Prose, fr } from "@/components/Blocks";
import { cta, seminaire } from "@/content/pages";
import { seminaireSeo } from "@/seo-routes";

const Seminaire = () => (
  <OfferDetail
    name="Séminaire pour associés et équipes de direction"
    lede={seminaire.lede}
    seo={seminaireSeo}
    situations={seminaire.situations}
    steps={seminaire.steps}
    pratique={seminaire.pratique}
    price={seminaire.price}
    faq={seminaire.faq}
    ctaText={cta.seminaire}
  >
    <Band tone="light">
      <div className="grid gap-8 md:grid-cols-[minmax(0,320px)_minmax(0,1fr)] md:gap-16">
        <H2>Pourquoi un séminaire</H2>
        <Prose paragraphs={seminaire.pourquoi} />
      </div>
    </Band>
    <Band className="border-t-0">
      <div className="grid gap-8 md:grid-cols-[minmax(0,320px)_minmax(0,1fr)] md:gap-16">
        <H2>Ce qu’on travaille</H2>
        <div className="flex flex-col gap-5">
          <Prose paragraphs={[seminaire.travailIntro]} />
          <ul className="border-t border-border">
            {seminaire.travail.map((t) => (
              <li key={t} className="border-b border-border py-4 text-[17px] leading-relaxed">
                {fr(t)}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Band>
    <Band>
      <div className="grid gap-8 md:grid-cols-[minmax(0,320px)_minmax(0,1fr)] md:gap-16">
        <H2>Deux coachs</H2>
        <Prose paragraphs={[seminaire.coachs]} />
      </div>
    </Band>
  </OfferDetail>
);

export default Seminaire;
