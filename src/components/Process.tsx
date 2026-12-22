import { cn } from "../utils/cn";
import { AdvertiseVisual, AnalyseVisual, CreateVisual, GrowVisual, PromoteVisual } from "./process/Visuals";
import { Play, Reveal, SectionTag, vars } from "./ui";

const STAGES = [
  {
    title: "Create",
    text: "Develop content, graphics, videos and marketing creatives.",
    tags: ["Content", "Graphics", "Video", "Creatives"],
    tone: "bg-cream",
    Visual: CreateVisual,
  },
  {
    title: "Promote",
    text: "Build brand awareness and distribute content across platforms.",
    tags: ["Brand awareness", "Distribution", "Community"],
    tone: "bg-white",
    Visual: PromoteVisual,
  },
  {
    title: "Advertise",
    text: "Reach relevant audiences through paid advertising.",
    tags: ["Meta Ads", "Google Ads", "Targeting"],
    tone: "bg-butter",
    Visual: AdvertiseVisual,
  },
  {
    title: "Analyse",
    text: "Understand performance through analytics and reporting.",
    tags: ["Analytics", "Reporting", "CTR · CPC · ROAS"],
    tone: "bg-cream",
    Visual: AnalyseVisual,
  },
  {
    title: "Grow",
    text: "Improve campaigns, generate leads and develop business growth strategies.",
    tags: ["Optimisation", "Lead generation", "Strategy"],
    tone: "bg-gold",
    Visual: GrowVisual,
  },
];

export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="bg-white">
      <div className="wrap-site pt-20 pb-12 sm:pt-28 sm:pb-16">
        <SectionTag index="02">The marketing process</SectionTag>
        <Reveal>
          <h2 id="process-title" className="display mt-8 text-[clamp(3.4rem,10.5vw,10rem)]">
            From attention
            <br />
            to <span className="serif-accent text-[1.06em]">conversion.</span>
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <ol className="mt-10 flex flex-wrap items-center gap-x-2 gap-y-2 border-t-2 border-ink pt-5">
            {STAGES.map((stage, i) => (
              <li key={stage.title} className="flex items-center gap-2">
                <a href={`#stage-${i + 1}`} className="group flex items-center gap-2 rounded-full border border-beige py-1.5 pr-4 pl-1.5 transition-colors hover:border-ink hover:bg-butter">
                  <span className="grid size-7 place-items-center rounded-full bg-ink font-mono text-[11px] text-gold">0{i + 1}</span>
                  <span className="text-sm font-extrabold uppercase">{stage.title}</span>
                </a>
                {i < STAGES.length - 1 && <span aria-hidden="true" className="hidden h-px w-6 bg-ink lg:block" />}
              </li>
            ))}
          </ol>
        </Reveal>
      </div>

      <ol>
        {STAGES.map((stage, i) => (
          <li key={stage.title} id={`stage-${i + 1}`} className="stack-card" style={vars({ "--i": i })}>
            <article className={cn("rounded-t-[2rem] border-t-2 border-ink sm:rounded-t-[2.75rem]", stage.tone)}>
              <div className="wrap-site grid items-center gap-9 py-12 lg:min-h-[35rem] lg:grid-cols-12 lg:gap-12 lg:py-10">
                <div className="lg:col-span-5">
                  <div className="flex items-end gap-4">
                    <span aria-hidden="true" className="display text-[clamp(6.5rem,13vw,11rem)] leading-[0.74]">
                      0{i + 1}
                    </span>
                    <span aria-hidden="true" className="mb-1 flex gap-1">
                      {STAGES.map((s, j) => (
                        <span key={s.title} className={cn("h-1.5 w-5 rounded-full", j <= i ? "bg-ink" : "bg-ink/15")} />
                      ))}
                    </span>
                  </div>
                  <h3 className="display mt-6 text-6xl sm:text-7xl">
                    <span className="sr-only">Stage {i + 1}: </span>
                    {stage.title}
                  </h3>
                  <p className="mt-4 max-w-md text-lg leading-relaxed font-semibold sm:text-xl">{stage.text}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {stage.tags.map((tag) => (
                      <li key={tag} className="rounded-full border-[1.5px] border-ink px-3.5 py-1.5 text-xs font-extrabold tracking-wide uppercase">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="min-w-0 lg:col-span-7">
                  <Play>
                    <stage.Visual />
                  </Play>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
