interface SectionWrapperProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export default function SectionWrapper({
  children,
  className = "",
  id,
}: SectionWrapperProps) {
  return (
    <section id={id} className={`mx-auto max-w-7xl px-6 py-24 ${className}`}>
      {children}
    </section>
  );
}
