"use client";

import { useState } from "react";
import { restaurant } from "@/lib/content";
import { SectionHeading } from "./SectionHeading";

export function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <section id="kontakt" className="py-20 bg-cream-dark">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading title="Contatti" subtitle="Kontakt" />
        <div className="grid gap-10 lg:grid-cols-2 max-w-4xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">
                Imię i nazwisko
              </label>
              <input
                required
                name="name"
                className="w-full rounded-lg border border-stone-300 bg-cream px-4 py-2 focus:border-burgundy focus:outline-none focus:ring-1 focus:ring-burgundy"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">
                E-mail
              </label>
              <input
                required
                type="email"
                name="email"
                className="w-full rounded-lg border border-stone-300 bg-cream px-4 py-2 focus:border-burgundy focus:outline-none focus:ring-1 focus:ring-burgundy"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">
                Wiadomość
              </label>
              <textarea
                required
                name="message"
                rows={4}
                className="w-full rounded-lg border border-stone-300 bg-cream px-4 py-2 focus:border-burgundy focus:outline-none focus:ring-1 focus:ring-burgundy"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-full bg-burgundy py-3 font-semibold text-cream hover:bg-burgundy-dark transition-colors"
            >
              Wyślij wiadomość
            </button>
            {sent && (
              <p className="text-olive text-sm text-center">
                Dziękujemy! Odpowiemy na {restaurant.email} w ciągu 24 godzin.
              </p>
            )}
          </form>
          <div className="flex flex-col justify-center text-stone-600">
            <p>
              Rezerwacje stolików i pytania o menu przyjmujemy telefonicznie lub
              mailowo. Na zamówienia z dostawą zapraszamy do sekcji{" "}
              <a href="/menu" className="text-burgundy font-medium underline">
                Zamów online
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
