type AdminFormSectionProps = {
  title: string;
  description?: string;
  children: React.ReactNode;
};

export function AdminFormSection({
  title,
  description,
  children,
}: AdminFormSectionProps) {
  return (
    <section className="grid gap-4 xl:grid-cols-[15rem_minmax(0,1fr)] xl:gap-8">
      <div className="xl:pt-5">
        <h2 className="font-sans text-base font-semibold tracking-normal text-foreground">
          {title}
        </h2>
        {description ? (
          <p className="mt-1 text-sm leading-6 text-muted">{description}</p>
        ) : null}
      </div>
      <div className="grid gap-5 rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6">
        {children}
      </div>
    </section>
  );
}
