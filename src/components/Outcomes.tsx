import { Info } from "lucide-react";
import { OUTCOMES } from "../data/content";
import { useInView } from "../hooks";
import { cn } from "../utils/cn";
import { Reveal, SectionTag } from "./ui";

function Outcome({ text, index }: { text: string; index: number }) {
  const [ref, lit] = useInView<HTMLLIElement>({ rootMargin: "0px 0px -28% 0px" });
  return (
    <li ref={ref} className="group flex items-baseline gap-4 border-b border-cream/20 py-5 sm:gap-7">
      <span className={cn("w-10 shrink-0 font-mono text-sm transition-colors duration-700", lit ? "text-gold" : "text-cream/50")}>
        {String(index + 1).padStart(2, "0")}
      </span>
      <span
        className={cn(
          "text-xl leading-snug font-extrabold transition-[color,translate] duration-700 group-hover:translate-x-2 group-hover:text-gold sm:text-[1.9rem]",
          lit ? "text-cream" : "text-cream/45",
        )}
      >
        {text}
      </span>
    </li>
  );
}

export function Outcomes() {
  return (
    <section id="outcomes" aria-labelledby="outcomes-title" className="on-dark bg-ink py-20 text-cream sm:py-28">
      <div className="wrap-site grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionTag index="07" tone="dark">
              Student learning outcomes
            </SectionTag>
            <Reveal>
              <h2 id="outcomes-title" className="display mt-8 text-[clamp(3.4rem,7vw,6.4rem)]">
                What will you be <span className="text-gold">able to do?</span>
              </h2>
              <p className="mt-6 text-lg font-bold">Students will develop the ability to:</p>
            </Reveal>
            <p className="mt-8 flex gap-3 rounded-2xl border border-cream/25 p-4 text-sm text-cream/80">
              <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-gold" />
              These are learning goals. Employment, clients, leads, sales, revenue and profits are not guaranteed.
            </p>
          </div>
        </div>
        <ol className="border-t border-cream/20 lg:col-span-7">
          {OUTCOMES.map((text, i) => (
            <Outcome key={text} text={text} index={i} />
          ))}
        </ol>
      </div>
    </section>
  );
}
