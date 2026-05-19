export const dynamic = "force-dynamic";

import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { MenuPreview } from "@/components/MenuPreview";
import { Gallery } from "@/components/Gallery";
import { Location } from "@/components/Location";
import { Contact } from "@/components/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <MenuPreview />
      <Gallery />
      <Location />
      <Contact />
    </>
  );
}
