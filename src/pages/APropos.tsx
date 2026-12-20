import SiteLayout from "@/components/SiteLayout";
import Seo from "@/components/Seo";
import Picture from "@/components/Picture";
import { Band, Container, CtaBand, H1, H2, Prose, TextLink, fr } from "@/components/Blocks";
import tableJpg from "@/assets/loraine-table.jpg";
import tableWebp from "@/assets/loraine-table.webp";
import { aPropos, cta } from "@/content/pages";
import { aProposSeo } from "@/seo-routes";

const APropos = () => (
  <SiteLayout>
    <Seo title={aProposSeo.title} description={aProposSeo.description} path="/a-propos/" />

    <section>
      <Container className="grid gap-12 py-14 md:py-20 lg:grid-cols-[400px_minmax(0,1fr)] lg:gap-16">
        <div>
          <div className="lg:sticky lg:top-32">
            <Picture
              webp={tableWebp}
              jpg={tableJpg}
              alt="Portrait de Loraine Habib, debout près d’une table de travail"
              className="w-full aspect-[4/5] object-cover object-[22%_center]"
              loading="eager"
            />
          </div>
        </div>
        <div className="flex flex-col gap-10">
          <H1>À propos</H1>
          <Prose paragraphs={aPropos.intro} />
          <H2>{fr(aPropos.echelleTitre)}</H2>
          <Prose paragraphs={aPropos.echelle} />
          <div className="-mt-5 space-y-5 text-[17px] leading-relaxed text-foreground md:text-lg">
            <p>
              {fr(aPropos.pairs.avant)}
              {aPropos.pairs.collectifs.map((c, i) => (
                <span key={c.name}>
                  {i > 0 && " et "}
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 decoration-1 hover:text-accent"
                  >
                    {c.name}
                  </a>
                </span>
              ))}
              {fr(aPropos.pairs.apres)}
            </p>
          </div>
          <TextLink to="/offres/">Voir les offres</TextLink>
        </div>
      </Container>
    </section>

    <Band>
      <H2>Formations et certifications</H2>
      <ul className="mt-10 border-t border-foreground">
        {aPropos.formations.map((f) => (
          <li key={f.year} className="grid gap-2 border-b border-border py-6 md:grid-cols-[120px_240px_minmax(0,1fr)] md:gap-10">
            <p className="font-serif text-2xl text-accent lining-nums">{f.year}</p>
            <p className="font-medium">{f.school}</p>
            <p className="text-[17px] leading-relaxed">{fr(f.title)}</p>
          </li>
        ))}
      </ul>
    </Band>

    <CtaBand text={cta.format} />
  </SiteLayout>
);

export default APropos;
