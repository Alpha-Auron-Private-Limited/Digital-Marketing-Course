import { Component, useEffect, useState, type ErrorInfo, type ReactNode } from "react";
import { MessageCircle, Phone, UserPlus } from "lucide-react";
import { useAdmission } from "../context/admission";
import { ACADEMY, GENERAL_MESSAGE, INTAKE, TOTAL_HOURS, whatsappLink } from "../data/academy";
import { PACKAGES } from "../data/packages";
import { useOfferOpen } from "../hooks";
import { cn } from "../utils/cn";

/** Sticky phone action bar and a desktop WhatsApp button. */
export function FloatingActions() {
  const { goToForm } = useAdmission();
  const offerOpen = useOfferOpen();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const form = document.getElementById("admission")?.getBoundingClientRect();
      const inForm = !!form && form.top < window.innerHeight * 0.75 && form.bottom > window.innerHeight * 0.25;
      setVisible(window.scrollY > 520 && !inForm);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div
        role="region"
        aria-label="Quick contact"
        inert={!visible}
        className={cn(
          "on-dark fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1fr_1fr_1.7fr] gap-px border-t-2 border-gold bg-ink pb-[env(safe-area-inset-bottom)] text-cream transition-transform duration-300 lg:hidden",
          visible ? "translate-y-0" : "translate-y-full",
        )}
      >
        <a href={ACADEMY.phoneHref} className="flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-bold">
          <Phone aria-hidden="true" className="size-5" /> Call
        </a>
        <a href={whatsappLink(GENERAL_MESSAGE)} target="_blank" rel="noopener noreferrer" className="flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-bold">
          <MessageCircle aria-hidden="true" className="size-5" /> WhatsApp
        </a>
        <button type="button" onClick={() => goToForm(offerOpen ? { choice: "offer" } : undefined)} className="flex min-h-14 cursor-pointer items-center justify-center gap-2 bg-gold text-sm font-extrabold text-ink uppercase">
          <UserPlus aria-hidden="true" className="size-5" />
          {offerOpen ? "Pre-book seat" : "Enquire now"}
        </button>
      </div>
      <a
        href={whatsappLink(GENERAL_MESSAGE)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with admissions on WhatsApp"
        inert={!visible}
        className={cn(
          "fixed right-5 bottom-5 z-40 hidden size-14 place-items-center rounded-full border-2 border-gold bg-ink text-gold shadow-[0_18px_30px_-12px_rgba(23,23,23,0.6)] transition-all duration-300 hover:bg-gold hover:text-ink lg:grid",
          visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
        )}
      >
        <MessageCircle aria-hidden="true" className="size-6" />
      </a>
    </>
  );
}

/** Course structured data for search engines. */
export function StructuredData() {
  const offerOpen = useOfferOpen();
  useEffect(() => {
    const address = {
      "@type": "PostalAddress",
      streetAddress: "28-39/6, First Floor, 28th Block, Kothaindlu, Madanapalli Road",
      addressLocality: "Punganur",
      addressRegion: "Andhra Pradesh",
      postalCode: "517247",
      addressCountry: "IN",
    };
    const offers: Record<string, unknown>[] = PACKAGES.map((p) => ({ "@type": "Offer", name: p.name, price: p.price, priceCurrency: "INR", category: "Paid" }));
    if (offerOpen) {
      offers.push({
        "@type": "Offer",
        name: `${INTAKE.label} Special – all three packages`,
        price: INTAKE.offerPrice,
        priceCurrency: "INR",
        category: "Paid",
        validThrough: INTAKE.offerDeadlineISO,
      });
    }
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Course",
      name: `${ACADEMY.programme} – ${ACADEMY.programmeSubtitle}`,
      description:
        "Learn Digital Marketing, Meta Ads, Google Ads, SEO, Content Creation, Lead Generation and Performance Marketing in a four-week practical programme in Punganur.",
      provider: {
        "@type": "EducationalOrganization",
        name: ACADEMY.name,
        email: ACADEMY.email,
        telephone: ACADEMY.phoneHref.replace("tel:", ""),
        address,
        parentOrganization: { "@type": "Organization", name: ACADEMY.company, url: ACADEMY.website },
      },
      offers,
      hasCourseInstance: {
        "@type": "CourseInstance",
        courseMode: "Onsite",
        startDate: INTAKE.startISO.slice(0, 10),
        endDate: INTAKE.endISO.slice(0, 10),
        courseWorkload: `PT${TOTAL_HOURS}H`,
        location: { "@type": "Place", name: ACADEMY.name, address },
      },
    });
    document.head.appendChild(script);
    return () => script.remove();
  }, [offerOpen]);
  return null;
}

export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info.componentStack);
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className="grid min-h-screen place-items-center bg-cream p-6 text-center">
        <div>
          <h1 className="display text-5xl">{ACADEMY.name}</h1>
          <p className="mt-3 text-char">Something went wrong while loading this page.</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button type="button" onClick={() => window.location.reload()} className="btn btn-ink">
              Reload page
            </button>
            <a href={whatsappLink()} className="btn btn-gold">
              WhatsApp admissions
            </a>
            <a href={ACADEMY.phoneHref} className="btn btn-outline">
              {ACADEMY.phoneDisplay}
            </a>
          </div>
        </div>
      </main>
    );
  }
}
