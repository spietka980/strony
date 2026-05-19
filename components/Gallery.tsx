import Image from "next/image";
import { images } from "@/lib/content";
import { SectionHeading } from "./SectionHeading";

export function Gallery() {
  return (
    <section id="galeria" className="py-20 bg-cream-dark">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading title="Galleria" subtitle="Nasza kuchnia i sala" />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {images.gallery.map((img, i) => (
            <div
              key={i}
              className={`relative overflow-hidden rounded-xl shadow-md ${
                i === 0 ? "col-span-2 row-span-2 aspect-[4/3]" : "aspect-square"
              }`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
