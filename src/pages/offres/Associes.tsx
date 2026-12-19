import { Link } from "react-router-dom";
import OfferDetail from "@/components/OfferDetail";
import { Band, H2, Prose, fr } from "@/components/Blocks";
import { associes, cta } from "@/content/pages";
import { associesSeo } from "@/seo-routes";

const Associes = () => (
  <OfferDetail
    name="Accompagnement d'associés"
    lede={associes.lede}
    seo={associesSeo}
    situations={associes.situations}
    steps={associes.steps}
    pratique={associes.pratique}
    price={associes.price}
    faq={associes.faq}
    ctaText={cta.accompagnement}
  >
    <Band tone="light">
      <div className="grid gap-8 md:grid-cols-[minmax(0,320px)_minmax(0,1fr)] md:gap-16">
        <H2>Pourquoi venir à deux</H2>
        <div className="flex flex-col gap-5">
          <Prose paragraphs={[associes.pourquoi]} />
          <p className="text-[17px] leading-relaxed">
            {fr("Si votre associé n'est pas prêt à venir, vous pouvez aussi travailler sur votre relation en ")}
            <Link to="/offres/individuel/" className="underline underline-offset-4 hover:text-accent">
              accompagnement individuel
            </Link>
            .
          </p>
        </div>
      </div>
    </Band>
  </OfferDetail>
);

export default Associes;
