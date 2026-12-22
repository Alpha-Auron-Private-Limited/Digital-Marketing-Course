import {
  Camera,
  Check,
  Image as ImageIcon,
  Briefcase,
  MapPin,
  MousePointer2,
  PenTool,
  PlayCircle,
  Square,
  Target,
  Type,
  Users,
} from "lucide-react";
import coffee from "../../assets/creatives/coffee.webp";
import sneaker from "../../assets/creatives/sneaker.webp";
import { useCountUp, useInView, useReducedMotion } from "../../hooks";
import { cn } from "../../utils/cn";
import { vars } from "../ui";

const card = "rounded-3xl border border-ink/10 bg-white shadow-[0_40px_80px_-48px_rgba(23,23,23,0.55)]";

/* 01 — a design canvas assembling a creative */
export function CreateVisual() {
  const layers = ["Background", "Shape", "Product", "Headline", "Button"];
  return (
    <div aria-hidden="true" className={cn(card, "overflow-hidden")}>
      <div className="flex items-center justify-between border-b border-beige px-3 py-2.5 sm:px-4">
        <div className="flex gap-1">
          {[MousePointer2, Square, Type, ImageIcon, PenTool].map((Icon, i) => (
            <span key={i} className={cn("grid size-7 place-items-center rounded-md", i === 0 ? "bg-ink text-gold" : "text-char")}>
              <Icon className="size-3.5" />
            </span>
          ))}
        </div>
        <span className="font-mono text-[10px] text-char">launch-post · 1080×1080</span>
      </div>
      <div className="flex">
        <div className="hidden w-32 shrink-0 border-r border-beige p-3 sm:block">
          <p className="eyebrow mb-2 text-[9px] text-char">Layers</p>
          {layers.map((layer, i) => (
            <p key={layer} className="anim-chip mb-1.5 rounded-md border px-2 py-1 text-[11px] font-bold" style={vars({ "--d": `${200 + i * 600}ms`, "--t": "9s" })}>
              {layer}
            </p>
          ))}
        </div>
        <div className="grid flex-1 place-items-center bg-cream p-4 sm:p-6">
          <div className="relative aspect-square w-full max-w-[320px] overflow-hidden rounded-xl bg-white shadow-[0_20px_40px_-20px_rgba(23,23,23,0.35)]">
            <span className="anim-assemble absolute inset-0 bg-gold" style={vars({ "--d": "200ms", "--ay": "0px" })} />
            <span className="anim-assemble absolute -top-12 -right-12 size-44 rounded-full bg-cream" style={vars({ "--d": "700ms" })} />
            <img
              src={coffee}
              alt=""
              className="anim-assemble absolute right-4 bottom-0 h-[72%] w-[50%] rounded-t-full object-cover"
              style={vars({ "--d": "1300ms", "--ay": "70px" })}
            />
            <p className="anim-assemble display absolute top-5 left-5 text-[2.6rem] sm:text-5xl" style={vars({ "--d": "1900ms", "--ax": "-50px", "--ay": "0px" })}>
              Fresh
              <br />
              start.
            </p>
            <p className="anim-assemble eyebrow absolute top-[46%] left-5 max-w-24 text-[8px] leading-relaxed" style={vars({ "--d": "2400ms" })}>
              New menu this week
            </p>
            <span className="anim-assemble absolute bottom-5 left-5 rounded-full bg-ink px-4 py-2 text-[11px] font-extrabold text-gold" style={vars({ "--d": "3000ms" })}>
              Order now
            </span>
            <span className="anim-assemble absolute top-3 left-3 h-[36%] w-[54%] border-2 border-ink" style={vars({ "--d": "3600ms", "--ay": "0px" })}>
              {["-top-1.5 -left-1.5", "-top-1.5 -right-1.5", "-bottom-1.5 -left-1.5", "-bottom-1.5 -right-1.5"].map((pos) => (
                <span key={pos} className={cn("absolute size-2.5 border-2 border-ink bg-white", pos)} />
              ))}
            </span>
            <span className="absolute top-[34%] left-[44%]" style={{ animation: "cursor-tour 9s ease-in-out infinite" }}>
              <MousePointer2 className="size-5 fill-ink" />
              <span className="ml-4 inline-block rounded-full bg-ink px-2 py-0.5 text-[9px] font-bold text-gold">You</span>
            </span>
          </div>
        </div>
        <div className="flex w-11 shrink-0 flex-col items-center gap-2 border-l border-beige py-3 sm:w-14">
          {["bg-cream", "bg-butter", "bg-gold", "bg-ink", "bg-white"].map((tone, i) => (
            <span key={tone} className={cn("anim-pop size-6 rounded-full border border-ink/30 sm:size-7", tone)} style={vars({ "--d": `${i * 150}ms` })} />
          ))}
        </div>
      </div>
    </div>
  );
}

/* 02 — content distribution across channels */
const CHANNELS = [
  { name: "Instagram", icon: Camera, x: 104, y: 70 },
  { name: "Facebook", icon: Users, x: 496, y: 70 },
  { name: "YouTube", icon: PlayCircle, x: 104, y: 350 },
  { name: "LinkedIn", icon: Briefcase, x: 496, y: 350 },
];

export function PromoteVisual() {
  const reduced = useReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>();
  const reach = useCountUp(12480, inView, 2000);
  const path = (x: number, y: number) => `M300 210 Q ${x} 210 ${x} ${y}`;
  return (
    <div ref={ref} aria-hidden="true" className={cn(card, "p-4 sm:p-6")}>
      <div className="relative mx-auto aspect-[600/420] w-full">
        <svg viewBox="0 0 600 420" className="absolute inset-0 size-full">
          {CHANNELS.map((c) => (
            <path key={c.name} d={path(c.x, c.y)} fill="none" stroke="#171717" strokeWidth="2" strokeDasharray="7 7" className="anim-dash" />
          ))}
          {!reduced &&
            CHANNELS.map((c, i) => (
              <circle key={c.name} r="8" fill="#f4c542" stroke="#171717" strokeWidth="2.5">
                <animateMotion dur="2.6s" begin={`-${i * 0.65}s`} repeatCount="indefinite" path={path(c.x, c.y)} />
              </circle>
            ))}
        </svg>
        <div className="absolute top-1/2 left-1/2 w-[30%] -translate-x-1/2 -translate-y-1/2 rounded-2xl border-2 border-ink bg-white p-1.5 shadow-[6px_6px_0_0_#f4c542]">
          <img src={sneaker} alt="" className="aspect-[5/4] w-full rounded-xl object-cover" />
          <p className="pt-1 text-center text-[10px] font-extrabold sm:text-xs">Your post</p>
        </div>
        {CHANNELS.map((c, i) => (
          <div
            key={c.name}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${(c.x / 600) * 100}%`, top: `${(c.y / 420) * 100}%` }}
          >
            <div className="anim-pop flex items-center gap-2 rounded-full border border-ink bg-cream py-1.5 pr-3 pl-1.5 whitespace-nowrap" style={vars({ "--d": `${i * 200}ms` })}>
              <span className="grid size-7 place-items-center rounded-full bg-ink text-gold">
                <c.icon className="size-3.5" />
              </span>
              <span className="text-[11px] font-extrabold sm:text-sm">{c.name}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between rounded-2xl bg-cream px-4 py-3">
        <span className="text-xs font-bold text-char">Combined reach · sample</span>
        <span className="display text-3xl tabular-nums">{reach.toLocaleString("en-IN")}</span>
      </div>
    </div>
  );
}

/* 03 — campaign targeting interface */
export function AdvertiseVisual() {
  const interests = ["Food", "Fashion", "Education", "Fitness", "Home", "Travel"];
  const dots = [
    ["22%", "34%"],
    ["63%", "20%"],
    ["74%", "58%"],
    ["38%", "72%"],
    ["55%", "44%"],
    ["30%", "52%"],
    ["68%", "78%"],
  ];
  return (
    <div aria-hidden="true" className="grid gap-3 sm:grid-cols-[1.15fr_1fr]">
      <div className={cn(card, "p-4 sm:p-5")}>
        <p className="eyebrow text-[9px] text-char">Campaign · Audience</p>
        <p className="mt-3 flex items-center gap-2 text-sm font-extrabold">
          <MapPin className="size-4" /> Punganur + 25 km
        </p>
        <div className="mt-4">
          <p className="flex justify-between text-xs font-bold">
            <span className="text-char">Age range</span>
            <span>18 – 34</span>
          </p>
          <div className="relative mt-2 h-2 rounded-full bg-beige">
            <span className="anim-grow-x absolute top-0 bottom-0 left-[10%] w-[45%] rounded-full bg-ink" />
            <span className="absolute -top-1.5 left-[10%] size-5 -translate-x-1/2 rounded-full border-2 border-ink bg-gold" />
            <span className="absolute -top-1.5 left-[55%] size-5 -translate-x-1/2 rounded-full border-2 border-ink bg-gold" />
          </div>
        </div>
        <p className="mt-5 text-xs font-bold text-char">Interests</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {interests.map((interest, i) => (
            <span key={interest} className="anim-chip rounded-full border px-2.5 py-1 text-[11px] font-bold" style={vars({ "--d": `${i * 450}ms`, "--t": "8s" })}>
              {interest}
            </span>
          ))}
        </div>
        <div className="mt-5">
          <p className="flex justify-between text-[10px] font-bold text-char">
            <span>Specific</span>
            <span>Broad</span>
          </p>
          <div className="relative mt-1 h-3 overflow-hidden rounded-full bg-cream ring-1 ring-beige">
            <span className="absolute inset-y-0 left-[18%] w-[56%] bg-butter" />
            <span className="absolute inset-y-0 w-1.5 bg-ink" style={{ animation: "needle 6s ease-in-out infinite" }} />
          </div>
        </div>
      </div>
      <div className="flex flex-col rounded-3xl bg-ink p-4 text-cream sm:p-5">
        <div className="relative mx-auto aspect-square w-full max-w-[230px]">
          {[0, 16, 32].map((inset) => (
            <span key={inset} className="absolute rounded-full border border-cream/25" style={{ inset: `${inset}%` }} />
          ))}
          <span
            className="anim-spin absolute inset-0 rounded-full"
            style={{
              ...vars({ "--t": "4s" }),
              background: "conic-gradient(from 0deg, rgb(244 197 66 / 0.55), rgb(244 197 66 / 0) 90deg, transparent)",
            }}
          />
          {dots.map(([left, top], i) => (
            <span key={i} className="absolute size-2.5" style={{ left, top }}>
              <span
                className="absolute inset-0 rounded-full bg-gold"
                style={{ animation: `blink 2s ease-in-out ${i * 0.28}s infinite` }}
              />
            </span>
          ))}
          <span className="absolute inset-[40%] grid place-items-center rounded-full bg-gold text-ink">
            <Target className="size-2/3" />
          </span>
        </div>
        <p className="mt-4 text-center text-sm font-extrabold">Reaching the right people</p>
        <p className="text-center text-[11px] text-cream/70">Illustrative targeting view</p>
      </div>
    </div>
  );
}

/* 04 — performance report */
export function AnalyseVisual() {
  const bars = [36, 48, 42, 61, 55, 70, 66, 84];
  return (
    <div aria-hidden="true" className={cn(card, "p-4 sm:p-5")}>
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-extrabold">Performance report</p>
        <p className="eyebrow flex items-center gap-2 text-[9px] text-char">
          <span className="anim-blink size-2 rounded-full bg-gold ring-1 ring-ink" /> Sample data
        </p>
      </div>
      <div className="mt-3 grid grid-cols-4 gap-2">
        {[
          ["CTR", "3.4%"],
          ["CPC", "₹4.20"],
          ["CPA", "₹58"],
          ["ROAS", "3.1×"],
        ].map(([k, v], i) => (
          <div key={k} className={cn("anim-pop rounded-xl px-2 py-2 text-center", i === 3 ? "bg-gold" : "bg-cream")} style={vars({ "--d": `${i * 140}ms` })}>
            <p className="eyebrow text-[8.5px] text-char">{k}</p>
            <p className="display text-xl sm:text-2xl">{v}</p>
          </div>
        ))}
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-[1.7fr_1fr]">
        <div className="relative h-36 rounded-2xl border border-beige p-3 sm:h-44">
          <div className="flex h-full items-end gap-1.5">
            {bars.map((h, i) => (
              <span key={i} className={cn("anim-grow-y flex-1 rounded-t-md", i === bars.length - 1 ? "bg-gold" : "bg-butter")} style={{ height: `${h}%`, ...vars({ "--d": `${i * 90}ms` }) }} />
            ))}
          </div>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-3 h-[calc(100%-1.5rem)] w-[calc(100%-1.5rem)]">
            <polyline
              points="5,68 18,56 31,60 43,42 56,46 68,30 81,32 95,10"
              fill="none"
              stroke="#171717"
              strokeWidth="2.5"
              vectorEffect="non-scaling-stroke"
              className="anim-enter"
              style={vars({ "--d": "900ms", "--from-y": "12px" })}
            />
          </svg>
        </div>
        <div className="flex items-center justify-center gap-4 rounded-2xl border border-beige p-3 sm:flex-col sm:gap-2">
          <svg viewBox="0 0 100 100" className="size-24 -rotate-90 sm:size-24">
            {[
              ["#171717", 0, 44],
              ["#f4c542", 44, 34],
              ["#e9dfc7", 78, 22],
            ].map(([color, start, len], i) => (
              <circle
                key={i}
                cx="50"
                cy="50"
                r="38"
                fill="none"
                stroke={color as string}
                strokeWidth="18"
                pathLength={100}
                strokeDasharray={`${len} ${100 - (len as number)}`}
                strokeDashoffset={-(start as number)}
                className="anim-pop"
                style={{ ...vars({ "--d": `${500 + i * 250}ms` }), transformOrigin: "50px 50px" }}
              />
            ))}
          </svg>
          <ul className="space-y-1 text-[10px] font-bold">
            <li className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-ink" /> Paid social</li>
            <li className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-gold" /> Search</li>
            <li className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-beige" /> Organic</li>
          </ul>
        </div>
      </div>
      <ul className="mt-3 grid gap-2 sm:grid-cols-3">
        {["Top creative found", "Budget check done", "Next test planned"].map((item, i) => (
          <li key={item} className="anim-enter flex items-center gap-2 rounded-xl bg-cream px-3 py-2 text-[11px] font-bold" style={vars({ "--d": `${1100 + i * 250}ms`, "--from-y": "10px" })}>
            <span className="grid size-4 place-items-center rounded-full bg-ink text-gold">
              <Check className="size-2.5" strokeWidth={4} />
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* 05 — rising graph with expanding reach */
export function GrowVisual() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const reach = useCountUp(58, inView, 2200);
  const leads = useCountUp(214, inView, 2200);
  const curve = "M20 268 C90 262 120 236 180 232 S262 214 310 182 S390 150 424 112 S478 62 512 44";
  return (
    <div ref={ref} aria-hidden="true" className="rounded-3xl bg-ink p-4 text-cream shadow-[0_40px_80px_-40px_rgba(23,23,23,0.8)] sm:p-6">
      <div className="flex items-center justify-between">
        <p className="text-sm font-extrabold">Growth tracker</p>
        <p className="eyebrow text-[9px] text-cream/70">Illustrative</p>
      </div>
      <svg viewBox="0 0 560 290" className="mt-2 block w-full">
        {[50, 105, 160, 215, 270].map((y) => (
          <line key={y} x1="0" x2="560" y1={y} y2={y} stroke="#fff8e8" strokeOpacity="0.12" />
        ))}
        <path d={`${curve} L512 280 L20 280 Z`} fill="#f4c542" fillOpacity="0.18" />
        <path d={curve} fill="none" stroke="#f4c542" strokeWidth="6" strokeLinecap="round" pathLength={1} strokeDasharray="1" style={{ animation: "draw-loop 6s ease-in-out infinite" }} />
        {[0, 1, 2].map((i) => (
          <circle
            key={i}
            cx="512"
            cy="44"
            r="34"
            fill="none"
            stroke="#f4c542"
            strokeWidth="2"
            style={{ transformOrigin: "512px 44px", animation: `pulse-ring 2.7s ease-out ${i * 0.9}s infinite both` }}
          />
        ))}
        <circle cx="512" cy="44" r="11" fill="#fff8e8" />
        {[
          [180, 232],
          [310, 182],
          [424, 112],
        ].map(([cx, cy], i) => (
          <g key={cx} className="anim-pop" style={{ ...vars({ "--d": `${600 + i * 500}ms` }), transformOrigin: `${cx}px ${cy}px` }}>
            <circle cx={cx} cy={cy} r="9" fill="#171717" stroke="#fff8e8" strokeWidth="3" />
            <rect x={cx - 44} y={cy - 44} width="88" height="24" rx="12" fill="#fff8e8" />
            <text x={cx} y={cy - 27.5} textAnchor="middle" fontSize="12" fontWeight="800" fill="#171717">
              {["+ Reach", "+ Leads", "+ Sales ops"][i]}
            </text>
          </g>
        ))}
      </svg>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {[
          ["Reach", `${reach}K`],
          ["Leads", String(leads)],
          ["Next step", "Scale ↑"],
        ].map(([k, v], i) => (
          <div key={k} className={cn("rounded-2xl px-3 py-2.5", i === 2 ? "bg-gold text-ink" : "bg-cream/10")}>
            <p className={cn("eyebrow text-[8.5px]", i === 2 ? "text-ink" : "text-cream/70")}>{k}</p>
            <p className="display text-2xl sm:text-3xl">{v}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
