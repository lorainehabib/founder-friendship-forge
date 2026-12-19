import { Link } from "react-router-dom";
import SiteLayout from "@/components/SiteLayout";
import Seo from "@/components/Seo";
import Picture from "@/components/Picture";
import { Band, Container, CtaBand, Faq, H1, H2, Prose, Situations, Steps, TextLink, fr } from "@/components/Blocks";
import portraitJpg from "@/assets/loraine-portrait-2.jpg";
import portraitWebp from "@/assets/loraine-portrait-2.webp";
import { approche, cta, situations } from "@/content/pages";
import { approcheSeo } from "@/seo-routes";
import { newsletterName } from "@/content/blog";

const Approche = () => (
  <SiteLayout>
    <Seo title={approcheSeo.title} description={approcheSeo.description} path="/approche/" />

    <section>
      <Container className="py-14 md:py-20">
        <H1 className="max-w-[900px]">{fr(approche.title)}</H1>
        <div className="mt-10">
          <Situations items={situations} />
        </div>
      </Container>
    </section>

    <Band tone="light">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-16">
        <div className="flex flex-col gap-8">
          <Prose paragraphs={[approche.essaye]} />
          <p className="font-serif text-2xl leading-snug md:text-[1.9rem]">{fr(approche.bouger)}</p>
          <Prose paragraphs={[approche.systeme]} />
        </div>
        <Picture
          webp={portraitWebp}
          jpg={portraitJpg}
          alt="Portrait de Loraine Habib"
          className="w-full aspect-[4/5] object-cover object-[55%_center]"
        />
      </div>
    </Band>

    <Band className="border-t-0">
      <H2>Comment ça se passe</H2>
      <div className="mt-10">
        <Steps steps={approche.steps} />
      </div>
    </Band>

    <Band>
      <H2>Questions fréquentes</H2>
      <div className="mt-10">
        <Faq items={approche.faq} />
      </div>
      <div className="mt-12 flex flex-col gap-5">
        <TextLink to="/offres/">Seul, à deux ou à plusieurs : voir les formats</TextLink>
        <p className="text-[17px] text-foreground">
          {fr("Des situations réelles, racontées en détail : ")}
          <Link to="/blog/" className="underline underline-offset-4 hover:text-accent">
            {newsletterName}
          </Link>
          {fr(", ma lettre mensuelle.")}
        </p>
      </div>
    </Band>

    <CtaBand text={cta.format} />
  </SiteLayout>
);

export default Approche;
