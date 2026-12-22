import { useState } from "react";
import { Plus } from "lucide-react";
import type { PackageId } from "../data/packages";
import { cn } from "../utils/cn";
import { MOCKUPS, type MockupKind } from "./projects/Mockups";
import { Reveal, SectionTag } from "./ui";

const CATEGORIES = ["All", "Social & content", "Advertising", "SEO & analytics", "Leads & email", "Strategy & automation"] as const;
type Category = Exclude<(typeof CATEGORIES)[number], "All">;

interface Project {
  title: string;
  level: PackageId;
  category: Category;
  mockup: MockupKind;
  practice: string[];
}

const PROJECTS: Project[] = [
  { title: "Seven-day social media content calendar", level: "starter", category: "Social & content", mockup: "calendar", practice: ["Content calendars", "Planning"] },
  { title: "Meta advertising campaign simulation", level: "professional", category: "Advertising", mockup: "meta", practice: ["Audience targeting", "Budgets"] },
  { title: "Ten marketing creatives", level: "starter", category: "Social & content", mockup: "creatives", practice: ["Canva", "Brand consistency"] },
  { title: "Lead generation landing page", level: "professional", category: "Leads & email", mockup: "landing", practice: ["Landing pages", "Lead capture"] },
  { title: "Optimised business Instagram profile", level: "starter", category: "Social & content", mockup: "profile", practice: ["Profile optimisation"] },
  { title: "Basic SEO keyword research report", level: "starter", category: "SEO & analytics", mockup: "keywords", practice: ["Keyword research", "Search intent"] },
  { title: "One short promotional video", level: "starter", category: "Social & content", mockup: "video", practice: ["Reels planning", "Video editing"] },
  { title: "Digital marketing performance report", level: "professional", category: "SEO & analytics", mockup: "report", practice: ["GA4", "CTR · CPA · ROAS"] },
  { title: "Google Search campaign setup exercise", level: "professional", category: "Advertising", mockup: "search", practice: ["Keyword planning", "Ad copy"] },
  { title: "SEO audit and keyword research report", level: "professional", category: "SEO & analytics", mockup: "audit", practice: ["On-page SEO", "Technical SEO"] },
  { title: "Email marketing campaign", level: "professional", category: "Leads & email", mockup: "email", practice: ["Welcome sequences", "Follow-ups"] },
  { title: "Complete social media marketing strategy", level: "professional", category: "Strategy & automation", mockup: "strategy", practice: ["Segmentation", "Positioning"] },
  { title: "Complete multi-platform marketing campaign", level: "mastery", category: "Advertising", mockup: "multi", practice: ["Full-funnel", "Cross-platform"] },
  { title: "Marketing automation workflow", level: "mastery", category: "Strategy & automation", mockup: "automation", practice: ["Lead nurturing", "CRM"] },
  { title: "Shopify e-commerce marketing campaign", level: "mastery", category: "Advertising", mockup: "shopify", practice: ["Product launch", "Retention"] },
  { title: "AI-powered content and marketing system", level: "mastery", category: "Strategy & automation", mockup: "ai", practice: ["Prompting", "AI copy"] },
  { title: "Conversion optimisation project", level: "mastery", category: "SEO & analytics", mockup: "cro", practice: ["A/B testing", "CTA"] },
  { title: "Advanced Meta and Google Ads strategy", level: "mastery", category: "Advertising", mockup: "adsStrategy", practice: ["Retargeting", "Scaling"] },
  { title: "Digital marketing agency business plan", level: "mastery", category: "Strategy & automation", mockup: "plan", practice: ["Service pricing", "Proposals"] },
  { title: "Final client-style campaign presentation", level: "mastery", category: "Strategy & automation", mockup: "deck", practice: ["Reporting", "Communication"] },
];

const LEVELS: Record<PackageId, { label: string; tone: string }> = {
  starter: { label: "Starter", tone: "bg-white border-ink" },
  professional: { label: "Professional", tone: "bg-gold border-ink" },
  mastery: { label: "Mastery", tone: "bg-ink text-gold border-ink" },
};

const INITIAL = 9;

export function Projects() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("All");
  const [expanded, setExpanded] = useState(false);
  const matches = PROJECTS.filter((p) => filter === "All" || p.category === filter);
  const visible = filter === "All" && !expanded ? matches.slice(0, INITIAL) : matches;

  return (
    <section id="projects" aria-labelledby="projects-title" className="bg-cream py-20 sm:py-28">
      <div className="wrap-site">
        <SectionTag index="08">Creative project showcase</SectionTag>
        <div className="mt-8 grid items-end gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <h2 id="projects-title" className="display text-[clamp(3.2rem,8.2vw,7.6rem)]">
              Learn by creating. <span className="serif-accent text-[1.06em]">Not just watching.</span>
            </h2>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-4">
            <p className="rounded-2xl border-2 border-ink bg-butter p-4 text-sm font-bold">
              Educational sample projects — illustrative mockups made for this page, not student work or real campaign results.
            </p>
          </Reveal>
        </div>

        <div role="group" aria-label="Filter projects" className="no-scrollbar -mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
              className={cn(
                "shrink-0 cursor-pointer rounded-full border-2 border-ink px-4 py-2 text-sm font-extrabold transition-colors",
                filter === category ? "bg-ink text-gold" : "bg-white hover:bg-butter",
              )}
            >
              {category}
              <span className="ml-2 font-mono text-[11px] opacity-70">
                {category === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.category === category).length}
              </span>
            </button>
          ))}
        </div>

        <div key={filter} className="mt-8 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {visible.map((project, i) => {
            const Mockup = MOCKUPS[project.mockup];
            const level = LEVELS[project.level];
            return (
              <Reveal as="figure" key={project.title} delay={(i % 3) * 110} className={cn("mb-5 break-inside-avoid", filter === "All" && !expanded && i >= 6 && "max-sm:hidden")}>
                <div className="group overflow-hidden rounded-[1.75rem] border-2 border-ink bg-white transition-[translate,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[10px_10px_0_0_#171717]">
                  <div aria-hidden="true" className="overflow-hidden border-b-2 border-ink">
                    <div className="transition-transform duration-700 ease-out group-hover:scale-[1.035]">
                      <Mockup />
                    </div>
                  </div>
                  <figcaption className="p-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className={cn("eyebrow rounded-full border px-2.5 py-1 text-[0.58rem] leading-none", level.tone)}>{level.label}</span>
                      <span className="eyebrow text-[0.58rem] text-char">Sample project</span>
                    </div>
                    <h3 className="mt-2.5 text-lg leading-snug font-extrabold">{project.title}</h3>
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {project.practice.map((item) => (
                        <li key={item} className="rounded-full bg-cream px-2.5 py-1 text-[11px] font-bold transition-colors group-hover:bg-butter">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </figcaption>
                </div>
              </Reveal>
            );
          })}
        </div>

        {filter === "All" && (
          <div className="mt-6 flex justify-center">
            <button type="button" aria-expanded={expanded} onClick={() => setExpanded((e) => !e)} className="btn btn-outline">
              {expanded ? "Show fewer projects" : `Show all ${PROJECTS.length} sample projects`}
              <Plus aria-hidden="true" className={cn("size-4", expanded && "rotate-45")} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
