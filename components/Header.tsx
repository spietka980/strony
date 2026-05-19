"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Logo } from "./Logo";
import { useCart } from "@/store/cart";

const headerBtn =
  "inline-flex h-10 items-center justify-center rounded-full px-4 text-sm leading-none";

const nav = [
  { href: "/#o-nas", label: "O nas" },
  { href: "/menu", label: "Menu" },
  { href: "/#galeria", label: "Galeria" },
  { href: "/#lokalizacja", label: "Lokalizacja" },
  { href: "/#kontakt", label: "Kontakt" },
];

export function Header() {
  const [mounted, setMounted] = useState(false);
  const itemCount = useCart((s) => s.itemCount());

  useEffect(() => setMounted(true), []);

  const showBadge = mounted && itemCount > 0;

  return (
    <header className="sticky top-0 z-50 border-b border-cream-dark/80 bg-cream/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <Logo />
        <nav className="hidden items-center gap-6 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-stone-700 hover:text-burgundy transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="/koszyk"
            className={`relative ${headerBtn} border border-burgundy/20 font-medium text-burgundy hover:bg-burgundy/5 transition-colors`}
          >
            Koszyk
            {showBadge && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-burgundy text-[10px] font-bold text-cream">
                {itemCount}
              </span>
            )}
          </Link>
          <Link
            href="/menu"
            className={`${headerBtn} bg-burgundy font-semibold text-cream hover:bg-burgundy-dark transition-colors shadow-sm`}
          >
            Zamów online
          </Link>
        </div>
      </div>
    </header>
  );
}
