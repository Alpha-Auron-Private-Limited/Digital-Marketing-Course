import { useState } from "react";
import { ArrowRight, Check, Plus } from "lucide-react";
import { useAdmission } from "../context/admission";
import { INTAKE, inr } from "../data/academy";
import { MODULES, PACKAGE_PROJECTS, type Module } from "../data/curriculum";
import { OFFER_SAVINGS, PACKAGES, type Package, type PackageId } from "../data/packages";
import { useOfferOpen } from "../hooks";
import { cn } from "../utils/cn";
import { Comparison } from "./Comparison";
import { Play, Reveal, SectionTag, vars } from "./ui";

const PHASES = ["Foundations", "Campaign Management", "Performance & Agency"];

const THEMES: Record<
  PackageId,
  { shell: string; identity: string; body: string; dark: boolean; fill: string; track: string; width: string }
> = {
  starter: {
    shell: "border-2 border-ink bg-white",
    identity: "bg-white text-ink",
    body: "bg-cream text-ink",
    dark: false,
    fill: "bg-ink",
    track: "bg-ink/15",
    width: "lg:w-[86%]",
  },
  professional: {
    shell: "border-2 border-ink bg-gold",
    identity: "bg-gold text-ink",
    body: "bg-ink text-cream on-dark",
    dark: true,
    fill: "bg-gold",
    track: "bg-cream/20",
    width: "lg:w-[93%] lg:ml-auto",
  },
  mastery: {
    shell: "border-2 border-ink bg-ink",
    identity: "bg-ink text-cream on-dark",
    body: "bg-ink text-cream on-dark lg:border-l lg:border-cream/20",
    dark: true,
    fill: "bg-gold",
    track: "bg-cream/20",
    width: "lg:w-full",
  },
};

function Progression({ level, fill, track }: { level: number; fill: string; track: string }) {
  return (
    <Play className="mt-8">
      <ol className="grid grid-cols-3 gap-1.5" aria-label={`Learning progression reached: ${PHASES.slice(0, level + 1).join(", ")}`}>
        {PHASES.map((phase, i) => (
          <li key={phase}>
            <span className={cn("block h-2 overflow-hidden rounded-full", track)}>
              {i <= level && <span className={cn("anim-grow-x block h-full rounded-full", fill)} style={vars({ "--d": `${200 + i * 450}ms` })} />}
            </span>
            <span className={cn("eyebrow mt-2 block text-[0.55rem] leading-relaxed tracking-[0.12em] sm:text-[0.62rem]", i > level && "opacity-50")}>
              {phase}
              {i < PHASES.length - 1 && <span aria-hidden="true"> →</span>}
            </span>
          </li>
        ))}
      </ol>
    </Play>
  );
}

function ModuleList({ modules, dark }: { modules: Module[]; dark: boolean }) {
  return (
    <div className="gap-4 md:columns-2">
      {modules.map((module, i) => (
        <div key={module.title} className={cn("mb-4 break-inside-avoid rounded-2xl p-4", dark ? "bg-cream/[0.06] ring-1 ring-cream/15" : "bg-white ring-1 ring-beige")}>
          <p className="flex gap-3 font-extrabold">
            <span className={cn("display text-xl", dark && "text-gold")}>{String(i + 1).padStart(2, "0")}</span>
            {module.title}
          </p>
          <ul className="mt-3 space-y-1.5">
            {module.topics.map((topic) => (
              <li key={topic} className={cn("flex gap-2 text-sm", dark ? "text-cream/85" : "text-char")}>
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-gold ring-1 ring-ink" />
                {topic}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function Details({ pkg }: { pkg: Package }) {
  const dark = pkg.id !== "starter";
  const inherited: PackageId[] = pkg.id === "professional" ? ["starter"] : pkg.id === "mastery" ? ["starter", "professional"] : [];
  const heading = cn("eyebrow", dark ? "text-gold" : "text-ink");
  return (
    <div className={cn("border-t-2 p-6 sm:p-9", dark ? "on-dark border-cream/15 bg-ink text-cream" : "border-ink bg-cream text-ink")}>
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          {pkg.summary && <p className="leading-relaxed font-semibold">{pkg.summary}</p>}
          {pkg.buildsOn && (
            <p className="flex gap-3 rounded-2xl bg-gold p-4 text-sm font-extrabold text-ink">
              <Plus aria-hidden="true" className="size-5 shrink-0" />
              {pkg.buildsOn}
            </p>
          )}
          <dl className={cn("mt-6 flex items-center justify-between rounded-2xl border px-4 py-3", dark ? "border-cream/20" : "border-ink")}>
            <dt className="eyebrow">Assessment level</dt>
            <dd className="display text-2xl">{pkg.assessmentLevel}</dd>
          </dl>
          {pkg.includes && (
            <>
              <h4 className={cn(heading, "mt-8")}>Includes</h4>
              <ul className="mt-3 space-y-2">
                {pkg.includes.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm font-semibold">
                    <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0" strokeWidth={3} />
                    <span>
                      {item}
                      {item.startsWith("Course completion certificate") && (
                        <>
                          {" "}
                          <a href="#paid-certificates" className="underline decoration-gold decoration-2 underline-offset-2">
                            (assessment-based – see certificate fees)
                          </a>
                        </>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </>
          )}
          {pkg.learningAreas && (
            <>
              <h4 className={cn(heading, "mt-8")}>All {pkg.learningAreas.length} additional learning areas</h4>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {pkg.learningAreas.map((area) => (
                  <li key={area} className={cn("rounded-full border px-3 py-1.5 text-xs font-semibold", dark ? "border-cream/25" : "border-ink")}>
                    {area}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
        <div className="lg:col-span-8">
          <h4 className={heading}>{pkg.id === "starter" ? "Core modules" : `${pkg.short} core modules`}</h4>
          <div className="mt-4">
            <ModuleList modules={MODULES[pkg.id]} dark={dark} />
          </div>
          {inherited.map((level) => (
            <details key={level} className="group/more mt-2 rounded-2xl ring-1 ring-cream/20">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-extrabold [&::-webkit-details-marker]:hidden">
                Also included: {level === "starter" ? "Starter" : "Professional"} curriculum ({MODULES[level].length} modules)
                <Plus aria-hidden="true" className="size-4 shrink-0 text-gold transition-transform group-open/more:rotate-45" />
              </summary>
              <div className="px-4 pb-1">
                <ModuleList modules={MODULES[level]} dark={dark} />
              </div>
            </details>
          ))}
          <h4 className={cn(heading, "mt-8")}>{pkg.short} practical projects</h4>
          <ol className="mt-3 grid gap-2 sm:grid-cols-2">
            {PACKAGE_PROJECTS[pkg.id].map((project, i) => (
              <li key={project} className={cn("flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold", dark ? "bg-cream text-ink" : "bg-butter")}>
                <span className="font-mono text-xs">P{String(i + 1).padStart(2, "0")}</span>
                {project}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

function PackagePanel({ pkg, index }: { pkg: Package; index: number }) {
  const { goToForm } = useAdmission();
  const offerOpen = useOfferOpen();
  const [open, setOpen] = useState(false);
  const theme = THEMES[pkg.id];
  return (
    <Reveal as="article" className={cn("w-full", theme.width)}>
      <div className={cn("group overflow-hidden rounded-[2rem] transition-[translate,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-[0_40px_70px_-40px_rgba(23,23,23,0.6)]", theme.shell)}>
        <div className="grid lg:grid-cols-12">
          <div className={cn("relative overflow-hidden p-6 sm:p-9 lg:col-span-5", theme.identity)}>
            <span
              aria-hidden="true"
              className={cn(
                "display pointer-events-none absolute -right-3 -bottom-12 text-[11rem] leading-none transition-transform duration-700 group-hover:-translate-y-4",
                pkg.id === "mastery" ? "text-gold/15" : "text-ink/[0.07]",
              )}
            >
              {pkg.number}
            </span>
            <p className="eyebrow relative">
              Package {pkg.number} · {pkg.stage}
            </p>
            <h3 className={cn("display relative mt-5 text-[clamp(2.5rem,12vw,4.6rem)] lg:text-[clamp(2.9rem,5vw,4.6rem)]", pkg.id === "mastery" && "text-gold")}>
              <span className="sr-only">Digital Marketing </span>
              {pkg.short}
            </h3>
            <p aria-hidden="true" className="relative mt-2 font-extrabold">
              {pkg.name}
            </p>
            <p className="relative mt-8 flex flex-wrap items-baseline gap-2">
              <span className={cn("display text-[4.6rem] sm:text-8xl", pkg.id === "mastery" && "text-cream")}>{inr(pkg.price)}</span>
              <span className="text-sm font-bold">investment</span>
            </p>
          </div>
          <div className={cn("p-6 sm:p-9 lg:col-span-7", theme.body)}>
            <p className={cn("text-2xl leading-snug font-extrabold sm:text-[1.9rem]", theme.dark && "text-gold")}>{pkg.focus}</p>
            <p className={cn("mt-4 max-w-2xl leading-relaxed", theme.dark ? "text-cream/85" : "text-char")}>{pkg.description}</p>
            <Progression level={index} fill={theme.fill} track={theme.track} />
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <button type="button" onClick={() => goToForm({ choice: pkg.id })} className={cn("btn", theme.dark ? "btn-gold" : "btn-ink")}>
                Enrol in {pkg.short}
                <ArrowRight aria-hidden="true" className="btn-arrow size-4" />
              </button>
              <button
                type="button"
                aria-expanded={open}
                aria-controls={`curriculum-${pkg.id}`}
                onClick={() => setOpen((o) => !o)}
                className={cn("btn", theme.dark ? "btn-ghost" : "btn-outline")}
              >
                {open ? "Close curriculum" : "View full curriculum"}
                <Plus aria-hidden="true" className={cn("size-4", open && "rotate-45")} />
              </button>
            </div>
            {offerOpen && (
              <button
                type="button"
                onClick={() => goToForm({ choice: "offer" })}
                className={cn(
                  "mt-4 cursor-pointer text-left text-sm font-bold underline decoration-gold decoration-[3px] underline-offset-4",
                  theme.dark ? "text-cream" : "text-ink",
                )}
              >
                January Special: all three packages for {inr(INTAKE.offerPrice)}
              </button>
            )}
          </div>
        </div>
        <div
          id={`curriculum-${pkg.id}`}
          role="region"
          aria-label={`${pkg.name} curriculum`}
          inert={!open}
          className={cn("grid transition-[grid-template-rows] duration-700 ease-[cubic-bezier(.2,.75,.15,1)]", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
        >
          <div className="overflow-hidden">
            <Details pkg={pkg} />
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export function Packages() {
  const offerOpen = useOfferOpen();
  const { goToForm } = useAdmission();
  return (
    <section id="packages" aria-labelledby="packages-title" className="bg-cream py-20 sm:py-28">
      <div className="wrap-site">
        <SectionTag index="04">Course packages &amp; pricing</SectionTag>
        <div className="mt-8 grid items-end gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-9">
            <h2 id="packages-title" className="display text-[clamp(3.2rem,8.4vw,7.8rem)]">
              Choose your level. <span className="serif-accent text-[1.06em]">Build your expertise.</span>
            </h2>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-3">
            <p className="border-l-4 border-gold pl-4 font-semibold text-char">
              Three progressive packages. Each higher package includes the learning coverage of the previous one.
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-12">
          <p className="mb-4 text-lg font-extrabold sm:text-xl">
            A structured progression from beginner foundations to professional campaign management and agency-level capabilities.
          </p>
          <ol className="flex flex-col gap-2 rounded-3xl bg-ink p-3 text-cream sm:flex-row sm:items-center sm:rounded-full">
            {PHASES.map((phase, i) => (
              <li key={phase} className="flex flex-1 items-center gap-3">
                <a href={`#package-${PACKAGES[i].id}`} className="on-dark flex flex-1 items-center gap-3 rounded-full px-3 py-2 transition-colors hover:bg-cream/10">
                  <span className="grid size-8 place-items-center rounded-full bg-gold font-mono text-xs text-ink">{i + 1}</span>
                  <span className="eyebrow leading-relaxed">{phase}</span>
                </a>
                {i < PHASES.length - 1 && <ArrowRight aria-hidden="true" className="mr-2 hidden size-4 text-gold sm:block" />}
              </li>
            ))}
          </ol>
        </Reveal>

        <div className="mt-8 space-y-6">
          {PACKAGES.map((pkg, i) => (
            <div key={pkg.id} id={`package-${pkg.id}`}>
              <PackagePanel pkg={pkg} index={i} />
            </div>
          ))}
        </div>

        {offerOpen && (
          <Reveal className="mt-8">
            <div className="flex flex-col items-start justify-between gap-4 rounded-3xl border-2 border-dashed border-ink bg-butter p-5 sm:flex-row sm:items-center">
              <p className="font-bold">
                <span className="eyebrow mr-2">{INTAKE.label} Special:</span>
                all three packages for <strong className="display text-3xl">{inr(INTAKE.offerPrice)}</strong> — you save {inr(OFFER_SAVINGS)}.
              </p>
              <button type="button" onClick={() => goToForm({ choice: "offer" })} className="btn btn-ink shrink-0">
                Claim offer <ArrowRight aria-hidden="true" className="btn-arrow size-4" />
              </button>
            </div>
          </Reveal>
        )}
        <p className="mt-5 max-w-3xl text-sm leading-relaxed text-char">
          Fees shown are training fees. Optional assessment certificates, advertising spend, websites, domains, premium software and
          third-party subscriptions are separate unless explicitly included.
        </p>

        <Comparison />
      </div>
    </section>
  );
}
