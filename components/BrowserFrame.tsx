import Image from "next/image";

type BrowserFrameProps = {
  src: string;
  alt: string;
  url?: string;
  sizes: string;
  priority?: boolean;
  className?: string;
};

export default function BrowserFrame({ src, alt, url, sizes, priority = false, className = "" }: BrowserFrameProps) {
  return (
    <div className={`overflow-hidden rounded-xl border border-line-strong bg-surface ${className}`}>
      <div aria-hidden="true" className="flex items-center gap-1.5 border-b border-line bg-raised/60 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
        <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
        <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
        {url && <span className="ml-3 truncate font-mono text-[11px] text-faint">{url}</span>}
      </div>
      <div className="relative aspect-[16/10]">
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover object-top" />
      </div>
    </div>
  );
}
