type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="max-w-4xl">
      <p className="section-kicker">{eyebrow}</p>
      <h2 className="serif-heading mt-5 max-w-3xl text-[clamp(2.65rem,5vw,4.75rem)] font-semibold text-[var(--color-ink)]">
        {title}
      </h2>
      {description !== undefined && <p className="mt-5 max-w-2xl text-base leading-8 muted-text md:text-lg">{description}</p>}
    </div>
  );
}
