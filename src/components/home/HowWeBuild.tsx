const steps = [
  ["Find", "Start where people are overpaying or underserved."],
  ["Build", "Small teams own each venture end to end."],
  ["Back", "The group supplies capital and capabilities."],
  ["Prove", "Pilots before launches. Evidence before claims."],
];

const HowWeBuild = () => (
  <section aria-labelledby="build-title" className="section-home bg-mist">
    <div className="container-wide lg:grid lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-5">
        <h2 id="build-title" className="home-h2 text-ink">Always Better.</h2>
        <p className="home-body mt-6 text-muted-foreground">
          It is the group’s standard: whatever we put into the world should leave things better than they were.
        </p>
      </div>
      <dl className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:col-span-7 lg:mt-3">
        {steps.map(([w, s]) => (
          <div key={w}>
            <dt className="font-display text-3xl text-ink">{w}</dt>
            <dd className="mt-2 text-base leading-relaxed text-muted-foreground">{s}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);
export default HowWeBuild;
