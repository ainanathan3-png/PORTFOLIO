import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { navigation, site } from "@/lib/site-data";

export default function Footer() {
  return (
    <footer className="border-t border-[#e4e9e1] bg-[#f3f5ef] px-6 sm:px-8">
      <div className="mx-auto max-w-[1200px] py-12">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <div>
            <Link href="/" className="font-display text-2xl font-semibold tracking-tight">{site.name.toLowerCase()}<span className="text-forest">.</span></Link>
            <p className="mt-3 max-w-xs text-sm leading-6 text-muted">Thoughtful digital experiences, made with care.</p>
          </div>
          <div className="flex flex-wrap gap-x-16 gap-y-8">
            <div>
              <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.17em] text-[#7b887f]">Explore</p>
              <div className="grid grid-cols-2 gap-x-8 gap-y-3">{navigation.map((item) => <Link key={item.href} href={item.href} className="text-sm text-[#526159] hover:text-forest">{item.label}</Link>)}</div>
            </div>
            <div>
              <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.17em] text-[#7b887f]">Get in touch</p>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-1 text-sm text-[#526159] hover:text-forest">{site.email}<ArrowUpRight size={14} aria-hidden="true" /></a>
              <a href={site.github} target="_blank" rel="noopener noreferrer" className="mt-3 flex w-fit items-center gap-1 text-sm text-[#526159] hover:text-forest">GitHub <ArrowUpRight size={14} aria-hidden="true" /><span className="sr-only">(opens in a new tab)</span></a>
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-[#dfe5dc] pt-6 text-xs text-[#78847c] sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>Designed with intention, built with care.</p>
        </div>
      </div>
    </footer>
  );
}
