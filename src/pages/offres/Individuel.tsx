import OfferDetail from "@/components/OfferDetail";
import { Band, H2, Prose, Testimonial } from "@/components/Blocks";
import { cta, individuel, testimonials } from "@/content/pages";
import { individuelSeo } from "@/seo-routes";

const Individuel = () => (
  <OfferDetail
    name="Accompagnement individuel"
    lede={individuel.lede}
    seo={individuelSeo}
    situations={individuel.situations}
    steps={individuel.steps}
    pratique={individuel.pratique}
    price={individuel.price}
    faq={individuel.faq}
    ctaText={cta.accompagnement}
    beforePratique={
      <Band className="border-t-0">
        <div className="max-w-[820px]">
          <Testimonial t={testimonials.matieu} large />
        </div>
      </Band>
    }
  >
    <Band tone="light">
      <div className="grid gap-8 md:grid-cols-[minmax(0,320px)_minmax(0,1fr)] md:gap-16">
        <H2>Seul, mais pas seul dans la situation</H2>
        <Prose paragraphs={[individuel.pasSeul]} />
      </div>
    </Band>
  </OfferDetail>
);

export default Individuel;
