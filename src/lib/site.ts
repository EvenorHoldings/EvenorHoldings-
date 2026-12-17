/** Canonical site origin. Always the bare domain, no trailing slash. */
export const SITE = "https://evenor.org";
export const DEFAULT_OG = `${SITE}/og-image.jpg`;
export const ORG_ID = `${SITE}/#organization`;

/** Contact-form topics that other pages can preselect with /contact?topic=<key>. */
export const CONTACT_TOPICS = {
  general: "General",
  sales: "Sales & Quotation",
  tenders: "Tender Submission",
  partnership: "Partnership Proposal",
  investors: "Investor Enquiry",
  executive: "Executive Office",
  ventures: "Ventures",
} as const;

export type ContactTopic = keyof typeof CONTACT_TOPICS;

export const contactHref = (topic: ContactTopic) => `/contact?topic=${topic}`;

/** Canonical URL for a path: bare domain, no trailing slash except the root. */
export const canonicalFor = (pathname: string) =>
  `${SITE}${pathname === "/" ? "/" : pathname.replace(/\/+$/, "")}`;

/** Browser-tab title: adds the company name only when the result still fits a search result (60 characters). */
export const pageTitle = (title: string, suffix = " | Evenor Holdings") =>
  (title + suffix).length <= 60 ? title + suffix : title;

/** Search description of at most 160 characters, cut at a sentence end where possible, otherwise at a word. */
export const metaDescription = (text: string, max = 160) => {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const sentence = cut.lastIndexOf(". ");
  if (sentence > 80) return cut.slice(0, sentence + 1);
  return `${cut.slice(0, cut.lastIndexOf(" ", max - 2)).replace(/[,;:]$/, "")}…`;
};
