import { Link } from "react-router-dom";
import { ventures } from "@/data/ventures";
const mark = "/logo.png";

const link = "inline-flex min-h-11 items-center underline-offset-4 hover:text-white hover:underline transition-colors";
const nav = [
  ["Ventures", "/ventures"],
  ["About", "/about"],
  ["Insights", "/insights"],
  ["Contact", "/contact"],
];

const Footer = () => (
  <footer className="bg-navy-footer py-14 text-white/75">
    <div className="container-wide flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
      <div className="flex items-center gap-4">
        <img src={mark} alt="" width={56} height={56} className="h-14 w-14" />
        <div>
          <p className="font-display text-xl text-white">Evenor Holdings</p>
          <p className="text-sm">Always Better.</p>
        </div>
      </div>
      <nav aria-label="Footer">
        <ul className="flex flex-wrap gap-x-8 text-[15px]">
          {nav.map(([l, to]) => <li key={to}><Link to={to} className={link}>{l}</Link></li>)}
        </ul>
      </nav>
    </div>
    <nav aria-label="Portfolio" className="container-wide mt-8">
      <ul className="flex flex-wrap gap-x-8 text-[15px]">
        {ventures.map((v) => <li key={v.slug}><Link to={`/ventures/${v.slug}`} className={link}>{v.name}</Link></li>)}
      </ul>
    </nav>
    <div className="container-wide mt-12 flex flex-col gap-2 text-sm md:flex-row md:items-center md:justify-between">
      <p>Evenor Holdings (Pty) Ltd, Reg. No. K2025/717968, Cape Town. © 2026</p>
      <ul className="flex gap-6">
        <li><Link to="/legal/privacy" className={link}>Privacy</Link></li>
        <li><Link to="/legal/terms" className={link}>Terms</Link></li>
        <li><Link to="/legal/compliance" className={link}>POPIA</Link></li>
      </ul>
    </div>
  </footer>
);

export default Footer;
