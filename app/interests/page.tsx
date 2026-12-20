import type { Metadata } from "next";
import InterestCard from "@/components/InterestCard";
import PageIntro from "@/components/PageIntro";
import Section from "@/components/Section";
import { interests } from "@/lib/site-data";

export const metadata: Metadata = { title: "Interests" };

export default function InterestsPage() {
  return (
    <Section className="pb-24 pt-16 sm:pb-32 sm:pt-24">
      <PageIntro eyebrow="What I'm exploring" title="The things that keep me curious." description="A few of the ideas and areas that show up in the projects I build." />
      <div className="mt-16 border-t border-[#e0e7dc] pt-8"><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-forest">Areas of interest</p><h2 className="mt-3 font-display text-3xl tracking-tight">Curiosity in practice</h2><div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{interests.map((interest) => <InterestCard key={interest.title} interest={interest} />)}</div></div>
    </Section>
  );
}
