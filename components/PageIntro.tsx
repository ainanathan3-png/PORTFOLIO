export default function PageIntro({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="max-w-[720px]">
      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-forest">{eyebrow}</p>
      <h1 className="mt-5 font-display text-[clamp(3rem,6vw,5.25rem)] leading-[1.05] tracking-[-0.05em]">{title}</h1>
      <p className="mt-6 max-w-[570px] text-base leading-7 text-muted">{description}</p>
    </div>
  );
}
