import { Link } from "react-router-dom";
import { sourceFor } from "@/assets/images";
import ResponsiveImage from "@/components/ResponsiveImage";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  breadcrumb: { label: string; href?: string }[];
  image: string;
  height?: string;
}

const PageHero = ({ title, breadcrumb, image, height = "60vh" }: PageHeroProps) => {
  const source = sourceFor(image);
  return (
    <section
      className="relative w-full flex items-end bg-navy overflow-hidden"
      style={
        source
          ? { minHeight: height }
          : { minHeight: height, backgroundImage: `url(${image})`, backgroundSize: "cover", backgroundPosition: "center" }
      }
    >
      {source && (
        <ResponsiveImage
          image={source}
          alt=""
          aria-hidden
          priority
          sizes="100vw"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-25"
        />
      )}
      <div className="relative container-wide pt-40 pb-16 md:pb-20">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-white/75">
          {breadcrumb.map((b, i) => (
            <span key={b.label}>
              {b.href ? (
                <Link to={b.href} className="underline underline-offset-4 hover:text-white transition-colors">
                  {b.label}
                </Link>
              ) : (
                <span className="text-white" aria-current="page">{b.label}</span>
              )}
              {i < breadcrumb.length - 1 && <span className="mx-3 text-white/40">/</span>}
            </span>
          ))}
        </nav>
        <h1 className="display-xl text-white max-w-4xl">
          {title}
        </h1>
      </div>
    </section>
  );
};

export default PageHero;
