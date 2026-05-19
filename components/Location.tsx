import { hours, restaurant } from "@/lib/content";
import { SectionHeading } from "./SectionHeading";

export function Location() {
  return (
    <section id="lokalizacja" className="py-20 bg-cream">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading title="Dove siamo" subtitle="Lokalizacja" />
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="font-display text-xl text-burgundy mb-4">Adres</h3>
            <p className="text-lg">{restaurant.address.full}</p>
            <p className="mt-2">
              <a
                href={restaurant.phoneHref}
                className="text-burgundy font-medium hover:underline"
              >
                {restaurant.phone}
              </a>
            </p>
            <h3 className="font-display text-xl text-burgundy mt-8 mb-4">
              Godziny otwarcia
            </h3>
            <ul className="space-y-2">
              {hours.map((h) => (
                <li
                  key={h.days}
                  className="flex justify-between border-b border-cream-dark pb-2 text-stone-700"
                >
                  <span>{h.days}</span>
                  <span className="font-medium">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg">
            <iframe
              title="Mapa Bella Notte"
              src={restaurant.mapEmbedUrl}
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
