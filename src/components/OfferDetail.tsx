import { ReactNode } from "react";
import { Link } from "react-router-dom";
import SiteLayout from "@/components/SiteLayout";
import Seo from "@/components/Seo";
import { Band, Container, CtaBand, Faq, H1, H2, Lede, Qa, Situations, Step, Steps, TextLink, fr } from "@/components/Blocks";

type OfferDetailProps = {
  name: string;
  lede: string;
  seo: { title: string; description: string; path: string };
  situations: string[];
  steps: Step[];
  pratique: string;
  price: string;
  faq: Qa[];
  ctaText: string;
  /** Sections propres à l'offre, entre les situations et « Comment ça se passe ». */
  children?: ReactNode;
  /** Bloc affiché juste avant « En pratique » (témoignage, par exemple). */
  beforePratique?: ReactNode;
};

const OfferDetail = ({
  name,
  lede,
  seo,
  situations,
  steps,
  pratique,
  price,
  faq,
  ctaText,
  children,
  beforePratique,
}: OfferDetailProps) => (
  <SiteLayout>
    <Seo title={seo.title} description={seo.description} path={seo.path} />

    <section>
      <Container className="py-14 md:py-20">
        <p className="mb-6 text-sm text-muted-foreground">
          <Link to="/offres/" className="hover:text-accent">
            Offres
          </Link>
          <span aria-hidden> › </span>
          {fr(name)}
        </p>
        <H1>{fr(name)}</H1>
        <div className="mt-7">
          <Lede>{lede}</Lede>
        </div>
      </Container>
    </section>

    <Band>
      <H2>Ce qui vous amène</H2>
      <div className="mt-8">
        <Situations items={situations} columns={2} />
      </div>
    </Band>

    {children}

    <Band>
      <H2>Comment ça se passe</H2>
      <div className="mt-10">
        <Steps steps={steps} />
      </div>
    </Band>

    {beforePratique}

    <Band tone="light">
      <div className="grid gap-6 md:grid-cols-[minmax(0,320px)_minmax(0,1fr)] md:gap-16">
        <H2>En pratique</H2>
        <div className="flex flex-col gap-4">
          <p className="text-[17px] leading-relaxed">{fr(pratique)}</p>
          <p className="font-serif text-3xl leading-snug lining-nums">{fr(price)}</p>
        </div>
      </div>
    </Band>

    <Band className="border-t-0">
      {faq.length > 0 && (
        <>
          <H2>Questions fréquentes</H2>
          <div className="mt-10">
            <Faq items={faq} />
          </div>
        </>
      )}
      <div className={faq.length > 0 ? "mt-10 flex flex-wrap gap-x-10 gap-y-4" : "flex flex-wrap gap-x-10 gap-y-4"}>
        <TextLink to="/approche/">Comprendre mon approche</TextLink>
        <TextLink to="/a-propos/">Qui je suis</TextLink>
      </div>
    </Band>

    <CtaBand text={ctaText} />
  </SiteLayout>
);

export default OfferDetail;
