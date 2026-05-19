import { CheckoutForm } from "@/components/CheckoutForm";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata = { title: "Zamówienie" };

export default function ZamowieniePage() {
  return (
    <div className="py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading title="Ordina online" subtitle="Złóż zamówienie" />
        <CheckoutForm />
      </div>
    </div>
  );
}
