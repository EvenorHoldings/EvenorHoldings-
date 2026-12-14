import type { ReactNode } from "react";

/** Plain wrapper. Sections no longer fade in on scroll; content is simply there. */
const Reveal = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={className}>{children}</div>
);
export default Reveal;
