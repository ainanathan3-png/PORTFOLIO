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
    ? "border-forest bg-forest text-white hover:bg-[#244b38]"
    : "border-[#cfd8ce] bg-transparent text-ink hover:border-forest hover:bg-white";

  return (
    <Link href={href} className={`inline-flex min-h-12 items-center justify-center gap-3 rounded-full border px-6 text-sm font-semibold transition-colors ${styles} ${className}`}>
      {children}{arrow && <ArrowRight size={16} aria-hidden="true" />}
    </Link>
  );
}
