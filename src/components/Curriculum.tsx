import { useState, type KeyboardEvent } from "react";
import { ArrowLeft, ArrowRight, ChevronDown, FolderCheck } from "lucide-react";
import { inr } from "../data/academy";
import { PACKAGE_PROJECTS, WEEKS, findModule, type Module, type Week } from "../data/curriculum";
import { BATCH_NOTE } from "../data/content";
import { PACKAGES, type PackageId } from "../data/packages";
import { cn } from "../utils/cn";
import { WEEK_ART } from "./curriculum/WeekArt";
import { Play, Reveal, SectionTag } from "./ui";

/* Node positions (percentages of the roadmap canvas) */
const NODES = [
  { x: 12.5, y: 68 },
  { x: 37.5, y: 28 },
  { x: 62.5, y: 68 },
  { x: 87.5, y: 28 },
];
const PATH = "M125 136 C250 136 250 56 375 56 S500 136 625 136 S750 56 875 56";

const TRACK_STYLES: Record<PackageId, { card: string; chip: string; module: string; dot: string }> = {
  starter: { card: "border-2 border-beige bg-white text-ink", chip: "bg-cream", module: "bg-cream", dot: "bg-ink" },
  professional: { card: "border-2 border-ink bg-butter text-ink", chip: "bg-gold", module: "bg-white", dot: "bg-ink" },
  mastery: { card: "border-2 border-ink bg-ink text-cream on-dark", chip: "bg-gold text-ink", module: "bg-cream/[0.07]", dot: "bg-gold" },
};

function ModuleBlock({ module, track }: { module: Module; track: PackageId }) {
  const [open, setOpen] = useState(true);
  const style = TRACK_STYLES[track];
  return (
    <div className={cn("rounded-2xl", style.module)}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex w-full cursor-pointer items-start gap-3 rounded-2xl px-4 py-3 text-left"
      >
        <span className="flex-1">
          <span className="block leading-snug font-extrabold">{module.title}</span>
          <span className="mt-0.5 block font-mono text-[11px] opacity-75">{module.topics.length} topics</span>
        </span>
        <ChevronDown aria-hidden="true" className={cn("mt-1 size-4 shrink-0 transition-transform duration-500", open && "rotate-180")} />
      </button>
      <div inert={!open} className={cn("grid transition-[grid-template-rows] duration-500", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
        <div className="overflow-hidden">
          <ul className="space-y-1.5 px-4 pb-4">
            {module.topics.map((topic) => (
              <li key={topic} className="flex gap-2.5 text-sm">
                <span aria-hidden="true" className={cn("mt-2 size-1.5 shrink-0 rounded-full", style.dot)} />
                {topic}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function WeekPanel({ week, index }: { week: Week; index: number }) {
  const Art = WEEK_ART[index];
  return (
    <div>
      <div className="grid items-center gap-6 rounded-[2rem] bg-cream p-5 sm:p-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p className="flex items-end gap-4">
            <span aria-hidden="true" className="display text-[clamp(6rem,14vw,11rem)] leading-[0.72]">
              {week.number}
            </span>
            <span className="eyebrow mb-1">Week {week.number}</span>
          </p>
          <h3 className="display mt-6 text-[clamp(2.6rem,5.6vw,5rem)]">{week.theme}</h3>
          <ul className="mt-5 flex flex-wrap gap-2">
            {PACKAGES.map((pkg) => (
              <li key={pkg.id} className="rounded-full border border-ink bg-white px-3.5 py-1.5 text-xs font-bold">
                <span className="font-extrabold">{pkg.short}:</span> {week.tracks[pkg.id].focus}
              </li>
            ))}
          </ul>
        </div>
        <Play className="mx-auto w-full max-w-sm lg:col-span-4">
          <div aria-hidden="true">
            <Art />
          </div>
        </Play>
      </div>

      <div className="mt-4 grid items-start gap-4 lg:grid-cols-3">
        {PACKAGES.map((pkg, i) => {
          const track = week.tracks[pkg.id];
          const style = TRACK_STYLES[pkg.id];
          return (
            <article key={pkg.id} className={cn("anim-panel rounded-[1.75rem] p-4 sm:p-5", style.card)} style={{ animationDelay: `${i * 90}ms` }}>
              <p className="flex items-center justify-between gap-3">
                <span className={cn("eyebrow rounded-full px-3 py-1.5 text-[0.62rem]", style.chip)}>{pkg.short}</span>
                <span className="font-mono text-xs font-semibold">{inr(pkg.price)}</span>
              </p>
              <h4 className="display mt-4 text-[1.9rem]">{track.focus}</h4>
              <div className="mt-4 space-y-2">
                {track.modules.map((title) => (
                  <ModuleBlock key={title} module={findModule(pkg.id, title)} track={pkg.id} />
                ))}
                {track.projects && (
                  <div className={cn("rounded-2xl p-4", style.module)}>
                    <p className="flex items-center gap-2 font-extrabold">
                      <FolderCheck aria-hidden="true" className="size-4" />
                      {pkg.short} practical projects
                    </p>
                    <ol className="mt-3 space-y-1.5">
                      {PACKAGE_PROJECTS[pkg.id].map((project, p) => (
                        <li key={project} className="flex gap-2.5 text-sm">
                          <span className="font-mono text-[11px] leading-5 opacity-75">{String(p + 1).padStart(2, "0")}</span>
                          {project}
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export function Curriculum() {
  const [week, setWeek] = useState(0);
  const [showAll, setShowAll] = useState(false);

  const select = (i: number) => {
    setWeek(i);
    setShowAll(false);
  };
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, prefix: string) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (week + step + WEEKS.length) % WEEKS.length;
    select(next);
    document.getElementById(`${prefix}-${next}`)?.focus();
  };
  const tabProps = (i: number, prefix: string) => ({
    id: `${prefix}-${i}`,
    type: "button" as const,
    role: "tab",
    "aria-selected": !showAll && week === i,
    "aria-controls": "week-panel",
    tabIndex: week === i ? 0 : -1,
    onClick: () => select(i),
    onKeyDown: (e: KeyboardEvent<HTMLButtonElement>) => onKeyDown(e, prefix),
  });

  return (
    <section id="curriculum" aria-labelledby="curriculum-title" className="bg-white py-20 sm:py-28">
      <div className="wrap-site">
        <SectionTag index="06">Complete four-week curriculum</SectionTag>
        <Reveal>
          <h2 id="curriculum-title" className="display mt-8 max-w-6xl text-[clamp(3rem,7.8vw,7.2rem)]">
            Your four-week journey into <span className="serif-accent text-[1.06em]">digital marketing.</span>
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <p className="mt-6 text-xl font-extrabold">Four weeks. Three depths of learning.</p>
          <p className="mt-2 max-w-3xl font-semibold text-char">{BATCH_NOTE}</p>
        </Reveal>

        {/* Desktop roadmap */}
        <Reveal className="mt-12 hidden md:block">
          <div role="tablist" aria-label="Choose a week" className="relative h-[17rem]">
            <svg viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-x-0 top-0 h-[200px] w-full">
              <path d={PATH} fill="none" stroke="#e9dfc7" strokeWidth="10" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </svg>
            <svg
              viewBox="0 0 1000 200"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[200px] w-full transition-[clip-path] duration-1000 ease-[cubic-bezier(.6,0,.2,1)]"
              style={{ clipPath: `inset(0 ${showAll ? 0 : 100 - NODES[week].x}% 0 0)` }}
            >
              <path d={PATH} fill="none" stroke="#171717" strokeWidth="5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </svg>
            {WEEKS.map((w, i) => {
              const active = showAll || week === i;
              const passed = showAll || i <= week;
              return (
                <button
                  key={w.number}
                  {...tabProps(i, "week-tab")}
                  className="group absolute flex w-52 -translate-x-1/2 -translate-y-12 cursor-pointer flex-col items-center rounded-3xl text-center"
                  style={{ left: `${NODES[i].x}%`, top: `${(NODES[i].y / 100) * 200}px` }}
                >
                  <span
                    className={cn(
                      "display grid size-24 place-items-center rounded-full border-[3px] text-5xl transition-all duration-500",
                      active ? "scale-110 border-ink bg-gold" : passed ? "border-ink bg-white" : "border-beige bg-white group-hover:border-ink",
                    )}
                  >
                    {w.number}
                  </span>
                  <span className="mt-3 rounded-full bg-white px-2 text-sm leading-tight font-extrabold uppercase">{w.theme}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Phone roadmap */}
        <div role="tablist" aria-label="Choose a week" className="mt-10 grid grid-cols-2 gap-2 md:hidden">
          {WEEKS.map((w, i) => {
            const active = !showAll && week === i;
            return (
              <button
                key={w.number}
                {...tabProps(i, "week-chip")}
                className={cn("flex cursor-pointer items-center gap-3 rounded-2xl border-2 p-3 text-left", active ? "border-ink bg-gold" : "border-beige bg-white")}
              >
                <span className="display text-4xl">{w.number}</span>
                <span className="text-xs leading-tight font-extrabold uppercase">{w.theme}</span>
              </button>
            );
          })}
          <span aria-hidden="true" className="col-span-2 h-2 overflow-hidden rounded-full bg-beige">
            <span className="block h-full rounded-full bg-ink transition-all duration-700" style={{ width: `${showAll ? 100 : (week + 1) * 25}%` }} />
          </span>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-y-2 border-ink py-3">
          <div className="flex items-center gap-2">
            <button type="button" disabled={showAll || week === 0} onClick={() => select(week - 1)} className="grid size-11 cursor-pointer place-items-center rounded-full border-2 border-ink transition-colors hover:bg-gold disabled:cursor-default disabled:opacity-30">
              <ArrowLeft aria-hidden="true" className="size-4" />
              <span className="sr-only">Previous week</span>
            </button>
            <button type="button" disabled={showAll || week === WEEKS.length - 1} onClick={() => select(week + 1)} className="grid size-11 cursor-pointer place-items-center rounded-full border-2 border-ink transition-colors hover:bg-gold disabled:cursor-default disabled:opacity-30">
              <ArrowRight aria-hidden="true" className="size-4" />
              <span className="sr-only">Next week</span>
            </button>
          </div>
          <button type="button" aria-pressed={showAll} onClick={() => setShowAll((s) => !s)} className={cn("cursor-pointer rounded-full border-2 border-ink px-4 py-2 text-xs font-extrabold tracking-wide uppercase", showAll ? "bg-ink text-gold" : "hover:bg-butter")}>
            {showAll ? "Show one week at a time" : "Show all four weeks"}
          </button>
        </div>

        <div id="week-panel" role="tabpanel" aria-live="polite" className="mt-6">
          {showAll ? (
            <div className="space-y-10">
              {WEEKS.map((w, i) => (
                <WeekPanel key={w.number} week={w} index={i} />
              ))}
            </div>
          ) : (
            <div key={week} className="anim-panel">
              <WeekPanel week={WEEKS[week]} index={week} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
