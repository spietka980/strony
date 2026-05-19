import { restaurant, hours, images } from "@/lib/content";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: restaurant.name,
    description: restaurant.sloganPl,
    image: images.og,
    telephone: restaurant.phone,
    email: restaurant.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: restaurant.address.street,
      addressLocality: restaurant.address.city,
      postalCode: restaurant.address.postalCode,
      addressCountry: "PL",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: restaurant.coordinates.lat,
      longitude: restaurant.coordinates.lng,
    },
    servesCuisine: "Italian",
    priceRange: "$$",
    openingHoursSpecification: hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days,
      opens: "12:00",
      closes: h.time.includes("23") ? "23:00" : "22:00",
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
