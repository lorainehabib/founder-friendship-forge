import SiteLayout from "@/components/SiteLayout";
import Seo from "@/components/Seo";
import { Band, Container, CtaBand, Faq, H1, H2, Label, Lede, TextLink, fr } from "@/components/Blocks";
import { cta, offres } from "@/content/pages";
import { offresSeo } from "@/seo-routes";

const Offres = () => (
  <SiteLayout>
    <Seo title={offresSeo.title} description={offresSeo.description} path="/offres/" />

    <section>
      <Container className="py-14 md:py-20">
        <H1>Offres</H1>
        <div className="mt-7">
          <Lede>{offres.intro}</Lede>
        </div>
      </Container>
    </section>

    {offres.items.map((o) => (
      <Band key={o.to}>
        <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_280px] md:gap-16">
          <div className="flex flex-col gap-4">
            <Label>{o.label}</Label>
            <H2>{fr(o.name)}</H2>
            <p className="text-[17px] leading-relaxed">{fr(o.who)}</p>
            <p className="text-[17px] leading-relaxed text-muted-foreground">{fr(o.format)}</p>
          </div>
          <div className="flex flex-col gap-4 md:items-end md:text-right">
            <p className="font-serif text-3xl lining-nums">{fr(o.price)}</p>
            <TextLink to={o.to}>Voir le détail</TextLink>
          </div>
        </div>
      </Band>
    ))}

    <section className="border-t border-border">
      <Container className="py-14 md:py-20">
        <H2>Questions fréquentes</H2>
        <div className="mt-10">
          <Faq items={offres.faq} />
        </div>
      </Container>
    </section>

    <CtaBand text={cta.format} />
  </SiteLayout>
);

export default Offres;
