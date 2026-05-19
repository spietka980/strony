export function SectionHeading({
  title,
  subtitle,
  id,
}: {
  title: string;
  subtitle?: string;
  id?: string;
}) {
  return (
    <div id={id} className="mb-10 text-center scroll-mt-24">
      <h2 className="font-display text-3xl font-semibold text-burgundy md:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 text-olive italic text-lg">{subtitle}</p>
      )}
      <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gold" />
    </div>
  );
}
