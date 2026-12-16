import { IMAGES } from "@/assets/images";
import ResponsiveImage from "@/components/ResponsiveImage";

const HeroSection = () => (
  <section aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-navy">
    <ResponsiveImage
      image={IMAGES.port}
      alt="Container cranes and stacked cargo at a South African port at dusk"
      priority
      sizes="100vw"
      className="absolute inset-0 -z-10 h-full w-full object-cover opacity-25"
    />
    <div className="container-wide w-full pb-20 pt-40 lg:pb-28">
      <h1 id="hero-title" className="home-h1 max-w-5xl text-white">
        Building African ventures that <span className="framed">change lives.</span>
      </h1>
      <div className="mt-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <p className="home-body text-white/85">
          Evenor Holdings is a Cape Town holding company, founded in 2025. It starts, owns and grows
          businesses that make everyday life better.
        </p>
        <a href="#ventures" className="btn-primary w-fit shrink-0">See our ventures</a>
      </div>
    </div>
  </section>
);

export default HeroSection;
