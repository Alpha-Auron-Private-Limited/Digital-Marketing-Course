import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, HandHeart, Info, Plus } from "lucide-react";
import mark from "../assets/logo-mark.webp";
import { useAdmission } from "../context/admission";
import { COMBO_PRICE, inr } from "../data/academy";
import { AAU_PROMISE, FREE_CERTIFICATES, FREE_POLICY, PAID_CERTIFICATES, PAID_TOTAL } from "../data/certificates";
import { PACKAGES } from "../data/packages";
import { cn } from "../utils/cn";
import { Play, Reveal, SectionTag, vars } from "./ui";

/** Decorative sample code pattern, not a scannable QR. */
function SampleCode() {
  const size = 9;
  const cells = Array.from({ length: size * size }, (_, i) => {
    const x = i % size;
    const y = Math.floor(i / size);
    const finder = (x < 3 && y < 3) || (x > 5 && y < 3) || (x < 3 && y > 5);
    return finder ? !(x % 2 === 1 && y % 2 === 1) : (x * 7 + y * 13 + x * y) % 3 === 0;
  });
  return (
    <svg viewBox="0 0 9 9" className="size-full" shapeRendering="crispEdges">
      {cells.map((on, i) => (on ? <rect key={i} x={i % size} y={Math.floor(i / size)} width="1" height="1" fill="#171717" /> : null))}
    </svg>
  );
}

function CredentialArt({ title, basis, index }: { title: string; basis: string; index: number }) {
  const name = title.replace("Certificate of ", "");
  return (
    <div className="relative rounded-xl bg-white p-2.5 shadow-[0_40px_70px_-35px_rgba(23,23,23,0.55)] sm:p-4">
      <div className="border-2 border-ink p-1">
        <div className="flex aspect-[4/3.3] flex-col items-center justify-between border border-gold px-4 py-4 text-center sm:aspect-[1.42/1] sm:px-8 sm:py-6">
          <div className="flex flex-col items-center">
            <img src={mark} alt="" className="size-10 sm:size-14" />
            <p className="eyebrow mt-2 text-[0.55rem] sm:text-[0.65rem]">Alpha Auron Academy · AAU</p>
          </div>
          <div>
            <p className="serif-accent text-xl sm:text-3xl">Certificate of</p>
            <p className="display text-[1.7rem] sm:text-5xl">{name}</p>
            <span className="mx-auto mt-2 block h-1 w-20 bg-gold" />
            <p className="mt-2 text-[11px] font-semibold text-char sm:text-sm">{basis}</p>
          </div>
          <div className="flex w-full items-end justify-between gap-3">
            <div className="text-left font-mono text-[9px] text-char sm:text-[10px]">
              <p>Unique ID</p>
              <p className="text-ink">AAU-SAMPLE-0{index + 1}</p>
            </div>
            <div className="grid size-14 place-items-center rounded-full border-2 border-ink bg-gold sm:size-18">
              <span className="display text-sm leading-none sm:text-lg">
                100%
                <br />
                Free
              </span>
            </div>
            <div className="size-10 sm:size-12">
              <SampleCode />
            </div>
          </div>
        </div>
      </div>
      <span aria-hidden="true" className="eyebrow absolute top-6 right-6 rotate-6 rounded border-2 border-ink/50 px-2 py-0.5 text-[0.55rem] text-ink/60 sm:top-9 sm:right-10">
        Sample layout
      </span>
    </div>
  );
}

function FreeGallery() {
  const [selected, setSelected] = useState(0);
  const certificate = FREE_CERTIFICATES[selected];
  const step = (d: number) => setSelected((s) => (s + d + FREE_CERTIFICATES.length) % FREE_CERTIFICATES.length);
  return (
    <div id="free-certificates" className="mt-14">
      <Reveal>
        <div className="flex flex-col gap-3 rounded-[2rem] bg-gold p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8">
          <div>
            <p className="eyebrow">Free AAU certificates</p>
            <p className="display mt-2 text-[clamp(2.6rem,6.4vw,5.6rem)]">
              8 free certificates – <span className="whitespace-nowrap">no additional fee</span>
            </p>
          </div>
          <p className="max-w-xs shrink-0 font-extrabold">All eight certificates are free. No extra payment is required.</p>
        </div>
      </Reveal>

      <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-center">
        <Reveal from="zoom" className="lg:col-span-7">
          <div className="relative px-1 pt-2 pb-4 sm:px-6">
            <span aria-hidden="true" className="absolute inset-x-3 top-6 bottom-8 -rotate-3 rounded-xl border border-beige bg-white sm:inset-x-10" />
            <span aria-hidden="true" className="absolute inset-x-3 top-6 bottom-8 rotate-2 rounded-xl bg-butter sm:inset-x-10" />
            <div key={selected} className="anim-panel relative" aria-live="polite">
              <CredentialArt title={certificate.title} basis={certificate.basis} index={selected} />
            </div>
          </div>
          <div className="flex items-center justify-center gap-4">
            <button type="button" onClick={() => step(-1)} className="grid size-11 cursor-pointer place-items-center rounded-full border-2 border-ink hover:bg-gold">
              <ArrowLeft aria-hidden="true" className="size-4" />
              <span className="sr-only">Previous certificate</span>
            </button>
            <p className="font-mono text-sm font-semibold">
              {selected + 1} / {FREE_CERTIFICATES.length}
            </p>
            <button type="button" onClick={() => step(1)} className="grid size-11 cursor-pointer place-items-center rounded-full border-2 border-ink hover:bg-gold">
              <ArrowRight aria-hidden="true" className="size-4" />
              <span className="sr-only">Next certificate</span>
            </button>
          </div>
        </Reveal>

        <ol className="border-t-2 border-ink lg:col-span-5">
          {FREE_CERTIFICATES.map((cert, i) => (
            <Reveal as="li" key={cert.title} delay={i * 60} from="right" className="border-b border-ink/20">
              <button
                type="button"
                aria-pressed={selected === i}
                onClick={() => setSelected(i)}
                className={cn("flex w-full cursor-pointer items-start gap-3 px-2 py-3 text-left transition-colors", selected === i ? "bg-butter" : "hover:bg-white")}
              >
                <span className={cn("mt-0.5 grid size-7 shrink-0 place-items-center rounded-full font-mono text-[11px]", selected === i ? "bg-ink text-gold" : "border border-ink")}>
                  {i + 1}
                </span>
                <span>
                  <span className="block leading-snug font-extrabold">{cert.title}</span>
                  <span className="block text-sm text-char">{cert.basis}</span>
                </span>
              </button>
            </Reveal>
          ))}
        </ol>
      </div>

      <div className="mt-10 grid gap-4 lg:grid-cols-12">
        <Reveal className="rounded-[2rem] border-2 border-ink bg-white p-6 sm:p-8 lg:col-span-8">
          <h3 className="display text-3xl">Free certificate policy</h3>
          <ul className="mt-4 space-y-3">
            {FREE_POLICY.map((item) => (
              <li key={item} className="flex gap-3 font-semibold">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gold">
                  <Check aria-hidden="true" className="size-3" strokeWidth={4} />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-5 flex gap-2.5 border-t border-beige pt-4 text-sm text-char">
            <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            QR verification and unique IDs confirm issue by AAU. Participation certificates and QR verification are not external
            accreditation.
          </p>
        </Reveal>
        <Reveal delay={100} className="flex flex-col justify-between rounded-[2rem] bg-ink p-6 text-cream sm:p-8 lg:col-span-4">
          <HandHeart aria-hidden="true" className="size-12 text-gold" />
          <div className="mt-8">
            <p className="eyebrow text-gold">AAU Promise</p>
            <p className="mt-3 text-2xl leading-snug font-extrabold">{AAU_PROMISE}</p>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

function PaidLedger() {
  return (
    <div id="paid-certificates" className="on-dark mt-12 rounded-[2.5rem] sm:mt-20 bg-ink p-5 text-cream sm:p-10">
      <Reveal>
        <p className="eyebrow text-gold">Paid assessment certificates</p>
        <div className="mt-3 grid gap-4 lg:grid-cols-12 lg:items-end">
          <h3 className="display text-[clamp(2.6rem,6vw,5.2rem)] lg:col-span-7">Seven paid assessment certificates</h3>
          <p className="text-cream/85 lg:col-span-5">
            These certificates are issued by AAU after students register for the relevant assessment, satisfy the requirements and
            pass. They are optional.
          </p>
        </div>
      </Reveal>
      <table className="mt-8 w-full border-collapse text-left">
        <caption className="sr-only">Paid assessment certificates, requirements and fees</caption>
        <thead className="hidden md:table-header-group">
          <tr className="eyebrow border-b-2 border-cream/30 text-cream/70">
            <th scope="col" className="py-3 pr-3 font-medium">Certificate</th>
            <th scope="col" className="py-3 pr-3 font-medium">Assessment requirement</th>
            <th scope="col" className="py-3 text-right font-medium">Fee</th>
          </tr>
        </thead>
        <tbody>
          {PAID_CERTIFICATES.map((cert, i) => (
            <tr key={cert.title} className="group grid grid-cols-[1fr_auto] gap-x-4 border-b border-cream/15 py-4 transition-colors hover:bg-cream/[0.06] md:table-row md:py-0">
              <th scope="row" className="text-left font-extrabold md:py-5 md:pr-3 md:text-xl">
                <span aria-hidden="true" className="mr-3 font-mono text-xs text-gold">
                  0{i + 1}
                </span>
                {cert.title}
              </th>
              <td className="order-3 col-span-2 mt-1 text-sm text-cream/75 md:mt-0 md:py-5 md:pr-3 md:text-base">{cert.requirement}</td>
              <td className="display order-2 text-right text-3xl text-gold tabular-nums md:py-5 md:text-4xl">{inr(cert.fee)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="flex items-center justify-between gap-4 pt-5 md:table-row">
            <th scope="row" colSpan={2} className="text-left font-extrabold md:pt-6">
              Total individual assessment certificate fees
            </th>
            <td className="display text-right text-5xl tabular-nums md:pt-6">{inr(PAID_TOTAL)}</td>
          </tr>
        </tfoot>
      </table>
      <ul className="mt-8 grid gap-3 text-sm text-cream/85 md:grid-cols-2">
        {[
          "These are proposed AAU retail prices and are not statutory or market-mandated rates.",
          "Paid certificates are not awarded automatically by joining a course. Every assessment-based credential requires the applicable assessment and successful completion. Assessment fees are separate from course fees.",
        ].map((note) => (
          <li key={note} className="flex gap-3 rounded-2xl border border-cream/20 p-4">
            <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-gold" />
            {note}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Combo() {
  const { goToForm } = useAdmission();
  return (
    <Reveal className="mt-6">
      <div id="certificate-combo" className="grid overflow-hidden rounded-[2.5rem] border-2 border-ink lg:grid-cols-2">
        <div className="relative overflow-hidden bg-gold p-6 sm:p-10">
          <p className="eyebrow">Certificate combo</p>
          <h3 className="display mt-4 text-[clamp(3rem,6.4vw,5.8rem)]">All seven certificate categories</h3>
          <ul className="mt-6 flex flex-wrap gap-1.5">
            {PAID_CERTIFICATES.map((cert) => (
              <li key={cert.title} className="rounded-full border border-ink bg-cream px-3 py-1.5 text-xs font-bold">
                {cert.title}
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-md font-semibold">
            Register for the complete set of seven assessment certificate categories under the combo arrangement.
          </p>
        </div>
        <div className="on-dark flex flex-col justify-center bg-ink p-6 text-cream sm:p-10">
          <p className="eyebrow inline-block self-start rounded-full border border-gold px-3 py-1.5 text-gold">
            Optional · Separate from course admission
          </p>
          <dl className="mt-8">
            <div className="flex items-baseline justify-between gap-4 border-b border-cream/20 pb-4">
              <dt className="font-bold">Individual total</dt>
              <dd className="display text-4xl text-cream/70 line-through decoration-gold decoration-4">{inr(PAID_TOTAL)}</dd>
            </div>
            <div className="pt-4">
              <dt className="eyebrow">Combo price</dt>
              <dd className="display text-[clamp(5.5rem,12vw,10rem)] leading-[0.85] text-gold">{inr(COMBO_PRICE)}</dd>
            </div>
          </dl>
          <button type="button" onClick={() => goToForm({ combo: "Yes" })} className="btn btn-gold mt-6">
            Add combo to my enquiry
            <Plus aria-hidden="true" className="size-4" />
          </button>
          <p className="mt-5 text-sm leading-relaxed text-cream/80">
            The combo covers the applicable assessment registrations and certificates, subject to meeting and passing each
            assessment requirement. It is not a guaranteed award.
          </p>
        </div>
      </div>
    </Reveal>
  );
}

function AssessmentLevels() {
  return (
    <div id="assessment" className="mt-14 sm:mt-20">
      <Reveal>
        <p className="eyebrow">Final practical assessment</p>
        <div className="mt-3 flex flex-col justify-between gap-3 border-b-2 border-ink pb-5 sm:flex-row sm:items-end">
          <h3 className="display text-[clamp(2.4rem,5vw,4.2rem)]">Assessment matched to your level</h3>
          <p className="max-w-sm text-sm font-semibold text-char">
            Students can pursue assessments appropriate to their enrolled learning level.
          </p>
        </div>
      </Reveal>
      <Play>
        <ol>
          {PACKAGES.map((pkg, i) => (
            <li key={pkg.id} className="grid items-center gap-3 border-b border-ink/20 py-5 sm:grid-cols-[180px_1fr_auto] sm:gap-8">
              <p>
                <span className="eyebrow block text-char">Assessment level</span>
                <span className="display text-3xl">{pkg.assessmentLevel}</span>
              </p>
              <span aria-hidden="true" className="grid h-6 grid-cols-12 gap-1">
                {Array.from({ length: 12 }, (_, s) => (
                  <span
                    key={s}
                    className={cn("anim-grow-y rounded-sm", s < (i + 1) * 4 ? (i === 2 ? "bg-ink" : "bg-gold") : "bg-beige")}
                    style={vars({ "--d": `${s * 60}ms` })}
                  />
                ))}
              </span>
              <p className="text-sm sm:text-right">
                <span className="eyebrow block text-char">Corresponding package</span>
                <span className="font-extrabold">
                  {pkg.name} – {inr(pkg.price)}
                </span>
              </p>
            </li>
          ))}
        </ol>
      </Play>
      <p className="mt-4 text-sm text-char">
        The amounts above are <strong>course package fees</strong>. They are different from the separate{" "}
        <a href="#paid-certificates" className="font-bold underline decoration-gold decoration-2 underline-offset-2">
          paid certificate assessment prices
        </a>
        .
      </p>
    </div>
  );
}

export function Certificates() {
  return (
    <section id="certificates" aria-labelledby="certificates-title" className="bg-cream py-20 sm:py-28">
      <div className="wrap-site">
        <SectionTag index="10">Certificates and student recognition</SectionTag>
        <div className="mt-8 grid items-end gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <h2 id="certificates-title" className="display text-[clamp(3.2rem,8.2vw,7.6rem)]">
              Your learning deserves <span className="serif-accent text-[1.06em]">recognition.</span>
            </h2>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-4">
            <p className="border-l-4 border-gold pl-4 font-semibold text-char">
              Two separate kinds of certificates: free AAU participation certificates, and optional paid certificates that must be
              earned through assessment.
            </p>
          </Reveal>
        </div>
        <FreeGallery />
        <PaidLedger />
        <Combo />
        <AssessmentLevels />
      </div>
    </section>
  );
}
