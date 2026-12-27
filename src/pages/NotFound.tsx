import { useEffect, useState } from "react";
import SiteLayout from "@/components/SiteLayout";
import { Container, H1, Label, Lede, TextLink, fr } from "@/components/Blocks";
import { newsletterName } from "@/content/blog";

const REDIRECT_SECONDS = 10;

/**
 * Page 404. Écrite dans dist/404.html au build : GitHub Pages la sert avec un vrai statut HTTP 404.
 * `data-not-found` permet au build (et à un script) de la reconnaître.
 */
const NotFound = () => {
  const [seconds, setSeconds] = useState(REDIRECT_SECONDS);
  const [stay, setStay] = useState(false);

  useEffect(() => {
    document.title = "Page introuvable · Loraine Habib";
  }, []);

  useEffect(() => {
    if (stay) return;
    if (seconds <= 0) {
      window.location.replace(import.meta.env.BASE_URL);
      return;
    }
    const timer = window.setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [seconds, stay]);

  return (
    <SiteLayout>
      <section data-not-found="true">
        <Container className="flex flex-col gap-7 py-16 md:py-28">
          <Label>Erreur 404</Label>
          <H1>Vous avez trouvé mon angle mort.</H1>
          <Lede className="max-w-[720px]">
            Cette page n'existe pas, ou plus. Elle est partie sans un mot, et je n'ai rien vu venir. Les autres, elles, sont toujours là :
          </Lede>
          <nav aria-label="Pages suggérées" className="flex flex-col gap-4 text-[17px] sm:flex-row sm:gap-8">
            <TextLink to="/">Accueil</TextLink>
            <TextLink to="/offres/">Offres</TextLink>
            <TextLink to="/blog/">{newsletterName}</TextLink>
          </nav>
          <p className="min-h-[3rem] text-sm leading-relaxed text-muted-foreground">
            {stay ? (
              fr("Très bien, prenez votre temps.")
            ) : (
              <>
                {fr(`Retour à l'accueil dans ${seconds} seconde${seconds > 1 ? "s" : ""}.`)}{" "}
                <button
                  type="button"
                  onClick={() => setStay(true)}
                  className="font-medium text-foreground underline underline-offset-4 hover:text-accent"
                >
                  Rester ici
                </button>
              </>
            )}
          </p>
        </Container>
      </section>
    </SiteLayout>
  );
};

export default NotFound;
