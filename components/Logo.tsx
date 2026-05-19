import Link from "next/link";
import { restaurant } from "@/lib/content";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`flex items-center gap-3 group ${className}`}>
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-burgundy text-cream font-display text-lg font-semibold shadow-md group-hover:bg-burgundy-dark transition-colors">
        BN
      </span>
      <span className="flex flex-col leading-tight">
        <span className="font-display text-lg font-semibold text-burgundy">
          {restaurant.nameShort}
        </span>
        <span className="text-xs text-olive tracking-wide uppercase">
          Trattoria
        </span>
      </span>
    </Link>
  );
}
