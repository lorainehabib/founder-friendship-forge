import SiteLayout from "@/components/SiteLayout";
import Seo from "@/components/Seo";
import Picture from "@/components/Picture";
import {
  Band,
  Container,
  CtaBand,
  H1,
  H2,
  Label,
  Lede,
  Prose,
  ReserveLink,
  Situations,
  Testimonial,
  TextLink,
  fr,
} from "@/components/Blocks";
import heroJpg from "@/assets/loraine-portrait-3.jpg";
import heroWebp from "@/assets/loraine-portrait-3.webp";
import tableJpg from "@/assets/loraine-table.jpg";
import tableWebp from "@/assets/loraine-table.webp";
import { cta, difference, formats, quiJeSuis, situations, testimonials } from "@/content/pages";
import { homeSeo } from "@/seo-routes";

const Index = () => (
  <SiteLayout>
    <Seo title={homeSeo.title} description={homeSeo.description} path="/" />

    {/* Haut de page */}
    <section>
      <Container className="grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-16">
        <div className="flex flex-col gap-7">
          <H1 className="text-[2.15rem] sm:text-[2.6rem] md:text-5xl lg:text-[3.25rem] leading-[1.1]">{fr("Vous ne changerez pas les autres. Mais quand vous faites autrement, ils font autrement aussi.")}</H1>
          <Lede>J'accompagne les fondateurs et les dirigeants. En individuel, avec leur associé ou en équipe.</Lede>
          <div>
            <ReserveLink variant="ink" label="Réserver un échange de 40 minutes" />
          </div>
        </div>
        <Picture
          webp={heroWebp}
          jpg={heroJpg}
          alt="Portrait de Loraine Habib"
          className="w-full aspect-[4/5] object-cover object-[60%_center]"
          loading="eager"
          fetchPriority="high"
        />
      </Container>
    </section>

    <Band>
      <H2>Quand on vient me voir</H2>
      <div className="mt-8">
        <Situations items={situations} />
      </div>
    </Band>

    <Band>
      <H2>Trois façons de travailler</H2>
      <div className="mt-10 grid border-t border-foreground md:grid-cols-3">
        {formats.map((f, i) => (
          <div
            key={f.to}
            className={`flex flex-col gap-3 py-7 md:px-7 ${i === 0 ? "md:pl-0" : "border-t border-border md:border-t-0 md:border-l"} ${i === 2 ? "md:pr-0" : ""}`}
          >
            <Label>{f.label}</Label>
            <p className="text-[17px] leading-relaxed">{fr(f.text)}</p>
            <TextLink to={f.to}>{f.link}</TextLink>
          </div>
        ))}
      </div>
    </Band>

    <Band tone="light">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:gap-16">
        <H2>Ce qui fait la différence</H2>
        <div className="flex flex-col gap-6">
          <Prose paragraphs={difference} />
          <TextLink to="/approche/">Comprendre mon approche</TextLink>
        </div>
      </div>
    </Band>

    <Band className="border-t-0">
      <div className="grid items-center gap-10 md:grid-cols-[320px_minmax(0,1fr)] md:gap-14">
        <Picture
          webp={tableWebp}
          jpg={tableJpg}
          alt="Portrait de Loraine Habib, debout près d’une table de travail"
          className="w-full aspect-[4/5] object-cover object-[22%_center]"
        />
        <div className="flex flex-col gap-5">
          <H2>Qui je suis</H2>
          <Prose paragraphs={[quiJeSuis]} />
          <TextLink to="/a-propos/">À propos</TextLink>
        </div>
      </div>
    </Band>

    <Band tone="light">
      <H2>+ 100 dirigeants accompagnés</H2>
      <div className="mt-10 grid gap-10 md:grid-cols-3">
        <Testimonial t={testimonials.marie} />
        <Testimonial t={testimonials.matieu} />
        <Testimonial t={testimonials.fintech} />
      </div>
    </Band>

    <CtaBand text={cta.format} />
  </SiteLayout>
);

export default Index;
