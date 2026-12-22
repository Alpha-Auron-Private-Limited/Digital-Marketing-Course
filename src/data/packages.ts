import { INTAKE, inr } from "./academy";

export type PackageId = "starter" | "professional" | "mastery";
export type Choice = "" | "offer" | PackageId;

export interface Package {
  id: PackageId;
  number: string;
  name: string;
  short: string;
  price: number;
  stage: string;
  phase: string;
  focus: string;
  description: string;
  summary?: string;
  includes?: string[];
  buildsOn?: string;
  learningAreas?: string[];
  assessmentLevel: "Basic" | "Advanced" | "Comprehensive";
}

export const PACKAGES: Package[] = [
  {
    id: "starter",
    number: "01",
    name: "Digital Marketing Starter",
    short: "Starter",
    price: 4999,
    stage: "Beginner foundations",
    phase: "Foundations",
    focus: "Foundations, Social Media, Content Creation and SEO Basics.",
    description: "Ideal for beginners and business owners starting their digital marketing journey.",
    summary:
      "Learn how online marketing works, manage social platforms, create content, apply SEO fundamentals and use basic analytics to improve marketing performance.",
    includes: [
      "4-week instructor-led training",
      "Digital marketing foundations",
      "Social media marketing",
      "Content creation practice",
      "SEO fundamentals",
      "Organic marketing",
      "Creative project assignments",
      "Learning materials",
      "Course completion certificate, subject to applicable course requirements",
    ],
    assessmentLevel: "Basic",
  },
  {
    id: "professional",
    number: "02",
    name: "Digital Marketing Professional",
    short: "Professional",
    price: 7999,
    stage: "Professional campaign management",
    phase: "Campaign Management",
    focus: "Meta Ads, Google Ads, Professional SEO, Lead Generation, Email Marketing and Analytics.",
    description:
      "Designed for students who want to develop professional digital marketing skills and learn paid advertising, SEO implementation, lead generation, email marketing and analytics.",
    buildsOn: "Includes the complete Starter curriculum plus six professional modules.",
    learningAreas: [
      "Professional social media strategy",
      "Audience segmentation",
      "Instagram, Facebook, YouTube and LinkedIn marketing",
      "Meta Business Suite and Ads Manager",
      "Campaign objectives and structure",
      "Custom and lookalike audience concepts",
      "Budgeting and bidding",
      "Lead, traffic and conversion campaigns",
      "Google Search, Display and YouTube campaigns",
      "Keyword planning and search intent",
      "Ad copywriting and optimisation",
      "Conversion tracking",
      "Quality Score awareness",
      "Advanced keyword and competitor research",
      "On-page and technical SEO fundamentals",
      "Internal linking and backlink fundamentals",
      "Local SEO and Google Business Profile",
      "Lead magnets and landing pages",
      "Lead capture and qualification",
      "Email platforms and campaign creation",
      "Welcome sequences and follow-ups",
      "CRM introduction",
      "WhatsApp marketing with consent practices",
      "Google Analytics 4",
      "Google Search Console",
      "CTR, CPC, CPA and ROAS",
      "Marketing performance reporting",
    ],
    assessmentLevel: "Advanced",
  },
  {
    id: "mastery",
    number: "03",
    name: "Digital Marketing Mastery",
    short: "Mastery",
    price: 12999,
    stage: "Agency-level capabilities",
    phase: "Performance & Agency",
    focus: "Performance Marketing, CRO, Automation, AI, E-Commerce and Agency Development.",
    description:
      "Designed for students who want to advance into performance marketing, marketing automation, AI-powered marketing, e-commerce marketing and digital marketing agency development.",
    buildsOn: "Includes everything in Digital Marketing Professional plus seven advanced modules.",
    learningAreas: [
      "Full-funnel marketing strategies",
      "Retargeting",
      "Creative testing and A/B testing",
      "Budget allocation and campaign scaling",
      "Attribution concepts",
      "CPL optimisation",
      "ROAS and profitability analysis",
      "Landing page and website UX optimisation",
      "Customer journey mapping",
      "Conversion funnel analysis",
      "CTA and form optimisation",
      "Trust signals and conversion experiments",
      "Automated email workflows",
      "Lead nurturing",
      "CRM automation",
      "Lead assignment workflows",
      "WhatsApp Business automation concepts",
      "No-code marketing automation",
      "Reporting automation",
      "AI-assisted marketing content generation",
      "Prompt engineering for marketing",
      "AI copywriting, image and video creation",
      "AI audience research and content planning",
      "Marketing chatbots",
      "AI-assisted analytics",
      "Shopify introduction",
      "E-commerce product marketing",
      "Product launch campaigns",
      "Shopping and product advertising concepts",
      "Abandoned-cart strategies",
      "Customer retention",
      "Upselling and cross-selling",
      "Marketplace fundamentals",
      "Influencer research and selection",
      "Creator collaborations and UGC",
      "Campaign budgeting and negotiation",
      "Brand awareness and reputation",
      "Agency business models and niche selection",
      "Service packages and pricing",
      "Client research and acquisition",
      "Proposals and client onboarding",
      "Campaign reporting and communication",
      "Project management and retainer models",
    ],
    assessmentLevel: "Comprehensive",
  },
];

export const PACKAGE_BY_ID = Object.fromEntries(PACKAGES.map((p) => [p.id, p])) as Record<PackageId, Package>;
export const REGULAR_TOTAL = PACKAGES.reduce((sum, p) => sum + p.price, 0);
export const OFFER_SAVINGS = REGULAR_TOTAL - INTAKE.offerPrice;

export function choiceLabel(choice: Exclude<Choice, "">) {
  if (choice === "offer") return `January Special Offer – All Three Packages ${inr(INTAKE.offerPrice)}`;
  const pkg = PACKAGE_BY_ID[choice];
  return `${pkg.name} – ${inr(pkg.price)}`;
}
