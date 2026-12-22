import { Globe, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import logo from "../assets/logo-full.webp";
import { ACADEMY, whatsappLink } from "../data/academy";
import { DISCLAIMER } from "../data/content";

const LINKS = [
  ["#about", "About Programme"],
  ["#packages", "Packages"],
  ["#curriculum", "Curriculum"],
  ["#projects", "Projects"],
  ["#certificates", "Certificates"],
  ["#location", "Training Location"],
  ["#faq", "FAQs"],
  ["#contact", "Contact"],
];

export function Footer() {
  const link = "flex items-start gap-3 py-1.5 text-sm font-semibold text-cream/85 transition-colors hover:text-gold";
  return (
    <footer className="on-dark border-t border-cream/15 bg-ink pt-14 pb-28 text-cream lg:pb-10">
      <div className="wrap-site">
        <p aria-hidden="true" className="display text-center text-[clamp(3.4rem,13.2vw,12.4rem)] leading-[0.85] text-gold">
          Alpha Auron
        </p>
        <p aria-hidden="true" className="eyebrow mt-2 text-center tracking-[1.1em] text-cream/70">
          Academy
        </p>

        <div className="mt-14 grid gap-10 border-t border-cream/20 pt-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <img src={logo} alt="Alpha Auron Private Limited logo" width={560} height={101} className="h-auto w-64 max-w-full" />
            <p className="display mt-5 text-2xl">{ACADEMY.name}</p>
            <p className="mt-1 text-sm text-cream/80">A learning initiative of {ACADEMY.company}.</p>
            <p className="serif-accent mt-3 text-2xl text-gold">{ACADEMY.tagline}.</p>
          </div>
          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className="eyebrow text-gold">Explore</h2>
            <ul className="mt-3">
              {LINKS.map(([href, label]) => (
                <li key={href}>
                  <a href={href} className={link}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div id="contact" className="lg:col-span-3">
            <h2 className="eyebrow text-gold">Contact</h2>
            <ul className="mt-3">
              <li>
                <a href={ACADEMY.phoneHref} className={link}>
                  <Phone aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-gold" /> {ACADEMY.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${ACADEMY.email}`} className={`${link} break-all`}>
                  <Mail aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-gold" /> {ACADEMY.email}
                </a>
              </li>
              <li>
                <a href={ACADEMY.website} target="_blank" rel="noopener noreferrer" className={link}>
                  <Globe aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-gold" /> {ACADEMY.websiteLabel}
                </a>
              </li>
              <li>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={link}>
                  <MessageCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-gold" /> wa.me/{ACADEMY.whatsappNumber}
                </a>
              </li>
            </ul>
          </div>
          <div className="lg:col-span-3">
            <h2 className="eyebrow text-gold">Training centre</h2>
            <a href={ACADEMY.mapsUrl} target="_blank" rel="noopener noreferrer" className={`${link} mt-3`}>
              <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-gold" />
              <address className="not-italic">
                {ACADEMY.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </a>
          </div>
        </div>

        <div className="mt-12 rounded-3xl border border-cream/20 p-5">
          <h2 className="eyebrow text-gold">Disclaimer</h2>
          <p className="mt-2 text-xs leading-relaxed text-cream/75">{DISCLAIMER}</p>
        </div>
        <p className="mt-8 text-center text-xs text-cream/70">
          © {ACADEMY.copyrightYear} {ACADEMY.company}. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
