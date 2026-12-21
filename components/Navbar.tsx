"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navigation, site } from "@/lib/site-data";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const initials = site.name.split(" ").map((part) => part.charAt(0)).join("").toLowerCase();

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-xl">
      <motion.div aria-hidden="true" style={{ scaleX: scrollYProgress }} className="absolute inset-x-0 bottom-[-1px] h-px origin-left bg-accent" />
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6 sm:px-8">
        <Link href="/" onClick={() => setOpen(false)} aria-label={`${site.name}, home`} className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-accent font-mono text-xs font-semibold text-bg">{initials}</span>
          <span className="text-sm font-semibold tracking-tight">{site.name}</span>
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined} className={`rounded-md px-3 py-2 text-sm transition-colors hover:text-ink ${pathname === item.href ? "bg-raised text-ink" : "text-muted"}`}>{item.label}</Link>
          ))}
        </nav>
        <a href={site.github} target="_blank" rel="noopener noreferrer" className="hidden rounded-lg border border-line-strong bg-surface px-3.5 py-2 text-sm text-ink transition-colors hover:border-field hover:bg-raised md:inline-flex">GitHub<span className="sr-only"> (opens in a new tab)</span></a>
        <button type="button" className="rounded-md p-2 text-ink md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <nav id="mobile-navigation" aria-label="Mobile navigation" className="border-t border-line px-4 pb-4 pt-2 md:hidden">
          {navigation.map((item) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)} aria-current={pathname === item.href ? "page" : undefined} className={`block rounded-md px-3 py-3 text-sm ${pathname === item.href ? "bg-raised text-ink" : "text-muted"}`}>{item.label}</Link>)}
        </nav>
      )}
    </header>
  );
}
