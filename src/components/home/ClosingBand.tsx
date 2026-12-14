import { Link } from "react-router-dom";

const a = "inline-flex min-h-11 items-center underline decoration-white/40 underline-offset-4 hover:decoration-white";

const ClosingBand = () => (
  <section id="closing-band" aria-labelledby="closing-title" className="section-home bg-navy">
    <div className="container-wide">
      <h2 id="closing-title" className="home-h2 text-white">Building something? Let’s talk.</h2>
      <p className="home-body mt-6 text-white/85">
        Write to <a href="mailto:info@evenor.org" className={a}>info@evenor.org</a>, call{" "}
        <a href="tel:+27782340831" className={a}>+27 78 234 0831</a> or message us on{" "}
        <a href="https://wa.me/27782340831" target="_blank" rel="noopener noreferrer" className={a}>WhatsApp</a>.
      </p>
      <Link to="/contact" className="btn-primary mt-10">Start a conversation</Link>
    </div>
  </section>
);
export default ClosingBand;
