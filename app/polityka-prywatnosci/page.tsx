import { privacySections, restaurant } from "@/lib/content";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata = { title: "Polityka prywatności" };

export default function PolitykaPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="mx-auto max-w-3xl px-4 md:px-6">
        <SectionHeading
          title="Polityka prywatności"
          subtitle={restaurant.legal.companyName}
        />
        <div className="space-y-8 text-stone-700">
          {privacySections.map((s) => (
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
