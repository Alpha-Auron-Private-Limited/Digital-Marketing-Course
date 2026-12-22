import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { cn } from "../utils/cn";
import { Asterisk } from "./ui";

const ITEMS = [
  "Meta Ads",
  "Google Ads",
  "SEO",
  "Content Creation",
  "Lead Generation",
  "Performance Marketing",
  "AI Marketing",
];

export function Marquee() {
  const [paused, setPaused] = useState(false);
  return (
    <section
      aria-label="Programme focus areas"
      className={cn("marquee on-dark relative z-10 -mt-px overflow-hidden bg-ink py-5 text-gold sm:py-6", paused && "is-paused")}
    >
      <div className="marquee-track flex w-max">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1 ? true : undefined} className="marquee-copy flex shrink-0 items-center">
            {[...ITEMS, ...ITEMS].map((item, i) => (
              <li
                key={`${item}-${i}`}
                aria-hidden={i >= ITEMS.length ? true : undefined}
                className={cn("flex items-center gap-6 pl-6 sm:gap-9 sm:pl-9", i >= ITEMS.length && "marquee-dup")}
              >
                <span className="display text-3xl whitespace-nowrap sm:text-5xl">{item}</span>
                <Asterisk className="size-5 sm:size-8" />
              </li>
            ))}
          </ul>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        className="absolute top-1/2 right-3 grid size-9 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-gold text-ink ring-4 ring-ink motion-reduce:hidden"
      >
        {paused ? <Play aria-hidden="true" className="size-4 fill-ink" /> : <Pause aria-hidden="true" className="size-4 fill-ink" />}
        <span className="sr-only">{paused ? "Resume" : "Pause"} scrolling keywords</span>
      </button>
    </section>
  );
}
