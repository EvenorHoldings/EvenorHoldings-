import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { ventures, ventureMeta, PhotoCredit } from "@/data/ventures";

/** Homepage-only short lines; full copy stays on the venture pages. */
const HOME: Record<string, { tagline?: string; label: string }> = {
  moodies: { label: "moodies.life" },
  osto: { label: "Join the pilot" },
  res360: { label: "res360.org" },
  "elections-intelligence": { tagline: "Every national election, tied to its source.", label: "electionsintelligence.org" },
};

const pilots = ventures.filter((v) => v.stage === "Pilot").length;

/** The portfolio as a register: one row per company, with its stage stated in words. */
const HomeVentures = () => (
  <section id="ventures" aria-labelledby="ventures-title" className="section-home bg-offwhite">
    <div className="container-wide lg:grid lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
        <h2 id="ventures-title" className="home-h2 text-ink">Four companies. One standard.</h2>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
          The group owns and runs each of them. {ventures.length - pilots} are open to the public
          and {pilots === 1 ? "one is" : `${pilots} are`} still in pilot.
        </p>
        <Link to="/ventures" className="link-arrow mt-8 min-h-11 text-ink underline">Read the full portfolio</Link>
      </div>

      <ul className="mt-14 lg:col-span-8 lg:mt-0">
        {ventures.map((v, i) => {
          const h = HOME[v.slug] ?? { label: v.primaryCta.label };
          return (
            <li key={v.slug} className={`grid gap-6 py-10 sm:grid-cols-[1fr_13rem] sm:gap-10 ${i ? "border-t border-ink/15" : "pt-0"}`}>
              <div>
                <h3 className="text-4xl leading-none text-ink lg:text-5xl">
                  <Link to={`/ventures/${v.slug}`} className="underline-offset-[6px] hover:underline">{v.name}</Link>
                </h3>
                <p className="mt-4 text-lg text-ink">{h.tagline ?? v.tagline}</p>
                <p className="mt-2 text-[15px] text-muted-foreground">{ventureMeta(v)}</p>
                <a
                  href={v.primaryCta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-arrow mt-4 min-h-11 text-ink"
                >
                  {h.label} <ArrowUpRight size={16} aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
              {v.cover && (
                <figure className="order-first sm:order-none">
                  <img
                    src={v.cover.src}
                    alt={v.cover.alt}
                    width={v.cover.width}
                    height={v.cover.height}
                    loading="lazy"
                    decoding="async"
                    sizes="(min-width: 640px) 208px, 100vw"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  {v.cover.credit && (
                    <figcaption className="mt-2 text-xs leading-snug text-muted-foreground">
                      <PhotoCredit credit={v.cover.credit} />
                    </figcaption>
                  )}
                </figure>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  </section>
);

export default HomeVentures;
