export const ACADEMY = {
  name: "Alpha Auron Academy",
  company: "Alpha Auron Private Limited",
  tagline: "Intelligence in Every Innovation",
  programme: "Digital Marketing & Growth Strategy",
  programmeSubtitle: "4-Week Practical Training Programme",
  website: "https://alphaauron.com",
  websiteLabel: "alphaauron.com",
  privacyUrl: "https://alphaauron.com/legal#privacy",
  email: "contact@alphaauron.com",
  phoneDisplay: "+91 6303059843",
  phoneHref: "tel:+916303059843",
  whatsappNumber: "916303059843",
  mapsUrl: "https://maps.app.goo.gl/pLkmromKgNesKNj67",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Alpha+Auron+Private+Limited,+Madanapalle+Road,+Kothaindlu,+Punganur,+Andhra+Pradesh+517247&output=embed",
  addressLines: [
    "28-39/6, First Floor,",
    "Punganur, 28th Block, Kothaindlu,",
    "Madanapalli Road,",
    "Chittoor District,",
    "Andhra Pradesh – 517247, India.",
  ],
  copyrightYear: 2027,
} as const;

export const INTAKE = {
  label: "January 2027",
  startISO: "2027-01-01T00:00:00+05:30",
  endISO: "2027-01-28T23:59:59+05:30",
  offerDeadlineISO: "2026-12-31T23:59:59+05:30",
  offerPrice: 2999,
  durationWeeks: 4,
  durationDays: 28,
  daysPerWeek: 3,
  hoursPerDay: 3,
  mode: "On-site classroom training",
  location: "Punganur, Andhra Pradesh",
} as const;

export const TOTAL_HOURS = INTAKE.hoursPerDay * INTAKE.daysPerWeek * INTAKE.durationWeeks;
export const COMBO_PRICE = 1050;
export const BATCH_RANGE = "1 January – 28 January 2027";
export const DEADLINE_TEXT = "31 December 2026, 11:59 PM";
export const PROCESS_WORDS = ["Create", "Promote", "Advertise", "Analyse", "Grow"] as const;

export const inr = (value: number) => `₹${value.toLocaleString("en-IN")}`;

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${ACADEMY.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const GENERAL_MESSAGE = `Hello Alpha Auron Academy,\n\nI would like to know more about the ${ACADEMY.programme} ${INTAKE.label} programme.`;
