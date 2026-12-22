import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import mark from "../assets/logo-mark.webp";
import { useAdmission } from "../context/admission";
import { ACADEMY, INTAKE, inr, whatsappLink, GENERAL_MESSAGE } from "../data/academy";
import { NAV_LINKS } from "../data/content";
import { useActiveSection, useOfferOpen } from "../hooks";
import { Asterisk, InlineCountdown } from "./ui";

const SECTION_TO_NAV: Record<string, string> = {
  top: "",
  about: "about",
  process: "about",
  lab: "about",
  packages: "packages",
  offer: "packages",
  curriculum: "curriculum",
  outcomes: "curriculum",
  projects: "projects",
  tools: "projects",
  certificates: "certificates",
  training: "location",
  location: "location",
  commitments: "",
  admission: "",
  faq: "faq",
  finale: "",
  contact: "contact",
};

export function AnnouncementBar() {
  const offerOpen = useOfferOpen();
  const { goToForm } = useAdmission();
  return (
    <button
      type="button"
      onClick={() => goToForm(offerOpen ? { choice: "offer" } : undefined)}
      className="on-dark group relative z-30 block w-full cursor-pointer bg-ink text-cream"
    >
      <span className="wrap-site flex items-center justify-center gap-2.5 py-2.5 text-[0.75rem] font-bold sm:text-[0.8125rem]">
        <Asterisk className="anim-spin size-3.5 text-gold" />
        {offerOpen ? (
          <>
            <span className="eyebrow hidden text-gold md:inline">{INTAKE.label} Special</span>
            <span>All 3 packages {inr(INTAKE.offerPrice)} · ends 31 Dec</span>
            <InlineCountdown className="hidden rounded-full bg-gold px-2.5 py-0.5 text-[0.7rem] font-semibold text-ink sm:inline" />
          </>
        ) : (
          <span>{INTAKE.label} special pre-booking has closed · Enquire about admission</span>
        )}
        <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-gold transition-transform group-hover:translate-x-1" />
      </span>
    </button>
  );
}

function Logo() {
  return (
    <a href="#top" aria-label={`${ACADEMY.name} – back to top`} className="flex shrink-0 items-center gap-2.5">
      <img src={mark} alt="" width={128} height={128} className="size-10" />
      <span className="leading-none" aria-hidden="true">
        <span className="display block text-[1.2rem]">Alpha Auron</span>
        <span className="eyebrow mt-1 block text-[0.55rem] tracking-[0.46em]">Academy</span>
      </span>
    </a>
  );
}

export function Header() {
  const offerOpen = useOfferOpen();
  const { goToForm } = useAdmission();
  const [open, setOpen] = useState(false);
  const section = useActiveSection(Object.keys(SECTION_TO_NAV));
  const current = SECTION_TO_NAV[section] ?? "";
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [pill, setPill] = useState({ left: 0, width: 0, visible: false });
  const progress = useRef<HTMLDivElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const place = () => {
      const link = linkRefs.current[current];
      setPill((p) =>
        link ? { left: link.offsetLeft, width: link.offsetWidth, visible: true } : { ...p, visible: false },
      );
    };
    place();
    window.addEventListener("resize", place);
    document.fonts?.ready.then(place);
    return () => window.removeEventListener("resize", place);
  }, [current]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current) progress.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const trigger = menuButton.current;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      trigger?.focus({ preventScroll: true });
    };
  }, [open]);

  const prebook = () => {
    setOpen(false);
    goToForm(offerOpen ? { choice: "offer" } : undefined);
  };

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-beige bg-cream/95 backdrop-blur-md">
        <div className="wrap-site flex h-[4.25rem] items-center justify-between gap-4">
          <Logo />
          <nav aria-label="Primary" className="relative hidden items-center xl:flex">
            <span
              aria-hidden="true"
              className="absolute top-1/2 h-9 -translate-y-1/2 rounded-full bg-gold transition-all duration-500 ease-out"
              style={{ left: pill.left, width: pill.width, opacity: pill.visible ? 1 : 0 }}
            />
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                ref={(el) => {
                  linkRefs.current[link.id] = el;
                }}
                href={`#${link.id}`}
                aria-current={current === link.id ? "location" : undefined}
                className="relative rounded-full px-3.5 py-2 text-[0.82rem] font-bold text-ink transition-colors hover:bg-butter/60"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button type="button" onClick={prebook} className="btn btn-ink hidden min-h-11 px-5 sm:inline-flex">
              {offerOpen ? "Pre-book" : "Enquire"}
              <ArrowRight aria-hidden="true" className="btn-arrow size-4" />
            </button>
            <button
              ref={menuButton}
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="grid size-11 cursor-pointer place-items-center rounded-full border border-ink xl:hidden"
            >
              <Menu aria-hidden="true" className="size-5" />
              <span className="sr-only">Open menu</span>
            </button>
          </div>
        </div>
        <div aria-hidden="true" className="absolute inset-x-0 -bottom-px h-[3px]">
          <div ref={progress} className="h-full origin-left scale-x-0 bg-gold" />
        </div>
      </header>

      {open && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="on-dark fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-ink text-cream"
        >
          <div className="wrap-site flex h-[4.25rem] shrink-0 items-center justify-between">
            <span onClick={() => setOpen(false)}>
              <Logo />
            </span>
            <button
              ref={closeButton}
              type="button"
              onClick={() => setOpen(false)}
              className="grid size-11 cursor-pointer place-items-center rounded-full bg-gold text-ink"
            >
              <X aria-hidden="true" className="size-5" />
              <span className="sr-only">Close menu</span>
            </button>
          </div>
          <nav aria-label="Mobile" className="wrap-site flex-1 py-4">
            <ul>
              {NAV_LINKS.map((link, i) => (
                <li key={link.id} className="anim-panel border-b border-cream/15" style={{ animationDelay: `${i * 50}ms` }}>
                  <a href={`#${link.id}`} onClick={() => setOpen(false)} className="flex items-baseline gap-4 py-3">
                    <span className="font-mono text-xs text-gold">0{i + 1}</span>
                    <span className="display text-4xl">{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="wrap-site grid gap-3 pb-8 sm:grid-cols-2">
            <button type="button" onClick={prebook} className="btn btn-gold">
              {offerOpen ? "Pre-book January batch" : "Enquire about admission"}
              <ArrowRight aria-hidden="true" className="btn-arrow size-4" />
            </button>
            <a href={whatsappLink(GENERAL_MESSAGE)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              WhatsApp {ACADEMY.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
