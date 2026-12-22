import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { AlertTriangle, ArrowLeft, ArrowRight, Check, CheckCircle2, Copy, Mail, MessageCircle, Phone, Send } from "lucide-react";
import { useAdmission } from "../context/admission";
import { ACADEMY, COMBO_PRICE, GENERAL_MESSAGE, INTAKE, inr, whatsappLink } from "../data/academy";
import { OFFER_SAVINGS, PACKAGES, choiceLabel, type Choice } from "../data/packages";
import { useOfferOpen } from "../hooks";
import { cn } from "../utils/cn";
import { Countdown, Reveal, SectionTag } from "./ui";

const OCCUPATIONS = ["Student", "Working Professional", "Business Owner", "Other"];
const EXPERIENCE = ["Beginner", "Basic", "Intermediate", "Advanced"];
const STEPS = ["Personal details", "Education & experience", "Package selection", "Certificates & consent", "Submit enquiry"];

const INITIAL = { name: "", mobile: "", email: "", city: "", qualification: "", occupation: "", experience: "", consent: false };
type Values = typeof INITIAL;
type FullValues = Values & { packageChoice: Choice; combo: string };
type ErrorKey = "name" | "mobile" | "email" | "packageChoice" | "consent";
type Errors = Partial<Record<ErrorKey, string>>;

const ERROR_ORDER: ErrorKey[] = ["name", "mobile", "email", "packageChoice", "consent"];
const STEP_FIELDS: ErrorKey[][] = [["name", "mobile", "email"], [], ["packageChoice"], ["consent"], []];
const stepOf = (key: ErrorKey) => STEP_FIELDS.findIndex((fields) => fields.includes(key));

function normaliseMobile(input: string) {
  const match = input.replace(/[\s\-().]/g, "").match(/^(?:\+91|91|0)?([6-9]\d{9})$/);
  return match ? match[1] : null;
}

function validate(v: FullValues) {
  const errors: Errors = {};
  const name = v.name.trim();
  if (!name) errors.name = "Please enter your full name.";
  else if (!/^[\p{L}\p{M}][\p{L}\p{M} .'-]+$/u.test(name)) errors.name = "Please use letters only (spaces, dots and hyphens are fine).";
  if (!v.mobile.trim()) errors.mobile = "Please enter your mobile number.";
  else if (!normaliseMobile(v.mobile)) errors.mobile = "Enter a valid 10-digit Indian mobile number (starting 6–9).";
  if (v.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) errors.email = "That email address doesn't look right.";
  if (!v.packageChoice) errors.packageChoice = "Please choose a package.";
  if (!v.consent) errors.consent = "We need your consent to contact you about admission.";
  return errors;
}

function buildMessage(v: FullValues, offerOpen: boolean) {
  const text = (value: string) => value.trim() || "Not provided";
  const mobile = normaliseMobile(v.mobile);
  return [
    "Hello Alpha Auron Academy,",
    "",
    `I am interested in ${offerOpen ? "pre-booking" : "joining"} the ${ACADEMY.programme} ${INTAKE.label} programme.`,
    "",
    `Name: ${text(v.name)}`,
    `Mobile: ${mobile ? `+91 ${mobile}` : text(v.mobile)}`,
    `Email: ${text(v.email)}`,
    `City: ${text(v.city)}`,
    `Qualification: ${text(v.qualification)}`,
    `Occupation: ${text(v.occupation)}`,
    `Experience: ${text(v.experience)}`,
    `Selected Package: ${v.packageChoice ? choiceLabel(v.packageChoice) : "Not provided"}`,
    `Certificate Combo: ${v.combo}`,
    "",
    "Please share the admission and booking details.",
    "",
    "Thank you.",
  ].join("\n");
}

function FieldError({ id, children }: { id: string; children?: string }) {
  if (!children) return null;
  return (
    <p id={id} className="mt-1.5 flex items-start gap-1.5 text-sm font-bold">
      <span className="grid size-5 shrink-0 place-items-center rounded-full bg-gold">
        <AlertTriangle aria-hidden="true" className="size-3" strokeWidth={3} />
      </span>
      {children}
    </p>
  );
}

function Label({ htmlFor, children, optional }: { htmlFor: string; children: ReactNode; optional?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="flex items-baseline justify-between gap-2 text-sm font-extrabold">
      <span>{children}</span>
      {optional && <span className="eyebrow text-[0.6rem] text-char">Optional</span>}
    </label>
  );
}

function Radios({ legend, name, options, value, onChange }: { legend: string; name: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <fieldset>
      <legend className="flex w-full items-baseline justify-between text-sm font-extrabold">
        <span>{legend}</span>
        <span className="eyebrow text-[0.6rem] text-char">Optional</span>
      </legend>
      <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {options.map((option) => (
          <label key={option} className="cursor-pointer">
            <input type="radio" name={name} value={option} checked={value === option} onChange={() => onChange(option)} className="peer sr-only" />
            <span className="flex h-full min-h-12 items-center justify-center rounded-2xl border-[1.5px] border-beige px-2 text-center text-[13px] leading-tight font-bold transition-colors peer-checked:border-ink peer-checked:bg-gold peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink hover:border-ink">
              {option}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function Admission() {
  const { choice, setChoice, combo, setCombo, signal } = useAdmission();
  const offerOpen = useOfferOpen();
  const [values, setValues] = useState<Values>(INITIAL);
  const [errors, setErrors] = useState<Errors>({});
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [result, setResult] = useState<{ message: string; url: string; blocked: boolean } | null>(null);
  const [copied, setCopied] = useState<"idle" | "copied" | "failed">("idle");
  const focusTarget = useRef<string | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const packageChoice: Choice = !offerOpen && choice === "offer" ? "" : choice;
  const data: FullValues = { ...values, packageChoice, combo };
  const errorCount = STEP_FIELDS[step].filter((key) => errors[key]).length;

  const clear = (key: ErrorKey) => setErrors((e) => (e[key] ? { ...e, [key]: undefined } : e));
  const update = <K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (ERROR_ORDER.includes(key as ErrorKey)) clear(key as ErrorKey);
  };

  // A package or combo chosen elsewhere on the page re-opens the form with it applied.
  useEffect(() => {
    if (!signal) return;
    setResult(null);
    setErrors((e) => ({ ...e, packageChoice: undefined }));
  }, [signal]);

  useEffect(() => {
    if (!focusTarget.current) return;
    document.getElementById(focusTarget.current)?.focus({ preventScroll: focusTarget.current === "step-title" });
    focusTarget.current = null;
  });

  useEffect(() => {
    if (!result) return;
    resultRef.current?.focus({ preventScroll: true });
    resultRef.current?.scrollIntoView({ block: "nearest" });
  }, [result]);

  const goToStep = (next: number, focus = "step-title") => {
    setDirection(next >= step ? 1 : -1);
    setStep(next);
    focusTarget.current = focus;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const all = validate(data);
    if (step < STEPS.length - 1) {
      const here = STEP_FIELDS[step].filter((key) => all[key]);
      setErrors((e) => ({ ...e, ...Object.fromEntries(STEP_FIELDS[step].map((k) => [k, all[k]])) }));
      if (here.length) focusTarget.current = `field-${here[0]}`;
      else goToStep(step + 1);
      return;
    }
    setErrors(all);
    const first = ERROR_ORDER.find((key) => all[key]);
    if (first) {
      goToStep(stepOf(first), `field-${first}`);
      return;
    }
    const message = buildMessage(data, offerOpen);
    const url = whatsappLink(message);
    const popup = window.open(url, "_blank");
    if (popup) popup.opener = null;
    setCopied("idle");
    setResult({ message, url, blocked: !popup });
  };

  const copy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.message);
      setCopied("copied");
    } catch {
      setCopied("failed");
    }
  };

  const describe = (key: ErrorKey) => (errors[key] ? { "aria-invalid": true, "aria-describedby": `error-${key}` } : {});

  const options = [
    ...(offerOpen
      ? [{ id: "offer" as const, title: "January Special Offer – All Three Packages", price: INTAKE.offerPrice, note: `Save ${inr(OFFER_SAVINGS)}` }]
      : []),
    ...PACKAGES.map((p) => ({ id: p.id, title: p.name, price: p.price, note: p.stage })),
  ];

  const review: [string, string, number][] = [
    ["Full name", values.name, 0],
    ["Mobile number", values.mobile, 0],
    ["Email address", values.email, 0],
    ["City / Location", values.city, 0],
    ["Educational qualification", values.qualification, 1],
    ["Current occupation", values.occupation, 1],
    ["Digital marketing experience", values.experience, 1],
    ["Preferred package", packageChoice ? choiceLabel(packageChoice) : "", 2],
    ["Certificate combo", combo, 3],
    ["Consent to be contacted", values.consent ? "Yes" : "", 3],
  ];

  return (
    <section id="admission" aria-labelledby="admission-title" className="bg-butter py-20 sm:py-28">
      <div className="wrap-site grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <Reveal>
            <SectionTag index="13">Admission enquiry</SectionTag>
            <h2 id="admission-title" className="display mt-8 text-[clamp(3rem,6vw,5.4rem)]">
              Let's start building your <span className="serif-accent text-[1.1em]">marketing skills.</span>
            </h2>
            <p className="mt-6 text-lg font-extrabold">
              {offerOpen ? `Pre-book your ${INTAKE.label} seat` : `Enquire about ${INTAKE.label} admission`}
            </p>
            <ol className="mt-4 border-t-2 border-ink">
              {["Fill in the short form.", "Send the pre-filled WhatsApp message.", "Our admissions team contacts you to confirm the next steps."].map((line, i) => (
                <li key={line} className="flex items-center gap-4 border-b border-ink/25 py-3 font-semibold">
                  <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-ink font-mono text-sm text-gold">
                    {i + 1}
                  </span>
                  {line}
                </li>
              ))}
            </ol>
            {offerOpen && (
              <div className="mt-7">
                <p className="mb-3 text-sm font-extrabold">Special offer closes 31 December 2026, 11:59 PM</p>
                <Countdown />
              </div>
            )}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <a href={whatsappLink(GENERAL_MESSAGE)} target="_blank" rel="noopener noreferrer" className="btn btn-ink">
                <MessageCircle aria-hidden="true" className="size-4" /> WhatsApp us
              </a>
              <a href={ACADEMY.phoneHref} className="btn btn-outline whitespace-nowrap">
                <Phone aria-hidden="true" className="size-4" /> {ACADEMY.phoneDisplay}
              </a>
            </div>
          </Reveal>
        </div>

        <div className="min-w-0 lg:col-span-7">
          <div id="admission-form" tabIndex={-1} className="overflow-hidden rounded-[2rem] border-2 border-ink bg-white shadow-[12px_12px_0_0_#171717] outline-none">
            <div className="flex items-center justify-between gap-3 border-b-2 border-ink bg-ink px-5 py-3 text-cream">
              <span aria-hidden="true" className="flex gap-1.5">
                <span className="size-3 rounded-full bg-gold" />
                <span className="size-3 rounded-full bg-butter" />
                <span className="size-3 rounded-full bg-cream" />
              </span>
              <p className="eyebrow text-[0.62rem]">New enquiry</p>
              <p className="font-mono text-xs font-semibold text-gold">{result ? "Ready" : `Step ${step + 1} of ${STEPS.length}`}</p>
            </div>

            <div className="p-5 sm:p-8">
              {packageChoice && !result && (
                <p className="mb-5 flex flex-wrap items-center gap-2 rounded-2xl bg-cream px-4 py-2.5 text-sm font-bold">
                  <CheckCircle2 aria-hidden="true" className="size-4" />
                  Selected: {choiceLabel(packageChoice)}
                  {combo === "Yes" && <span className="rounded-full bg-gold px-2 py-0.5 text-xs">+ certificate combo</span>}
                </p>
              )}

              {result ? (
                <div ref={resultRef} tabIndex={-1} role="status" className="anim-panel outline-none">
                  <span className="grid size-16 place-items-center rounded-full bg-gold">
                    <Send aria-hidden="true" className="size-7" />
                  </span>
                  <h3 className="display mt-5 text-4xl sm:text-5xl">Your details are ready — now send them on WhatsApp</h3>
                  <p className="mt-4 leading-relaxed">
                    WhatsApp should open with your message filled in. <strong>Press send</strong> to share it with our admissions
                    team. This is an enquiry only, not a confirmation of admission or payment. The team will contact you to confirm
                    the next steps.
                  </p>
                  {result.blocked && (
                    <p role="alert" className="mt-4 flex gap-2 rounded-2xl border-2 border-ink bg-butter p-3 text-sm font-bold">
                      <AlertTriangle aria-hidden="true" className="size-4 shrink-0" />
                      Your browser blocked the new tab. Tap “Open WhatsApp” below.
                    </p>
                  )}
                  <pre className="mt-5 max-h-60 overflow-auto rounded-2xl bg-cream p-4 font-sans text-sm leading-relaxed break-words whitespace-pre-wrap">
                    {result.message}
                  </pre>
                  <div className="mt-5 grid gap-3 sm:grid-cols-3">
                    <a href={result.url} target="_blank" rel="noopener noreferrer" className="btn btn-gold border-ink sm:col-span-3">
                      <MessageCircle aria-hidden="true" className="size-4" /> Open WhatsApp
                    </a>
                    <button type="button" onClick={copy} className="btn btn-outline">
                      <Copy aria-hidden="true" className="size-4" /> {copied === "copied" ? "Copied" : "Copy"}
                    </button>
                    <a href={`mailto:${ACADEMY.email}?subject=${encodeURIComponent(`Admission enquiry – ${INTAKE.label}`)}&body=${encodeURIComponent(result.message)}`} className="btn btn-outline">
                      <Mail aria-hidden="true" className="size-4" /> Email
                    </a>
                    <button type="button" onClick={() => setResult(null)} className="btn btn-outline">
                      Edit details
                    </button>
                  </div>
                  {copied === "failed" && <p className="mt-3 text-sm">Copy isn't available here — select the text above instead.</p>}
                </div>
              ) : (
                <form noValidate onSubmit={handleSubmit}>
                  <ol aria-label="Form progress" className="relative grid grid-cols-5">
                    <span aria-hidden="true" className="absolute top-4 right-[10%] left-[10%] h-1 rounded bg-beige">
                      <span className="block h-full rounded bg-ink transition-all duration-500" style={{ width: `${(step / (STEPS.length - 1)) * 100}%` }} />
                    </span>
                    {STEPS.map((label, i) => (
                      <li key={label} className="relative flex flex-col items-center text-center">
                        <button
                          type="button"
                          disabled={i > step}
                          onClick={() => goToStep(i)}
                          aria-current={i === step ? "step" : undefined}
                          className={cn(
                            "grid size-9 place-items-center rounded-full border-2 font-mono text-sm font-semibold transition-colors",
                            i < step && "cursor-pointer border-ink bg-ink text-gold",
                            i === step && "border-ink bg-gold",
                            i > step && "border-beige bg-white text-char",
                          )}
                        >
                          {i < step ? <Check aria-hidden="true" className="size-4" strokeWidth={3} /> : i + 1}
                          <span className="sr-only">
                            {label}
                            {i < step ? " (completed)" : ""}
                          </span>
                        </button>
                        <span aria-hidden="true" className={cn("mt-2 hidden text-[11px] leading-tight font-bold sm:block", i !== step && "text-char/80")}>
                          {label}
                        </span>
                      </li>
                    ))}
                  </ol>

                  <div key={step} className="mt-7 min-h-[20rem]" style={{ animation: `${direction > 0 ? "step-next" : "step-back"} 0.45s cubic-bezier(.2,.75,.15,1) both` }}>
                    <h3 id="step-title" tabIndex={-1} className="display text-3xl outline-none">
                      {STEPS[step]}
                    </h3>
                    {errorCount > 0 && (
                      <p role="alert" className="mt-4 rounded-2xl border-2 border-ink bg-butter px-4 py-3 text-sm font-extrabold">
                        Please check {errorCount === 1 ? "the highlighted field" : `the ${errorCount} highlighted fields`} below.
                      </p>
                    )}

                    {step === 0 && (
                      <div className="mt-5 grid gap-5 sm:grid-cols-2">
                        <div className="sm:col-span-2">
                          <Label htmlFor="field-name">Full name</Label>
                          <input id="field-name" name="name" autoComplete="name" required maxLength={80} value={values.name} onChange={(e) => update("name", e.target.value)} className="field" {...describe("name")} />
                          <FieldError id="error-name">{errors.name}</FieldError>
                        </div>
                        <div>
                          <Label htmlFor="field-mobile">Mobile number</Label>
                          <input id="field-mobile" name="mobile" type="tel" inputMode="tel" autoComplete="tel" required maxLength={18} placeholder="10-digit mobile" value={values.mobile} onChange={(e) => update("mobile", e.target.value)} className="field" {...describe("mobile")} />
                          <FieldError id="error-mobile">{errors.mobile}</FieldError>
                        </div>
                        <div>
                          <Label htmlFor="field-email" optional>
                            Email address
                          </Label>
                          <input id="field-email" name="email" type="email" inputMode="email" autoComplete="email" maxLength={120} value={values.email} onChange={(e) => update("email", e.target.value)} className="field" {...describe("email")} />
                          <FieldError id="error-email">{errors.email}</FieldError>
                        </div>
                        <div className="sm:col-span-2">
                          <Label htmlFor="field-city" optional>
                            City / Location
                          </Label>
                          <input id="field-city" name="city" autoComplete="address-level2" maxLength={80} value={values.city} onChange={(e) => update("city", e.target.value)} className="field" />
                        </div>
                      </div>
                    )}

                    {step === 1 && (
                      <div className="mt-5 space-y-6">
                        <div>
                          <Label htmlFor="field-qualification" optional>
                            Educational qualification
                          </Label>
                          <input id="field-qualification" name="qualification" maxLength={80} value={values.qualification} onChange={(e) => update("qualification", e.target.value)} className="field" />
                        </div>
                        <Radios legend="Current occupation" name="occupation" options={OCCUPATIONS} value={values.occupation} onChange={(v) => update("occupation", v)} />
                        <Radios legend="Digital marketing experience" name="experience" options={EXPERIENCE} value={values.experience} onChange={(v) => update("experience", v)} />
                      </div>
                    )}

                    {step === 2 && (
                      <fieldset className="mt-5" aria-describedby={errors.packageChoice ? "error-packageChoice" : undefined}>
                        <legend className="text-sm font-extrabold">Preferred package</legend>
                        <div className="mt-2 grid gap-2">
                          {options.map((option, i) => (
                            <label key={option.id} className="cursor-pointer">
                              <input
                                type="radio"
                                id={i === 0 ? "field-packageChoice" : undefined}
                                name="package"
                                value={option.id}
                                required
                                checked={packageChoice === option.id}
                                onChange={() => {
                                  setChoice(option.id);
                                  clear("packageChoice");
                                }}
                                className="peer sr-only"
                              />
                              <span
                                className={cn(
                                  "flex items-center gap-3 rounded-2xl border-2 p-3.5 transition-colors peer-checked:border-ink peer-checked:bg-gold peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink hover:border-ink",
                                  option.id === "offer" ? "border-gold bg-cream" : "border-beige",
                                )}
                              >
                                <span aria-hidden="true" className={cn("size-5 shrink-0 rounded-full border-2 border-ink bg-white", packageChoice === option.id && "border-[6px]")} />
                                <span className="min-w-0 flex-1">
                                  <span className="block text-sm leading-snug font-extrabold">{option.title}</span>
                                  <span className="block text-xs font-semibold text-char">{option.note}</span>
                                </span>
                                <span className="display text-2xl">{inr(option.price)}</span>
                              </span>
                            </label>
                          ))}
                        </div>
                        <FieldError id="error-packageChoice">{errors.packageChoice}</FieldError>
                        {offerOpen && (packageChoice === "professional" || packageChoice === "mastery") && (
                          <p className="mt-3 rounded-2xl bg-butter p-3 text-sm font-semibold">
                            Heads up: the January Special gives you all three packages for {inr(INTAKE.offerPrice)}.{" "}
                            <button type="button" onClick={() => setChoice("offer")} className="cursor-pointer font-extrabold underline">
                              Switch to the offer
                            </button>
                          </p>
                        )}
                      </fieldset>
                    )}

                    {step === 3 && (
                      <div className="mt-5 space-y-6">
                        <fieldset>
                          <legend className="text-sm font-extrabold">Interested in the optional certificate combo?</legend>
                          <div className="mt-2 grid max-w-xs grid-cols-2 gap-2">
                            {(["Yes", "No"] as const).map((option) => (
                              <label key={option} className="cursor-pointer">
                                <input type="radio" name="combo" value={option} checked={combo === option} onChange={() => setCombo(option)} className="peer sr-only" />
                                <span className="flex min-h-12 items-center justify-center rounded-2xl border-2 border-beige font-extrabold peer-checked:border-ink peer-checked:bg-gold peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink hover:border-ink">
                                  {option}
                                </span>
                              </label>
                            ))}
                          </div>
                          <p className="mt-2 text-sm text-char">
                            {inr(COMBO_PRICE)}, charged separately from training. Certificates require passing each assessment.
                          </p>
                        </fieldset>
                        <div>
                          <label className="flex cursor-pointer items-start gap-3 rounded-2xl border-2 border-beige p-4 hover:border-ink">
                            <input id="field-consent" type="checkbox" required checked={values.consent} onChange={(e) => update("consent", e.target.checked)} className="mt-0.5 size-5 shrink-0 accent-ink" {...describe("consent")} />
                            <span className="text-sm leading-relaxed font-semibold">
                              I agree to be contacted by {ACADEMY.name} by phone, WhatsApp or email about admission.{" "}
                              <a href={ACADEMY.privacyUrl} target="_blank" rel="noopener noreferrer" className="font-extrabold underline">
                                Privacy policy
                              </a>
                            </span>
                          </label>
                          <FieldError id="error-consent">{errors.consent}</FieldError>
                        </div>
                      </div>
                    )}

                    {step === 4 && (
                      <div className="mt-5">
                        <p className="text-sm font-semibold text-char">Check your details, then send your enquiry.</p>
                        <dl className="mt-3 divide-y divide-beige rounded-2xl border-2 border-beige">
                          {review.map(([term, value, at]) => (
                            <div key={term} className="grid grid-cols-[1fr_auto] items-center gap-x-3 px-4 py-2 sm:grid-cols-[190px_1fr_auto]">
                              <dt className="text-xs font-bold text-char">{term}</dt>
                              <dd className="order-3 col-span-2 text-sm font-extrabold break-words sm:order-none sm:col-span-1">{value || "Not provided"}</dd>
                              <button type="button" onClick={() => goToStep(at)} className="cursor-pointer text-xs font-extrabold underline">
                                Edit<span className="sr-only"> {term}</span>
                              </button>
                            </div>
                          ))}
                        </dl>
                        <p className="mt-4 text-sm leading-relaxed text-char">
                          This opens WhatsApp with your details filled in. This website doesn't store them, and nothing is shared
                          until you press send. No payment details are collected.
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="mt-6 flex flex-col-reverse gap-3 border-t-2 border-beige pt-5 sm:flex-row sm:justify-between">
                    {step > 0 ? (
                      <button type="button" onClick={() => goToStep(step - 1)} className="btn btn-outline">
                        <ArrowLeft aria-hidden="true" className="size-4" /> Back
                      </button>
                    ) : (
                      <span />
                    )}
                    {step < STEPS.length - 1 ? (
                      <button type="submit" className="btn btn-ink sm:min-w-52">
                        Next step <ArrowRight aria-hidden="true" className="btn-arrow size-4" />
                      </button>
                    ) : (
                      <button type="submit" className="btn btn-gold border-ink sm:min-w-64">
                        <Send aria-hidden="true" className="size-4" />
                        {offerOpen ? "Pre-book via WhatsApp" : "Send enquiry via WhatsApp"}
                      </button>
                    )}
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
