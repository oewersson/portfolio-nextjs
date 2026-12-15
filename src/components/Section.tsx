interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

export function Section({ id, title, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="mx-auto w-full max-w-5xl scroll-mt-28 px-5 py-16 sm:scroll-mt-20 sm:px-8 sm:py-20"
    >
      <h2
        id={`${id}-titulo`}
        className="mb-8 text-2xl font-bold tracking-tight sm:text-3xl"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}
