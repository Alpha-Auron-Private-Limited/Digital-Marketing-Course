import { useState } from "react";
import { MessageCircle, Plus } from "lucide-react";
import { GENERAL_MESSAGE, whatsappLink } from "../data/academy";
import { faqs } from "../data/content";
import { useOfferOpen } from "../hooks";
import { cn } from "../utils/cn";
import { Reveal, SectionTag } from "./ui";

export function Faq() {
  const offerOpen = useOfferOpen();
  const [open, setOpen] = useState<number | null>(0);
  const items = faqs(offerOpen);

  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-cream py-20 sm:py-28">
      <div className="wrap-site">
        <SectionTag index="14">FAQs</SectionTag>
        <div className="mt-8 grid items-end gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <h2 id="faq-title" className="display text-[clamp(3.2rem,8.6vw,8rem)]">
              Frequently asked <span className="serif-accent text-[1.06em]">questions</span>
            </h2>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-4">
            <p className="font-semibold text-char">Still unsure about something? Ask the admissions team directly.</p>
            <a href={whatsappLink(GENERAL_MESSAGE)} target="_blank" rel="noopener noreferrer" className="btn btn-ink mt-4">
              <MessageCircle aria-hidden="true" className="size-4" /> Ask on WhatsApp
            </a>
          </Reveal>
        </div>

        <ol className="mt-12 border-t-2 border-ink">
          {items.map((item, i) => {
            const expanded = open === i;
            return (
              <li key={item.q} className={cn("border-b-2 border-ink transition-colors duration-300", expanded && "bg-white")}>
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={expanded}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(expanded ? null : i)}
                    className="group grid w-full cursor-pointer grid-cols-[2.75rem_1fr_auto] items-center gap-3 px-1 py-4 text-left sm:grid-cols-[7rem_1fr_auto] sm:px-4 sm:py-5"
                  >
                    <span aria-hidden="true" className={cn("display text-2xl sm:text-5xl", !expanded && "text-ink/35 group-hover:text-ink")}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-base leading-snug font-extrabold sm:text-2xl">{item.q}</span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "grid size-10 shrink-0 place-items-center rounded-full border-2 border-ink transition-all duration-500",
                        expanded ? "rotate-45 bg-gold" : "group-hover:bg-butter",
                      )}
                    >
                      <Plus className="size-5" />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  inert={!expanded}
                  className={cn("grid transition-[grid-template-rows] duration-500", expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-3xl px-1 pb-6 leading-relaxed font-medium text-char sm:pl-[8.75rem] sm:text-lg">{item.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
