import lifestyle from "@/assets/ventures/moodies-lifestyle-800.webp";
import calm from "@/assets/ventures/moodies-calm-800.webp";
import gummies from "@/assets/ventures/moodies-gummies-600.webp";
import cookies from "@/assets/ventures/moodies-cookies-600.webp";
import brownie from "@/assets/ventures/moodies-brownie-600.webp";
import stellenbosch from "@/assets/ventures/res360-stellenbosch-1280.webp";

/** OSTO pilot link; override with VITE_OSTO_PILOT_URL. */
export const OSTO_PILOT_URL: string =
  import.meta.env.VITE_OSTO_PILOT_URL || "https://osto.lovable.app/pilot";

export type VentureStage = "Trading" | "Pilot" | "In development" | "Live";

export interface VentureImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Attribution for third-party licensed photos. */
  credit?: { text: string; sourceUrl: string; licenseUrl: string };
}

export interface VentureCta {
  label: string;
  /** Absolute URL (external) or app path (internal, starts with "/"). */
  href: string;
}

export interface Venture {
  slug: string;
  name: string;
  /** Legal/brand name used in structured data. */
  legalName: string;
  tagline: string;
  category: string;
  country: string;
  stage: VentureStage;
  summary: string;
  /** Long-form description paragraphs for the venture page. */
  story: string[];
  highlights: { title: string; desc: string }[];
  /** Which Evenor capabilities the venture draws on (sector slugs). */
  capabilities: string[];
  /** Public website, if one is live. */
  url?: string;
  primaryCta: VentureCta;
  secondaryCta?: VentureCta;
  seo: { title: string; description: string };
  theme: {
    /** Card / hero surface colour. */
    surface: string;
    /** Primary ink colour on that surface. */
    ink: string;
    /** Accent used for small labels. */
    accent: string;
    /** Use a serif wordmark (brand look) instead of the group type. */
    serifWordmark?: boolean;
    /** Wordmark colour, if different from ink. */
    wordmark?: string;
  };
  /** How the brand name is written in its wordmark (e.g. lower-case). */
  wordmarkText?: string;
  cover?: VentureImage;
  gallery?: VentureImage[];
}

const UTM = "utm_source=evenor.org&utm_medium=referral&utm_campaign=ventures";

export const ventures: Venture[] = [
  {
    slug: "moodies",
    name: "Moodies",
    legalName: "Moodies",
    tagline: "Taste your mood.",
    category: "Consumer wellness · E-commerce",
    country: "South Africa",
    stage: "Trading",
    summary:
      "A premium, mood-led wellness shop for South Africa. Products are organised around how you want to feel (Uplift, Calm, Balance) rather than around ingredients.",
    story: [
      "Moodies is a direct-to-consumer wellness brand built and operated by Evenor Holdings. The shop is organised by mood, Uplift, Calm and Balance, so customers choose by how they want to feel rather than by technical specification.",
      "The range covers small-batch edibles and devices, presented in a calm, editorial style. Orders are delivered nationwide across South Africa, and the shop is for adults aged 18 and over.",
      "For Evenor, Moodies is a practical test of how the group builds ventures: a focused brand, a storefront and operations we designed ourselves, and a team that learns directly from customers.",
    ],
    highlights: [
      { title: "Mood-led discovery", desc: "Shop by Uplift, Calm or Balance, with suggestions based on the mood or occasion a customer describes." },
      { title: "Nationwide delivery", desc: "Flat-rate delivery to addresses across South Africa." },
      { title: "Built in-house", desc: "Storefront, catalogue, order notifications and customer messaging are built and run by Evenor." },
    ],
    capabilities: ["logistics", "ict"],
    url: `https://www.moodies.life/?${UTM}`,
    primaryCta: { label: "Visit moodies.life", href: `https://www.moodies.life/?${UTM}` },
    secondaryCta: { label: "Partner with Moodies", href: "/contact?interest=moodies" },
    seo: {
      title: "Moodies | A Premium, Mood-Led Wellness Shop | Evenor Holdings",
      description:
        "Moodies is a premium, mood-led wellness shop in South Africa, built and operated by Evenor Holdings. Shop by Uplift, Calm or Balance at moodies.life.",
    },
    theme: {
      surface: "#EFE7DC",
      ink: "#4A3424",
      accent: "#7A5A40",
      serifWordmark: true,
      wordmark: "#6B4A2E",
    },
    wordmarkText: "moodies",
    cover: {
      src: lifestyle,
      alt: "A woman relaxing at home in a calm, sunlit room with a Moodies pouch on the table",
      width: 800,
      height: 993,
    },
    gallery: [
      { src: gummies, alt: "Moodies gummies spilling from a kraft pouch", width: 600, height: 600 },
      { src: cookies, alt: "A stack of Moodies cookies beside a white gift box", width: 600, height: 600 },
      { src: brownie, alt: "A Moodies brownie on kraft paper", width: 600, height: 600 },
      { src: calm, alt: "Friends sharing Moodies treats over tea", width: 800, height: 800 },
    ],
  },
  {
    slug: "osto",
    name: "OSTO",
    legalName: "OSTO",
    tagline: "Cook for less. Waste oil, made safe.",
    category: "Clean cooking energy · Hardware",
    country: "South Africa",
    stage: "Pilot",
    summary:
      "A South African cooking appliance that runs on filtered waste engine oil, turning a pollutant into affordable cooking heat. Household and business pilot programmes are open.",
    story: [
      "Electricity and LPG prices keep rising, and used engine oil is often dumped. OSTO connects the two: a cooking appliance designed to burn filtered waste engine oil in a sealed, enclosed chamber, giving homes and food businesses an affordable source of cooking heat.",
      "OSTO is at pilot stage. Product specifications are concepts that are still subject to engineering validation, and safety is treated as a gate rather than a feature: flame-sensor lockout and tip-over cut-off are part of the design from day one.",
      "We are running two pilot programmes, one for households and one for businesses such as caterers and small food businesses. Pilot participants help us validate fuel supply, running costs and safety in real kitchens before any commercial launch.",
    ],
    highlights: [
      { title: "A waste product, reused", desc: "Filtered used engine oil becomes fuel instead of a pollutant." },
      { title: "Sealed combustion", desc: "Fuel burns in an enclosed, two-stage chamber, not an open flame." },
      { title: "Household and business pilots", desc: "Separate pilot programmes for homes and for food businesses." },
    ],
    capabilities: ["petrochemicals", "logistics"],
    url: `https://osto.lovable.app/?${UTM}`,
    primaryCta: { label: "Join the pilot", href: `${OSTO_PILOT_URL}${OSTO_PILOT_URL.includes("?") ? "&" : "?"}${UTM}` },
    secondaryCta: { label: "Visit the OSTO site", href: `https://osto.lovable.app/?${UTM}` },
    seo: {
      title: "OSTO | Cooking Energy From Filtered Waste Oil | Evenor Holdings",
      description:
        "OSTO is a South African cooking appliance that runs on filtered waste engine oil. Household and business pilot programmes are open. An Evenor Holdings venture.",
    },
    theme: {
      surface: "#0F1F3A",
      ink: "#FFFFFF",
      accent: "hsl(var(--offwhite))",
    },
  },
  {
    slug: "res360",
    name: "RES360",
    legalName: "RES360",
    tagline: "Every student. Every campus. Every home.",
    category: "Student accommodation · Digital platform",
    country: "South Africa",
    stage: "Live",
    summary: "A South African student accommodation platform connecting students with residences near universities and colleges. Search by province, city or campus, list a space and plan your rent in one place.",
    story: [
      "RES360, formerly Residence24, brings student residence discovery and property listing together in one platform. It helps students explore accommodation near South African universities, TVET colleges and private colleges.",
      "Students can search by province, city or institution and consider preferences such as accessible, pet-friendly and LGBTQ+ friendly accommodation. A rent calculator helps them estimate costs before choosing a residence.",
      "Property owners can submit rooms and residences for review, while landlord workspaces and a safety centre support the experience beyond the initial search. RES360 sits alongside Moodies, OSTO and Elections Intelligence in Evenor Holdings’ venture portfolio.",
    ],
    highlights: [
      { title: "Campus-focused discovery", desc: "Find residences by province, city and university or college across South Africa." },
      { title: "Spaces for students", desc: "Landlords can submit rooms and residences for review and access a dedicated workspace." },
      { title: "Budget and safety", desc: "Estimate rental costs and access the safety centre alongside your accommodation search." },
    ],
    capabilities: ["ict"],
    url: `https://www.res360.org/?${UTM}`,
    primaryCta: { label: "Visit res360.org", href: `https://www.res360.org/?${UTM}` },
    secondaryCta: { label: "Partner with RES360", href: "/contact?interest=res360" },
    seo: {
      title: "RES360 | Student Accommodation in South Africa | Evenor Holdings",
      description: "RES360 connects students with residences near South African universities and colleges. Explore accommodation, list a space and plan your rental budget.",
    },
    theme: {
      surface: "hsl(var(--smoke))",
      ink: "hsl(var(--navy))",
      accent: "hsl(var(--gold-ink))",
    },
    cover: {
      src: stellenbosch,
      alt: "Historic buildings and trees on the Stellenbosch University campus in Stellenbosch, Western Cape",
      width: 1280,
      height: 960,
      credit: {
        text: "Lourie Pieterse / Wikimedia Commons (CC BY-SA 3.0)",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Stellenbosch_university_campus.jpg",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      },
    },
  },
  {
    slug: "elections-intelligence",
    name: "Elections Intelligence",
    legalName: "Elections Intelligence",
    tagline: "A source-led archive and analytics platform for national elections worldwide.",
    category: "Civic data · Elections intelligence · Research platform",
    country: "South Africa",
    stage: "Live",
    summary:
      "Explore and compare historical national election results, each tied back to its source. The current archive covers national elections through 2023.",
    story: [
      "Elections Intelligence is an independent venture built by Evenor Holdings. It brings historical national election results from around the world into one source-led archive, so researchers, journalists and civic organisations can explore and compare outcomes.",
      "Every figure is tied back to its source. The current archive is historical, covering national elections through 2023, and the platform does not publish live results.",
      "Elections Intelligence is independent and is not affiliated with any election authority.",
    ],
    highlights: [
      { title: "Source-led", desc: "Results are presented with references to the sources they come from." },
      { title: "National elections worldwide", desc: "A historical archive of national elections across many countries, through 2023." },
      { title: "Analytics for research", desc: "Tools to explore and compare historical results across countries and years." },
    ],
    capabilities: ["ict", "consulting"],
    url: "https://electionsintelligence.org/",
    primaryCta: { label: "Visit Elections Intelligence", href: "https://electionsintelligence.org/" },
    secondaryCta: { label: "Contact us about Elections Intelligence", href: "/contact?interest=elections-intelligence" },
    seo: {
      title: "Elections Intelligence | Source-Led National Elections Archive | Evenor Holdings",
      description:
        "Elections Intelligence is a source-led archive and analytics platform for national elections worldwide, built by Evenor Holdings. Historical archive through 2023.",
    },
    theme: {
      surface: "hsl(var(--navy))",
      ink: "#FFFFFF",
      accent: "hsl(var(--gold))",
    },
  },
];

/** Stage and category as one plain sentence, e.g. "Pilot. Clean cooking energy, hardware." */
export const ventureMeta = (v: Venture) => {
  const parts = v.category.split(" · ");
  const list = [parts[0], ...parts.slice(1).map((p) => p.charAt(0).toLowerCase() + p.slice(1))].join(", ");
  return `${v.stage}. ${list}.`;
};

export const getVenture = (slug: string) => ventures.find((v) => v.slug === slug);

export const isExternal = (href: string) => /^https?:\/\//.test(href);

/** Linked attribution for licensed photos. */
export const PhotoCredit = ({ credit }: { credit: NonNullable<VentureImage["credit"]> }) => {
  const [who, licence] = credit.text.replace(/\)$/, "").split(" (");
  return (
    <>
      Photo:{" "}
      <a href={credit.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{who}</a>,{" "}
      <a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{licence}</a>
    </>
  );
};
