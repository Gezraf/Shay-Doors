import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, Phone, X } from "lucide-react";
import { Magnet } from "@/components/reactbits/Magnet";
import { useMotionEnabled } from "@/hooks/use-motion";
import { WhatsAppIcon } from "./WhatsAppIcon";

type NavLinkItem =
  | { kind: "route"; to: "/" | "/gallery" | "/contact"; label: string }
  | { kind: "hash"; hash: string; label: string };

const NAV_LINKS: NavLinkItem[] = [
  { kind: "route", to: "/", label: "דף הבית" },
  { kind: "hash", hash: "#collections", label: "סוגי דלתות" },
  { kind: "hash", hash: "#studio-3d", label: "הדמיה" },
  { kind: "hash", hash: "#materials", label: "חומרים" },
  { kind: "route", to: "/gallery", label: "גלריה" },
  { kind: "route", to: "/contact", label: "צרו קשר" },
];

const SECTION_LINKS = [
  { id: "collections", label: "עבודות" },
  { id: "studio-3d", label: "הדמיה" },
  { id: "about", label: "אודות" },
  { id: "materials", label: "חומרים" },
  { id: "process", label: "תהליך" },
  { id: "faq", label: "שאלות" },
] as const;

type SectionId = (typeof SECTION_LINKS)[number]["id"];

function useActiveSection(enabled: boolean): SectionId | null {
  const [active, setActive] = useState<SectionId | null>(null);

  useEffect(() => {
    if (!enabled) {
      setActive(null);
      return;
    }

    const visible = new Set<SectionId>();
    const pickTop = () => {
      if (window.scrollY < 180) {
        setActive(null);
        return;
      }
      for (const s of SECTION_LINKS) {
        if (visible.has(s.id)) {
          setActive(s.id);
          return;
        }
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as SectionId;
          if (entry.isIntersecting) visible.add(id);
          else visible.delete(id);
        }
        pickTop();
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 },
    );

    for (const s of SECTION_LINKS) {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    }

    const onScroll = () => {
      if (window.scrollY < 180) setActive(null);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [enabled]);

  return active;
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const motionEnabled = useMotionEnabled();
  const isHome = location.pathname === "/";
  const activeSection = useActiveSection(isHome);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [location.pathname]);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const onHero = location.pathname === "/" && !scrolled;

  const handleHashClick = (event: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    if (location.pathname === "/") {
      const target = document.querySelector(hash);
      if (target) {
        event.preventDefault();
        setOpen(false);
        target.scrollIntoView({ behavior: motionEnabled ? "smooth" : "auto" });
      }
    }
  };

  return (
    <>
      {/* Razor-thin RTL scroll progress bar */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-[55] h-[2px] bg-transparent"
      >
        <div
          className="h-full w-full origin-right bg-[color:var(--brand)]"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ${
          onHero
            ? "border-transparent bg-[color:var(--obsidian)]/80 backdrop-blur-md"
            : scrolled
              ? "border-[color:var(--border)] bg-white/95 shadow-sm backdrop-blur-xl"
              : "border-[color:var(--border)] bg-white/95 backdrop-blur-xl"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-2.5 sm:px-8 lg:py-3.5">
          <Link to="/" className="flex min-w-0 items-center gap-3">
            <img
              src="/logo-96.webp"
              alt=""
              width={40}
              height={40}
              className="h-9 w-9 shrink-0 rounded-lg object-contain ring-1 ring-white/10 lg:h-10 lg:w-10"
            />
            <span className="flex min-w-0 flex-col leading-tight">
              <span
                className={`font-display text-lg font-bold sm:text-xl ${
                  onHero ? "text-white" : "text-[color:var(--ink)]"
                }`}
              >
                שי{" "}
                <span
                  className={
                    onHero ? "text-[color:var(--brand-soft)]" : "text-[color:var(--brand)]"
                  }
                >
                  דלתות יוקרה
                </span>
              </span>
              <span
                className={`text-[11px] font-medium tracking-wide sm:text-xs ${
                  onHero ? "text-slate-300/85" : "text-[color:var(--brand)]/85"
                }`}
              >
                פותחים דלת לאיכות
              </span>
            </span>
          </Link>

          <nav
            aria-label="ניווט ראשי"
            className="hidden items-center gap-7 text-[0.95rem] font-medium lg:flex"
          >
            {NAV_LINKS.map((item) => {
              if (item.kind === "hash") {
                const sectionId = item.hash.slice(1) as SectionId;
                const isActive = isHome && activeSection === sectionId;
                return (
                  <a
                    key={item.hash}
                    href={`/${item.hash}`}
                    onClick={(e) => handleHashClick(e, item.hash)}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative transition-colors ${
                      isActive
                        ? onHero
                          ? "font-semibold text-[color:var(--brand-soft)]"
                          : "font-semibold text-[color:var(--brand)]"
                        : onHero
                          ? "text-slate-200/85 hover:text-white"
                          : "text-slate-600 hover:text-[color:var(--brand)]"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span
                        className={`absolute -bottom-2 left-0 right-0 h-0.5 rounded-full ${
                          onHero
                            ? "bg-[color:var(--brand-cyan)]"
                            : "bg-[color:var(--brand)]"
                        }`}
                      />
                    )}
                  </a>
                );
              }
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative transition-colors ${
                    onHero
                      ? "text-slate-200/85 hover:text-white"
                      : "text-slate-600 hover:text-[color:var(--brand)]"
                  }`}
                  activeProps={{
                    className:
                      !activeSection || item.to !== "/"
                        ? onHero
                          ? "text-[color:var(--brand-soft)] font-semibold"
                          : "text-[color:var(--brand)] font-semibold"
                        : onHero
                          ? "text-slate-200/85 hover:text-white"
                          : "text-slate-600 hover:text-[color:var(--brand)]",
                  }}
                  activeOptions={{ exact: true }}
                >
                  {({ isActive }) => {
                    const showActive = isActive && !(item.to === "/" && activeSection);
                    return (
                      <>
                        {item.label}
                        {showActive && (
                          <span
                            className={`absolute -bottom-2 left-0 right-0 h-0.5 rounded-full ${
                              onHero
                                ? "bg-[color:var(--brand-cyan)]"
                                : "bg-[color:var(--brand)]"
                            }`}
                          />
                        )}
                      </>
                    );
                  }}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <div className="hidden md:inline-flex">
              <Magnet strength={5}>
                <a
                  href="tel:+972525085086"
                  className="press btn-brand inline-flex min-h-10 items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold whitespace-nowrap"
                >
                  <Phone className="h-4 w-4" />
                  התקשרו עכשיו
                </a>
              </Magnet>
            </div>

            <button
              type="button"
              aria-label={open ? "סגירת תפריט" : "פתיחת תפריט"}
              aria-expanded={open}
              onClick={() => setOpen((current) => !current)}
              className={`press grid h-10 w-10 place-items-center rounded-xl transition lg:hidden ${
                onHero
                  ? "bg-white/10 text-white ring-1 ring-white/15 hover:bg-white/15"
                  : "bg-[color:var(--surface)] text-[color:var(--ink)] hover:bg-[color:var(--surface-strong)]"
              }`}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Slim mobile section quick-jump bar on homepage */}
        {isHome && !open && (
          <nav
            aria-label="קפיצה מהירה בין אזורי הדף"
            className={`filters-scroll flex h-9 items-center gap-1 overflow-x-auto border-t px-3 transition-colors duration-300 lg:hidden ${
              onHero
                ? "border-white/10 bg-[color:var(--obsidian)]/90 text-slate-300"
                : "border-slate-200/80 bg-white/95 text-slate-600"
            }`}
          >
            {SECTION_LINKS.map((s) => {
              const isActive = activeSection === s.id;
              return (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  aria-current={isActive ? "true" : undefined}
                  onClick={(e) => handleHashClick(e, `#${s.id}`)}
                  className={`flex-1 rounded-full px-2.5 py-1 text-center text-xs font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? onHero
                        ? "bg-white text-[color:var(--ink)]"
                        : "bg-[color:var(--brand)] text-white"
                      : onHero
                        ? "hover:bg-white/10 hover:text-white"
                        : "hover:bg-[color:var(--surface)] hover:text-[color:var(--ink)]"
                  }`}
                >
                  {s.label}
                </a>
              );
            })}
          </nav>
        )}

        {open && (
          <div className="border-t border-[color:var(--border)] bg-white/98 backdrop-blur-xl animate-in fade-in slide-in-from-top-2 duration-200 lg:hidden">
            <div className="px-5 py-4">
              <div className="space-y-1 rounded-3xl bg-[color:var(--surface)] p-3">
                {NAV_LINKS.map((item) =>
                  item.kind === "hash" ? (
                    <a
                      key={item.hash}
                      data-nav-item
                      href={`/${item.hash}`}
                      onClick={(e) => {
                        handleHashClick(e, item.hash);
                        setOpen(false);
                      }}
                      className="block rounded-2xl px-4 py-3 text-[color:var(--ink)]/85 transition hover:bg-white"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      key={item.to}
                      data-nav-item
                      to={item.to}
                      className="block rounded-2xl px-4 py-3 text-[color:var(--ink)]/85 transition hover:bg-white"
                      activeProps={{
                        className:
                          "bg-white font-semibold text-[color:var(--brand)] shadow-soft",
                      }}
                      activeOptions={{ exact: true }}
                    >
                      {item.label}
                    </Link>
                  ),
                )}
                <div data-nav-item className="mt-3 grid grid-cols-2 gap-2 pt-2">
                  <a
                    href="tel:+972525085086"
                    className="btn-brand inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold"
                  >
                    <Phone className="h-4 w-4" />
                    <span dir="ltr">052-508-5086</span>
                  </a>
                  <a
                    href="https://wa.me/972525085086"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-4 py-3 text-sm font-bold text-white transition hover:brightness-105"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    וואטסאפ
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
