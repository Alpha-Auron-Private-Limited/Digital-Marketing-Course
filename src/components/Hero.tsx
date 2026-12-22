import { useEffect, useState, type ReactNode } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { useAdmission } from "../context/admission";
import { ACADEMY, BATCH_RANGE, INTAKE, PROCESS_WORDS, inr } from "../data/academy";
import { REGULAR_TOTAL } from "../data/packages";
import { useOfferOpen, useReducedMotion } from "../hooks";
import { cn } from "../utils/cn";
import { CampaignStage } from "./hero/CampaignStage";
import { vars } from "./ui";

function Word({ children, d, className, serif }: { children: ReactNode; d: number; className?: string; serif?: boolean }) {
  return (
    <span className={cn("word-mask", serif && "word-mask-serif")}>
      <span className={cn("word", className)} style={vars({ "--d": `${d}ms` })}>
        {children}
      </span>
    </span>
  );
}

export function Hero() {
  const { goToForm } = useAdmission();
  const offerOpen = useOfferOpen();
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const timer = window.setInterval(() => setStep((s) => (s + 1) % PROCESS_WORDS.length), 1300);
    return () => window.clearInterval(timer);
  }, [reduced]);

  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden bg-cream">
      {/* editorial column guides */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
        <div className="wrap-site grid h-full grid-cols-6">
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} className="border-l border-beige/70 last:border-r" />
          ))}
        </div>
      </div>

      <div className="wrap-site relative grid gap-14 pt-6 pb-14 lg:grid-cols-12 lg:items-center lg:gap-6 lg:pt-12 lg:pb-20">
        <div className="min-w-0 lg:col-span-6">
          <p className="eyebrow anim-enter flex items-center gap-3 text-[0.625rem] sm:text-[0.6875rem]">
            <span aria-hidden="true" className="size-2.5 shrink-0 border border-ink bg-gold" />
            Alpha Auron Academy / Digital Marketing Division
          </p>

          <h1 id="hero-title" className="mt-6">
            <span className="sr-only">Don't just post. Make your brand grow.</span>
            <span aria-hidden="true">
              <span className="display block text-[clamp(2.6rem,12.2vw,5.2rem)] lg:text-[clamp(3.4rem,5.9vw,5.6rem)]">
                <Word d={100}>Don't</Word> <Word d={180}>just</Word> <Word d={260}>post.</Word>
              </span>
              <span className="display mt-1 block text-[clamp(2.6rem,11.4vw,5.2rem)] lg:text-[clamp(3.4rem,5.9vw,5.6rem)]">
                <Word d={380}>Make</Word>{" "}
                <Word d={460} serif className="serif-accent pr-[0.06em] text-[1.14em]">
                  your brand
                </Word>
              </span>
              <span className="relative mt-3 inline-block">
                <span
                  className="anim-grow-x absolute top-[8%] -right-3 bottom-[4%] -left-2 -rotate-[1.5deg] bg-gold"
                  style={vars({ "--d": "950ms" })}
                />
                <span className="display relative block text-[clamp(7rem,34vw,13rem)] leading-[0.86] lg:text-[clamp(8.5rem,15.6vw,15rem)]">
                  <Word d={650}>Grow.</Word>
                </span>
                <svg viewBox="0 0 120 120" className="absolute -top-2 -right-11 w-11 sm:-top-4 sm:-right-20 sm:w-20" fill="none">
                  <path
                    d="M12 104 C34 92 40 64 62 70 S84 40 104 18"
                    stroke="#171717"
                    strokeWidth="7"
                    strokeLinecap="round"
                    pathLength={1}
                    className="anim-draw"
                    style={vars({ "--d": "1500ms", "--t": "1.2s" })}
                  />
                  <path
                    d="M78 14 L108 12 L108 42"
                    stroke="#171717"
                    strokeWidth="7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="anim-pop"
                    style={{ ...vars({ "--d": "2450ms" }), transformOrigin: "108px 12px" }}
                  />
                </svg>
              </span>
            </span>
          </h1>

          <p className="anim-enter mt-6 max-w-xl text-base sm:mt-8 sm:text-lg leading-relaxed font-medium text-char lg:text-xl" style={vars({ "--d": "800ms" })}>
            Create campaigns. Reach the right audience. Generate leads. Build brands. Turn marketing skills into real-world
            opportunities.
          </p>

          <ol
            aria-label="Create, promote, advertise, analyse, grow"
            className="anim-enter mt-5 flex flex-wrap items-center gap-y-2 sm:mt-6"
            style={vars({ "--d": "920ms" })}
          >
            {PROCESS_WORDS.map((word, i) => (
              <li key={word} className="flex items-center">
                <span
                  className={cn(
                    "eyebrow rounded-full border px-1.5 py-1.5 text-[0.6rem] tracking-[0.05em] sm:px-2.5 sm:tracking-[0.12em] leading-none transition-colors duration-500 sm:text-[0.6875rem]",
                    !reduced && step === i ? "border-ink bg-ink text-gold" : "border-beige bg-white text-ink",
                  )}
                >
                  {word}
                </span>
                {i < PROCESS_WORDS.length - 1 && (
                  <ArrowRight
                    aria-hidden="true"
                    className={cn("mx-0.5 size-3 transition-opacity sm:mx-1 sm:size-3.5", !reduced && step > i ? "opacity-100" : "opacity-35")}
                  />
                )}
              </li>
            ))}
          </ol>

          <div className="anim-enter mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap" style={vars({ "--d": "1040ms" })}>
            <a href="#about" className="btn btn-ink">
              Explore the programme
              <ArrowDown aria-hidden="true" className="size-4" />
            </a>
            <button type="button" onClick={() => goToForm(offerOpen ? { choice: "offer" } : undefined)} className="btn btn-gold border-ink">
              {offerOpen ? "Pre-book January batch" : "Enquire about admission"}
              <ArrowRight aria-hidden="true" className="btn-arrow size-4" />
            </button>
          </div>

          <dl
            className="anim-enter mt-10 grid gap-x-6 gap-y-4 border-t-2 border-ink pt-5 text-sm sm:grid-cols-3"
            style={vars({ "--d": "1160ms" })}
          >
            <div>
              <dt className="eyebrow text-char">Programme</dt>
              <dd className="mt-1 font-extrabold">{ACADEMY.programme}</dd>
              <dd className="text-char">{ACADEMY.programmeSubtitle}</dd>
            </div>
            <div>
              <dt className="eyebrow text-char">{INTAKE.label} batch</dt>
              <dd className="mt-1 font-extrabold">{BATCH_RANGE}</dd>
              <dd className="text-char">On-site in Punganur</dd>
            </div>
            <div>
              <dt className="eyebrow text-char">{offerOpen ? "Special offer" : "Packages from"}</dt>
              {offerOpen ? (
                <>
                  <dd className="mt-1 font-extrabold">
                    All 3 packages <span className="bg-gold px-1">{inr(INTAKE.offerPrice)}</span>
                  </dd>
                  <dd className="text-char">
                    <s>{inr(REGULAR_TOTAL)}</s> · until 31 Dec
                  </dd>
                </>
              ) : (
                <dd className="mt-1 font-extrabold">{inr(4999)}</dd>
              )}
            </div>
          </dl>
        </div>

        <div className="min-w-0 lg:col-span-6 lg:pl-2">
          <CampaignStage />
        </div>
      </div>

      <a
        href="#about"
        className="eyebrow absolute bottom-6 left-4 hidden origin-bottom-left -rotate-90 items-center gap-3 2xl:flex"
      >
        Scroll
        <span aria-hidden="true" className="relative block h-px w-14 overflow-hidden bg-ink/20">
          <span className="absolute inset-y-0 left-0 w-1/3 bg-ink" style={{ animation: "marquee 1.6s linear infinite reverse" }} />
        </span>
      </a>
      <div aria-hidden="true" className="flex justify-center pb-6 2xl:hidden">
        <span className="flex h-10 w-6 justify-center overflow-hidden rounded-full border-2 border-ink pt-1.5">
          <span className="block h-2 w-1 rounded-full bg-ink" style={{ animation: "scroll-cue 1.7s ease-in-out infinite" }} />
        </span>
      </div>
    </section>
  );
}
