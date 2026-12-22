import { ArrowUpRight } from "lucide-react";
import { AUDIENCE, CURRICULUM_AREAS, HIGHLIGHTS, HIGHLIGHT_NOTES } from "../data/content";
import { useCountUp, useInView } from "../hooks";
import { Asterisk, Reveal, SectionTag } from "./ui";

function Figure({ value, label }: { value: number; label: string }) {
  const [ref, inView] = useInView<HTMLDivElement>();
  const count = useCountUp(value, inView, 1400);
  return (
    <div ref={ref} className="border-b border-ink/15 px-1 py-6 odd:border-r md:border-r md:border-b-0 md:px-6 md:first:pl-0 md:last:border-r-0">
      <dt className="sr-only">{label}</dt>
      <dd>
        <span className="display block text-[clamp(4rem,9vw,7.5rem)] tabular-nums">
          <span aria-hidden="true">{count}</span>
          <span className="sr-only">{value}</span>
        </span>
        <span aria-hidden="true" className="eyebrow mt-2 block max-w-48 leading-relaxed">
          {label}
        </span>
      </dd>
    </div>
  );
}

export function Brief() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-cream py-20 sm:py-28">
      <div className="wrap-site">
        <SectionTag index="01">The brief · About the programme</SectionTag>
        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <h2 id="about-title" className="display text-[clamp(3rem,7.4vw,6.6rem)]">
                Build <span className="serif-accent text-[1.08em] whitespace-nowrap">real-world</span> digital marketing skills
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <h3 className="eyebrow mt-12">Who it's for</h3>
              <ul className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-2">
                {AUDIENCE.map((who, i) => (
                  <li key={who} className="flex items-baseline gap-3 text-xl font-extrabold sm:text-2xl">
                    {who}
                    {i < AUDIENCE.length - 1 && (
                      <span aria-hidden="true" className="serif-accent text-3xl">
                        /
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={80}>
              <p className="text-2xl leading-[1.45] font-semibold text-ink sm:text-[1.75rem]">
                Alpha Auron Academy's Digital Marketing &amp; Growth Strategy programme teaches students how to{" "}
                <mark className="bg-gold/80 px-1 text-ink">promote businesses online</mark>, attract customers, generate leads,
                build brands, run advertising campaigns and develop digital marketing strategies using industry-standard
                platforms and tools.
              </p>
            </Reveal>
            <Reveal delay={160}>
              <h3 className="eyebrow mt-12 flex items-center gap-2">
                <Asterisk className="size-4" /> The curriculum combines:
              </h3>
              <ol className="mt-4 grid border-t-2 border-ink sm:grid-cols-2 sm:gap-x-8">
                {CURRICULUM_AREAS.map((area, i) => (
                  <li
                    key={area}
                    className="group flex items-center gap-4 border-b border-ink/15 py-3 transition-colors duration-300 hover:bg-gold"
                  >
                    <span className="w-7 font-mono text-xs text-char group-hover:text-ink">{String(i + 1).padStart(2, "0")}</span>
                    <span className="flex-1 font-bold transition-transform duration-300 group-hover:translate-x-1">{area}</span>
                    <ArrowUpRight aria-hidden="true" className="mr-2 size-4 opacity-0 transition-opacity group-hover:opacity-100" />
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>

        <dl className="mt-20 grid grid-cols-2 border-y-2 border-ink md:grid-cols-4">
          {HIGHLIGHTS.map((h) => (
            <Figure key={h.label} value={h.figure} label={h.label} />
          ))}
        </dl>
        <ul className="mt-5 flex flex-wrap gap-2">
          {HIGHLIGHT_NOTES.map((note) => (
            <li key={note} className="rounded-full border border-ink bg-white px-4 py-2 text-sm font-bold">
              {note}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
