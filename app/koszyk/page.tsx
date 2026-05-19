import { CartView } from "@/components/CartView";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata = { title: "Koszyk" };

export default function KoszykPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading title="Il tuo carrello" subtitle="Koszyk" />
        <CartView />
      </div>
    </div>
  );
}
