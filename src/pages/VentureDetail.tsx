import { Link, useParams } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import Seo from "@/components/Seo";
import NotFound from "@/pages/NotFound";
import { getVenture, isExternal, PhotoCredit, ventureMeta, ventures, type VentureCta } from "@/data/ventures";
import { sectorNav as sectors } from "@/data/sectorNav";
import { ORG_ID, SITE } from "@/lib/site";

const Cta = ({ cta, primary }: { cta: VentureCta; primary?: boolean }) => {
  const cls = `${primary ? "btn-gold" : "btn-outline-navy"} gap-2`;
  return isExternal(cta.href) ? (
    <a href={cta.href} target="_blank" rel="noopener noreferrer" className={cls}>
      {cta.label} <ArrowUpRight size={16} aria-hidden="true" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  ) : <Link to={cta.href} className={cls}>{cta.label}</Link>;
};

const VentureDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const v = slug ? getVenture(slug) : undefined;
  if (!v) return <NotFound />;

  const caps = v.capabilities.map((c) => sectors.find((s) => s.slug === c)).filter((c): c is (typeof sectors)[number] => c !== undefined);
  const others = ventures.filter((o) => o.slug !== v.slug);
  const pageUrl = `${SITE}/ventures/${v.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${pageUrl}#organization`,
    name: v.legalName,
    description: v.summary,
    slogan: v.tagline,
    ...(v.url ? { url: v.url.split("?")[0] } : {}),
    areaServed: { "@type": "Country", name: v.country },
    parentOrganization: { "@id": ORG_ID, name: "Evenor Holdings (Pty) Ltd" },
    ...(v.cover ? { image: v.cover.src.startsWith("http") ? v.cover.src : `${SITE}${v.cover.src}` } : {}),
  };

  return (
    <PageLayout>
      <Seo title={v.seo.title} description={v.seo.description} jsonLd={jsonLd} />

      <section className="bg-offwhite text-ink pt-28 md:pt-36">
        <div className={`container-wide grid gap-12 ${v.cover ? "md:grid-cols-2 md:items-end" : "max-w-5xl"} pb-16 md:pb-24`}>
          <div>
            <nav aria-label="Breadcrumb" className="mb-10 text-sm text-muted-foreground">
              <Link to="/" className="hover:underline">Home</Link>
              <span className="mx-2 opacity-60">/</span>
              <Link to="/ventures" className="hover:underline">Ventures</Link>
              <span className="mx-2 opacity-60">/</span>
              <span aria-current="page">{v.name}</span>
            </nav>
            <h1 className="display-xl mb-6">{v.name}</h1>
            <p className="mb-6 text-base text-muted-foreground">{ventureMeta(v)}</p>
            <p className="font-display text-2xl md:text-3xl leading-snug mb-6">{v.tagline}</p>
            <p className="text-lg leading-relaxed opacity-85 max-w-xl">{v.summary}</p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Cta cta={v.primaryCta} primary />
              {v.secondaryCta && <Cta cta={v.secondaryCta} />}
            </div>
          </div>
          {v.cover && (
            <div className="overflow-hidden">
              <img
                src={v.cover.src}
                alt={v.cover.alt}
                width={v.cover.width}
                height={v.cover.height}
                loading="eager"
                className="w-full h-auto object-cover aspect-[4/3]"
              />
              {v.cover.credit && (
                <p className="mt-3 text-xs text-muted-foreground"><PhotoCredit credit={v.cover.credit} /></p>
              )}
            </div>
          )}
        </div>
      </section>

      <section className="section-pad bg-offwhite">
        <div className="container-wide grid gap-12 lg:grid-cols-[2fr_1fr]">
          <div>
            <h2 className="display-md text-ink mb-8">About {v.name}</h2>
            <div className="space-y-6 text-lg leading-relaxed text-charcoal/85">
              {v.story.map((p) => <p key={p.slice(0, 32)}>{p}</p>)}
            </div>
          </div>
          <aside className="space-y-8">
            <dl className="grid gap-5 text-sm">
              <div><dt className="text-sm text-muted-foreground mb-1">Category</dt><dd className="text-navy">{v.category.split(" · ").join(", ")}</dd></div>
              <div><dt className="text-sm text-muted-foreground mb-1">Market</dt><dd className="text-navy">{v.country}</dd></div>
              <div><dt className="text-sm text-muted-foreground mb-1">Stage</dt><dd className="text-navy">{v.stage}</dd></div>
              {v.url && (
                <div>
                  <dt className="text-sm text-muted-foreground mb-1">Website</dt>
                  <dd>
                    <a href={v.url} target="_blank" rel="noopener noreferrer" className="text-navy underline underline-offset-4 hover:opacity-70">
                      {new URL(v.url).hostname.replace(/^www\./, "")}
                    </a>
                  </dd>
                </div>
              )}
            </dl>
            {caps.length > 0 && (
              <div>
                <p className="text-base font-semibold text-ink mb-3">Group capabilities used</p>
                <ul className="space-y-2">
                  {caps.map((c) => (
                    <li key={c.slug}>
                      <Link to={`/sectors/${c.slug}`} className="text-navy hover:opacity-70 underline-offset-4 hover:underline">
                        {c.nav}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-wide">
          <ul className="grid gap-10 md:grid-cols-3">
            {v.highlights.map((h) => (
              <li key={h.title} className="max-w-xl">
                <h2 className="text-xl font-semibold text-navy mb-3">{h.title}</h2>
                <p className="text-charcoal/75 leading-relaxed">{h.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {v.gallery && v.gallery.length > 0 && (
        <section aria-label={`${v.name} products`} className="section-pad bg-white">
          <div className="container-wide grid grid-cols-2 md:grid-cols-4 gap-4">
            {v.gallery.map((g) => (
              <img
                key={g.src}
                src={g.src}
                alt={g.alt}
                width={g.width}
                height={g.height}
                loading="lazy"
                decoding="async"
                className="w-full aspect-square object-cover"
              />
            ))}
          </div>
        </section>
      )}

      {others.length > 0 && (
        <section className="section-pad-sm bg-offwhite">
          <div className="container-wide flex flex-col md:flex-row md:items-center justify-between gap-6">
            <p className="display-md text-navy">Other ventures</p>
            <ul className="flex flex-wrap gap-4">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link to={`/ventures/${o.slug}`} className="link-arrow min-h-11 text-ink">{o.name}</Link>
                </li>
              ))}
              <li><Link to="/ventures" className="link-arrow min-h-11 text-ink">All ventures</Link></li>
            </ul>
          </div>
        </section>
      )}
    </PageLayout>
  );
};

export default VentureDetail;
