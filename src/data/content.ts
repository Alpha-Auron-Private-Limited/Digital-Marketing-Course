import { BATCH_RANGE, COMBO_PRICE, INTAKE, TOTAL_HOURS, inr } from "./academy";

export const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "packages", label: "Packages" },
  { id: "curriculum", label: "Curriculum" },
  { id: "projects", label: "Projects" },
  { id: "certificates", label: "Certificates" },
  { id: "location", label: "Location" },
  { id: "faq", label: "FAQs" },
  { id: "contact", label: "Contact" },
];

export const AUDIENCE = [
  "Students",
  "Beginners",
  "Aspiring digital marketers",
  "Entrepreneurs",
  "Business owners",
  "Anyone building professional skills",
];

export const CURRICULUM_AREAS = [
  "Marketing fundamentals",
  "Social media marketing",
  "Search Engine Optimisation",
  "Paid advertising",
  "Content creation",
  "Lead generation",
  "Email marketing",
  "Marketing analytics",
  "Performance marketing",
  "Marketing automation",
  "AI-powered marketing",
  "E-commerce marketing",
  "Influencer marketing",
  "Agency development",
];

export const HIGHLIGHTS = [
  { figure: 4, label: "Weeks of Practical Training" },
  { figure: 28, label: "Day Learning Programme" },
  { figure: 3, label: "Progressive Learning Packages" },
  { figure: 5, label: "Core Practical Pillars" },
];

export const HIGHLIGHT_NOTES = [
  "On-Site Training in Punganur",
  "Instructor-Led Learning",
  "Practical Projects and Campaign Simulations",
];

export const TRAINING_FEATURES = [
  "Instructor-led sessions",
  "Practical learning",
  "Marketing tools and platform demonstrations",
  "Assignments and projects",
  "Campaign simulations",
  "Student learning support",
];

export const OUTCOMES = [
  "Develop digital marketing strategies for businesses.",
  "Manage social media business accounts.",
  "Create professional marketing creatives.",
  "Plan and manage content calendars.",
  "Implement SEO fundamentals.",
  "Understand Meta and Google advertising campaign setup.",
  "Generate and manage leads.",
  "Develop email marketing campaigns.",
  "Understand marketing analytics and reporting.",
  "Use AI tools for marketing productivity.",
  "Understand marketing automation.",
  "Plan e-commerce marketing activities.",
  "Build a basic digital marketing agency plan.",
  "Develop a portfolio of practical marketing projects.",
];

export const COMMITMENTS = [
  {
    title: "Costs listed separately",
    text: "Training fees, optional assessment fees and outside expenses such as ad budgets are each shown for what they are.",
  },
  {
    title: "No outcome guarantees",
    text: "We teach skills through practice. We do not promise jobs, clients, leads, sales or income.",
  },
  {
    title: "Free participation recognition",
    text: "Eight participation certificates at no extra cost, issued when the relevant activity is completed.",
  },
  {
    title: "Practice you can show",
    text: "Every package has its own practical projects, so learning turns into work you can present.",
  },
];

export type Level = "yes" | "no" | "Intro" | "Basic" | "Practical" | "Advanced";

export const COMPARISON: { topic: string; levels: [Level, Level, Level] }[] = [
  { topic: "Digital Marketing Fundamentals", levels: ["yes", "yes", "yes"] },
  { topic: "Social Media Marketing", levels: ["Basic", "Advanced", "Advanced"] },
  { topic: "Content Creation", levels: ["Basic", "Advanced", "Advanced"] },
  { topic: "SEO", levels: ["Basic", "Practical", "Advanced"] },
  { topic: "Meta Ads", levels: ["no", "Practical", "Advanced"] },
  { topic: "Google Ads", levels: ["no", "Practical", "Advanced"] },
  { topic: "Lead Generation", levels: ["no", "yes", "yes"] },
  { topic: "Email Marketing", levels: ["no", "yes", "yes"] },
  { topic: "Marketing Analytics", levels: ["Basic", "Advanced", "Advanced"] },
  { topic: "Marketing Automation", levels: ["no", "Intro", "Practical"] },
  { topic: "AI Marketing", levels: ["no", "Intro", "Advanced"] },
  { topic: "E-commerce Marketing", levels: ["no", "Intro", "Advanced"] },
  { topic: "Agency Development", levels: ["no", "no", "yes"] },
];

export const TOOL_GROUPS = [
  {
    id: "ads",
    title: "Advertising",
    tools: ["Meta Business Suite", "Meta Ads Manager", "Google Ads"],
  },
  {
    id: "analytics",
    title: "Analytics and SEO",
    tools: ["Google Analytics 4", "Google Search Console", "Google Trends"],
  },
  { id: "creative", title: "Creative", tools: ["Canva", "CapCut"] },
  { id: "website", title: "Website", tools: ["WordPress"] },
  { id: "email", title: "Email", tools: ["Mailchimp"] },
  { id: "ai", title: "AI", tools: ["ChatGPT", "Google Gemini", "AI content creation tools"] },
] as const;

export const SEPARATE_COSTS =
  "Premium subscriptions, advertising spend, domains, software and third-party expenses are separate unless explicitly included.";

export const DISCLAIMER =
  "This programme is designed for educational and skill-development purposes. Course completion does not guarantee leads, sales, employment, clients or profits. Advertising budgets, website and domain costs, premium software, third-party subscriptions and campaign expenses are separate unless explicitly included. Live advertising accounts and campaigns are subject to platform approval and applicable policies. Assessment-based certificates are issued only after satisfying the relevant assessment requirements.";

export function faqs(offerOpen: boolean) {
  return [
    { q: "What is the duration of this course?", a: "The programme runs for four weeks, from 1 January to 28 January 2027." },
    {
      q: "Is this course suitable for beginners?",
      a: "Yes. The Starter package is designed for beginners, and the programme progresses towards professional and advanced marketing skills.",
    },
    {
      q: "What is the difference between the three packages?",
      a: "Starter covers marketing foundations, social media, content creation and SEO basics. Professional adds paid advertising, professional SEO, lead generation, email marketing and analytics. Mastery adds performance marketing, CRO, automation, AI, e-commerce, influencer marketing and agency development.",
    },
    {
      q: "What is the January special offer?",
      a: `All three training packages are available together for ${inr(INTAKE.offerPrice)} during the ${INTAKE.label} special offer.${offerOpen ? "" : " This offer has now closed."}`,
    },
    {
      q: "When does the offer end?",
      a: offerOpen
        ? "Pre-booking for the special offer ends on 31 December 2026 at 11:59 PM."
        : "Pre-booking for the special offer ended on 31 December 2026 at 11:59 PM. Contact admissions for current availability.",
    },
    { q: "Where will classes take place?", a: `Training is conducted on-site at Alpha Auron Academy, ${INTAKE.location}.` },
    {
      q: "How many hours of training are provided?",
      a: `Three hours per day, three days per week, for four weeks, totalling ${TOTAL_HOURS} scheduled classroom hours.`,
    },
    {
      q: "Are advertising budgets included?",
      a: "No. Advertising spend, domains, website costs, premium software and third-party platform subscriptions are separate unless explicitly included.",
    },
    {
      q: "Will I receive a certificate?",
      a: "Course completion certification is subject to the applicable course requirements. Eight AAU participation certificates are available free when the relevant activities are completed. Separate paid assessment-based certificates are also available.",
    },
    { q: "Are the eight free certificates really free?", a: "Yes. There is no additional fee for the eight listed participation certificates." },
    {
      q: "Are paid assessment certificates compulsory?",
      a: "No. They are optional. Students must register for the relevant assessment and satisfy its requirements.",
    },
    {
      q: `Is the ${inr(COMBO_PRICE)} certificate combo included in the January training offer?`,
      a: "No. The certificate combo is optional and charged separately.",
    },
    {
      q: "Will I get a job or guaranteed clients after the course?",
      a: "The course develops practical skills and project experience. Employment, clients, leads, sales and income are not guaranteed.",
    },
    { q: "Can business owners join?", a: "Yes. Business owners can learn to develop and manage their own digital marketing strategies." },
    {
      q: "How can I pre-book my seat?",
      a: "Submit the admission form or contact the official Alpha Auron Academy admissions team through WhatsApp.",
    },
  ];
}

export const BATCH_NOTE = `All packages follow the same batch dates (${BATCH_RANGE}), with different learning depth and curriculum coverage. Exact weekdays and class timings will be communicated by the admissions team.`;
