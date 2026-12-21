import Button from "@/components/Button";
import CopyEmail from "@/components/CopyEmail";
import Section from "@/components/Section";
import { site } from "@/lib/site-data";

export default function ContactCTA({ label }: { label: string }) {
  return (
    <Section className="py-20 sm:py-28">
      <div className="relative overflow-hidden rounded-2xl border border-line bg-surface px-6 py-14 sm:px-14 sm:py-20">
        <div aria-hidden="true" className="grid-bg absolute inset-0" />
        <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[600px] -translate-x-1/2 rounded-full bg-accent/15 blur-[100px]" />
        <div className="relative mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs text-accent">{label}</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">Let&apos;s make it meaningful.</h2>
          <p className="mt-4 text-base leading-7 text-muted">A good conversation is always a great place to start.</p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Button href="/contact" arrow>Get in touch</Button>
            <CopyEmail email={site.email} />
          </div>
        </div>
      </div>
    </Section>
  );
}
