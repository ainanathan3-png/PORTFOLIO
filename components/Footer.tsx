import Link from "next/link";
import { navigation, site } from "@/lib/site-data";

export default function Footer() {
  return (
    <footer className="border-t border-line px-6 sm:px-8">
      <div className="mx-auto max-w-[1200px] py-12">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <div>
            <Link href="/" className="text-sm font-semibold">{site.name}</Link>
            <p className="mt-2 max-w-xs text-sm leading-6 text-muted">Thoughtful digital experiences, made with care.</p>
          </div>
          <div className="flex flex-wrap gap-x-16 gap-y-8">
            <div>
              <p className="mb-4 font-mono text-xs text-muted">Explore</p>
              <ul className="space-y-2.5">{navigation.map((item) => <li key={item.href}><Link href={item.href} className="text-sm text-ink/80 transition-colors hover:text-ink">{item.label}</Link></li>)}</ul>
            </div>
            <div>
              <p className="mb-4 font-mono text-xs text-muted">Elsewhere</p>
              <ul className="space-y-2.5">
                <li><a href={`mailto:${site.email}`} className="text-sm text-ink/80 transition-colors hover:text-ink">Email</a></li>
                <li><a href={site.github} target="_blank" rel="noopener noreferrer" className="text-sm text-ink/80 transition-colors hover:text-ink">GitHub<span className="sr-only"> (opens in a new tab)</span></a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 font-mono text-xs text-muted sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}</p>
          <p>Designed with intention, built with care.</p>
        </div>
      </div>
    </footer>
  );
}
