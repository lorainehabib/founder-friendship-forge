import { ChevronDown } from "lucide-react";
import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { CALENDLY_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Typographie française : espaces insécables avant : ; ? ! » et après «. */
export const fr = (s: string) =>
  s
    .replace(/ ([:;?!»])/g, "\u00a0$1")
    .replace(/« /g, "«\u00a0")
    .replace(/(\d) (\d{3})/g, "$1\u00a0$2")
    .replace(/ €/g, "\u00a0€")
    .replace(/€ HT/g, "€\u00a0HT")
    .replace(/'/g, "’");

export const Container = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={cn("mx-auto max-w-[1200px] px-6 md:px-10", className)}>{children}</div>
);

export const Band = ({
  children,
  tone = "default",
  className,
}: {
  children: ReactNode;
  tone?: "default" | "light";
  className?: string;
}) => (
  <section
    className={cn(
      "border-t border-border",
      tone === "light" && "bg-secondary border-t-0",
      className,
    )}
  >
    <Container className="py-16 md:py-24">{children}</Container>
  </section>
);

export const H1 = ({ children, className }: { children: ReactNode; className?: string }) => (
  <h1
    className={cn(
      "font-serif font-medium text-[2.6rem] leading-[1.06] tracking-[-0.015em] text-foreground sm:text-5xl md:text-6xl lg:text-[4.25rem] text-balance",
      className,
    )}
  >
    {children}
  </h1>
);

export const H2 = ({ children, className }: { children: ReactNode; className?: string }) => (
  <h2 className={cn("font-serif font-medium text-3xl leading-[1.15] text-foreground md:text-[2.5rem] text-balance", className)}>
    {children}
  </h2>
);

export const H3 = ({ children, className }: { children: ReactNode; className?: string }) => (
  <h3 className={cn("font-serif font-medium text-xl leading-snug text-foreground md:text-2xl", className)}>{children}</h3>
);

export const Label = ({ children }: { children: ReactNode }) => (
  <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-accent">{children}</p>
);

export const Prose = ({ paragraphs, className }: { paragraphs: string[]; className?: string }) => (
  <div className={cn("space-y-5 text-[17px] leading-relaxed text-foreground md:text-lg", className)}>
    {paragraphs.map((p) => (
      <p key={p}>{fr(p)}</p>
    ))}
  </div>
);

export const Lede = ({ children, className }: { children: string; className?: string }) => (
  <p className={cn("max-w-[560px] text-lg leading-relaxed text-[#3A3D44] md:text-xl", className)}>{fr(children)}</p>
);

export const TextLink = ({ to, children, className }: { to: string; children: string; className?: string }) => (
  <Link
    to={to}
    className={cn(
      "inline-flex w-fit items-center gap-2 font-medium text-foreground underline underline-offset-4 decoration-1 hover:text-accent",
      className,
    )}
  >
    {fr(children)} <span aria-hidden>→</span>
  </Link>
);

export const ReserveLink = ({ label = "Réserver un échange", variant = "accent", className }: { label?: string; variant?: "accent" | "ink"; className?: string }) => (
  <a
    href={CALENDLY_URL}
    target="_blank"
    rel="noreferrer"
    className={cn(
      "inline-flex items-center justify-center rounded-sm px-6 py-4 text-[15px] font-medium transition-colors",
      variant === "accent"
        ? "bg-accent text-accent-foreground hover:bg-foreground"
        : "bg-foreground text-background hover:bg-accent",
      className,
    )}
  >
    {label}
  </a>
);

/** Liste de situations : grille avec un filet au-dessus de chaque ligne, sans puces. */
export const Situations = ({ items, columns = 3 }: { items: string[]; columns?: 2 | 3 }) => (
  <ul
    className={cn(
      "grid gap-x-12",
      columns === 3 ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2",
    )}
  >
    {items.map((item) => (
      <li key={item} className="border-t border-border py-5 text-[17px] leading-relaxed text-foreground">
        {fr(item)}
      </li>
    ))}
  </ul>
);

export type Step = { label: string; when: string; text: string[] };

/** Étapes numérotées : Explorer, Faire bouger, Consolider. */
export const Steps = ({ steps }: { steps: Step[] }) => (
  <ol className="border-t border-foreground">
    {steps.map((step, i) => (
      <li key={step.label} className="grid gap-4 border-b border-border py-8 md:grid-cols-[120px_minmax(0,260px)_minmax(0,1fr)] md:gap-10">
        <p className="font-serif text-5xl leading-none text-accent lining-nums">{String(i + 1).padStart(2, "0")}</p>
        <div>
          <H3>{step.label}</H3>
          <p className="mt-1 text-[15px] text-muted-foreground">{step.when}</p>
        </div>
        <Prose paragraphs={step.text} />
      </li>
    ))}
  </ol>
);

export type Qa = { q: string; a: string };

export const Faq = ({ items }: { items: Qa[] }) => (
  <div className="divide-y divide-border border-y border-border">
    {items.map((item) => (
      <details key={item.q} className="group">
        <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
          <H3 className="md:text-xl">{fr(item.q)}</H3>
          <ChevronDown
            aria-hidden="true"
            className="mt-1 h-5 w-5 shrink-0 text-accent transition-transform duration-300 group-open:rotate-180"
          />
        </summary>
        <p className="max-w-3xl pb-7 text-[17px] leading-relaxed text-foreground">{fr(item.a)}</p>
      </details>
    ))}
  </div>
);

export type Testimony = { quote: string; who: string };

export const Testimonial = ({ t, large = false }: { t: Testimony; large?: boolean }) => (
  <figure className="flex flex-col gap-4">
    <blockquote className={cn("font-serif leading-[1.4] text-foreground", large ? "text-2xl md:text-[1.75rem]" : "text-[22px]")}>
      {fr(`« ${t.quote} »`)}
    </blockquote>
    <figcaption className="text-sm text-muted-foreground">{t.who}</figcaption>
  </figure>
);

/** Bandeau sombre de fin de page. */
export const CtaBand = ({ text, heading = "Un premier échange" }: { text: string; heading?: string }) => (
  <section className="bg-ink text-ink-foreground">
    <Container className="flex flex-wrap items-end justify-between gap-10 py-16 md:py-24">
      <div className="max-w-[620px]">
        <h2 className="font-serif text-4xl font-medium leading-tight text-ink-foreground md:text-[2.75rem]">{heading}</h2>
        <p className="mt-4 text-lg leading-relaxed text-ink-muted">{fr(text)}</p>
      </div>
      <ReserveLink />
    </Container>
  </section>
);
