import { BarChart3, BookOpen, Calendar, Clock, FolderKanban, MapPin, Megaphone, Palette, Search, Wrench } from "lucide-react";
import workspace from "../assets/workspace.webp";
import { ACADEMY, BATCH_RANGE, INTAKE, TOTAL_HOURS } from "../data/academy";
import { TRAINING_FEATURES } from "../data/content";
import { useCountUp, useInView } from "../hooks";
import { cn } from "../utils/cn";
import { Asterisk, Play, Reveal, SectionTag, vars } from "./ui";

/* ── small animated illustrations for each learning format ── */
function Instructor() {
  return (
    <div className="relative h-full">
      <span className="absolute top-3 left-4 h-16 w-28 rounded-lg border-2 border-ink bg-white p-2">
        <span className="anim-grow-x block h-1.5 w-full rounded bg-ink" />
        <span className="anim-grow-x mt-1.5 block h-1.5 w-3/4 rounded bg-gold" style={vars({ "--d": "200ms" })} />
        <span className="anim-grow-x mt-1.5 block h-1.5 w-1/2 rounded bg-beige" style={vars({ "--d": "400ms" })} />
      </span>
      <span className="absolute right-6 bottom-3 size-9 rounded-full bg-ink" />
      <span className="absolute right-3 bottom-0 h-4 w-15 rounded-t-full bg-gold" />
      <span className="anim-toast absolute top-4 right-14 rounded-full rounded-br-none bg-gold px-3 py-1.5 text-[10px] font-extrabold">Let's build it</span>
    </div>
  );
}

function Demonstration() {
  return (
    <div className="relative mx-auto h-full w-40">
      <span className="absolute inset-x-0 top-2 h-20 rounded-xl bg-ink p-2">
        <span className="flex h-full items-end gap-1">
          {[35, 55, 45, 75, 65, 95].map((h, i) => (
            <span key={i} className="flex-1 rounded-sm bg-gold" style={{ height: `${h}%`, animation: `wave 2.4s ease-in-out ${i * 0.2}s infinite`, transformOrigin: "bottom" }} />
          ))}
        </span>
      </span>
      <span className="absolute bottom-2 left-1/2 h-3 w-16 -translate-x-1/2 rounded bg-ink" />
      <span className="absolute top-8 left-10 size-5 rounded-full border-2 border-cream" style={{ animation: "cursor-tour 5s ease-in-out infinite" }} />
    </div>
  );
}

function Assignment() {
  return (
    <svg viewBox="0 0 160 100" className="mx-auto h-full">
      <rect x="28" y="6" width="104" height="88" rx="8" fill="#fff" stroke="#171717" strokeWidth="2.5" />
      <circle cx="56" cy="34" r="12" fill="#f4c542" />
      <path d="M40 74 C56 50 70 84 86 62 S112 52 122 40" fill="none" stroke="#171717" strokeWidth="4" strokeLinecap="round" pathLength={1} strokeDasharray="1" style={{ animation: "draw-loop 3.5s ease-in-out infinite" }} />
      <path d="M118 20 l12 -12 8 8 -12 12 -10 2 z" fill="#f4c542" stroke="#171717" strokeWidth="2.5" />
    </svg>
  );
}

function Tools() {
  return (
    <div className="relative mx-auto size-24">
      <span className="absolute inset-3 rounded-full border-2 border-dashed border-ink/40" />
      <span className="anim-spin absolute inset-0" style={vars({ "--t": "10s" })}>
        {[Megaphone, Search, Palette, BarChart3].map((Icon, i) => (
          <span
            key={i}
            className="absolute grid size-8 place-items-center rounded-full bg-ink text-gold"
            style={{ top: ["-4px", "calc(50% - 16px)", "calc(100% - 28px)", "calc(50% - 16px)"][i], left: ["calc(50% - 16px)", "calc(100% - 28px)", "calc(50% - 16px)", "-4px"][i] }}
          >
            <Icon className="size-4" />
          </span>
        ))}
      </span>
      <span className="absolute inset-[34%] grid place-items-center rounded-full bg-gold">
        <Wrench className="size-4" />
      </span>
    </div>
  );
}

function Projects() {
  return (
    <div className="relative mx-auto h-full w-36">
      {["bg-butter", "bg-gold", "bg-ink"].map((tone, i) => (
        <span
          key={tone}
          className={cn("anim-assemble absolute h-16 w-28 rounded-lg border-2 border-ink", tone)}
          style={{ left: 8 + i * 12, top: 30 - i * 10, ...vars({ "--d": `${i * 500}ms`, "--t": "6s", "--ay": "-30px" }) }}
        >
          <span className="absolute -top-2.5 left-2 h-2.5 w-9 rounded-t border-2 border-b-0 border-ink bg-inherit" />
        </span>
      ))}
    </div>
  );
}

function Reporting() {
  return (
    <svg viewBox="0 0 160 100" className="mx-auto h-full">
      <path d="M14 90 H150" stroke="#171717" strokeWidth="2.5" />
      {[30, 46, 38, 62, 54, 78].map((h, i) => (
        <rect key={i} x={22 + i * 21} y={89 - h} width="13" height={h} rx="3" fill={i === 5 ? "#171717" : "#f4c542"} style={{ transformOrigin: "0 89px", animation: `wave 2.8s ease-in-out ${i * 0.15}s infinite` }} />
      ))}
      <path d="M26 56 L48 42 L70 48 L92 24 L114 30 L138 10" fill="none" stroke="#171717" strokeWidth="3" pathLength={1} className="anim-draw" />
    </svg>
  );
}

const FORMATS = [
  { title: "Instructor-led learning", Art: Instructor },
  { title: "Campaign demonstrations", Art: Demonstration },
  { title: "Creative assignments", Art: Assignment },
  { title: "Marketing tools", Art: Tools },
  { title: "Practical projects", Art: Projects },
  { title: "Performance reporting", Art: Reporting },
];

/** 36 classroom hours: 4 weeks × 3 sessions × 3 hours. */
function HourGrid() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const hours = useCountUp(TOTAL_HOURS, inView, 1800);
  return (
    <div ref={ref} className="on-dark flex h-full flex-col rounded-[2rem] bg-ink p-6 text-cream sm:p-8">
      <p className="eyebrow text-gold">Total scheduled classroom training</p>
      <p className="mt-2 flex items-end gap-3">
        <span className="display text-[clamp(6rem,12vw,9.5rem)] leading-[0.8] tabular-nums">
          <span aria-hidden="true">{hours}</span>
          <span className="sr-only">{TOTAL_HOURS}</span>
        </span>
        <span className="display pb-2 text-3xl text-gold">hours</span>
      </p>
      <p className="mt-3 font-mono text-sm">
        {INTAKE.hoursPerDay} hrs × {INTAKE.daysPerWeek} days × {INTAKE.durationWeeks} weeks
      </p>
      <div aria-hidden="true" className="mt-6 grid grid-cols-4 gap-3">
        {[0, 1, 2, 3].map((week) => (
          <div key={week}>
            <p className="eyebrow mb-2 text-[0.55rem] text-cream/70">Week {week + 1}</p>
            <div className="grid grid-cols-3 gap-1">
              {Array.from({ length: 9 }, (_, h) => (
                <span
                  key={h}
                  className={cn("aspect-square rounded-[4px] transition-all duration-500", inView ? "scale-100 bg-gold" : "scale-50 bg-cream/15")}
                  style={{ transitionDelay: `${(week * 9 + h) * 40}ms` }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-2 text-[11px] text-cream/70">Each square is one classroom hour; each row of three is one session.</p>
      <p className="mt-auto border-t border-cream/20 pt-5 text-sm text-cream/85">
        Exact weekdays and class timings will be communicated by the admissions team.
      </p>
    </div>
  );
}

export function Training() {
  const details = [
    { icon: BookOpen, term: "Programme", value: ACADEMY.programme },
    { icon: Calendar, term: "Batch dates", value: BATCH_RANGE },
    { icon: Calendar, term: "Duration", value: `${INTAKE.durationWeeks} weeks / ${INTAKE.durationDays} days` },
    { icon: MapPin, term: "Training mode", value: INTAKE.mode },
    { icon: Clock, term: "Class duration", value: `${INTAKE.hoursPerDay} hours per day` },
    { icon: FolderKanban, term: "Weekly schedule", value: `${INTAKE.daysPerWeek} days per week` },
    { icon: MapPin, term: "Location", value: `On-site training in Punganur, Andhra Pradesh` },
  ];
  return (
    <section id="training" aria-labelledby="training-title" className="bg-white py-20 sm:py-28">
      <div className="wrap-site">
        <SectionTag index="11">Training experience</SectionTag>
        <Reveal>
          <h2 id="training-title" className="display mt-8 text-[clamp(3.4rem,9.6vw,9rem)]">
            Real classroom. <span className="serif-accent text-[1.06em]">Practical learning.</span>
          </h2>
          <p className="mt-6 text-xl font-extrabold">On-site, instructor-led and practical.</p>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          <Reveal from="left" className="lg:col-span-7">
            <figure className="photo-frame relative h-full min-h-72 overflow-hidden rounded-[2rem]">
              <img
                src={workspace}
                alt="Workspace with desks and chairs at the Alpha Auron premises in Punganur"
                width={640}
                height={480}
                loading="lazy"
                className="photo-mono absolute inset-0 size-full object-cover"
              />
              <figcaption className="absolute right-3 bottom-3 left-3 flex flex-wrap gap-2">
                <span className="rounded-full bg-cream px-3.5 py-2 text-xs font-extrabold">Inside the Alpha Auron premises, Punganur</span>
                <span className="rounded-full bg-gold px-3.5 py-2 text-xs font-extrabold">4 weeks / 28 days</span>
                <span className="rounded-full bg-ink px-3.5 py-2 text-xs font-extrabold text-cream">{BATCH_RANGE}</span>
              </figcaption>
              <span aria-hidden="true" className="absolute top-4 right-4 grid size-20 rotate-6 place-items-center rounded-full bg-gold text-center">
                <span className="display text-lg leading-none">
                  On-
                  <br />
                  site
                </span>
              </span>
            </figure>
          </Reveal>
          <Reveal delay={100} from="right" className="lg:col-span-5">
            <HourGrid />
          </Reveal>
        </div>

        <dl className="mt-10 grid border-t-2 border-ink sm:grid-cols-2 lg:grid-cols-4">
          {details.map(({ icon: Icon, term, value }) => (
            <div key={term} className="flex gap-3 border-b border-ink/20 py-4 pr-4">
              <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
              <div>
                <dt className="eyebrow text-char">{term}</dt>
                <dd className="mt-1 leading-snug font-extrabold">{value}</dd>
              </div>
            </div>
          ))}
        </dl>

        <Play className="mt-14">
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-[2rem] border-2 border-ink bg-ink lg:grid-cols-3">
            {FORMATS.map(({ title, Art }, i) => (
              <li key={title} className={cn("flex flex-col p-4 sm:p-6", [0, 3, 4].includes(i) ? "bg-cream" : "bg-white")}>
                <div aria-hidden="true" className="h-26">
                  <Art />
                </div>
                <p className="mt-4 text-center text-sm font-extrabold uppercase sm:text-base">{title}</p>
              </li>
            ))}
          </ul>
        </Play>
        <ul aria-label="What the training includes" className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2">
          {TRAINING_FEATURES.map((feature) => (
            <li key={feature} className="flex items-center gap-2 text-sm font-bold">
              <Asterisk className="size-3" />
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
