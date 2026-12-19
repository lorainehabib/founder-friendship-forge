import { Link, NavLink, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { CALENDLY_URL, JOB_TITLE } from "@/lib/site";
import { cn } from "@/lib/utils";
import { newsletterName } from "@/content/blog";

const links = [
  { to: "/", label: "Accueil", end: true },
  { to: "/approche/", label: "Approche" },
  { to: "/offres/", label: "Offres" },
  { to: "/a-propos/", label: "À propos" },
  { to: "/blog/", label: newsletterName },
];

const SiteHeader = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-background/90 backdrop-blur-md border-b border-border"
          : "bg-background border-b border-border"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-5 md:px-10 md:py-6">
        <Link
          to="/"
          className="shrink-0 min-w-0 flex flex-col gap-1 text-foreground hover:text-accent transition-colors"
        >
          <span className="font-serif font-medium text-xl md:text-[22px] leading-none whitespace-nowrap">
            Loraine Habib
          </span>
          <span className="text-xs text-muted-foreground leading-snug">
            {JOB_TITLE}
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-4 xl:gap-6 2xl:gap-7 shrink-0">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                cn(
                  "whitespace-nowrap text-sm tracking-wide transition-colors relative py-1",
                  isActive
                    ? "text-foreground font-semibold"
                    : "text-foreground/80 hover:text-foreground"
                )
              }
            >
              {({ isActive }) => (
                <span className="relative">
                  {l.label}
                </span>
              )}
            </NavLink>
          ))}
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center whitespace-nowrap rounded-sm bg-accent text-accent-foreground px-5 py-3 text-sm font-medium hover:bg-foreground transition-colors duration-300"
          >
            Réserver un échange
          </a>
        </nav>

        <button
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden text-foreground p-2 -mr-2"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile sheet */}
      <div
        className={cn(
          "lg:hidden overflow-hidden transition-[max-height,opacity] duration-500 ease-out bg-background border-b border-border/60",
          open ? "max-h-[32rem] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <nav className="flex flex-col px-6 py-6 gap-5">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                cn(
                  "font-serif text-2xl",
                  isActive ? "text-foreground font-medium" : "text-foreground/80"
                )
              }
            >
              {l.label}
            </NavLink>
          ))}
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-flex items-center justify-center rounded-sm bg-accent text-accent-foreground px-5 py-3 text-sm font-medium"
          >
            Réserver un échange
          </a>
        </nav>
      </div>
    </header>
  );
};

export default SiteHeader;
