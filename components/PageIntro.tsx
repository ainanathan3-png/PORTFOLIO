export default function PageIntro({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="max-w-3xl">
      <p className="font-mono text-xs text-accent">{eyebrow}</p>
      <h1 className="mt-4 text-[clamp(2.75rem,6vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.045em]">{title}</h1>
      <p className="mt-6 max-w-xl text-lg leading-8 text-muted">{description}</p>
    </div>
  );
}
