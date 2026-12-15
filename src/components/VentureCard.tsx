import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { isExternal, PhotoCredit, ventureMeta, type Venture } from "@/data/ventures";

/** Portfolio entry: useful text first, with photography only where it exists. */
const VentureCard = ({ venture: v }: { venture: Venture }) => (
  <article className="grid gap-8 md:grid-cols-[1.4fr_1fr] md:gap-16">
    <div className="max-w-2xl">
      <h2 className="home-h2 text-ink">
        <Link to={`/ventures/${v.slug}`} className="underline-offset-8 hover:underline">{v.name}</Link>
      </h2>
      <p className="mt-5 text-xl text-ink">{v.tagline}</p>
      <p className="mt-3 text-base text-muted-foreground">{ventureMeta(v)}</p>
      <p className="mt-6 text-lg leading-relaxed text-ink">{v.summary}</p>
      <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2">
        <Link to={`/ventures/${v.slug}`} className="link-arrow min-h-11 text-ink">About {v.name}</Link>
        {isExternal(v.primaryCta.href) ? (
          <a href={v.primaryCta.href} target="_blank" rel="noopener noreferrer" className="link-arrow min-h-11 text-ink">
            {v.primaryCta.label} <ArrowUpRight size={16} aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        ) : <Link to={v.primaryCta.href} className="link-arrow min-h-11 text-ink">{v.primaryCta.label}</Link>}
      </div>
    </div>
    {v.cover && (
      <figure>
        <img src={v.cover.src} alt={v.cover.alt} width={v.cover.width} height={v.cover.height}
          loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
        {v.cover.credit && <figcaption className="mt-3 text-xs leading-relaxed text-muted-foreground"><PhotoCredit credit={v.cover.credit} /></figcaption>}
      </figure>
    )}
  </article>
);

export default VentureCard;
