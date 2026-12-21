import Link from "next/link";
import { ArrowRight } from "lucide-react";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  arrow?: boolean;
  className?: string;
};

export default function Button({ href, children, variant = "primary", arrow = false, className = "" }: ButtonProps) {
  const styles = variant === "primary"
    ? "border-accent bg-accent text-bg hover:border-accent-hover hover:bg-accent-hover"
    : "border-line-strong bg-surface text-ink hover:border-field hover:bg-raised";

  return (
    <Link href={href} className={`group inline-flex h-11 items-center justify-center gap-2 rounded-lg border px-5 text-sm font-medium transition-colors ${styles} ${className}`}>
      {children}{arrow && <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />}
    </Link>
  );
}
