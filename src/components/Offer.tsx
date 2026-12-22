import { ArrowRight, Plus } from "lucide-react";
import { useAdmission } from "../context/admission";
import { BATCH_RANGE, COMBO_PRICE, DEADLINE_TEXT, INTAKE, inr } from "../data/academy";
import { OFFER_SAVINGS, PACKAGES, REGULAR_TOTAL } from "../data/packages";
import { useCountUp, useInView, useOfferOpen } from "../hooks";
import { cn } from "../utils/cn";
import { Countdown, Reveal, vars } from "./ui";

/** Print-production crop marks, as on real campaign artwork. */
function CropMarks() {
  const corners = ["top-4 left-4", "top-4 right-4 rotate-90", "bottom-4 right-4 rotate-180", "bottom-4 left-4 -rotate-90"];
  return (
    <div aria-hidden="true" className="pointer-events-none">
      {corners.map((corner) => (
        <span key={corner} className={cn("absolute size-7", corner)}>
          <span className="absolute top-3 left-0 h-px w-3 bg-ink" />
          <span className="absolute top-0 left-3 h-3 w-px bg-ink" />
          <span className="absolute top-3 left-3 size-3 rounded-full border border-ink" />
        </span>
      ))}
    </div>
  );
}

function RoundBadge() {
  return (
    <div aria-hidden="true" className="relative size-28 shrink-0 sm:size-36">
      <svg viewBox="0 0 140 140" className="anim-spin size-full" style={vars({ "--t": "20s" })}>
        <circle cx="70" cy="70" r="69" fill="#171717" />
        <defs>
          <path id="offer-ring" d="M70 70 m-52 0 a52 52 0 1 1 104 0 a52 52 0 1 1 -104 0" />
        </defs>
        <text fill="#fff8e8" fontSize="12" fontWeight="600" letterSpacing="2" fontFamily="IBM Plex Mono, monospace">
          <textPath href="#offer-ring" textLength="322">
            PRE-BOOKING OPEN • JANUARY 2027 •
          </textPath>
        </text>
      </svg>
      <span className="display absolute inset-[27%] grid place-items-center rounded-full bg-gold text-center text-lg leading-none sm:text-2xl">
        Jan
        <br />
        ’27
      </span>
    </div>
  );
}

function ClosedOffer() {
  const { goToForm } = useAdmission();
  return (
    <section id="offer" aria-labelledby="offer-title" className="on-dark bg-ink py-20 text-cream">
      <div className="wrap-site">
        <h2 id="offer-title" className="display text-[clamp(2.8rem,7vw,6rem)]">
          {INTAKE.label} special offer has closed
        </h2>
        <p className="mt-5 max-w-2xl text-cream/85">
          Pre-booking for the all-package offer ended on {DEADLINE_TEXT} (IST). Regular package fees are listed below; contact
          admissions about current availability.
        </p>
        <ul className="mt-8 grid gap-px overflow-hidden rounded-3xl bg-cream/20 sm:grid-cols-3">
          {PACKAGES.map((pkg) => (
            <li key={pkg.id} className="bg-ink p-5">
              <span className="eyebrow text-gold">{pkg.short}</span>
              <span className="display mt-2 block text-4xl">{inr(pkg.price)}</span>
            </li>
          ))}
        </ul>
        <button type="button" onClick={() => goToForm()} className="btn btn-gold mt-8">
          Enquire about admission <ArrowRight aria-hidden="true" className="btn-arrow size-4" />
        </button>
      </div>
    </section>
  );
}

function OfferCampaign() {
  const { goToForm } = useAdmission();
  const [ref, inView] = useInView<HTMLDivElement>({ rootMargin: "0px 0px -18% 0px" });
  const price = useCountUp(INTAKE.offerPrice, inView, 2200, REGULAR_TOTAL);

  return (
    <section id="offer" aria-labelledby="offer-title" className="relative overflow-hidden bg-gold text-ink">
      <CropMarks />
      <div className="wrap-site py-20 sm:py-28">
        <div className="flex items-start justify-between gap-6">
          <div>
            <p className="eyebrow">Limited-time · {INTAKE.label} batch</p>
            <h2 id="offer-title" className="mt-3 inline-block border-y-2 border-ink py-2 text-lg font-extrabold uppercase sm:text-2xl">
              {INTAKE.label} Special Admission Offer
            </h2>
          </div>
          <RoundBadge />
        </div>

        <div ref={ref} className="mt-8 sm:mt-10">
          <p className="display text-[clamp(3.6rem,13.4vw,13rem)]">3 packages.</p>
          <p className="display flex flex-wrap items-baseline gap-x-[0.22em] text-[clamp(2.3rem,6.55vw,6.4rem)]">
            <span>1 complete marketing</span>
            <span className="serif-accent text-[1.12em]">journey.</span>
          </p>
          <p className="display mt-2 text-[clamp(6.5rem,34vw,26rem)] leading-[0.82] tabular-nums">
            <span aria-hidden="true">{inr(price)}.</span>
            <span className="sr-only">{inr(INTAKE.offerPrice)}.</span>
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <p className="text-xl leading-snug font-extrabold sm:text-2xl">
              All three packages for just {inr(INTAKE.offerPrice)}. One fee covers the complete learning progression across Starter,
              Professional and Mastery.
            </p>

            <ul className="mt-8 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center" aria-label="Packages included">
              {PACKAGES.map((pkg, i) => (
                <li key={pkg.id} className="flex items-center gap-2">
                  <span className="flex flex-1 items-center justify-between gap-3 rounded-full bg-cream px-4 py-2.5 text-sm font-extrabold">
                    {pkg.short}
                    <span className="font-mono">{inr(pkg.price)}</span>
                  </span>
                  {i < PACKAGES.length - 1 && <Plus aria-hidden="true" className="hidden size-4 sm:block" strokeWidth={3} />}
                </li>
              ))}
            </ul>

            <dl className="mt-8 grid border-y-2 border-ink sm:grid-cols-3">
              <div className="border-b border-ink py-5 sm:border-r sm:border-b-0 sm:pr-4">
                <dt className="eyebrow">Regular combined value</dt>
                <dd className="display relative mt-2 inline-block text-5xl">
                  {inr(REGULAR_TOTAL)}
                  <span
                    aria-hidden="true"
                    className={cn("absolute top-1/2 -left-1 h-[5px] bg-ink transition-[width] delay-700 duration-1000", inView ? "w-[108%]" : "w-0")}
                  />
                </dd>
              </div>
              <div className="border-b border-ink py-5 sm:border-r sm:border-b-0 sm:px-4">
                <dt className="eyebrow">January offer</dt>
                <dd className="display mt-2 text-5xl">{inr(INTAKE.offerPrice)}</dd>
              </div>
              <div className="py-5 sm:pl-4">
                <dt className="eyebrow">Savings</dt>
                <dd className="display mt-2 inline-block -rotate-2 bg-ink px-3 py-1 text-5xl text-gold">{inr(OFFER_SAVINGS)}</dd>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-5">
            <p className="eyebrow mb-3">Offer closes in</p>
            <Countdown />
            <dl className="mt-6 divide-y divide-ink/30 border-y border-ink/30 text-sm">
              {[
                ["Offer deadline", `${DEADLINE_TEXT} (IST)`],
                ["Batch", BATCH_RANGE],
                ["Training mode", "On-site"],
                ["Location", INTAKE.location],
              ].map(([term, value]) => (
                <div key={term} className="flex justify-between gap-4 py-2.5">
                  <dt className="font-semibold">{term}</dt>
                  <dd className="text-right font-extrabold">{value}</dd>
                </div>
              ))}
            </dl>
            <button type="button" onClick={() => goToForm({ choice: "offer" })} className="btn btn-ink mt-6 min-h-16 w-full text-sm sm:text-base">
              Claim your January offer
              <ArrowRight aria-hidden="true" className="btn-arrow size-5" />
            </button>
            <p className="mt-4 rounded-2xl border-2 border-ink bg-cream p-4 text-[13px] leading-relaxed font-semibold">
              <strong>Important:</strong> {inr(INTAKE.offerPrice)} is for training across all three packages. The optional{" "}
              {inr(COMBO_PRICE)}{" "}
              <a href="#certificate-combo" className="underline underline-offset-2">
                certificate combo
              </a>{" "}
              is separate and not included.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Offer() {
  const offerOpen = useOfferOpen();
  return offerOpen ? <OfferCampaign /> : <ClosedOffer />;
}
