"use client";

import Image from "next/image";
import Link from "next/link";
import { Plus, ShoppingBag } from "lucide-react";
import { PublicProduct } from "@/lib/types";
import { useCart } from "@/context/cart-context";

interface ProductCardProps {
  product: PublicProduct;
  priority?: boolean;
}

export default function ProductCard({ product, priority = false }: ProductCardProps) {
  const { addItem } = useCart();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const getImageUrl = (img: any): string => {
    if (!img) return "";
    if (typeof img === "string") return img;
    return img.image_url || "";
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const rawPrimary = product.images.find((img: any) => typeof img === "object" && img?.is_primary) || product.images[0];
  const primaryImageUrl = getImageUrl(rawPrimary) || "/images/products/winter-moisturiser.jpg";
  const primaryAltText = (typeof rawPrimary === "object" && rawPrimary?.alt_text) || product.name;

  const rawSecondary = product.images.length > 1 ? product.images[1] : null;
  const secondaryImageUrl = rawSecondary ? getImageUrl(rawSecondary) : "";

  const sizeLabel =
    product.variants?.[0]?.attributes?.weight ||
    product.variants?.[0]?.attributes?.volume ||
    product.variants?.[0]?.attributes?.bundle ||
    "";

  const isIntroOffer = product.tags?.includes("introductory-offer");

  return (
    <article className="group flex flex-col h-full bg-white rounded-2xl border border-[#EBE3D8] overflow-hidden transition-all duration-300 hover:border-[#C5A059] hover:shadow-[0_12px_32px_rgba(140,104,40,0.12)]">
      
      {/* Crisp 1:1 Studio Image Container (zero aspect cropping distortion) */}
      <Link href={`/product/${product.slug}`} className="relative block aspect-square overflow-hidden bg-[#FAF7F2]">
        <Image
          src={primaryImageUrl}
          alt={primaryAltText}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          priority={priority}
          unoptimized
          referrerPolicy="no-referrer"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.srcset = "";
            target.src = "/images/products/winter-moisturiser.jpg";
          }}
          className={`object-cover object-center transition-transform duration-700 group-hover:scale-105 ${
            secondaryImageUrl ? "group-hover:opacity-0" : ""
          }`}
        />

        {secondaryImageUrl && (
          <Image
            src={secondaryImageUrl}
            alt={primaryAltText}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            unoptimized
            referrerPolicy="no-referrer"
            className="object-cover object-center absolute inset-0 opacity-0 transition-all duration-700 group-hover:opacity-100 group-hover:scale-105"
          />
        )}

        {/* Compact Non-Intrusive Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10 pointer-events-none">
          {isIntroOffer && (
            <span className="bg-[#C5A059] text-[#1C3326] text-[9px] sm:text-[10px] uppercase tracking-wider px-2 sm:px-2.5 py-0.5 rounded-full font-sans font-bold shadow-sm">
              ✦ Intro Offer
            </span>
          )}
          {!isIntroOffer && product.is_bestseller && (
            <span className="bg-[#1C3326]/95 backdrop-blur-xs text-[#FAF8F5] text-[9px] sm:text-[10px] uppercase tracking-wider px-2 sm:px-2.5 py-0.5 rounded-full font-sans font-semibold shadow-sm">
              🔥 Hottest
            </span>
          )}
          {!isIntroOffer && product.is_new && !product.is_bestseller && (
            <span className="bg-white/95 backdrop-blur-xs text-[#1C3326] text-[9px] sm:text-[10px] uppercase tracking-wider px-2 sm:px-2.5 py-0.5 rounded-full font-sans font-semibold border border-[#C5A059]/70 shadow-2xs">
              ✦ Fresh
            </span>
          )}
          {product.stock <= 5 && product.stock > 0 && (
            <span className="bg-amber-50/95 text-amber-900 border border-amber-200 text-[9px] px-2 py-0.5 rounded-full font-sans font-semibold">
              {product.stock} left
            </span>
          )}
        </div>

        {/* Desktop Quick Add Hover Pill */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            addItem(product, product.variants[0], 1);
          }}
          className="absolute bottom-3 inset-x-3 bg-white/95 backdrop-blur-md text-[#1C3326] text-[11px] uppercase tracking-widest py-2.5 px-4 rounded-full font-sans font-bold shadow-md border border-[#C5A059]/60 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hidden md:flex items-center justify-center gap-1.5 hover:bg-[#1C3326] hover:text-white"
          aria-label={`Quick add ${product.name} to bag`}
        >
          <Plus className="w-3.5 h-3.5" />
          Quick Add
        </button>
      </Link>

      {/* Product Information */}
      <div className="p-3 sm:p-4 flex flex-col flex-1 justify-between bg-white">
        <div>
          <div className="flex items-center justify-between gap-1 mb-1">
            <span className="text-[9px] sm:text-[10px] uppercase tracking-wider text-[#8C6828] font-sans font-semibold truncate">
              {product.category.replace("-", " ")}
            </span>
            {sizeLabel && (
              <span className="text-[9px] sm:text-[10px] font-sans text-gray-500 bg-[#FAF7F2] px-1.5 py-0.5 rounded-md shrink-0">
                {sizeLabel}
              </span>
            )}
          </div>
          <Link href={`/product/${product.slug}`} className="block">
            <h3 className="font-serif text-[15px] sm:text-lg text-[#1C3326] font-bold leading-snug line-clamp-2 min-h-[2.35rem] sm:min-h-[2.85rem] hover:text-[#8C6828] transition-colors">
              {product.name}
            </h3>
          </Link>
        </div>

        <div className="mt-2.5 pt-2.5 border-t border-[#F0EAE1] flex items-center justify-between gap-2">
          <span className="font-sans text-sm sm:text-base font-bold text-[#1C3326] tracking-tight">
            ₹{product.selling_price.toLocaleString("en-IN")}
          </span>

          {/* Touch-Friendly Mobile/Tablet Add Pill */}
          <button
            type="button"
            onClick={() => addItem(product, product.variants[0], 1)}
            disabled={product.stock <= 0}
            className="md:hidden inline-flex items-center justify-center gap-1 min-h-[34px] px-3 rounded-full bg-[#1C3326] active:scale-95 text-[#FAF7F2] text-[11px] font-sans font-semibold shadow-2xs disabled:opacity-40 transition-all"
            aria-label={`Add ${product.name} to bag`}
          >
            <ShoppingBag className="w-3 h-3" />
            <span>Add</span>
          </button>
        </div>
      </div>

    </article>
  );
}
