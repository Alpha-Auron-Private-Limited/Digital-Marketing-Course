import { vars } from "../ui";

const INK = "#171717";
const GOLD = "#f4c542";
const CREAM = "#fff8e8";
const BUTTER = "#ffe69a";
const BEIGE = "#e9dfc7";

/** Week 1 — researching the audience. */
function Research() {
  const dots = [
    [40, 60], [70, 36], [96, 82], [58, 112], [120, 46], [132, 118], [36, 150], [90, 154], [150, 82], [118, 172], [62, 186], [160, 150],
  ];
  return (
    <svg viewBox="0 0 320 220" className="w-full">
      {dots.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="9" fill={i % 3 === 0 ? GOLD : BEIGE} stroke={INK} strokeWidth="2" className="anim-pop" style={{ ...vars({ "--d": `${i * 70}ms` }), transformOrigin: `${x}px ${y}px` }} />
      ))}
      <g className="anim-enter" style={vars({ "--d": "500ms", "--from-x": "30px", "--from-y": "0px" })}>
        <rect x="186" y="34" width="116" height="92" rx="14" fill="#fff" stroke={INK} strokeWidth="2" />
        <circle cx="210" cy="60" r="13" fill={GOLD} />
        <rect x="230" y="52" width="56" height="7" rx="3" fill={INK} />
        <rect x="230" y="65" width="40" height="6" rx="3" fill={BEIGE} />
        {[86, 98, 110].map((y, i) => (
          <rect key={y} x="198" y={y} width={92 - i * 18} height="6" rx="3" fill={BEIGE} />
        ))}
      </g>
      <g style={{ animation: "cursor-tour 8s ease-in-out infinite" }}>
        <circle cx="86" cy="100" r="40" fill={CREAM} fillOpacity="0.45" stroke={INK} strokeWidth="9" />
        <path d="M115 130 L146 164" stroke={INK} strokeWidth="14" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/** Week 2 — assembling campaign building blocks. */
function Build() {
  return (
    <svg viewBox="0 0 320 220" className="w-full">
      <rect x="62" y="12" width="196" height="196" rx="18" fill="none" stroke={INK} strokeWidth="2" strokeDasharray="7 7" />
      <rect className="anim-assemble" style={vars({ "--d": "100ms", "--t": "7s", "--ay": "-40px" })} x="76" y="26" width="168" height="92" rx="10" fill={GOLD} stroke={INK} strokeWidth="2" />
      <circle className="anim-assemble" style={{ ...vars({ "--d": "600ms", "--t": "7s" }), transformOrigin: "200px 72px" }} cx="200" cy="72" r="28" fill={INK} />
      <rect className="anim-assemble" style={vars({ "--d": "1100ms", "--t": "7s", "--ax": "-60px", "--ay": "0px" })} x="76" y="128" width="130" height="16" rx="6" fill={INK} />
      <rect className="anim-assemble" style={vars({ "--d": "1500ms", "--t": "7s", "--ax": "60px", "--ay": "0px" })} x="76" y="150" width="168" height="10" rx="5" fill={BEIGE} />
      <rect className="anim-assemble" style={vars({ "--d": "1900ms", "--t": "7s", "--ay": "40px" })} x="76" y="172" width="82" height="24" rx="12" fill={BUTTER} stroke={INK} strokeWidth="2" />
    </svg>
  );
}

/** Week 3 — attracting an audience towards the offer. */
function Attract() {
  const orbit = [
    [34, 40], [290, 34], [40, 180], [282, 186], [160, 16], [22, 110], [300, 112], [100, 202], [222, 204],
  ];
  return (
    <svg viewBox="0 0 320 220" className="w-full">
      {[96, 70, 44].map((r, i) => (
        <circle key={r} cx="160" cy="110" r={r} fill="none" stroke={INK} strokeOpacity={0.15 + i * 0.1} strokeWidth="2" />
      ))}
      {orbit.map(([x, y], i) => (
        <g key={i}>
          <path d={`M${x} ${y} L160 110`} stroke={INK} strokeWidth="1.5" strokeDasharray="4 6" className="anim-dash" />
          <circle cx={x} cy={y} r="9" fill={i % 2 ? GOLD : INK} />
        </g>
      ))}
      {[0, 1].map((i) => (
        <circle key={i} cx="160" cy="110" r="42" fill="none" stroke={GOLD} strokeWidth="4" style={{ transformOrigin: "160px 110px", animation: `pulse-ring 2.6s ease-out ${i * 1.3}s infinite both` }} />
      ))}
      <circle cx="160" cy="110" r="34" fill={GOLD} stroke={INK} strokeWidth="3" />
      <g transform="rotate(-35 160 110)">
        <path d="M143 97 v14 a17 17 0 0 0 34 0 v-14 h-11 v14 a6 6 0 0 1 -12 0 v-14 Z" fill={INK} />
        <rect x="143" y="97" width="11" height="8" fill="#fff" stroke={INK} strokeWidth="2" />
        <rect x="166" y="97" width="11" height="8" fill="#fff" stroke={INK} strokeWidth="2" />
        <path d="M146 88 l-3 -8 M160 86 v-9 M174 88 l3 -8" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/** Week 4 — executing and growing. */
function Grow() {
  const bars = [40, 62, 54, 88, 112, 140];
  return (
    <svg viewBox="0 0 320 220" className="w-full">
      <path d="M20 196 H302" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      {bars.map((h, i) => (
        <rect key={i} x={36 + i * 44} y={194 - h} width="30" height={h} rx="6" fill={i === bars.length - 1 ? INK : i % 2 ? GOLD : BUTTER} stroke={INK} strokeWidth="2" className="anim-grow-y" style={{ ...vars({ "--d": `${i * 130}ms` }), transformOrigin: `0px 194px` }} />
      ))}
      <path d="M30 150 C80 140 100 110 140 112 S210 70 272 30" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" pathLength={1} className="anim-draw" style={vars({ "--d": "700ms" })} />
      <path d="M272 30 v-22 l28 8 -28 9" fill={GOLD} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" className="anim-pop" style={{ ...vars({ "--d": "2600ms" }), transformOrigin: "272px 30px" }} />
    </svg>
  );
}

export const WEEK_ART = [Research, Build, Attract, Grow];
