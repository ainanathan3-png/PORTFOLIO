"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navigation, site } from "@/lib/site-data";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#e6ebe3] bg-paper/95 backdrop-blur-md">
      <div className="mx-auto flex h-[76px] max-w-[1200px] items-center justify-between px-6 sm:px-8 xl:px-0">
        <Link href="/" onClick={() => setOpen(false)} aria-label={`${site.name}, home`} className="flex items-center gap-2.5 font-semibold tracking-[-0.04em]">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-forest font-display text-lg text-white">{site.firstName.charAt(0).toLowerCase()}<span className="text-lime">.</span></span>
          <span className="text-[17px]">{site.name.toLowerCase()}<span className="text-forest">.</span></span>
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-9 md:flex">
          {navigation.slice(0, 4).map((item) => (
            <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined} className={`text-[13px] font-medium transition-colors hover:text-forest ${pathname === item.href ? "text-forest" : "text-[#66716b]"}`}>{item.label}</Link>
          ))}
        </nav>
        <Link href="/contact" className="hidden items-center gap-2 rounded-full border border-[#d6ded4] px-5 py-2.5 text-xs font-semibold transition-colors hover:border-forest hover:bg-white md:inline-flex">Let&apos;s talk <ArrowUpRight size={14} aria-hidden="true" /></Link>
        <button type="button" className="rounded-md p-2 md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>
      {open && (
        <nav id="mobile-navigation" aria-label="Mobile navigation" className="border-t border-[#e6ebe3] px-6 pb-5 pt-2 md:hidden">
          {navigation.map((item) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)} aria-current={pathname === item.href ? "page" : undefined} className={`block rounded-md px-2 py-3 text-sm font-medium ${pathname === item.href ? "text-forest" : "text-muted"}`}>{item.label}</Link>)}
        </nav>
      )}
    </header>
  );
}
