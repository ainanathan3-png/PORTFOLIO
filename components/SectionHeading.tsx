type SectionHeadingProps = {
  label: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
};

export default function SectionHeading({ label, title, description, action }: SectionHeadingProps) {
  return (
    <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
      <div className="max-w-2xl">
        <p className="font-mono text-xs text-accent">{label}</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">{title}</h2>
        {description && <p className="mt-3 text-base leading-7 text-muted">{description}</p>}
      </div>
      {action}
    </div>
  );
}
