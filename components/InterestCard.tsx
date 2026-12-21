import MotionCard from "@/components/MotionCard";
import type { Interest } from "@/lib/site-data";

export default function InterestCard({ interest }: { interest: Interest }) {
  const Icon = interest.icon;
  return (
    <MotionCard>
      <article className="h-full rounded-2xl border border-line bg-surface/60 p-6 transition-colors hover:border-line-strong">
        <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-line-strong bg-raised text-accent"><Icon size={18} strokeWidth={1.75} aria-hidden="true" /></span>
        <h3 className="mt-6 text-base font-semibold tracking-tight">{interest.title}</h3>
        <p className="mt-2 text-sm leading-6 text-muted">{interest.description}</p>
      </article>
    </MotionCard>
  );
}
