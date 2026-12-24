import { publishedPosts, type BlogPost } from "./content/blog";

export const SITE_URL = "https://lorainehabib.com";
export const PERSON_ID = `${SITE_URL}/#person`;

export type SeoRoute = {
  path: string;
  title: string;
  description: string;
  ogImage?: string;
  changefreq: string;
  priority: string;
  /** Adresse canonique si cette route est un alias. Absente du sitemap. */
  canonicalPath?: string;
};

export const homeSeo: SeoRoute = {
  path: "/",
  title: "Coach de fondateurs et de dirigeants à Paris · Loraine Habib",
  description:
    "Vous ne changerez pas les autres. Mais quand vous faites autrement, ils font autrement aussi. Ex-Chief of Staff de BlaBlaCar, j'accompagne les fondateurs et dirigeants, en individuel, avec leur associé ou en équipe. Paris et visio.",
  changefreq: "weekly",
  priority: "1.0",
};

export const approcheSeo: SeoRoute = {
  path: "/approche/",
  title: "Mon approche · Loraine Habib",
  description:
    "Une situation qui bloque se joue entre vous et les autres, ou entre vous et vous-même. Comment je travaille\u00a0: explorer, faire bouger, consolider.",
  changefreq: "weekly",
  priority: "0.9",
};

export const offresSeo: SeoRoute = {
  path: "/offres/",
  title: "Accompagnements et tarifs · Loraine Habib",
  description:
    "Accompagnement individuel, accompagnement d'associés, séminaire d'associés. Une même méthode, trois formats.",
  changefreq: "weekly",
  priority: "0.9",
};

export const individuelSeo: SeoRoute = {
  path: "/offres/individuel/",
  title: "Accompagnement individuel de dirigeants · Loraine Habib",
  description: "Huit séances d'1h30 sur quatre à six mois, à Paris 2e ou en visio. 4\u00a0500\u00a0€ HT.",
  changefreq: "monthly",
  priority: "0.8",
};

export const associesSeo: SeoRoute = {
  path: "/offres/associes/",
  title: "Accompagnement d'associés · Loraine Habib",
  description:
    "Quand le même désaccord revient entre associés. Huit séances de 2 heures sur quatre à six mois. 6\u00a0000\u00a0€ HT.",
  changefreq: "monthly",
  priority: "0.8",
};

export const seminaireSeo: SeoRoute = {
  path: "/offres/seminaire/",
  title: "Séminaire pour associés et équipes de direction · Loraine Habib",
  description:
    "Deux jours en présentiel pour les associés et équipes de direction, puis une séance pour consolider. À partir de 12\u00a0000\u00a0€ HT.",
  changefreq: "monthly",
  priority: "0.8",
};

export const aProposSeo: SeoRoute = {
  path: "/a-propos/",
  title: "À propos · Loraine Habib",
  description:
    "Ex-Chief of Staff du CEO de BlaBlaCar, formée à l'approche systémique et stratégique. Mon parcours et mes formations.",
  changefreq: "monthly",
  priority: "0.7",
};



export const blogSeo: SeoRoute = {
  path: "/blog/",
  title: "L'Angle mort · La lettre sur la relation entre associés",
  description:
    "Une lettre par mois, à partir de cas réels, sur ce qui empêche les associés et les dirigeants d'avancer.",
  changefreq: "weekly",
  priority: "0.7",
};

export const mentionsSeo: SeoRoute = {
  path: "/mentions-legales/",
  title: "Mentions légales · Loraine Habib | Coaching fondateurs",
  description:
    "Mentions légales, éditeur du site, RGPD et hébergement de lorainehabib.com, spécialisé en accompagnement de fondateurs.",
  changefreq: "yearly",
  priority: "0.3",
};

export const blogPostSeo = (post: BlogPost): SeoRoute => ({
  path: post.path,
  title: post.seoTitle ?? `${post.title} · Loraine Habib`,
  description: post.description ?? post.excerpt,
  changefreq: "monthly",
  priority: "0.7",
});

export const blogPostingSchema = (post: BlogPost) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: post.title,
  description: post.description ?? post.excerpt,
  datePublished: post.date,
  dateModified: post.date,
  inLanguage: "fr",
  url: `${SITE_URL}${post.path}`,
  mainEntityOfPage: `${SITE_URL}${post.path}`,
  author: {
    "@type": "Person",
    "@id": PERSON_ID,
    name: "Loraine Habib",
  },
  publisher: {
    "@type": "Person",
    "@id": PERSON_ID,
    name: "Loraine Habib",
  },
});

const staticRoutes: SeoRoute[] = [
  homeSeo,
  approcheSeo,
  offresSeo,
  individuelSeo,
  associesSeo,
  seminaireSeo,
  aProposSeo,
  blogSeo,
  mentionsSeo,
];

/** Anciennes adresses : une page de redirection est écrite pour chacune au build. */
export const redirects: { from: string; to: string }[] = [
  { from: "/offres/solo/", to: "/offres/individuel/" },
  { from: "/offres/socle/", to: "/offres/associes/" },
  { from: "/offres/reset/", to: "/offres/associes/" },
  { from: "/faire-le-point/", to: "/" },
  { from: "/le-point/", to: "/" },
  { from: "/echelle/", to: "/" },
  { from: "/qui-je-suis/", to: "/a-propos/" },
  { from: "/situations/", to: "/blog/" },
];

/** Routes écrites dans dist au build. Une lettre publiée dans blog.ts y entre automatiquement. */
export const prerenderRoutes: SeoRoute[] = [...staticRoutes, ...publishedPosts.map(blogPostSeo)];
