import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Check, Heart, Pause, Play, Search, Send, SkipForward, UserPlus } from "lucide-react";
import bakery from "../../assets/creatives/bakery.webp";
import coffee from "../../assets/creatives/coffee.webp";
import desk from "../../assets/creatives/desk.webp";
import skincare from "../../assets/creatives/skincare.webp";
import sneaker from "../../assets/creatives/sneaker.webp";
import { useInView, useReducedMotion } from "../../hooks";
import { cn } from "../../utils/cn";
import { vars } from "../ui";

const panel = "rounded-[28px] bg-cream p-4 text-ink sm:p-6 [&_:focus-visible]:outline-ink";

function Heading({ title, note }: { title: string; note: string }) {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b-2 border-ink pb-3">
      <p className="display text-2xl">{title}</p>
      <p className="eyebrow text-[9px] text-char">{note}</p>
    </div>
  );
}

function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div role="group" aria-label={label}>
      <p className="eyebrow mb-1.5 text-[9px] text-char">{label}</p>
      <div className="flex flex-wrap gap-1 rounded-2xl bg-white p-1 ring-1 ring-beige">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={value === option}
            onClick={() => onChange(option)}
            className={cn(
              "min-h-9 flex-1 cursor-pointer rounded-xl px-2.5 text-xs font-extrabold transition-colors",
              value === option ? "bg-ink text-gold" : "hover:bg-butter",
            )}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

function Stat({ label, value, highlight }: { label: string; value: ReactNode; highlight?: boolean }) {
  return (
    <div className={cn("rounded-2xl px-3 py-2.5", highlight ? "bg-gold" : "bg-white ring-1 ring-beige")}>
      <p className="eyebrow text-[8.5px] text-char">{label}</p>
      <p className="display mt-0.5 text-[1.65rem] tabular-nums">{value}</p>
    </div>
  );
}

/* ───────────── Meta Ads: campaign builder ───────────── */
const OBJECTIVES = {
  Awareness: { headline: "Meet our new blend", cta: "Learn more", reach: 1.45, ctr: "1.1%", cost: "₹38", unit: "per 1K reached" },
  Traffic: { headline: "See this week's menu", cta: "View menu", reach: 1, ctr: "2.4%", cost: "₹6.20", unit: "per click" },
  Leads: { headline: "Book a free tasting", cta: "Sign up", reach: 0.7, ctr: "3.2%", cost: "₹72", unit: "per lead" },
};
const INTERESTS = ["Coffee lovers", "Students", "Office goers", "Foodies"];

export function MetaLab() {
  const [objective, setObjective] = useState<keyof typeof OBJECTIVES>("Traffic");
  const [placement, setPlacement] = useState<"Feed" | "Stories">("Feed");
  const [interests, setInterests] = useState<string[]>(["Coffee lovers"]);
  const data = OBJECTIVES[objective];
  const reach = Math.round((3100 + interests.length * 2850) * data.reach * (placement === "Stories" ? 1.15 : 1));
  const toggle = (name: string) =>
    setInterests((list) => (list.includes(name) ? list.filter((i) => i !== name) : [...list, name]));

  return (
    <div className={panel}>
      <Heading title="Campaign builder" note="Sample estimates · learning demo" />
      <div className="grid gap-4 md:grid-cols-[1fr_210px]">
        <div className="space-y-4">
          <Segmented label="Objective" options={["Awareness", "Traffic", "Leads"] as const} value={objective} onChange={setObjective} />
          <Segmented label="Placement" options={["Feed", "Stories"] as const} value={placement} onChange={setPlacement} />
          <div role="group" aria-label="Audience interests">
            <p className="eyebrow mb-1.5 text-[9px] text-char">Audience interests</p>
            <div className="flex flex-wrap gap-1.5">
              {INTERESTS.map((name) => {
                const on = interests.includes(name);
                return (
                  <button
                    key={name}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggle(name)}
                    className={cn(
                      "flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border-[1.5px] px-3 text-xs font-bold transition-colors",
                      on ? "border-ink bg-gold" : "border-beige bg-white hover:border-ink",
                    )}
                  >
                    {on && <Check className="size-3.5" strokeWidth={3} />}
                    {name}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2" aria-live="polite">
            <Stat label="Est. reach" value={reach.toLocaleString("en-IN")} highlight />
            <Stat label="CTR" value={data.ctr} />
            <Stat label={data.unit} value={data.cost} />
          </div>
        </div>
        <div className="mx-auto w-full max-w-[230px]" aria-label="Ad preview">
          <div className="rounded-[22px] border-[6px] border-ink bg-white p-2">
            <p className="flex items-center gap-2 pb-2 text-[11px] font-extrabold">
              <span className="grid size-6 place-items-center rounded-full bg-gold">Y</span>
              yourbrand <span className="ml-auto font-bold text-char">Sponsored</span>
            </p>
            <div className={cn("overflow-hidden rounded-xl transition-all duration-500", placement === "Feed" ? "aspect-[4/5]" : "aspect-[9/14]")}>
              <img key={objective} src={objective === "Leads" ? bakery : coffee} alt="" className="anim-panel size-full object-cover" />
            </div>
            <p key={data.headline} className="anim-panel mt-2 text-sm leading-snug font-extrabold">
              {data.headline}
            </p>
            <span className="mt-2 block rounded-lg bg-ink py-2 text-center text-[11px] font-extrabold text-gold">{data.cta}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ───────────── Google Ads: search, display and YouTube ───────────── */
const KEYWORDS = [
  { kw: "coffee shop near me", headline: "Your Brand Café — Open Till 10 PM", url: "yourbrand.example/coffee", desc: "Freshly brewed coffee and snacks. Find us in town today." },
  { kw: "birthday cake delivery", headline: "Custom Birthday Cakes — Order Today", url: "yourbrand.example/cakes", desc: "Choose your design online. Local delivery available." },
  { kw: "running shoes for beginners", headline: "Beginner Running Shoes — Compare Styles", url: "yourbrand.example/run", desc: "Lightweight, comfortable pairs with an easy size guide." },
];

export function GoogleLab() {
  const [tab, setTab] = useState<"Search" | "Display" | "YouTube">("Search");
  const [active, setActive] = useState(0);
  const [length, setLength] = useState(0);
  const [tracking, setTracking] = useState(true);
  const [ref, inView] = useInView<HTMLDivElement>();
  const reduced = useReducedMotion();
  const keyword = KEYWORDS[active];
  const typed = reduced ? keyword.kw : keyword.kw.slice(0, length);
  const done = typed.length === keyword.kw.length;

  useEffect(() => {
    if (!inView || done || reduced) return;
    const timer = window.setTimeout(() => setLength((l) => l + 1), 55);
    return () => window.clearTimeout(timer);
  }, [inView, length, done, reduced]);

  const choose = (i: number) => {
    setActive(i);
    setLength(0);
    setTab("Search");
  };

  return (
    <div ref={ref} className={panel}>
      <Heading title="Ad simulator" note="Illustrative interface" />
      <Segmented label="Campaign type" options={["Search", "Display", "YouTube"] as const} value={tab} onChange={setTab} />
      <div className="mt-4 min-h-[260px]">
        {tab === "Search" && (
          <div className="anim-panel">
            <div className="flex items-center gap-3 rounded-full border-2 border-ink bg-white px-4 py-2.5">
              <Search aria-hidden="true" className="size-4" />
              <span className="text-sm font-bold">
                <span className="sr-only">{keyword.kw}</span>
                <span aria-hidden="true">{typed}</span>
                <span aria-hidden="true" className="anim-blink ml-px inline-block h-4 w-0.5 bg-ink align-middle" />
              </span>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label="Try another keyword">
              {KEYWORDS.map((k, i) => (
                <button
                  key={k.kw}
                  type="button"
                  aria-pressed={i === active}
                  onClick={() => choose(i)}
                  className={cn("cursor-pointer rounded-full border px-3 py-1.5 text-[11px] font-bold", i === active ? "border-ink bg-ink text-gold" : "border-beige bg-white hover:border-ink")}
                >
                  {k.kw}
                </button>
              ))}
            </div>
            <div className="mt-3 space-y-2">
              {done && (
                <div key={active} className="anim-panel rounded-2xl border-2 border-gold bg-white p-3.5">
                  <p className="flex items-center gap-2 text-[11px] font-bold text-char">
                    <span className="rounded bg-ink px-1.5 py-0.5 text-cream">Sponsored</span>
                    {keyword.url}
                  </p>
                  <p className="mt-1.5 text-base font-extrabold underline decoration-gold decoration-[3px] underline-offset-4">{keyword.headline}</p>
                  <p className="mt-1 text-xs text-char">{keyword.desc}</p>
                </div>
              )}
              {[0, 1].map((i) => (
                <div key={i} aria-hidden="true" className="rounded-2xl bg-white/70 p-3">
                  <span className="block h-2 w-1/3 rounded bg-beige" />
                  <span className="mt-2 block h-2.5 w-3/4 rounded bg-beige" />
                  <span className="mt-1.5 block h-2 w-11/12 rounded bg-beige" />
                </div>
              ))}
            </div>
          </div>
        )}
        {tab === "Display" && (
          <div className="anim-panel grid gap-3 rounded-2xl bg-white p-4 ring-1 ring-beige sm:grid-cols-[1fr_150px]">
            <div aria-hidden="true" className="space-y-2">
              <span className="block h-4 w-5/6 rounded bg-ink/80" />
              <span className="block h-4 w-1/2 rounded bg-ink/80" />
              {[100, 92, 96, 70, 88, 94, 60].map((w, i) => (
                <span key={i} className="block h-2 rounded bg-beige" style={{ width: `${w}%` }} />
              ))}
            </div>
            <div className="overflow-hidden rounded-xl bg-gold">
              <img src={sneaker} alt="Sample display banner creative" className="h-28 w-full object-cover sm:h-32" />
              <div className="p-2.5">
                <p className="text-[10px] font-bold text-char">Ad · yourbrand</p>
                <p className="display text-lg">Run your way</p>
                <span className="mt-1 inline-block rounded-full bg-ink px-3 py-1 text-[10px] font-extrabold text-gold">Shop</span>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl bg-butter p-2.5 sm:col-span-2">
              <img src={bakery} alt="" className="size-12 rounded-lg object-cover" />
              <p className="flex-1 text-xs font-extrabold">Warm, fresh, just baked — visit today</p>
              <span className="rounded-full bg-ink px-3 py-1 text-[10px] font-extrabold text-gold">Visit</span>
            </div>
          </div>
        )}
        {tab === "YouTube" && (
          <div className="anim-panel">
            <div className="relative aspect-video overflow-hidden rounded-2xl bg-ink">
              <img src={desk} alt="Sample video ad frame" className="size-full object-cover opacity-80" />
              <span className="absolute inset-0 grid place-items-center">
                <span className="grid size-14 place-items-center rounded-full bg-cream">
                  <Play aria-hidden="true" className="size-6 fill-ink" />
                </span>
              </span>
              <span className="absolute bottom-6 left-3 rounded bg-ink px-2 py-1 text-[11px] font-bold text-cream">Ad · 0:05</span>
              <span className="absolute right-3 bottom-6 flex items-center gap-1 rounded bg-ink px-2.5 py-1 text-[11px] font-bold text-cream">
                Skip ad <SkipForward aria-hidden="true" className="size-3" />
              </span>
              <span className="absolute inset-x-3 bottom-2.5 h-1 rounded bg-cream/40">
                <span className="anim-grow-x block h-full w-1/3 rounded bg-gold" style={vars({ "--d": "200ms" })} />
              </span>
            </div>
            <p className="mt-2 text-xs font-bold text-char">In-stream video ads: hook viewers in the first five seconds.</p>
          </div>
        )}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-beige pt-3 text-xs font-bold">
        <span className="rounded-full bg-white px-3 py-1.5 ring-1 ring-beige">Keyword match: Phrase</span>
        <button
          type="button"
          aria-pressed={tracking}
          onClick={() => setTracking((t) => !t)}
          className={cn("cursor-pointer rounded-full border-[1.5px] border-ink px-3 py-1.5", tracking ? "bg-gold" : "bg-white")}
        >
          Conversion tracking: {tracking ? "On" : "Off"}
        </button>
        {tracking && <span className="text-char">Measuring calls &amp; form submissions</span>}
      </div>
    </div>
  );
}

/* ───────────── SEO: ranking optimiser ───────────── */
const OPTIMISATIONS = ["Keyword research", "On-page SEO", "Technical SEO", "Local SEO"];
const OTHERS = ["big-marketplace.example", "city-directory.example", "old-blog.example", "another-shop.example"];
const CLUSTER = [
  ["bakery near me", "text-base bg-ink text-gold"],
  ["birthday cakes", "text-sm bg-gold"],
  ["eggless cake", "text-xs bg-white"],
  ["cake shop punganur", "text-sm bg-butter"],
  ["custom cakes", "text-xs bg-white"],
  ["fresh bread", "text-xs bg-butter"],
];

export function SeoLab() {
  const [done, setDone] = useState<string[]>([]);
  const position = 5 - done.length;
  const ranking = [...OTHERS];
  ranking.splice(position - 1, 0, "yourbrand.example");
  const toggle = (item: string) => setDone((d) => (d.includes(item) ? d.filter((x) => x !== item) : [...d, item]));
  const health = [
    ["Page speed", 42 + (done.includes("Technical SEO") ? 46 : 0)],
    ["Content relevance", 38 + (done.includes("Keyword research") ? 24 : 0) + (done.includes("On-page SEO") ? 28 : 0)],
    ["Local signals", 30 + (done.includes("Local SEO") ? 58 : 0)],
  ] as const;

  return (
    <div className={panel}>
      <Heading title="Ranking optimiser" note="Illustrative · rankings are never guaranteed" />
      <div role="group" aria-label="Apply SEO improvements" className="flex flex-wrap gap-1.5">
        {OPTIMISATIONS.map((item) => {
          const on = done.includes(item);
          return (
            <button
              key={item}
              type="button"
              aria-pressed={on}
              onClick={() => toggle(item)}
              className={cn(
                "flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border-[1.5px] border-ink px-3 text-xs font-bold transition-colors",
                on ? "bg-gold" : "bg-white hover:bg-butter",
              )}
            >
              <span className={cn("grid size-4 place-items-center rounded-full border border-ink", on && "bg-ink text-gold")}>
                {on && <Check className="size-2.5" strokeWidth={4} />}
              </span>
              {item}
            </button>
          );
        })}
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-[1.35fr_1fr]">
        <div>
          <p className="eyebrow mb-2 text-[9px] text-char" aria-live="polite">
            Search: “birthday cake” — your position #{position}
          </p>
          <ol className="relative" style={{ height: 5 * 50 }}>
            {["yourbrand.example", ...OTHERS].map((domain) => {
              const index = ranking.indexOf(domain);
              const mine = domain === "yourbrand.example";
              return (
                <li
                  key={domain}
                  className={cn(
                    "absolute inset-x-0 flex h-11 items-center gap-3 rounded-xl px-3 transition-all duration-700 ease-[cubic-bezier(.2,.8,.2,1)]",
                    mine ? "z-10 bg-ink text-cream shadow-lg" : "bg-white ring-1 ring-beige",
                  )}
                  style={{ top: index * 50 }}
                >
                  <span className={cn("display w-6 text-xl", mine && "text-gold")}>{index + 1}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-extrabold">{domain}</span>
                    <span aria-hidden="true" className={cn("mt-1 block h-1 rounded", mine ? "bg-gold" : "bg-beige")} style={{ width: `${92 - index * 13}%` }} />
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
        <div className="space-y-3">
          <div className="rounded-2xl bg-white p-3 ring-1 ring-beige">
            <p className="eyebrow text-[9px] text-char">Website optimisation</p>
            {health.map(([label, value]) => (
              <div key={label} className="mt-2">
                <p className="flex justify-between text-[11px] font-bold">
                  <span>{label}</span>
                  <span className="tabular-nums">{value}/100</span>
                </p>
                <span className="mt-1 block h-2 overflow-hidden rounded-full bg-cream">
                  <span className="block h-full rounded-full bg-gold transition-all duration-700" style={{ width: `${value}%` }} />
                </span>
              </div>
            ))}
          </div>
          <div>
            <p className="eyebrow mb-2 text-[9px] text-char">Keyword cluster</p>
            <div className="flex flex-wrap items-center gap-1.5">
              {CLUSTER.map(([word, tone], i) => (
                <span key={word} className={cn("anim-pop rounded-full border border-ink px-2.5 py-1 font-bold", tone)} style={vars({ "--d": `${i * 120}ms` })}>
                  {word}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ───────────── Content creation: creative canvas + timeline ───────────── */
const TONES = { Gold: "bg-gold text-ink", Cream: "bg-white text-ink", Ink: "bg-ink text-cream" };
const CALENDAR = [
  ["Reel", "bg-ink text-gold"],
  ["Post", "bg-gold"],
  ["Story", "bg-butter"],
  ["Rest", "bg-white text-char"],
  ["Post", "bg-gold"],
  ["Reel", "bg-ink text-gold"],
  ["Story", "bg-butter"],
];

export function ContentLab() {
  const [format, setFormat] = useState<"Post" | "Story" | "Reel">("Post");
  const [style, setStyle] = useState<"Bold" | "Editorial" | "Minimal">("Bold");
  const [tone, setTone] = useState<keyof typeof TONES>("Gold");
  const [playing, setPlaying] = useState(true);
  const [ref, inView] = useInView<HTMLDivElement>({ once: false });

  return (
    <div ref={ref} data-play={inView && playing} className={panel}>
      <Heading title="Creative canvas" note="Sample design tool" />
      <div className="grid gap-4 md:grid-cols-[1fr_200px]">
        <div className="flex h-[300px] items-center justify-center rounded-2xl bg-white p-3 ring-1 ring-beige">
          <div
            className={cn(
              "relative h-full max-w-full overflow-hidden rounded-xl transition-all duration-700 ease-[cubic-bezier(.2,.8,.2,1)]",
              TONES[tone],
              format === "Post" ? "w-[276px]" : "w-[160px]",
            )}
          >
            <img src={skincare} alt="Sample product photograph inside a social media design" className="absolute right-0 bottom-0 h-[64%] w-[72%] rounded-tl-[3rem] object-cover" />
            <p key={style} className="anim-panel relative p-4">
              {style === "Bold" && <span className="display block text-5xl">Glow daily.</span>}
              {style === "Editorial" && <span className="serif-accent block text-5xl leading-none">Glow, daily.</span>}
              {style === "Minimal" && <span className="eyebrow block text-xs leading-loose">Glow — daily</span>}
              <span className="mt-1 block text-[10px] font-bold opacity-80">New skincare ritual</span>
            </p>
            {format === "Reel" && (
              <span className="absolute inset-0 grid place-items-center">
                <span className="grid size-12 place-items-center rounded-full bg-cream/90 text-ink">
                  <Play aria-hidden="true" className="size-5 fill-ink" />
                </span>
              </span>
            )}
            {format !== "Post" && (
              <span aria-hidden="true" className="absolute top-2 right-2 flex flex-col gap-2">
                <Heart className="size-4" />
                <Send className="size-4" />
              </span>
            )}
          </div>
        </div>
        <div className="space-y-3">
          <Segmented label="Format" options={["Post", "Story", "Reel"] as const} value={format} onChange={setFormat} />
          <Segmented label="Typography" options={["Bold", "Editorial", "Minimal"] as const} value={style} onChange={setStyle} />
          <Segmented label="Background" options={["Gold", "Cream", "Ink"] as const} value={tone} onChange={setTone} />
        </div>
      </div>

      <div className="mt-4 rounded-2xl bg-ink p-3 text-cream">
        <div className="flex items-center justify-between">
          <p className="eyebrow text-[9px] text-gold">Video timeline</p>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-pressed={playing}
            className="flex cursor-pointer items-center gap-1.5 rounded-full bg-gold px-3 py-1 text-[11px] font-extrabold text-ink focus-visible:!outline-gold"
          >
            {playing ? <Pause aria-hidden="true" className="size-3 fill-ink" /> : <Play aria-hidden="true" className="size-3 fill-ink" />}
            {playing ? "Pause" : "Play"}
          </button>
        </div>
        <div aria-hidden="true" className="relative mt-2 space-y-1.5">
          <div className="flex gap-1">
            {[coffee, sneaker, desk, skincare, bakery].map((src, i) => (
              <span key={i} className="h-10 flex-1 overflow-hidden rounded-md border border-cream/20">
                <img src={src} alt="" className="size-full object-cover" />
              </span>
            ))}
          </div>
          <div className="flex gap-1">
            <span className="w-1/4 truncate rounded bg-gold px-2 py-0.5 text-[10px] font-bold text-ink">Hook text</span>
            <span className="ml-auto w-1/3 truncate rounded bg-butter px-2 py-0.5 text-[10px] font-bold text-ink">Call to action</span>
          </div>
          <div className="flex h-6 items-center gap-[2px]">
            {Array.from({ length: 56 }, (_, i) => (
              <span
                key={i}
                className="flex-1 rounded-full bg-cream/50"
                style={{ height: `${28 + ((i * 37) % 70)}%`, animation: `wave ${0.8 + (i % 5) * 0.12}s ease-in-out ${i * 0.03}s infinite` }}
              />
            ))}
          </div>
          <span className="absolute -top-1 bottom-0 w-0.5 bg-gold" style={{ animation: "playhead 6s linear infinite" }} />
        </div>
      </div>

      <div className="mt-4">
        <p className="eyebrow mb-1.5 text-[9px] text-char">Content calendar</p>
        <ol className="grid grid-cols-7 gap-1">
          {CALENDAR.map(([type, color], i) => (
            <li key={i} className={cn("rounded-lg px-0.5 py-2 text-center ring-1 ring-beige", color)}>
              <span className="block font-mono text-[9px]">D{i + 1}</span>
              <span className="block text-[10px] font-extrabold sm:text-xs">{type}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/* ───────────── Lead generation: funnel and lead records ───────────── */
const STAGES = ["Landing page", "Form captured", "Qualified", "Email sequence"];
const SOURCES = ["Instagram ad", "Google search", "Facebook ad", "Website"];
interface Lead {
  id: number;
  stage: number;
}

export function LeadLab() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [total, setTotal] = useState(0);
  const counter = useRef(100);
  const timers = useRef<number[]>([]);
  const [ref, inView] = useInView<HTMLDivElement>();
  const started = useRef(false);

  const addLead = useCallback(() => {
    const id = ++counter.current;
    setTotal((t) => t + 1);
    setLeads((list) => [{ id, stage: 0 }, ...list].slice(0, 4));
    [1, 2, 3].forEach((stage) => {
      timers.current.push(
        window.setTimeout(() => setLeads((list) => list.map((l) => (l.id === id ? { ...l, stage } : l))), stage * 1100),
      );
    });
  }, []);

  useEffect(() => {
    const list = timers.current;
    return () => list.forEach(window.clearTimeout);
  }, []);

  useEffect(() => {
    if (!inView || started.current) return;
    started.current = true;
    [0, 700, 1600].forEach((delay) => timers.current.push(window.setTimeout(addLead, delay)));
  }, [inView, addLead]);

  const reached = STAGES.map((_, i) => leads.filter((l) => l.stage >= i).length);

  return (
    <div ref={ref} className={panel}>
      <Heading title="Lead funnel" note="Sample records · no real people" />
      <div className="grid gap-4 md:grid-cols-[210px_1fr]">
        <div className="rounded-2xl border-2 border-ink bg-white p-3">
          <div aria-hidden="true" className="flex gap-1">
            <span className="size-2 rounded-full bg-ink" />
            <span className="size-2 rounded-full bg-gold" />
            <span className="size-2 rounded-full bg-beige" />
          </div>
          <p className="display mt-3 text-2xl">
            Free tasting <span className="bg-gold px-1">pass</span>
          </p>
          <p className="mt-1 text-[11px] text-char">Sample landing page with a simple lead capture form.</p>
          <div aria-hidden="true" className="mt-3 space-y-1.5">
            {["Name", "Phone", "Email"].map((f) => (
              <div key={f} className="rounded-lg border border-beige bg-cream px-2.5 py-1.5 text-[11px] text-char">
                {f}
              </div>
            ))}
          </div>
          <button type="button" onClick={addLead} className="btn btn-ink mt-3 min-h-10 w-full px-3 text-[0.68rem]">
            <UserPlus aria-hidden="true" className="size-3.5" /> Send sample lead
          </button>
        </div>
        <div>
          <ol className="space-y-1.5" aria-label="Funnel stages">
            {STAGES.map((stage, i) => (
              <li key={stage} className="mx-auto flex items-center justify-between rounded-xl px-4 py-2 text-xs font-extrabold transition-all"
                style={{
                  width: `${100 - i * 11}%`,
                  background: ["#ffffff", "#ffe69a", "#f4c542", "#171717"][i],
                  color: i === 3 ? "#fff8e8" : "#171717",
                  boxShadow: i === 0 ? "inset 0 0 0 1px #e9dfc7" : undefined,
                }}
              >
                <span>{stage}</span>
                <span className="display text-xl tabular-nums">{reached[i]}</span>
              </li>
            ))}
          </ol>
          <div className="mt-3 rounded-2xl bg-white p-3 ring-1 ring-beige">
            <p className="flex justify-between text-[11px] font-bold text-char">
              <span>Lead records</span>
              <span aria-live="polite">{total} captured in this demo</span>
            </p>
            <ul className="mt-2 space-y-1.5">
              {leads.length === 0 && <li className="py-3 text-center text-xs text-char">Send a sample lead to start.</li>}
              {leads.map((lead) => (
                <li key={lead.id} className="anim-panel flex items-center gap-2 rounded-lg bg-cream px-2.5 py-1.5 text-[11px] font-bold">
                  <span className="grid size-6 place-items-center rounded-full bg-ink text-[9px] text-gold">#{lead.id % 100}</span>
                  <span className="flex-1 truncate">
                    Lead {lead.id} · {SOURCES[lead.id % SOURCES.length]}
                  </span>
                  <span className={cn("rounded-full px-2 py-0.5", lead.stage >= 2 ? "bg-gold" : "bg-white")}>{STAGES[lead.stage]}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
