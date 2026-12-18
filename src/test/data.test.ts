import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { sectors } from "@/data/sectors";
import { sectorNav } from "@/data/sectorNav";
import { ventures } from "@/data/ventures";
import { legalDocs } from "@/data/legal";
import { insights } from "@/data/insights";
import { pageTitle } from "@/lib/site";
import { buildSitemap, ORIGIN, siteRoutes } from "../../scripts/generate-sitemap.mjs";

describe("site data", () => {
  it("omits sitemap modification dates without authoritative page timestamps", () => {
    expect(buildSitemap()).not.toContain("<lastmod>");
  });

  it("uses the canonical public origin for robots and every sitemap entry", () => {
    expect(ORIGIN).toBe("https://evenor.org");
    expect(readFileSync("public/robots.txt", "utf8")).toContain(`Sitemap: ${ORIGIN}/sitemap.xml`);
    for (const route of siteRoutes()) expect(buildSitemap()).toContain(`<loc>${ORIGIN}${route.loc}</loc>`);
  });
  it("links Elections Intelligence to its public platform", () => {
    const ei = ventures.find((v) => v.slug === "elections-intelligence");
    expect(ei?.primaryCta.href).toBe("https://electionsintelligence.org/");
  });

  it("includes RES360 alongside Moodies and OSTO with its requested website", () => {
    expect(ventures.map((v) => v.slug)).toEqual(["moodies", "osto", "res360", "elections-intelligence"]);
    const res360 = ventures.find((v) => v.slug === "res360");
    expect(new URL(res360?.primaryCta.href ?? "https://invalid.example").origin).toBe("https://www.res360.org");
    expect(siteRoutes().map((r) => r.loc)).toContain("/ventures/res360");
  });

  it("keeps the nav sector list in sync with sector content", () => {
    expect(sectorNav.map((s) => [s.slug, s.nav])).toEqual(sectors.map((s) => [s.slug, s.nav]));
  });

  it("puts every venture and legal page in the sitemap", () => {
    const locs = siteRoutes().map((r) => r.loc);
    expect(locs.some((l) => l.startsWith("/careers"))).toBe(false);
    for (const v of ventures) expect(locs).toContain(`/ventures/${v.slug}`);
    for (const k of Object.keys(legalDocs)) expect(locs).toContain(`/legal/${k}`);
  });

  it("keeps venture search titles within 60 characters and descriptions within 160", () => {
    for (const v of ventures) {
      expect(v.seo.title.length).toBeLessThanOrEqual(60);
      expect(v.seo.description.length).toBeLessThanOrEqual(160);
    }
  });

  it("keeps every article search title within 60 characters", () => {
    for (const a of insights) expect((a.searchTitle ?? pageTitle(a.title)).length).toBeLessThanOrEqual(60);
  });

  it("tags outbound venture links with referral UTMs", () => {
    // Elections Intelligence uses its exact public URL as requested.
    for (const v of ventures.filter((x) => x.slug !== "elections-intelligence")) {
      if (v.url) expect(v.url).toContain("utm_source=evenor.org");
      if (v.primaryCta.href.startsWith("http")) expect(v.primaryCta.href).toContain("utm_source=evenor.org");
    }
  });
});
