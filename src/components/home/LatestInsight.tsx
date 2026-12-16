import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { insights, formatInsightDate } from "@/data/insights";

const LatestInsight = () => {
  const a = [...insights].sort((x, y) => y.date.localeCompare(x.date))[0];
  return (
    <section aria-labelledby="insight-title" className="section-home bg-white">
      <div className="container-wide lg:grid lg:grid-cols-12 lg:gap-16">
        <p className="text-lg text-muted-foreground lg:col-span-4">
          Latest from Insights, on {a.sector.toLowerCase()}. Published {formatInsightDate(a.date)}.
        </p>
        <div className="mt-6 lg:col-span-8 lg:mt-0">
          <h2 id="insight-title" className="text-3xl leading-tight text-ink md:text-[40px]">
            <Link to={`/insights/${a.slug}`} className="underline-offset-[6px] hover:underline">{a.title}</Link>
          </h2>
          <p className="home-body mt-5 text-muted-foreground">{a.dek.split(/(?<=\.)\s/)[0]}</p>
          <div className="mt-6 flex flex-wrap gap-x-8">
            <Link to={`/insights/${a.slug}`} className="link-arrow min-h-11 text-ink" aria-label={`Read: ${a.title}`}>Read the article <ArrowRight size={16} aria-hidden="true" /></Link>
            <Link to="/insights" className="link-arrow min-h-11 text-muted-foreground">All insights</Link>
          </div>
        </div>
      </div>
    </section>
  );
};
export default LatestInsight;
