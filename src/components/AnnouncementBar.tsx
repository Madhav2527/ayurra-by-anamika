"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Sparkles, Tag } from "lucide-react";

export default function AnnouncementBar() {
  const [saleInfo, setSaleInfo] = useState<{
    enabled: boolean;
    bannerText: string;
    discountPercent: number;
    code?: string;
  } | null>(null);

  useEffect(() => {
    fetch("/api/admin/settings")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.settings?.activeSale) {
          setSaleInfo(data.settings.activeSale);
        }
      })
      .catch(() => {});
  }, []);

  const isSaleActive = saleInfo?.enabled;

  return (
    <div className="bg-[#1C3326] text-[#FAF7F2] py-2 px-4 text-center text-xs tracking-wider font-sans border-b border-[#2A4C39] flex items-center justify-center gap-2">
      {isSaleActive ? (
        <>
          <Tag className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
          <span className="font-medium text-[#F7EBD6]">
            {saleInfo.bannerText || `Special Offer: ${saleInfo.discountPercent}% OFF on all handcrafted remedies!`}
            {saleInfo.code && (
              <span className="ml-1.5 bg-[#C5A059] text-[#1C3326] px-1.5 py-0.5 rounded text-[11px] font-bold">
                CODE: {saleInfo.code}
              </span>
            )}
          </span>
          <Link
            href="/shop"
            className="underline underline-offset-4 hover:text-[#C5A059] transition-colors ml-2 font-medium"
          >
            Shop Now &rarr;
          </Link>
        </>
      ) : (
        <>
          <Sparkles className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
          <span className="font-light text-[#F7EBD6]">
            Authentic Small-Batch Ayurvedic Skincare &amp; Haircare &bull; Handcrafted by Anamika &bull; 100% Pure Botanical Formulations
          </span>
          <Link
            href="/shop"
            className="underline underline-offset-4 hover:text-[#C5A059] transition-colors ml-2 hidden sm:inline font-medium text-[11px]"
          >
            Explore All 27 Remedies
          </Link>
        </>
      )}
    </div>
  );
}
