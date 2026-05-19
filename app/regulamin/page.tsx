import { regulaminSections, restaurant } from "@/lib/content";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata = { title: "Regulamin" };

export default function RegulaminPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="mx-auto max-w-3xl px-4 md:px-6 prose prose-stone">
        <SectionHeading title="Regulamin" subtitle={restaurant.name} />
        <div className="space-y-8 text-stone-700 not-prose">
          {regulaminSections.map((s) => (
            <section key={s.title}>
              <h2 className="font-display text-xl text-burgundy mb-2">
                {s.title}
              </h2>
              <p className="leading-relaxed">{s.body}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
