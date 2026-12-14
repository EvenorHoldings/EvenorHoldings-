import { Fragment } from "react";
import { Link } from "react-router-dom";
import { sectorNav } from "@/data/sectorNav";

const FocusAreas = () => (
  <section id="capabilities" aria-labelledby="focus-title" className="section-home bg-offwhite">
    <div className="container-wide">
      <h2 id="focus-title" className="home-h2 max-w-5xl text-ink">
        The group works in five fields:{" "}
        {sectorNav.map((s, i) => (
          <Fragment key={s.slug}>
            {i > 0 && (i === sectorNav.length - 1 ? " and " : ", ")}
            <Link to={`/sectors/${s.slug}`} className="underline decoration-ink/30 decoration-1 underline-offset-[0.18em] hover:decoration-ink">{s.short}</Link>
          </Fragment>
        ))}
        .
      </h2>
      <p className="home-body mt-8 text-muted-foreground">
        Ventures draw on these capabilities as they grow. Procurement supports all five.
      </p>
    </div>
  </section>
);
export default FocusAreas;
