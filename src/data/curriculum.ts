import type { PackageId } from "./packages";

export interface Module {
  title: string;
  topics: string[];
}

export const MODULES: Record<PackageId, Module[]> = {
  starter: [
    {
      title: "Digital Marketing Fundamentals",
      topics: [
        "Introduction to digital marketing",
        "Traditional marketing vs digital marketing",
        "How online marketing works",
        "Customer journey and buying decisions",
        "Identifying target audiences",
        "Customer behaviour and audience research",
        "Marketing objectives and strategies",
        "Introduction to marketing funnels",
        "Brand awareness, traffic and conversions",
      ],
    },
    {
      title: "Social Media Marketing",
      topics: [
        "Instagram, Facebook, YouTube and LinkedIn introduction",
        "Profile and business page optimisation",
        "Social media content planning",
        "Organic growth strategies",
        "Hashtags and discoverability",
        "Community management",
        "Audience engagement",
        "Platform-specific content approaches",
      ],
    },
    {
      title: "Content Creation & Creative Marketing",
      topics: [
        "Content formats and strategies",
        "Image and graphic creation",
        "Social media post design",
        "Canva fundamentals",
        "Reels and short-video planning",
        "Basic video editing",
        "Marketing copywriting",
        "Captions and call-to-action creation",
        "Content calendars",
        "Brand consistency",
      ],
    },
    {
      title: "SEO Fundamentals",
      topics: [
        "How search engines work",
        "Keyword research fundamentals",
        "Search intent",
        "On-page SEO",
        "Meta titles and descriptions",
        "Content optimisation",
        "Introduction to off-page SEO",
        "Introduction to technical SEO",
        "Google Search Console basics",
      ],
    },
    {
      title: "Organic Marketing & Analytics",
      topics: [
        "Organic marketing strategies",
        "Social media insights",
        "Website traffic concepts",
        "Engagement, reach and impressions",
        "CTR fundamentals",
        "Basic performance reporting",
        "Content performance improvement",
      ],
    },
  ],
  professional: [
    {
      title: "Advanced Social Media Marketing",
      topics: [
        "Professional social media strategy",
        "Audience segmentation",
        "Platform-specific marketing",
        "Instagram growth strategy",
        "Facebook business management",
        "YouTube and LinkedIn marketing",
        "Campaign planning",
        "Community building",
        "Brand positioning",
        "Performance analysis",
      ],
    },
    {
      title: "Meta Ads & Paid Social Advertising",
      topics: [
        "Meta Business Suite",
        "Meta Ads Manager",
        "Campaign structure and objectives",
        "Facebook and Instagram advertising",
        "Audience targeting",
        "Custom and lookalike audience concepts",
        "Budget and bidding",
        "Ad creative development",
        "Lead generation campaigns",
        "Traffic campaigns",
        "Conversion campaigns",
        "Pixel concepts",
        "Campaign performance analysis",
      ],
    },
    {
      title: "Google Ads",
      topics: [
        "Google Ads account structure",
        "Search advertising",
        "Display advertising",
        "YouTube advertising",
        "Keyword planning",
        "Search intent",
        "Ad copywriting",
        "Campaign budgets",
        "Bidding strategies",
        "Conversion tracking",
        "Quality Score awareness",
        "Campaign optimisation",
      ],
    },
    {
      title: "Professional SEO",
      topics: [
        "Advanced keyword research",
        "Search intent analysis",
        "Competitor SEO research",
        "On-page optimisation",
        "Technical SEO fundamentals",
        "Internal linking",
        "Backlink fundamentals",
        "Local SEO",
        "Google Business Profile",
        "Search performance monitoring",
      ],
    },
    {
      title: "Lead Generation & Email Marketing",
      topics: [
        "Lead generation fundamentals",
        "Lead magnets",
        "Landing pages",
        "Lead capture forms",
        "Lead qualification",
        "Database management",
        "Email marketing platforms",
        "Email campaign creation",
        "Welcome sequences",
        "Follow-up workflows",
        "CRM introduction",
        "WhatsApp marketing with consent",
      ],
    },
    {
      title: "Marketing Analytics",
      topics: [
        "Google Analytics 4",
        "Google Search Console",
        "Meta campaign reports",
        "Website traffic analysis",
        "Conversion tracking",
        "CTR",
        "CPC",
        "CPA",
        "ROAS",
        "Marketing performance reports",
        "Identifying campaign improvements",
      ],
    },
  ],
  mastery: [
    {
      title: "Performance Marketing & Advanced Advertising",
      topics: [
        "Performance marketing fundamentals",
        "Full-funnel strategies",
        "Advanced campaign structures",
        "Retargeting",
        "Creative testing",
        "A/B testing",
        "Budget allocation",
        "Campaign scaling",
        "Attribution concepts",
        "CPL optimisation",
        "ROAS and profitability analysis",
        "Cross-platform advertising strategy",
      ],
    },
    {
      title: "Conversion Rate Optimisation",
      topics: [
        "Landing page optimisation",
        "Website UX optimisation",
        "Customer journey mapping",
        "Conversion funnel analysis",
        "CTA optimisation",
        "Form optimisation",
        "Trust signals",
        "Heatmap and user behaviour concepts",
        "Conversion experiments",
      ],
    },
    {
      title: "Marketing Automation",
      topics: [
        "Marketing automation fundamentals",
        "Automated email workflows",
        "Lead nurturing",
        "CRM automation",
        "Lead assignment workflows",
        "WhatsApp Business automation concepts",
        "No-code automation",
        "AI-assisted marketing workflows",
        "Reporting automation",
      ],
    },
    {
      title: "AI-Powered Digital Marketing",
      topics: [
        "AI in modern marketing",
        "Marketing prompt engineering",
        "AI content generation",
        "AI-assisted copywriting",
        "AI image generation tools",
        "AI video creation tools",
        "AI audience research",
        "AI content planning",
        "Marketing chatbots",
        "AI-assisted analytics",
      ],
    },
    {
      title: "E-Commerce & Business Marketing",
      topics: [
        "E-commerce marketing fundamentals",
        "Shopify introduction",
        "Product marketing",
        "Product launch campaigns",
        "Shopping and product advertising concepts",
        "Abandoned-cart strategies",
        "Customer retention",
        "Upselling and cross-selling",
        "Marketplace fundamentals",
      ],
    },
    {
      title: "Influencer & Brand Marketing",
      topics: [
        "Influencer marketing fundamentals",
        "Identifying suitable creators",
        "Campaign planning",
        "Influencer budgeting",
        "Negotiation",
        "Brand collaborations",
        "User-generated content",
        "Brand awareness",
        "Reputation management",
        "Performance measurement",
      ],
    },
    {
      title: "Digital Marketing Agency Development",
      topics: [
        "Agency business models",
        "Choosing a niche",
        "Digital marketing service packages",
        "Service pricing",
        "Client research",
        "Client acquisition",
        "Proposal development",
        "Client onboarding",
        "Campaign reporting",
        "Client communication",
        "Project management",
        "Retainer models",
      ],
    },
  ],
};

export const PACKAGE_PROJECTS: Record<PackageId, string[]> = {
  starter: [
    "Optimised business Instagram profile",
    "Seven-day social media content calendar",
    "Ten marketing creatives",
    "One short promotional video",
    "Basic SEO keyword research report",
  ],
  professional: [
    "Complete social media marketing strategy",
    "Meta advertising campaign simulation",
    "Google Search campaign setup exercise",
    "SEO audit and keyword research report",
    "Lead generation landing page",
    "Email marketing campaign",
    "Digital marketing performance report",
  ],
  mastery: [
    "Complete multi-platform marketing campaign",
    "Advanced Meta and Google Ads strategy",
    "Marketing automation workflow",
    "AI-powered content and marketing system",
    "Shopify e-commerce marketing campaign",
    "Conversion optimisation project",
    "Digital marketing agency business plan",
    "Final client-style campaign presentation",
  ],
};

export interface Track {
  focus: string;
  modules: string[];
  projects?: boolean;
}

export interface Week {
  number: string;
  theme: string;
  tracks: Record<PackageId, Track>;
}

/** The published weekly plan, with every module placed in the week that matches its theme. */
export const WEEKS: Week[] = [
  {
    number: "01",
    theme: "Understand the Market",
    tracks: {
      starter: {
        focus: "Marketing Fundamentals & Social Media",
        modules: ["Digital Marketing Fundamentals", "Social Media Marketing"],
      },
      professional: {
        focus: "Advanced Social Media & Meta Ads",
        modules: ["Advanced Social Media Marketing", "Meta Ads & Paid Social Advertising"],
      },
      mastery: {
        focus: "Performance Marketing & Advanced Ads",
        modules: ["Performance Marketing & Advanced Advertising"],
      },
    },
  },
  {
    number: "02",
    theme: "Build the Campaign",
    tracks: {
      starter: {
        focus: "Content Creation & SEO",
        modules: ["Content Creation & Creative Marketing", "SEO Fundamentals"],
      },
      professional: { focus: "Google Ads & SEO", modules: ["Google Ads", "Professional SEO"] },
      mastery: {
        focus: "CRO & Marketing Automation",
        modules: ["Conversion Rate Optimisation", "Marketing Automation"],
      },
    },
  },
  {
    number: "03",
    theme: "Attract the Audience",
    tracks: {
      starter: { focus: "Organic Marketing & Analytics", modules: ["Organic Marketing & Analytics"] },
      professional: {
        focus: "Lead Generation & Email Marketing",
        modules: ["Lead Generation & Email Marketing"],
      },
      mastery: {
        focus: "AI Marketing & E-Commerce Marketing",
        modules: ["AI-Powered Digital Marketing", "E-Commerce & Business Marketing", "Influencer & Brand Marketing"],
      },
    },
  },
  {
    number: "04",
    theme: "Execute and Grow",
    tracks: {
      starter: { focus: "Creative & Content Projects", modules: [], projects: true },
      professional: { focus: "Campaign Development & Reporting", modules: ["Marketing Analytics"], projects: true },
      mastery: {
        focus: "Agency Development & Final Campaign",
        modules: ["Digital Marketing Agency Development"],
        projects: true,
      },
    },
  },
];

export function findModule(pkg: PackageId, title: string) {
  return MODULES[pkg].find((m) => m.title === title)!;
}
