import { useEffect, useState, type ReactNode } from "react";
import { Bell, Heart, MessageCircle, MousePointer2, Search, Send, TrendingUp } from "lucide-react";
import coffee from "../../assets/creatives/coffee.webp";
import sneaker from "../../assets/creatives/sneaker.webp";
import { useCountUp, useInView, useReducedMotion } from "../../hooks";
import { cn } from "../../utils/cn";
import { ScaledStage, vars } from "../ui";

const QUERIES = ["digital marketing near me", "best coffee shop in town", "bakery open now"];

function useTypedQueries(active: boolean) {
  const reduced = useReducedMotion();
  const [state, setState] = useState({ query: 0, length: 0 });
  useEffect(() => {
    if (!active || reduced) return;
    const full = QUERIES[state.query].length;
    const wait = state.length === full ? 2400 : state.length === 0 ? 400 : 65;
    const timer = window.setTimeout(() => {
      setState((s) =>
        s.length < QUERIES[s.query].length
          ? { ...s, length: s.length + 1 }
          : { query: (s.query + 1) % QUERIES.length, length: 0 },
      );
    }, wait);
    return () => window.clearTimeout(timer);
  }, [active, reduced, state]);
  return reduced ? QUERIES[0] : QUERIES[state.query].slice(0, state.length);
}

/** Positioned artboard item: slides in, then floats gently. */
function Item({
  x,
  y,
  w,
  z = 10,
  delay = 0,
  from = [0, 40],
  float = 6,
  rotate = 0,
  children,
}: {
  x: number;
  y: number;
  w: number;
  z?: number;
  delay?: number;
  from?: [number, number];
  float?: number;
  rotate?: number;
  children: ReactNode;
}) {
  return (
    <div
      className="anim-enter absolute"
      style={{
        left: x,
        top: y,
        width: w,
        zIndex: z,
        ...vars({ "--d": `${delay}ms`, "--from-x": `${from[0]}px`, "--from-y": `${from[1]}px` }),
      }}
    >
      <div className="anim-float" style={vars({ "--t": `${float}s`, "--d": `${delay}ms` })}>
        <div style={rotate ? { transform: `rotate(${rotate}deg)` } : undefined}>{children}</div>
      </div>
    </div>
  );
}

function SocialPost({ active }: { active: boolean }) {
  const likes = useCountUp(1284, active, 2600);
  return (
    <div className="rounded-2xl border border-beige bg-white p-2.5 shadow-[0_28px_50px_-26px_rgba(23,23,23,0.45)]">
      <div className="flex items-center gap-2 pb-2">
        <span className="grid size-7 place-items-center rounded-full bg-gold text-[11px] font-extrabold">Y</span>
        <span className="leading-tight">
          <span className="block text-[11px] font-extrabold">yourbrand</span>
          <span className="block text-[9px] text-char">Sponsored · sample</span>
        </span>
      </div>
      <img src={coffee} alt="" className="aspect-[4/5] w-full rounded-xl object-cover" />
      <div className="flex items-center gap-3 px-1 pt-2 text-[11px] font-bold">
        <span className="flex items-center gap-1">
          <Heart className="size-3.5 fill-ink" />
          {likes.toLocaleString("en-IN")}
        </span>
        <span className="flex items-center gap-1">
          <MessageCircle className="size-3.5" />
          86
        </span>
        <Send className="ml-auto size-3.5" />
      </div>
    </div>
  );
}

function AudienceCard() {
  return (
    <div className="rounded-2xl border border-beige bg-white p-3 shadow-[0_20px_40px_-24px_rgba(23,23,23,0.45)]">
      <p className="eyebrow text-[8.5px] text-char">Audience</p>
      <p className="mt-0.5 text-[12px] font-extrabold">18–34 · Punganur + 25 km</p>
      <div className="mt-2 flex items-center">
        {["bg-gold", "bg-ink", "bg-butter", "bg-beige", "bg-gold", "bg-ink"].map((tone, i) => (
          <span
            key={i}
            className={cn("anim-pop -mr-1.5 size-5 rounded-full border-2 border-white", tone)}
            style={vars({ "--d": `${900 + i * 120}ms` })}
          />
        ))}
        <span className="ml-3 text-[10px] font-semibold text-char">Targeting on</span>
      </div>
    </div>
  );
}

function ProductCreative() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-beige shadow-[0_24px_40px_-24px_rgba(23,23,23,0.5)]">
      <img src={sneaker} alt="" className="aspect-[5/6] w-full object-cover" />
      <p className="display absolute inset-x-0 top-2 text-center text-[24px] text-ink">New drop</p>
      <p className="absolute bottom-2 left-2 rounded-full bg-ink px-2 py-0.5 text-[8px] font-bold text-cream">Creative 01</p>
    </div>
  );
}

function PosterCreative() {
  return (
    <div className="aspect-[4/5] rounded-2xl bg-ink p-2.5 text-cream shadow-[0_24px_40px_-24px_rgba(23,23,23,0.6)]">
      <p className="eyebrow text-[7px] text-gold">Poster · 4:5</p>
      <p className="display mt-2 text-[26px]">
        Big
        <br />
        <span className="text-gold">idea.</span>
      </p>
      <span className="mt-2 block h-6 w-6 rounded-full bg-gold" />
    </div>
  );
}

function Dashboard({ active }: { active: boolean }) {
  const impressions = useCountUp(48200, active, 2200);
  const engagement = useCountUp(3640, active, 2200);
  const leads = useCountUp(96, active, 2200);
  const metrics = [
    ["Impressions", `${(impressions / 1000).toFixed(1)}K`, "bg-cream"],
    ["Engagement", engagement.toLocaleString("en-IN"), "bg-cream"],
    ["Leads", String(leads), "bg-gold"],
  ];
  const line = "M4 112 C40 108 52 86 84 90 S134 104 166 80 S214 50 248 58 S300 70 330 40 S372 18 396 12";
  return (
    <div className="rounded-[22px] border border-beige bg-white p-4 shadow-[0_45px_80px_-42px_rgba(23,23,23,0.55)]">
      <div className="flex items-center gap-2">
        <span className="flex gap-1">
          <span className="size-2.5 rounded-full bg-ink" />
          <span className="size-2.5 rounded-full bg-gold" />
          <span className="size-2.5 rounded-full bg-beige" />
        </span>
        <span className="text-[12px] font-extrabold">Campaign performance</span>
        <span className="eyebrow ml-auto rounded-full border border-beige px-2 py-1 text-[8px] leading-none">Sample data</span>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {metrics.map(([label, value, tone]) => (
          <div key={label} className={cn("rounded-xl px-2.5 py-2", tone)}>
            <p className="text-[9px] font-bold text-char">{label}</p>
            <p className="display text-[24px] tabular-nums">{value}</p>
          </div>
        ))}
      </div>
      <svg viewBox="0 0 400 140" className="mt-3 block w-full">
        {[20, 50, 80, 110].map((y) => (
          <line key={y} x1="0" x2="400" y1={y} y2={y} stroke="#e9dfc7" strokeWidth="1" />
        ))}
        <path
          d={`${line} L396 124 L4 124 Z`}
          fill="#ffe69a"
          opacity="0.6"
          className="anim-enter"
          style={vars({ "--d": "1500ms", "--from-y": "10px" })}
        />
        <path d={line} fill="none" stroke="#171717" strokeWidth="3" strokeLinecap="round" pathLength={1} className="anim-draw" style={vars({ "--d": "900ms", "--t": "2.4s" })} />
        <path
          d="M4 120 C50 118 70 106 110 108 S170 96 210 92 S290 84 330 70 S380 62 396 56"
          fill="none"
          stroke="#f4c542"
          strokeWidth="3"
          strokeDasharray="6 6"
          className="anim-enter"
          style={vars({ "--d": "2200ms", "--from-y": "6px" })}
        />
        {[
          [84, 90],
          [166, 80],
          [248, 58],
          [330, 40],
          [396, 12],
        ].map(([cx, cy], i) => (
          <circle
            key={cx}
            cx={cx}
            cy={cy}
            r="5"
            fill="#f4c542"
            stroke="#171717"
            strokeWidth="2"
            className="anim-pop"
            style={{ ...vars({ "--d": `${1300 + i * 280}ms` }), transformOrigin: `${cx}px ${cy}px` }}
          />
        ))}
        {["Week 1", "Week 2", "Week 3", "Week 4"].map((w, i) => (
          <text key={w} x={42 + i * 105} y="137" fontSize="10" fontWeight="600" fill="#333333" textAnchor="middle">
            {w}
          </text>
        ))}
      </svg>
      <div className="mt-2 space-y-1.5">
        {[
          ["Creative A", "58%", "3.1% CTR", "bg-beige"],
          ["Creative B", "82%", "4.4% CTR", "bg-gold"],
        ].map(([name, width, ctr, tone], i) => (
          <div key={name} className="flex items-center gap-2 text-[10px] font-bold">
            <span className="w-16 shrink-0">{name}</span>
            <span className="h-2.5 flex-1 overflow-hidden rounded-full bg-cream">
              <span className={cn("anim-grow-x block h-full rounded-full", tone)} style={{ width, ...vars({ "--d": `${1700 + i * 200}ms` }) }} />
            </span>
            <span className="w-14 shrink-0 text-right tabular-nums">{ctr}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SearchCard({ active }: { active: boolean }) {
  const query = useTypedQueries(active);
  return (
    <div className="rounded-2xl border border-beige bg-white p-3 shadow-[0_28px_50px_-26px_rgba(23,23,23,0.5)]">
      <div className="flex items-center gap-2 rounded-full border-[1.5px] border-ink px-3 py-1.5">
        <Search className="size-3.5 shrink-0" />
        <span className="truncate text-[11px] font-semibold">
          {query}
          <span className="anim-blink ml-px inline-block h-3 w-px bg-ink align-middle" />
        </span>
      </div>
      <div className="anim-enter mt-2.5 rounded-xl bg-cream p-2.5" style={vars({ "--d": "1900ms", "--from-y": "14px" })}>
        <p className="flex items-center gap-1.5 text-[9px] font-bold text-char">
          <span className="rounded bg-ink px-1.5 py-px text-cream">Sponsored</span>
          yourbrand.example
        </p>
        <p className="mt-1 text-[12px] font-extrabold underline decoration-gold decoration-2 underline-offset-2">
          Your Brand — Book a free demo
        </p>
        <span className="mt-1.5 block h-1.5 w-11/12 rounded bg-beige" />
        <span className="mt-1 block h-1.5 w-7/12 rounded bg-beige" />
      </div>
    </div>
  );
}

function Toast() {
  return (
    <div className="anim-toast flex items-center gap-3 rounded-2xl bg-ink p-3 text-cream shadow-[0_24px_40px_-20px_rgba(23,23,23,0.7)]" style={vars({ "--d": "2400ms" })}>
      <span className="relative grid size-9 shrink-0 place-items-center rounded-xl bg-gold text-ink">
        <Bell className="size-4" />
        <span className="absolute -top-1 -right-1 size-3 rounded-full border-2 border-ink bg-cream" />
      </span>
      <span className="leading-tight">
        <span className="block text-[12px] font-extrabold">New lead captured</span>
        <span className="block text-[10px] text-cream/75">Landing page form · sample</span>
      </span>
    </div>
  );
}

function StrategyBadge({ size }: { size: number }) {
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg viewBox="0 0 120 120" className="anim-spin absolute inset-0 size-full" style={vars({ "--t": "18s" })}>
        <circle cx="60" cy="60" r="60" fill="#171717" />
        <defs>
          <path id="badge-ring" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
        </defs>
        <text fill="#f4c542" fontSize="10.5" fontWeight="700" letterSpacing="1.6" fontFamily="IBM Plex Mono, monospace">
          <textPath href="#badge-ring" textLength="272">
            STRATEGY • CONTENT • REACH • CONVERT •
          </textPath>
        </text>
      </svg>
      <span className="absolute inset-[30%] grid place-items-center rounded-full bg-gold text-ink">
        <TrendingUp className="size-1/2" strokeWidth={3} />
      </span>
    </div>
  );
}

const Sticker = ({ children, tone }: { children: ReactNode; tone: "gold" | "white" | "ink" }) => (
  <span
    className={cn(
      "inline-block rounded-lg border-[1.5px] border-ink px-2.5 py-1 text-[11px] font-extrabold whitespace-nowrap shadow-[3px_3px_0_0_#171717]",
      tone === "gold" && "bg-gold",
      tone === "white" && "bg-white",
      tone === "ink" && "bg-ink text-gold",
    )}
  >
    {children}
  </span>
);

function Cursor({ x, y }: { x: number; y: number }) {
  return (
    <div className="absolute z-50" style={{ left: x, top: y, animation: "cursor-tour 11s ease-in-out infinite" }}>
      <MousePointer2 className="size-5 fill-ink text-ink" />
      <span className="ml-4 inline-block rounded-full bg-ink px-2 py-0.5 text-[10px] font-bold text-gold">You</span>
    </div>
  );
}

export function CampaignStage() {
  const [ref, inView] = useInView({ once: false, rootMargin: "0px" });
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (inView) setSeen(true);
  }, [inView]);

  return (
    <div ref={ref} data-play={inView} aria-hidden="true">
      {/* Tablet & desktop artboard */}
      <div className="hidden sm:block">
        <ScaledStage width={640} height={640} max={1.08}>
          <div className="anim-enter absolute top-[96px] left-[150px] size-[440px] rounded-full bg-gold" style={vars({ "--from-y": "0px" })} />
          <div className="anim-spin absolute top-[56px] left-[110px] size-[520px] rounded-full border-2 border-dashed border-ink/20" style={vars({ "--t": "90s" })} />
          <Item x={0} y={8} w={188} z={10} delay={350} from={[-60, 0]} float={7} rotate={-5}>
            <SocialPost active={seen} />
          </Item>
          <Item x={224} y={22} w={206} z={15} delay={800} from={[0, -40]} float={5.5}>
            <AudienceCard />
          </Item>
          <Item x={450} y={0} w={128} z={12} delay={650} from={[60, 0]} float={6.5} rotate={6}>
            <ProductCreative />
          </Item>
          <Item x={548} y={96} w={90} z={13} delay={900} from={[60, 0]} float={5} rotate={-5}>
            <PosterCreative />
          </Item>
          <Item x={132} y={172} w={434} z={20} delay={150} from={[0, 60]} float={9}>
            <Dashboard active={seen} />
          </Item>
          <Item x={244} y={130} w={160} z={30} delay={1300} from={[0, 20]} float={4.5} rotate={4}>
            <Sticker tone="gold">Lookalike audience</Sticker>
          </Item>
          <Item x={30} y={350} w={130} z={30} delay={1500} from={[-30, 0]} float={5} rotate={-7}>
            <Sticker tone="white">A/B test running</Sticker>
          </Item>
          <Item x={552} y={310} w={80} z={30} delay={1700} from={[30, 0]} float={4} rotate={8}>
            <Sticker tone="ink">CTR ↑</Sticker>
          </Item>
          <Item x={0} y={496} w={306} z={30} delay={1000} from={[-50, 30]} float={7.5}>
            <SearchCard active={seen} />
          </Item>
          <Item x={352} y={540} w={232} z={31} delay={1200} from={[30, 30]} float={6}>
            <Toast />
          </Item>
          <Item x={556} y={428} w={94} z={32} delay={1100} from={[40, 40]} float={8}>
            <StrategyBadge size={94} />
          </Item>
          <Cursor x={300} y={300} />
        </ScaledStage>
      </div>

      {/* Phone artboard */}
      <div className="sm:hidden">
        <ScaledStage width={360} height={610}>
          <div className="anim-enter absolute top-[50px] left-[44px] size-[300px] rounded-full bg-gold" style={vars({ "--from-y": "0px" })} />
          <Item x={0} y={4} w={152} z={10} delay={300} from={[-40, 0]} float={7} rotate={-4}>
            <SocialPost active={seen} />
          </Item>
          <Item x={166} y={10} w={192} z={15} delay={700} from={[0, -30]} float={5.5}>
            <AudienceCard />
          </Item>
          <Item x={208} y={104} w={116} z={12} delay={550} from={[40, 0]} float={6} rotate={6}>
            <ProductCreative />
          </Item>
          <Item x={8} y={240} w={344} z={20} delay={150} from={[0, 50]} float={9}>
            <Dashboard active={seen} />
          </Item>
          <Item x={0} y={500} w={250} z={30} delay={900} from={[-30, 20]} float={7}>
            <SearchCard active={seen} />
          </Item>
          <Item x={258} y={506} w={100} z={31} delay={1100} from={[30, 30]} float={8}>
            <StrategyBadge size={100} />
          </Item>
          <Item x={140} y={196} w={212} z={32} delay={1200} from={[20, 20]} float={6}>
            <Toast />
          </Item>
        </ScaledStage>
      </div>
      <p className="mt-4 text-center text-[11px] font-semibold text-char">
        Illustrative practice interface with sample figures — not real campaign results.
      </p>
    </div>
  );
}
