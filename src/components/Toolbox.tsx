import { useState } from "react";
import {
  AlertTriangle,
  BarChart3,
  Clapperboard,
  Globe,
  LayoutDashboard,
  Mail,
  Megaphone,
  MessageSquare,
  MousePointerClick,
  Palette,
  Search,
  Sparkles,
  TrendingUp,
  Wand2,
  type LucideIcon,
} from "lucide-react";
import { SEPARATE_COSTS, TOOL_GROUPS } from "../data/content";
import { useReducedMotion } from "../hooks";
import { cn } from "../utils/cn";
import { Play, Reveal, ScaledStage, SectionTag } from "./ui";

const ICONS: Record<string, LucideIcon> = {
  "Meta Business Suite": LayoutDashboard,
  "Meta Ads Manager": Megaphone,
  "Google Ads": MousePointerClick,
  "Google Analytics 4": BarChart3,
  "Google Search Console": Search,
  "Google Trends": TrendingUp,
  Canva: Palette,
  CapCut: Clapperboard,
  WordPress: Globe,
  Mailchimp: Mail,
  ChatGPT: MessageSquare,
  "Google Gemini": Sparkles,
  "AI content creation tools": Wand2,
};

type GroupId = (typeof TOOL_GROUPS)[number]["id"];

/* Desktop layout: node box position and connector anchor (artboard 1100 × 600) */
const LAYOUT: Record<GroupId, { x: number; y: number; ax: number; ay: number }> = {
  ads: { x: 40, y: 8, ax: 320, ay: 104 },
  analytics: { x: 780, y: 8, ax: 780, ay: 104 },
  creative: { x: 0, y: 252, ax: 280, ay: 320 },
  website: { x: 820, y: 262, ax: 820, ay: 318 },
  email: { x: 90, y: 462, ax: 370, ay: 512 },
  ai: { x: 740, y: 380, ax: 740, ay: 480 },
};

const HUB = { x: 550, y: 300 };
const connector = (id: GroupId) => {
  const { ax, ay } = LAYOUT[id];
  const mx = (HUB.x + ax) / 2;
  return `M${HUB.x} ${HUB.y} C${mx} ${HUB.y} ${mx} ${ay} ${ax} ${ay}`;
};

function ToolCard({ id, title, tools, active }: { id: string; title: string; tools: readonly string[]; active: boolean }) {
  return (
    <div className={cn("rounded-3xl border-2 p-3.5 transition-colors duration-300", active ? "border-ink bg-butter" : "border-ink bg-white")}>
      <h3 className="eyebrow flex items-center justify-between px-1 pb-2" id={`tools-${id}`}>
        {title}
        <span className="rounded-full bg-ink px-2 py-0.5 text-[0.6rem] tracking-normal text-gold">{tools.length}</span>
      </h3>
      <ul aria-labelledby={`tools-${id}`} className="space-y-1.5">
        {tools.map((tool, i) => {
          const Icon = ICONS[tool] ?? Sparkles;
          return (
            <li key={tool} className="flex items-center gap-2.5 rounded-2xl bg-cream py-1.5 pr-3 pl-1.5">
              <span className={cn("grid size-8 shrink-0 place-items-center rounded-xl", i % 2 ? "bg-gold text-ink" : "bg-ink text-gold")}>
                <Icon aria-hidden="true" className="size-4" />
              </span>
              <span className="text-sm leading-tight font-extrabold">{tool}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Ecosystem() {
  const [active, setActive] = useState<GroupId | null>(null);
  const reduced = useReducedMotion();
  return (
    <ScaledStage width={1100} height={600} max={1.12}>
      <svg viewBox="0 0 1100 600" aria-hidden="true" className="absolute inset-0 size-full">
        {[130, 200].map((r) => (
          <circle key={r} cx={HUB.x} cy={HUB.y} r={r} fill="none" stroke="#e9dfc7" strokeWidth="2" strokeDasharray="3 8" />
        ))}
        {TOOL_GROUPS.map((g, i) => {
          const on = active === g.id;
          return (
            <g key={g.id} opacity={active && !on ? 0.25 : 1} style={{ transition: "opacity .3s" }}>
              <path d={connector(g.id)} fill="none" stroke={on ? "#f4c542" : "#171717"} strokeWidth={on ? 7 : 2.5} strokeDasharray={on ? undefined : "8 6"} className="anim-dash" />
              {!reduced && (
                <circle r="7" fill="#f4c542" stroke="#171717" strokeWidth="2.5">
                  <animateMotion dur="3s" begin={`-${i * 0.5}s`} repeatCount="indefinite" path={connector(g.id)} />
                </circle>
              )}
              <circle cx={LAYOUT[g.id].ax} cy={LAYOUT[g.id].ay} r="8" fill="#171717" />
            </g>
          );
        })}
      </svg>
      <div className="absolute grid size-[196px] place-items-center rounded-full bg-ink text-center text-cream shadow-[0_0_0_14px_rgba(244,197,66,0.45)]" style={{ left: HUB.x - 98, top: HUB.y - 98 }}>
        <div>
          <p className="eyebrow text-gold">Hub</p>
          <p className="display mt-1 text-[2.1rem]">
            Your
            <br />
            campaign
          </p>
        </div>
      </div>
      {TOOL_GROUPS.map((g) => (
        <div
          key={g.id}
          tabIndex={0}
          onMouseEnter={() => setActive(g.id)}
          onMouseLeave={() => setActive(null)}
          onFocus={() => setActive(g.id)}
          onBlur={() => setActive(null)}
          className="absolute rounded-3xl"
          style={{ left: LAYOUT[g.id].x, top: LAYOUT[g.id].y, width: 280 }}
        >
          <ToolCard id={`d-${g.id}`} title={g.title} tools={g.tools} active={active === g.id} />
        </div>
      ))}
    </ScaledStage>
  );
}

export function Toolbox() {
  return (
    <section id="tools" aria-labelledby="tools-title" className="bg-white py-20 sm:py-28">
      <div className="wrap-site">
        <SectionTag index="09">Digital marketing toolbox</SectionTag>
        <div className="mt-8 grid items-end gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <h2 id="tools-title" className="display text-[clamp(3.2rem,8.2vw,7.6rem)]">
              The tools behind <span className="serif-accent text-[1.06em]">modern</span> marketing.
            </h2>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-4">
            <p className="border-l-4 border-gold pl-4 font-semibold text-char">
              Demonstrations and practice around the platforms marketers use day to day. Specific features and platform availability
              may change.
            </p>
          </Reveal>
        </div>

        <Play className="mt-14">
          <div className="hidden lg:block">
            <Ecosystem />
          </div>
          <div className="lg:hidden">
            <div className="mx-auto grid size-36 place-items-center rounded-full bg-ink text-center text-cream shadow-[0_0_0_10px_rgba(244,197,66,0.45)]">
              <p className="display text-2xl">
                Your
                <br />
                campaign
              </p>
            </div>
            <ul className="relative mt-6 grid gap-4 pl-8 sm:grid-cols-2">
              <li aria-hidden="true" className="absolute top-0 bottom-6 left-2 sm:hidden">
                <svg className="h-full w-2" preserveAspectRatio="none" viewBox="0 0 2 100">
                  <path d="M1 0 V100" stroke="#171717" strokeWidth="2" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" className="anim-dash" />
                </svg>
              </li>
              {TOOL_GROUPS.map((g, i) => (
                <Reveal as="li" key={g.id} delay={(i % 2) * 90} className="relative">
                  <span aria-hidden="true" className="absolute top-7 -left-6 flex w-6 items-center sm:hidden">
                    <span className="size-3 rounded-full border-2 border-ink bg-gold" />
                    <span className="h-0.5 flex-1 bg-ink" />
                  </span>
                  <ToolCard id={`m-${g.id}`} title={g.title} tools={g.tools} active={false} />
                </Reveal>
              ))}
            </ul>
          </div>
        </Play>

        <Reveal className="mt-12">
          <div role="note" className="grid gap-5 rounded-[2rem] bg-ink p-6 text-cream sm:p-8 lg:grid-cols-[auto_1fr]">
            <span className="grid size-14 place-items-center rounded-2xl bg-gold text-ink">
              <AlertTriangle aria-hidden="true" className="size-7" />
            </span>
            <div>
              <h3 className="display text-3xl">Not included in the course fee</h3>
              <p className="mt-2 text-lg font-bold text-butter">{SEPARATE_COSTS}</p>
              <p className="mt-2 text-sm leading-relaxed text-cream/85">
                Advertising spend, website and domain costs, premium software, third-party subscriptions, paid tools and campaign
                expenses are separate unless explicitly included.{" "}
                <strong>No real advertising budget or external platform subscription comes with your course fee.</strong>
              </p>
              <p className="mt-3 text-xs text-cream/70">
                Product names are trademarks of their respective owners. No partnership or endorsement is implied.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
