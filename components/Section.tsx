type SectionProps = {
  children: React.ReactNode;
  className?: string;
  id?: string;
};

export default function Section({ children, className = "", id }: SectionProps) {
  return <section id={id} className={`px-6 sm:px-8 ${className}`}><div className="mx-auto max-w-[1200px]">{children}</div></section>;
}
