import { ArrowRight, Heart, MessageCircle, Send } from "lucide-react";
import bakery from "../assets/creatives/bakery.webp";
import coffee from "../assets/creatives/coffee.webp";
import desk from "../assets/creatives/desk.webp";
import skincare from "../assets/creatives/skincare.webp";
import sneaker from "../assets/creatives/sneaker.webp";
import { useAdmission } from "../context/admission";
import { DEADLINE_TEXT, GENERAL_MESSAGE, INTAKE, PROCESS_WORDS, inr, whatsappLink } from "../data/academy";
import { PACKAGES } from "../data/packages";
import { useOfferOpen } from "../hooks";
import { cn } from "../utils/cn";
import { Asterisk, Countdown, Play, Reveal } from "./ui";

/** A social feed that scrolls quickly and then comes to a stop. */
function Feed({ images, delay }: { images: string[]; delay: number }) {
  const posts = [...images, ...images, ...images];
  return (
    <div style={{ animation: `feed 4.5s cubic-bezier(0.05,0.7,0.1,1) ${delay}ms both` }} className="space-y-3">
      {posts.map((src, i) => (
        <div key={i} className="rounded-2xl bg-cream p-1.5">
          <img src={src} alt="" loading="lazy" className="aspect-square w-full rounded-xl object-cover" />
          <p className="flex gap-2 px-1 py-1 text-ink">
            <Heart className="size-3.5" />
            <Send className="size-3.5" />
          </p>
        </div>
      ))}
    </div>
  );
}

export function FinalCta() {
  const offerOpen = useOfferOpen();
  const { goToForm } = useAdmission();
  return (
    <section id="finale" aria-labelledby="finale-title" className="on-dark relative overflow-hidden bg-ink text-cream">
      <Play className="pointer-events-none absolute inset-0 hidden xl:block">
        <div aria-hidden="true" className="absolute top-0 -left-8 h-full w-40 -rotate-6 overflow-hidden opacity-60">
          <Feed images={[coffee, sneaker, bakery]} delay={0} />
        </div>
        <div aria-hidden="true" className="absolute top-0 -right-8 h-full w-40 rotate-6 overflow-hidden opacity-60">
          <Feed images={[skincare, desk, coffee]} delay={250} />
        </div>
      </Play>

      <div className="wrap-site relative max-w-6xl py-20 text-center sm:py-28">
        <Reveal>
          <p className="eyebrow text-gold">{INTAKE.label} batch · Punganur</p>
          <h2 id="finale-title" className="display mt-6 text-[clamp(3.6rem,11.6vw,10.5rem)] leading-[0.86]">
            Stop scrolling.
            <br />
            <span className="text-gold">Start growing.</span>
          </h2>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed font-semibold text-cream/90">
            Build practical skills in social media, advertising, SEO, content creation, analytics and performance marketing.
          </p>
          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            {PROCESS_WORDS.map((word, i) => (
              <li key={word} className="eyebrow flex items-center gap-3">
                {word}
                {i < PROCESS_WORDS.length - 1 && <Asterisk className="size-3 text-gold" />}
              </li>
            ))}
          </ul>
        </Reveal>

        {offerOpen && (
          <Reveal delay={120} className="mx-auto mt-12 max-w-3xl">
            <div className="rounded-[2rem] bg-gold p-6 text-ink sm:p-9">
              <p className="eyebrow">{INTAKE.label} special offer</p>
              <p className="display mt-3 text-[clamp(2.8rem,7vw,5.6rem)]">
                All three packages – <span className="whitespace-nowrap">{inr(INTAKE.offerPrice)}</span>
              </p>
              <p className="mt-3 text-sm font-extrabold">Deadline: {DEADLINE_TEXT}.</p>
              <Countdown className="mx-auto mt-5" />
            </div>
          </Reveal>
        )}

        <Reveal delay={160}>
          <ul className="mx-auto mt-6 grid max-w-3xl grid-cols-3 divide-x divide-cream/20 border-y border-cream/20">
            {PACKAGES.map((pkg) => (
              <li key={pkg.id} className="px-2 py-4">
                <span className="eyebrow block text-[0.55rem] text-cream/70 sm:text-[0.65rem]">{pkg.short}</span>
                <span className={cn("display mt-1 block text-2xl sm:text-4xl")}>{inr(pkg.price)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
            <button type="button" onClick={() => goToForm(offerOpen ? { choice: "offer" } : undefined)} className="btn btn-gold min-h-16 px-9 text-sm">
              {offerOpen ? "Pre-book your seat" : "Enquire about admission"}
              <ArrowRight aria-hidden="true" className="btn-arrow size-5" />
            </button>
            <a href={whatsappLink(GENERAL_MESSAGE)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost min-h-16">
              <MessageCircle aria-hidden="true" className="size-4" /> Talk to admissions on WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
