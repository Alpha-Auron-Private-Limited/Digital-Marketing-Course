import { useState } from "react";
import { Check, Minus } from "lucide-react";
import { INTAKE, inr } from "../data/academy";
import { COMPARISON, type Level } from "../data/content";
import { PACKAGES } from "../data/packages";
import { useOfferOpen } from "../hooks";
import { cn } from "../utils/cn";
import { Reveal } from "./ui";

const DEPTH: Partial<Record<Level, number>> = { Intro: 1, Basic: 1, Practical: 2, Advanced: 3 };

function Meter({ level }: { level: Level }) {
  if (level === "no") {
    return (
      <span className="inline-flex justify-center text-ink/40">
        <Minus aria-hidden="true" className="size-5" />
        <span className="sr-only">Not included</span>
      </span>
    );
  }
  if (level === "yes") {
    return (
      <span className="inline-grid size-7 place-items-center rounded-full bg-ink text-gold">
        <Check aria-hidden="true" className="size-4" strokeWidth={3} />
        <span className="sr-only">Included</span>
      </span>
    );
  }
  const depth = DEPTH[level] ?? 0;
  return (
    <span className="inline-flex flex-col items-center gap-1">
      <span aria-hidden="true" className="flex items-end gap-[3px]">
        {[1, 2, 3].map((step) => (
          <span
            key={step}
            className={cn("w-2 rounded-sm sm:w-2.5", step <= depth ? (level === "Intro" ? "bg-gold ring-1 ring-ink" : "bg-ink") : "bg-beige")}
            style={{ height: 6 + step * 4 }}
          />
        ))}
      </span>
      <span className="text-[9px] font-extrabold uppercase sm:text-[11px]">{level}</span>
    </span>
  );
}

export function Comparison() {
  const offerOpen = useOfferOpen();
  const [column, setColumn] = useState(-1);
  const highlight = (i: number) => (column === i ? "bg-butter" : "");

  return (
    <div id="compare" className="mt-20">
      <Reveal>
        <div className="flex flex-col justify-between gap-3 border-b-2 border-ink pb-5 sm:flex-row sm:items-end">
          <h3 className="display text-[clamp(2.4rem,5vw,4.2rem)]">Compare what each level covers</h3>
          <p className="max-w-sm text-sm font-semibold text-char">
            Each higher package includes the learning coverage of the previous package, taken to greater depth.
          </p>
        </div>
      </Reveal>
      <Reveal className="mt-6">
        <div className="rounded-[2rem] border border-beige bg-white p-2 sm:p-5">
          <table className="w-full table-fixed border-collapse" onMouseLeave={() => setColumn(-1)}>
            <caption className="sr-only">Curriculum coverage by package</caption>
            <colgroup>
              <col className="w-[37%] sm:w-[40%]" />
              <col />
              <col />
              <col />
            </colgroup>
            <thead>
              <tr>
                <th scope="col" className="eyebrow px-2 py-3 text-left text-[0.6rem]">
                  Curriculum
                </th>
                {PACKAGES.map((pkg, i) => (
                  <th key={pkg.id} scope="col" onMouseEnter={() => setColumn(i)} className={cn("rounded-t-2xl px-1 py-3 transition-colors", highlight(i))}>
                    <span className="display block text-base sm:text-2xl">
                      <span aria-hidden="true" className="sm:hidden">
                        {pkg.id === "professional" ? "Pro" : pkg.short}
                      </span>
                      <span className="sr-only sm:not-sr-only">{pkg.short}</span>
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARISON.map((row) => (
                <tr key={row.topic} className="group border-t border-beige">
                  <th scope="row" className="px-2 py-3 text-left text-[12px] font-bold break-words group-hover:bg-cream sm:text-sm">
                    {row.topic}
                  </th>
                  {row.levels.map((level, i) => (
                    <td key={i} onMouseEnter={() => setColumn(i)} className={cn("px-1 py-3 text-center align-middle transition-colors group-hover:bg-cream", highlight(i))}>
                      <Meter level={level} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-ink">
                <th scope="row" className="eyebrow px-2 py-4 text-left text-[0.6rem]">
                  Investment
                </th>
                {PACKAGES.map((pkg, i) => (
                  <td key={pkg.id} className={cn("display px-1 py-4 text-center text-lg sm:text-3xl", highlight(i))}>
                    {inr(pkg.price)}
                  </td>
                ))}
              </tr>
              {offerOpen && (
                <tr className="bg-ink text-cream">
                  <th scope="row" className="rounded-l-2xl px-3 py-4 text-left text-[12px] font-extrabold sm:text-sm">
                    {INTAKE.label} Special
                  </th>
                  <td colSpan={3} className="rounded-r-2xl px-2 py-4 text-center text-[13px] font-extrabold text-gold sm:text-lg">
                    All three packages for {inr(INTAKE.offerPrice)}
                  </td>
                </tr>
              )}
            </tfoot>
          </table>
        </div>
      </Reveal>
    </div>
  );
}
