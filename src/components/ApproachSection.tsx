import SectionHeader from "@/components/SectionHeader";

const steps = [
  {
    title: "Find a real problem",
    desc: "We start where a South African household or business is paying too much, waiting too long or being underserved.",
  },
  {
    title: "Build it ourselves",
    desc: "Small teams own each venture end to end: brand, product, operations and customers. No outsourcing of the hard parts.",
  },
  {
    title: "Back it with the group",
    desc: "Ventures draw on group capabilities in logistics, ICT, consulting, petrochemicals and mining as they need them.",
  },
  {
    title: "Prove, then scale",
    desc: "Pilots come before launches and evidence before claims. A venture grows when the numbers say it should.",
  },
];

const ApproachSection = () => (
  <section id="approach" aria-labelledby="approach-title" className="section-pad bg-navy text-white">
    <div className="container-wide lg:grid lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-5">
        <SectionHeader
          inverse
          id="approach-title"
          title="How we build."
          intro="Our standard is simple: whatever we put into the world should leave things better than they were."
        />
      </div>
      <dl className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:col-span-7 lg:mt-2">
        {steps.map((s) => (
          <div key={s.title}>
            <dt className="font-display text-2xl text-white">{s.title}</dt>
            <dd className="mt-3 leading-relaxed text-white/75">{s.desc}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default ApproachSection;
