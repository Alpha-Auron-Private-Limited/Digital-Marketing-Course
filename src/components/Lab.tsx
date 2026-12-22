import { MousePointerClick } from "lucide-react";
import { cn } from "../utils/cn";
import { ContentLab, GoogleLab, LeadLab, MetaLab, SeoLab } from "./lab/Widgets";
import { Play, Reveal, SectionTag } from "./ui";

const PILLARS = [
  {
    key: "meta",
    title: "Meta Ads",
    summary: "Facebook and Instagram advertising, campaign setup, targeting, creatives and optimisation.",
    description:
      "Learn Facebook and Instagram advertising setup, campaign objectives, audience targeting, ad creatives, budgeting and optimisation.",
    hint: "Try it: change the objective and audience",
    Widget: MetaLab,
  },
  {
    key: "google",
    title: "Google Ads",
    summary: "Search, Display and YouTube advertising, keyword strategy and conversion tracking.",
    description:
      "Learn Search, Display and YouTube advertising, keyword planning, search intent, campaign structure and conversion tracking.",
    hint: "Try it: pick a keyword or switch ad types",
    Widget: GoogleLab,
  },
  {
    key: "seo",
    title: "SEO",
    summary: "Keyword research, on-page SEO, technical SEO and search visibility.",
    description:
      "Learn keyword research, on-page optimisation, technical SEO fundamentals, local SEO and search visibility improvement.",
    hint: "Try it: switch on each improvement",
    Widget: SeoLab,
  },
  {
    key: "content",
    title: "Content Creation",
    summary: "Canva, content calendars, reels planning, video editing and marketing copywriting.",
    description:
      "Learn creative design, marketing copywriting, social media posts, reels planning, video content and brand-consistent content systems.",
    hint: "Try it: change format and typography",
    Widget: ContentLab,
  },
  {
    key: "leads",
    title: "Lead Generation",
    summary: "Landing pages, lead capture, qualification, email sequences and conversion strategies.",
    description:
      "Learn landing pages, lead capture forms, lead qualification, email sequences, customer follow-ups and conversion-focused campaigns.",
    hint: "Try it: send a sample lead through the funnel",
    Widget: LeadLab,
  },
];

export function Lab() {
  return (
    <section id="lab" aria-labelledby="lab-title" className="on-dark bg-ink text-cream">
      <div className="wrap-site pt-20 pb-6 sm:pt-28">
        <SectionTag index="03" tone="dark">
          Digital marketing lab · Five core pillars
        </SectionTag>
        <Reveal>
          <h2 id="lab-title" className="display mt-8 max-w-6xl text-[clamp(3.2rem,9vw,8.4rem)]">
            Five skills. One powerful marketing <span className="text-gold">toolkit.</span>
          </h2>
        </Reveal>
        <nav aria-label="Lab pillars" className="mt-10">
          <ul className="flex flex-wrap gap-2">
            {PILLARS.map((p, i) => (
              <li key={p.key}>
                <a href={`#lab-${p.key}`} className="flex items-center gap-2 rounded-full border border-cream/30 px-4 py-2 text-sm font-extrabold uppercase transition-colors hover:border-gold hover:bg-gold hover:text-ink">
                  <span className="font-mono text-[11px] opacity-70">0{i + 1}</span>
                  {p.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {PILLARS.map((pillar, i) => {
        const flip = i % 2 === 1;
        return (
          <article key={pillar.key} id={`lab-${pillar.key}`} aria-labelledby={`lab-${pillar.key}-title`} className="scroll-mt-16 border-b border-cream/15 last:border-b-0">
            <div className="wrap-site grid items-center gap-8 py-10 sm:py-14 lg:grid-cols-12 lg:gap-12 lg:py-20">
              <Reveal
                from={flip ? "right" : "left"}
                className={cn("min-w-0 lg:col-span-5", flip && "lg:col-start-8 lg:row-start-1")}
              >
                <p className="flex items-center gap-3">
                  <span className="display text-6xl text-gold">0{i + 1}</span>
                  <span className="eyebrow text-cream/70">/ 05 · Lab station</span>
                </p>
                <h3 id={`lab-${pillar.key}-title`} className="display mt-4 text-[clamp(3.2rem,6.2vw,5.6rem)]">
                  {pillar.title}
                </h3>
                <p className="mt-5 text-xl leading-snug font-bold text-butter">{pillar.summary}</p>
                <p className="mt-4 leading-relaxed text-cream/80">{pillar.description}</p>
                <p className="eyebrow mt-7 inline-flex items-center gap-2 rounded-full border border-gold px-3.5 py-2 text-[0.6rem] text-gold">
                  <MousePointerClick aria-hidden="true" className="size-4" />
                  {pillar.hint}
                </p>
              </Reveal>
              <Reveal from="zoom" delay={100} className={cn("min-w-0 lg:col-span-7", flip && "lg:col-start-1 lg:row-start-1")}>
                <Play>
                  <pillar.Widget />
                </Play>
              </Reveal>
            </div>
          </article>
        );
      })}
    </section>
  );
}
