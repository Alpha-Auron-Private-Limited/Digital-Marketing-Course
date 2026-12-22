import { ArrowRight, Bot, Check, Heart, Mail, MapPin, Play, Search, ShoppingBag, Sparkles, Zap } from "lucide-react";
import bakery from "../../assets/creatives/bakery.webp";
import coffee from "../../assets/creatives/coffee.webp";
import desk from "../../assets/creatives/desk.webp";
import skincare from "../../assets/creatives/skincare.webp";
import sneaker from "../../assets/creatives/sneaker.webp";
import { cn } from "../../utils/cn";

const Bar = ({ w, className }: { w: string; className?: string }) => (
  <span className={cn("block h-1.5 rounded-full bg-beige", className)} style={{ width: w }} />
);

const Tag = ({ children, className }: { children: string; className?: string }) => (
  <span className={cn("eyebrow rounded-full px-2 py-1 text-[8px] leading-none", className)}>{children}</span>
);

function Calendar() {
  const items = ["Reel", "Post", "Tip", "Story", "Offer", "Reel", "Q&A"];
  const tones = ["bg-ink text-gold", "bg-gold", "bg-butter", "bg-white ring-1 ring-ink", "bg-ink text-cream", "bg-gold", "bg-butter"];
  return (
    <div className="bg-cream p-4">
      <div className="flex items-center justify-between">
        <p className="display text-xl">Content calendar</p>
        <Tag className="bg-ink text-cream">7 days</Tag>
      </div>
      <div className="mt-3 grid grid-cols-4 gap-1.5">
        {items.map((item, i) => (
          <div key={i} className={cn("aspect-square rounded-lg p-1.5", tones[i])}>
            <span className="block font-mono text-[9px]">D{i + 1}</span>
            <span className="mt-1 block text-[11px] font-extrabold">{item}</span>
          </div>
        ))}
        <div className="grid aspect-square place-items-center rounded-lg border-2 border-dashed border-ink/30 text-lg">+</div>
      </div>
    </div>
  );
}

function Profile() {
  return (
    <div className="bg-butter p-5">
      <div className="mx-auto max-w-[260px] rounded-2xl bg-white p-3 shadow-lg">
        <div className="flex items-center gap-3">
          <span className="grid size-14 place-items-center rounded-full border-2 border-gold p-0.5">
            <img src={coffee} alt="" className="size-full rounded-full object-cover" />
          </span>
          {[["42", "posts"], ["1.2K", "followers"], ["180", "following"]].map(([n, l]) => (
            <span key={l} className="flex-1 text-center">
              <span className="block text-sm font-extrabold">{n}</span>
              <span className="block text-[9px] text-char">{l}</span>
            </span>
          ))}
        </div>
        <p className="mt-2 text-[11px] font-extrabold">Your Brand Café</p>
        <p className="text-[10px] text-char">Fresh brews daily · Order via link ↓</p>
        <p className="flex items-center gap-1 text-[10px] text-char">
          <MapPin className="size-3" /> Punganur
        </p>
        <div className="mt-2 flex gap-2">
          {["Menu", "Offers", "Visit"].map((h) => (
            <span key={h} className="flex flex-col items-center gap-0.5">
              <span className="size-9 rounded-full border-2 border-ink bg-gold" />
              <span className="text-[9px] font-bold">{h}</span>
            </span>
          ))}
        </div>
        <div className="mt-2 grid grid-cols-3 gap-0.5">
          {[coffee, bakery, desk].map((src) => (
            <img key={src} src={src} alt="" className="aspect-square object-cover" />
          ))}
        </div>
      </div>
    </div>
  );
}

function Creatives() {
  const posters = [
    <img key="a" src={sneaker} alt="" className="size-full object-cover" />,
    <span key="b" className="display grid size-full place-items-center bg-ink text-center text-sm text-gold">New<br />in</span>,
    <img key="c" src={bakery} alt="" className="size-full object-cover" />,
    <span key="d" className="grid size-full place-items-center bg-gold"><span className="size-8 rounded-full bg-ink" /></span>,
    <img key="e" src={skincare} alt="" className="size-full object-cover" />,
    <span key="f" className="serif-accent grid size-full place-items-center bg-butter text-xl">hello.</span>,
    <img key="g" src={coffee} alt="" className="size-full object-cover" />,
    <span key="h" className="display grid size-full place-items-center bg-white text-lg">Sip<br />slow</span>,
    <img key="i" src={desk} alt="" className="size-full object-cover" />,
    <span key="j" className="display grid size-full place-items-center bg-ink text-2xl text-cream">10</span>,
  ];
  return (
    <div className="bg-white p-3">
      <div className="grid grid-cols-5 gap-1.5">
        {posters.map((poster, i) => (
          <span key={i} className="relative aspect-[4/5] overflow-hidden rounded-md transition-transform duration-500 group-hover:even:-translate-y-1.5 group-hover:odd:translate-y-1.5">
            {poster}
          </span>
        ))}
      </div>
    </div>
  );
}

function Video() {
  return (
    <div className="bg-ink p-4 text-cream">
      <div className="relative aspect-video overflow-hidden rounded-xl">
        <img src={desk} alt="" className="size-full object-cover" />
        <span className="absolute inset-0 grid place-items-center">
          <span className="grid size-12 place-items-center rounded-full bg-gold text-ink transition-transform group-hover:scale-110">
            <Play className="size-5 fill-ink" />
          </span>
        </span>
        <span className="absolute bottom-2 left-2 rounded bg-ink px-1.5 py-0.5 font-mono text-[9px]">00:15</span>
      </div>
      <div className="relative mt-3 space-y-1">
        <div className="flex gap-0.5">
          {[coffee, desk, sneaker, bakery].map((src) => (
            <img key={src} src={src} alt="" className="h-7 min-w-0 flex-1 rounded object-cover" />
          ))}
        </div>
        <span className="block h-3 w-2/5 rounded bg-gold" />
        <span className="ml-auto block h-3 w-1/3 rounded bg-butter" />
        <span className="absolute -top-1 bottom-0 left-[38%] w-0.5 bg-cream transition-all duration-1000 group-hover:left-[72%]" />
      </div>
    </div>
  );
}

function Keywords() {
  const rows = [
    ["bakery near me", "High", "Local"],
    ["birthday cake order", "Med", "Buy"],
    ["eggless cake", "Med", "Info"],
    ["cake price list", "Low", "Buy"],
  ];
  return (
    <div className="bg-white p-4">
      <div className="flex items-center gap-2 rounded-full border border-ink px-3 py-1.5 text-[11px] font-bold">
        <Search className="size-3.5" /> keyword research
      </div>
      <table className="mt-3 w-full text-[11px]">
        <thead>
          <tr className="eyebrow text-left text-[8px]">
            <th className="pb-1.5 font-medium">Keyword</th>
            <th className="pb-1.5 font-medium">Volume</th>
            <th className="pb-1.5 font-medium">Intent</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([kw, vol, intent], i) => (
            <tr key={kw} className="border-t border-beige">
              <td className="py-1.5 font-bold">{kw}</td>
              <td>
                <span className={cn("rounded px-1.5 py-0.5 font-bold", i === 0 ? "bg-gold" : "bg-cream")}>{vol}</span>
              </td>
              <td className="text-char">{intent}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Strategy() {
  return (
    <div className="bg-gold p-4">
      <p className="display text-xl">Strategy map</p>
      <div className="mt-3 grid grid-cols-3 gap-1.5 text-[10px] font-extrabold">
        {["Goals", "Audience", "Platforms", "Content pillars", "Calendar", "Metrics"].map((s, i) => (
          <div key={s} className={cn("rounded-lg p-2", i % 2 ? "bg-ink text-cream" : "bg-cream")}>
            {s}
            <Bar w="80%" className={cn("mt-2", i % 2 ? "bg-gold" : "bg-ink/20")} />
            <Bar w="55%" className={cn("mt-1", i % 2 ? "bg-cream/40" : "bg-ink/20")} />
          </div>
        ))}
      </div>
    </div>
  );
}

function MetaCampaign() {
  return (
    <div className="bg-ink p-4 text-cream">
      <div className="flex items-center justify-between">
        <p className="text-xs font-extrabold">Campaign · Traffic</p>
        <Tag className="bg-gold text-ink">Simulation</Tag>
      </div>
      <div className="mt-3 flex gap-3">
        <div className="w-2/5 shrink-0 rounded-xl bg-white p-1.5 text-ink">
          <img src={coffee} alt="" className="aspect-[4/5] w-full rounded-lg object-cover" />
          <p className="mt-1 rounded bg-ink py-1 text-center text-[9px] font-bold text-gold">Order now</p>
        </div>
        <div className="flex-1 space-y-2">
          {[["Campaign", "Traffic"], ["Ad set", "18–30 · 10 km"], ["Budget", "₹500 / day"], ["Ads", "3 variants"]].map(([k, v]) => (
            <p key={k} className="flex justify-between rounded-lg bg-cream/10 px-2 py-1.5 text-[10px]">
              <span className="text-cream/70">{k}</span>
              <span className="font-bold">{v}</span>
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

function SearchSetup() {
  return (
    <div className="bg-cream p-4">
      <p className="eyebrow text-[8px]">Search campaign · Ad group 1</p>
      <div className="mt-2 flex flex-wrap gap-1">
        {['"coffee near me"', "[café in town]", "+fresh +coffee"].map((k) => (
          <span key={k} className="rounded bg-white px-1.5 py-0.5 font-mono text-[10px] ring-1 ring-beige">
            {k}
          </span>
        ))}
      </div>
      <div className="mt-3 rounded-xl bg-white p-3 shadow">
        <p className="text-[9px] font-bold">
          <span className="rounded bg-ink px-1 py-px text-cream">Sponsored</span> yourbrand.example
        </p>
        <p className="mt-1 text-sm font-extrabold underline decoration-gold decoration-2">Fresh Coffee — Visit Today</p>
        <p className="text-[10px] text-char">Open daily. Snacks, brews and a cosy corner.</p>
      </div>
      <div className="mt-2 flex items-center gap-2 text-[10px] font-bold">
        <span className="grid size-4 place-items-center rounded-full bg-gold">
          <Check className="size-2.5" strokeWidth={4} />
        </span>
        Conversion action: call clicks
      </div>
    </div>
  );
}

function Audit() {
  return (
    <div className="bg-white p-4">
      <div className="flex items-center gap-4">
        <svg viewBox="0 0 80 80" className="size-20 -rotate-90">
          <circle cx="40" cy="40" r="32" fill="none" stroke="#e9dfc7" strokeWidth="10" />
          <circle cx="40" cy="40" r="32" fill="none" stroke="#171717" strokeWidth="10" pathLength={100} strokeDasharray="72 100" strokeLinecap="round" />
        </svg>
        <div>
          <p className="display text-4xl">72/100</p>
          <p className="text-[11px] font-bold text-char">Sample site health</p>
        </div>
      </div>
      <ul className="mt-3 space-y-1.5">
        {[["Meta titles", "Fix"], ["Page speed", "Improve"], ["Internal links", "Good"], ["Mobile layout", "Good"]].map(([k, v]) => (
          <li key={k} className="flex justify-between rounded-lg bg-cream px-2.5 py-1.5 text-[11px] font-bold">
            {k}
            <span className={cn("rounded-full px-2", v === "Good" ? "bg-ink text-gold" : "bg-gold")}>{v}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Landing() {
  return (
    <div className="bg-butter p-4">
      <div className="overflow-hidden rounded-xl bg-white shadow-lg">
        <div className="flex gap-1 border-b border-beige px-3 py-2">
          <span className="size-2 rounded-full bg-ink" />
          <span className="size-2 rounded-full bg-gold" />
          <span className="size-2 rounded-full bg-beige" />
          <span className="ml-2 font-mono text-[9px] text-char">yourbrand.example/free-guide</span>
        </div>
        <img src={skincare} alt="" className="h-32 w-full object-cover" />
        <div className="p-3">
          <p className="display text-2xl">Get your free skin guide</p>
          <Bar w="90%" className="mt-2" />
          <div className="mt-3 flex gap-1.5">
            <span className="flex-1 rounded-md border border-beige px-2 py-1.5 text-[10px] text-char">Phone number</span>
            <span className="rounded-md bg-ink px-3 py-1.5 text-[10px] font-extrabold text-gold">Send</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Email() {
  return (
    <div className="bg-cream p-4">
      <div className="rounded-xl bg-white p-3 shadow">
        <p className="flex items-center gap-2 text-[11px] font-extrabold">
          <Mail className="size-3.5" /> Welcome to the club ☕
        </p>
        <p className="text-[9px] text-char">From: Your Brand · Subject line test A</p>
        <img src={bakery} alt="" className="mt-2 h-24 w-full rounded-lg object-cover" />
        <p className="display mt-2 text-lg">Your first treat is waiting</p>
        <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-gold px-3 py-1 text-[10px] font-extrabold">
          See the menu <ArrowRight className="size-3" />
        </span>
      </div>
      <div className="mt-3 flex items-center gap-1 text-[9px] font-extrabold">
        {["Welcome", "Day 2", "Day 5"].map((s, i) => (
          <span key={s} className="flex flex-1 items-center gap-1">
            <span className={cn("rounded-full px-2 py-1", i === 0 ? "bg-ink text-gold" : "bg-white ring-1 ring-beige")}>{s}</span>
            {i < 2 && <span className="h-px flex-1 bg-ink/40" />}
          </span>
        ))}
      </div>
    </div>
  );
}

function Report() {
  return (
    <div className="bg-white p-4">
      <div className="flex items-center justify-between">
        <p className="display text-xl">Monthly report</p>
        <Tag className="bg-cream">Sample</Tag>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-1.5">
        {[["Sessions", "3.9K"], ["Leads", "142"], ["CPA", "₹64"]].map(([k, v]) => (
          <div key={k} className="rounded-lg bg-cream p-2">
            <p className="eyebrow text-[7.5px]">{k}</p>
            <p className="display text-xl">{v}</p>
          </div>
        ))}
      </div>
      <svg viewBox="0 0 200 70" className="mt-3 w-full">
        <path d="M0 60 L25 48 L50 52 L75 36 L100 40 L125 24 L150 30 L175 14 L200 8 V70 H0 Z" fill="#ffe69a" />
        <path d="M0 60 L25 48 L50 52 L75 36 L100 40 L125 24 L150 30 L175 14 L200 8" fill="none" stroke="#171717" strokeWidth="2.5" />
      </svg>
      <p className="mt-2 rounded-lg bg-ink px-2.5 py-2 text-[10px] font-bold text-cream">Insight → shift budget to reels</p>
    </div>
  );
}

function MultiPlatform() {
  return (
    <div className="bg-ink p-4">
      <div className="grid grid-cols-3 gap-2">
        <div className="col-span-2 overflow-hidden rounded-xl">
          <img src={sneaker} alt="" className="h-full w-full object-cover" />
        </div>
        <div className="space-y-2">
          <div className="rounded-xl bg-white p-1.5">
            <img src={sneaker} alt="" className="aspect-square w-full rounded-md object-cover" />
            <Heart className="mt-1 size-3" />
          </div>
          <div className="rounded-xl bg-gold p-2">
            <p className="display text-lg leading-none">Run your way</p>
          </div>
        </div>
        <div className="col-span-3 rounded-xl bg-cream p-2.5">
          <p className="flex items-center gap-1.5 text-[10px] font-bold">
            <Search className="size-3" /> running shoes for beginners
          </p>
        </div>
      </div>
      <div className="mt-2 flex gap-1.5">
        {["Awareness", "Consider", "Convert"].map((s, i) => (
          <span key={s} className={cn("flex-1 rounded-full py-1 text-center text-[9px] font-extrabold", ["bg-cream", "bg-butter", "bg-gold"][i])}>
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

function AdsStrategy() {
  return (
    <div className="bg-cream p-4">
      <p className="display text-xl">Meta × Google plan</p>
      {[
        ["Meta · Prospecting", "45%", "bg-ink"],
        ["Meta · Retargeting", "20%", "bg-gold"],
        ["Google · Search", "25%", "bg-ink"],
        ["YouTube · Video", "10%", "bg-gold"],
      ].map(([name, share, tone]) => (
        <div key={name} className="mt-2.5">
          <p className="flex justify-between text-[10px] font-extrabold">
            <span>{name}</span>
            <span>{share}</span>
          </p>
          <span className="mt-1 block h-3 rounded-full bg-white">
            <span className={cn("block h-full rounded-full transition-all duration-700 group-hover:translate-x-1", tone)} style={{ width: share }} />
          </span>
        </div>
      ))}
      <p className="mt-3 text-[9px] font-bold text-char">Illustrative budget split</p>
    </div>
  );
}

function Automation() {
  const nodes = ["New lead", "Tag source", "Welcome email", "Wait 2 days", "WhatsApp follow-up"];
  return (
    <div className="bg-butter p-4">
      <div className="space-y-0">
        {nodes.map((node, i) => (
          <div key={node}>
            <div className={cn("mx-auto flex w-4/5 items-center gap-2 rounded-xl border-[1.5px] border-ink px-3 py-2 text-[11px] font-extrabold", i === 0 ? "bg-ink text-gold" : "bg-white")}>
              <Zap className="size-3.5" />
              {node}
            </div>
            {i < nodes.length - 1 && <span className="mx-auto block h-3 w-0.5 bg-ink" />}
          </div>
        ))}
      </div>
    </div>
  );
}

function AiContent() {
  return (
    <div className="bg-ink p-4 text-cream">
      <p className="flex items-center gap-2 text-xs font-extrabold">
        <span className="grid size-7 place-items-center rounded-full bg-gold text-ink">
          <Bot className="size-4" />
        </span>
        Content assistant
      </p>
      <p className="mt-3 ml-auto w-5/6 rounded-2xl rounded-br-sm bg-cream px-3 py-2 text-[11px] font-semibold text-ink">
        Write 3 captions for a weekend coffee offer, friendly tone.
      </p>
      <div className="mt-2 w-11/12 space-y-1.5 rounded-2xl rounded-bl-sm bg-cream/10 p-3">
        {["Slow mornings, strong coffee ☀", "Your weekend starts with a sip", "Two cups, one good chat"].map((c) => (
          <p key={c} className="flex gap-1.5 text-[11px]">
            <Sparkles className="mt-0.5 size-3 shrink-0 text-gold" />
            {c}
          </p>
        ))}
      </div>
      <p className="mt-2 text-[9px] font-bold text-cream/70">Draft → human edit → schedule</p>
    </div>
  );
}

function Shopify() {
  return (
    <div className="bg-white p-4">
      <div className="flex items-center justify-between">
        <p className="display text-xl">Launch drop</p>
        <ShoppingBag className="size-5" />
      </div>
      <div className="mt-2 grid grid-cols-2 gap-2">
        {[
          [sneaker, "Court Runner", "₹2,499"],
          [skincare, "Glow Serum", "₹699"],
        ].map(([src, name, price]) => (
          <div key={name} className="rounded-xl bg-cream p-1.5">
            <img src={src} alt="" className="aspect-square w-full rounded-lg object-cover" />
            <p className="mt-1 text-[10px] font-extrabold">{name}</p>
            <p className="flex items-center justify-between text-[10px]">
              {price}
              <span className="rounded-full bg-ink px-2 py-0.5 text-[8px] font-bold text-gold">Add</span>
            </p>
          </div>
        ))}
      </div>
      <p className="mt-2 rounded-lg bg-butter px-2.5 py-2 text-[10px] font-bold">Abandoned cart reminder → queued</p>
    </div>
  );
}

function Cro() {
  return (
    <div className="bg-gold p-4">
      <p className="eyebrow text-[8px]">A/B test · checkout button</p>
      <div className="mt-2 grid grid-cols-2 gap-2">
        {[
          ["A", "Submit", "2.1%"],
          ["B", "Get my order", "3.4%"],
        ].map(([v, label, rate]) => (
          <div key={v} className={cn("rounded-xl p-2.5", v === "B" ? "bg-ink text-cream" : "bg-cream")}>
            <p className="display text-3xl">{v}</p>
            <Bar w="90%" className="mt-2 opacity-60" />
            <Bar w="65%" className="mt-1 opacity-60" />
            <p className={cn("mt-3 rounded-md py-1.5 text-center text-[9px] font-extrabold", v === "B" ? "bg-gold text-ink" : "bg-ink text-cream")}>{label}</p>
            <p className="mt-2 text-[11px] font-extrabold">{rate} conv.</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function BusinessPlan() {
  return (
    <div className="bg-white p-4">
      <p className="display text-xl">Agency service plan</p>
      <div className="mt-3 flex items-end gap-2">
        {[
          ["Starter", "h-20", "bg-cream"],
          ["Growth", "h-28", "bg-gold"],
          ["Scale", "h-36", "bg-ink text-cream"],
        ].map(([name, height, tone]) => (
          <div key={name} className={cn("flex flex-1 flex-col justify-end rounded-xl border border-ink p-2", height, tone)}>
            <span className="text-[11px] font-extrabold">{name}</span>
            <span className="font-mono text-[9px]">monthly retainer</span>
          </div>
        ))}
      </div>
      <div className="mt-3 space-y-1.5">
        {["Niche & offer", "Client onboarding", "Reporting rhythm"].map((s) => (
          <p key={s} className="flex items-center gap-2 text-[10px] font-bold">
            <Check className="size-3" strokeWidth={4} />
            {s}
          </p>
        ))}
      </div>
    </div>
  );
}

function Presentation() {
  return (
    <div className="bg-cream p-4">
      <div className="rounded-xl bg-ink p-4 text-cream shadow-xl transition-transform duration-500 group-hover:-rotate-2">
        <p className="eyebrow text-[8px] text-gold">Client presentation · 01/12</p>
        <p className="display mt-3 text-3xl">
          Campaign plan
          <br />
          <span className="text-gold">for launch.</span>
        </p>
        <div className="mt-4 flex gap-1.5">
          <img src={bakery} alt="" className="h-14 w-1/3 rounded object-cover" />
          <img src={coffee} alt="" className="h-14 w-1/3 rounded object-cover" />
          <span className="grid w-1/3 place-items-center rounded bg-gold text-xl font-extrabold text-ink">↗</span>
        </div>
      </div>
      <div className="mt-2 flex gap-1.5">
        {[1, 2, 3, 4].map((n) => (
          <span key={n} className={cn("h-8 flex-1 rounded-md", n === 1 ? "bg-ink" : "bg-white ring-1 ring-beige")} />
        ))}
      </div>
    </div>
  );
}

export const MOCKUPS = {
  calendar: Calendar,
  profile: Profile,
  creatives: Creatives,
  video: Video,
  keywords: Keywords,
  strategy: Strategy,
  meta: MetaCampaign,
  search: SearchSetup,
  audit: Audit,
  landing: Landing,
  email: Email,
  report: Report,
  multi: MultiPlatform,
  adsStrategy: AdsStrategy,
  automation: Automation,
  ai: AiContent,
  shopify: Shopify,
  cro: Cro,
  plan: BusinessPlan,
  deck: Presentation,
};

export type MockupKind = keyof typeof MOCKUPS;
