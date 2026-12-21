import type { CSSProperties } from "react";

type RevealProps = {
  children: React.ReactNode;
  /** Stagger in seconds. */
  delay?: number;
  /** Animate on page load (above the fold) instead of on scroll. */
  immediate?: boolean;
  className?: string;
};

// CSS-only on purpose: content stays visible if JavaScript is slow or fails.
// The animation classes live in app/globals.css.
export default function Reveal({ children, delay = 0, immediate = false, className = "" }: RevealProps) {
  return (
    <div className={`${immediate ? "rise-in" : "rise-on-scroll"} ${className}`} style={{ "--rise-delay": delay } as CSSProperties}>
      {children}
    </div>
  );
}
