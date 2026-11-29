"use client";

import Link from "next/link";
import { Sparkles } from "lucide-react";

export default function AnnouncementBar() {
  return (
    <div className="bg-[#1C3326] text-[#F7EBD6] py-2 px-4 text-center text-xs tracking-wider font-sans border-b border-[#2A4C39] flex items-center justify-center gap-2">
      <Sparkles className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
      <span>
        Grand Launch Special: Free Pan-India Delivery on orders over ₹499 • Use code <strong>LAUNCH20</strong> for 20% OFF
      </span>
      <Link
        href="/shop"
        className="underline underline-offset-4 hover:text-[#C5A059] transition-colors ml-1 hidden sm:inline font-medium"
      >
        Shop All 26 Remedies
      </Link>
    </div>
  );
}
