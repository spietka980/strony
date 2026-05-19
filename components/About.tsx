import { aboutParagraphs } from "@/lib/content";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section id="o-nas" className="py-20 bg-cream">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading title="Chi siamo" subtitle="O nas" />
        <div className="mx-auto max-w-3xl space-y-6 text-stone-700 leading-relaxed text-lg">
          {aboutParagraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        </div>
    </section>
  );
}
