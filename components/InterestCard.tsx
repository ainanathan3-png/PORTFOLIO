import MotionCard from "@/components/MotionCard";
import type { Interest } from "@/lib/site-data";

export default function InterestCard({ interest }: { interest: Interest }) {
  const Icon = interest.icon;
  return (
    <MotionCard>
      <article className="h-full rounded-xl border border-[#e3e9df] bg-white p-7 shadow-[0_4px_20px_rgba(29,41,37,0.025)]">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eef4e8] text-forest"><Icon size={20} strokeWidth={1.6} aria-hidden="true" /></span>
        <h3 className="mt-7 font-display text-xl tracking-tight">{interest.title}</h3>
        <p className="mt-3 text-sm leading-6 text-muted">{interest.description}</p>
      </article>
    </MotionCard>
  );
}
