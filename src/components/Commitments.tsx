import { COMMITMENTS } from "../data/content";
import { Reveal } from "./ui";

export function Commitments() {
  return (
    <section id="commitments" aria-labelledby="commitments-title" className="border-t-2 border-ink bg-white py-20 sm:py-24">
      <div className="wrap-site grid gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow">Learner feedback</p>
          <h2 id="commitments-title" className="display mt-4 text-[clamp(3.2rem,6.6vw,6rem)]">
            Real reviews <span className="serif-accent text-[1.08em]">only.</span>
          </h2>
          <p className="mt-6 max-w-md leading-relaxed font-semibold text-char">
            Genuine learner feedback will appear here after students complete the programme. We don't publish invented reviews —
            until then, here's what you can hold us to.
          </p>
        </Reveal>
        <ol className="lg:col-span-7">
          {COMMITMENTS.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 80} className="group grid grid-cols-[auto_1fr] gap-x-5 border-t-2 border-ink py-6 last:border-b-2">
              <span className="display text-5xl transition-colors group-hover:bg-gold">0{i + 1}</span>
              <div>
                <h3 className="text-xl font-extrabold uppercase">{item.title}</h3>
                <p className="mt-1 text-char">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
