"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { PublicProduct } from "@/lib/types";
import { CATEGORIES_DATA } from "@/data/seed-data";
import { useCart } from "@/context/cart-context";

export default function HomePage() {
  const [products, setProducts] = useState<PublicProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const { addItem } = useCart();

  useEffect(() => {
    async function loadProducts() {
      try {
        const res = await fetch("/api/products");
        const data = await res.json();
        if (res.ok) {
          setProducts(data.products || []);
        }
      } catch (err) {
        console.error("Failed to load products:", err);
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, []);

  const introCombos = products.filter((p) => p.tags?.includes("introductory-offer"));
  const launchSpecials = products
    .filter((p) => p.is_featured && !p.tags?.includes("introductory-offer"))
    .slice(0, 8);
  const comboKit =
    products.find((p) => p.id === "ayu-skin-repair-kit") ||
    products.find((p) => p.category === "combo-offers");

  return (
    <div className="space-y-12 sm:space-y-20 pb-16 bg-[#FAF7F2]">

      {/* Mobile Quick Category Strip (one-thumb browsing on phones) */}
      <div className="lg:hidden bg-white border-b border-[#E8E2D9] px-3 py-2.5 overflow-x-auto no-scrollbar snap-x">
        <div className="flex items-center gap-2 w-max">
          <Link
            href="/shop"
            className="snap-start px-3.5 py-1.5 rounded-full bg-[#1C3326] text-[#FAF7F2] text-[11px] font-semibold whitespace-nowrap"
          >
            All 33
          </Link>
          <Link
            href="/category/combo-offers"
            className="snap-start px-3.5 py-1.5 rounded-full bg-[#C5A059] text-[#1C3326] text-[11px] font-bold whitespace-nowrap"
          >
            ✦ Intro Combos
          </Link>
          {CATEGORIES_DATA.map((cat) => (
            <Link
              key={cat.id}
              href={`/category/${cat.slug}`}
              className="snap-start px-3.5 py-1.5 rounded-full bg-[#FAF7F2] border border-[#DFCDB2] text-[#1C3326] text-[11px] font-medium whitespace-nowrap active:bg-[#F1EAE0]"
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </div>

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF7F2] via-[#F6EFE9] to-[#FAF7F2] border-b border-[#E8E2D9] pt-6 pb-10 sm:pt-12 sm:pb-16 lg:pt-20 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <div className="inline-flex items-center gap-2 bg-[#FAF5EE] border border-[#DFCDB2] px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold text-[#8C6828] mb-3 sm:mb-4 uppercase tracking-wider">
                <span>✨</span>
                <span>Small-Batch Craft &bull; Handmade by Anamika</span>
              </div>

              <h1 className="font-serif text-[clamp(2rem,5.5vw,3.75rem)] text-[#1C3326] font-bold leading-[1.08] mb-4 sm:mb-6">
                Ancient Ayurvedic Purity,{" "}
                <span className="italic font-semibold text-[#8C6828] block sm:inline">
                  Handcrafted with Mother&apos;s Love.
                </span>
              </h1>

              <p className="text-sm sm:text-lg text-gray-700 leading-relaxed mb-6 sm:mb-8 max-w-2xl font-light">
                Formulated in artisanal small batches by <strong>Anamika</strong> using sacred herbs, raw cold-pressed oils, and zero chemical preservatives. Discover pure remedies that honor your skin&apos;s natural rhythm.
              </p>

              <div className="flex flex-col sm:flex-row w-full sm:w-auto items-stretch sm:items-center gap-3 sm:gap-4 mb-8 sm:mb-10">
                <Link
                  href="/shop"
                  className="bg-[#1C3326] hover:bg-[#2A4C39] text-[#FAF7F2] py-3.5 px-7 rounded-full text-xs uppercase tracking-widest font-semibold transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <span>Explore All 33 Remedies</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/category/combo-offers"
                  className="border border-[#C5A059] hover:bg-[#FAF5EE] bg-white text-[#1C3326] py-3.5 px-6 rounded-full text-xs uppercase tracking-widest font-semibold transition-all shadow-2xs flex items-center justify-center gap-2"
                >
                  <span>✦ Introductory Combos</span>
                </Link>
              </div>

              {/* Trust Badges Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4 w-full pt-6 border-t border-[#E8E2D9]">
                <div className="flex items-center gap-2.5">
                  <span className="text-xl sm:text-2xl shrink-0">🌿</span>
                  <div>
                    <span className="block text-xs font-bold text-[#1C3326]">100% Ayurvedic</span>
                    <span className="block text-[11px] text-gray-500">Pure Botanical Herbs</span>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="text-xl sm:text-2xl shrink-0">🧪</span>
                  <div>
                    <span className="block text-xs font-bold text-[#1C3326]">No Chemicals</span>
                    <span className="block text-[11px] text-gray-500">Zero Parabens/SLS</span>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="text-xl sm:text-2xl shrink-0">🌸</span>
                  <div>
                    <span className="block text-xs font-bold text-[#1C3326]">Handcrafted</span>
                    <span className="block text-[11px] text-gray-500">Fresh Small Batches</span>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="text-xl sm:text-2xl shrink-0">📦</span>
                  <div>
                    <span className="block text-xs font-bold text-[#1C3326]">Pan-India Express</span>
                    <span className="block text-[11px] text-gray-500">Dispatched in 24–48h</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Visual Hero Showcase */}
            <div className="lg:col-span-5 relative">
              <div className="relative bg-white rounded-3xl shadow-xl overflow-hidden border border-[#DFCDB2] p-2.5 sm:p-3">
                <Link href="/product/winter-moisturiser" className="block relative aspect-square bg-[#F4EFEA] rounded-2xl overflow-hidden group">
                  <Image
                    src="/images/products/winter-moisturiser.jpg"
                    alt="AYURRA Winter Moisturiser"
                    fill
                    priority
                    unoptimized
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-[#1C3326]/95 text-[#F7EBD6] text-[11px] font-semibold px-3 py-1 rounded-full shadow-md">
                    ★ Bestseller: Winter Moisturiser
                  </div>
                  <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full shadow-md border border-[#DFCDB2]">
                    <span className="font-serif font-bold text-[#1C3326] text-base">₹249</span>
                    <span className="text-xs text-gray-500"> / 100g</span>
                  </div>
                </Link>

                {/* 3 Crisp Hero Product Quick Cards */}
                <div className="grid grid-cols-3 gap-2 sm:gap-2.5 mt-2.5 pt-2.5 border-t border-[#F0ECE4]">
                  <Link href="/product/manjistha-night-cream" className="text-center group">
                    <div className="relative aspect-square rounded-xl overflow-hidden border border-[#E8E2D9] mb-1.5 bg-[#FAF7F2]">
                      <Image src="/images/products/manjistha-night-cream.jpg" alt="Manjistha Cream" fill unoptimized className="object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <span className="block text-[11px] font-semibold text-[#1C3326] truncate px-1">Manjistha Cream</span>
                    <span className="block text-[11px] text-[#8C6828] font-bold">₹299</span>
                  </Link>

                  <Link href="/product/rose-face-wash" className="text-center group">
                    <div className="relative aspect-square rounded-xl overflow-hidden border border-[#E8E2D9] mb-1.5 bg-[#FAF7F2]">
                      <Image src="/images/products/rose-face-wash.jpg" alt="Rose Face Wash" fill unoptimized className="object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <span className="block text-[11px] font-semibold text-[#1C3326] truncate px-1">Rose Face Wash</span>
                    <span className="block text-[11px] text-[#8C6828] font-bold">₹199</span>
                  </Link>

                  <Link href="/product/ubtan-14-herbs" className="text-center group">
                    <div className="relative aspect-square rounded-xl overflow-hidden border border-[#E8E2D9] mb-1.5 bg-[#FAF7F2]">
                      <Image src="/images/products/ubtan-14-herbs.jpg" alt="14-Herb Ubtan" fill unoptimized className="object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <span className="block text-[11px] font-semibold text-[#1C3326] truncate px-1">14-Herb Ubtan</span>
                    <span className="block text-[11px] text-[#8C6828] font-bold">₹199</span>
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. INTRODUCTORY OFFER COMBO SETS */}
      {(loading || introCombos.length > 0) && (
        <section id="introductory-offers" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 sm:mb-10 border-b border-[#E8E2D9] pb-4 gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs uppercase font-bold tracking-widest text-[#8C6828]">
                <span>✦ Limited Introductory Offer</span>
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#1C3326] mt-1">
                Introductory Combo Sets
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 mt-1 font-light">
                Curated Ayurvedic hair &amp; skincare duos starting at ₹259, plus Buy 3 Get 1 Free Artisan Soap Kit.
              </p>
            </div>
            <Link
              href="/category/combo-offers"
              className="text-xs uppercase tracking-widest font-semibold text-[#8C6828] hover:text-[#1C3326] inline-flex items-center gap-1.5 shrink-0"
            >
              <span>Shop All Combo Offers</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="aspect-[3/4] bg-[#EFE9DF] animate-pulse rounded-2xl" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-3.5 sm:gap-6">
              {introCombos.map((product, idx) => (
                <ProductCard key={product.id} product={product} priority={idx < 3} />
              ))}
            </div>
          )}
        </section>
      )}

      {/* 3. FLAGSHIP LAUNCH HIGHLIGHTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 sm:mb-10 border-b border-[#E8E2D9] pb-4 gap-3">
          <div>
            <span className="text-[11px] sm:text-xs uppercase font-bold tracking-widest text-[#8C6828]">
              Signature Formulations
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#1C3326] mt-1">
              Flagship Handcrafted Creations
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-1 font-light">
              Fresh small-batch Ayurvedic remedies crafted personally by Anamika.
            </p>
          </div>
          <Link
            href="/shop"
            className="text-xs uppercase tracking-widest font-semibold text-[#8C6828] hover:text-[#1C3326] inline-flex items-center gap-1.5 shrink-0"
          >
            <span>View All 33 Remedies</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="aspect-[3/4] bg-[#EFE9DF] animate-pulse rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-6">
            {launchSpecials.map((product, idx) => (
              <ProductCard key={product.id} product={product} priority={idx < 4} />
            ))}
          </div>
        )}
      </section>

      {/* 3. COMBO OFFER SPOTLIGHT */}
      {comboKit && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#1C3326] text-white rounded-3xl p-5 sm:p-10 lg:p-12 relative overflow-hidden border border-[#C5A059]/40 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center relative z-10">
              
              <div className="lg:col-span-5 order-first lg:order-last">
                <div className="relative bg-white/10 p-2.5 sm:p-3 rounded-2xl border border-[#C5A059]/30">
                  <div className="relative aspect-square sm:aspect-[4/3] rounded-xl overflow-hidden bg-[#FAF7F2]">
                    <Image
                      src={comboKit.images[0]?.image_url || "/images/products/skin-repair-kit-combo.jpg"}
                      alt="Skin Repair Kit Day and Night Combo"
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                  <div className="absolute -top-2.5 -right-2 bg-red-600 text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-lg">
                    Save ₹99
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 bg-[#C5A059]/20 border border-[#C5A059] px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold text-[#F7EBD6] mb-3 sm:mb-4">
                  <span>🎁</span>
                  <span>CURATED VALUE SET &bull; SAVE ₹99</span>
                </div>

                <h3 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold text-[#FAF7F2] mb-3 sm:mb-4">
                  Skin Repair Kit &bull; <span className="italic text-[#C5A059]">Day + Night Combo</span>
                </h3>

                <p className="text-xs sm:text-base text-gray-200 mb-5 sm:mb-6 leading-relaxed font-light">
                  The complete 24-hour Ayurvedic skin rejuvenation ritual. Includes <strong>Day Repair Cream (50g)</strong> to defend against sun fatigue and urban pollutants, plus <strong>Night Repair Cream (50g)</strong> with pure Kashmiri saffron, plus a complimentary trial soap bar!
                </p>

                <div className="flex items-baseline gap-3 sm:gap-4 mb-6 sm:mb-8">
                  <span className="text-3xl sm:text-4xl font-bold text-[#C5A059]">₹599</span>
                  <span className="text-base sm:text-lg text-gray-400 line-through">₹698</span>
                  <span className="bg-emerald-500/25 text-emerald-200 text-[11px] px-2.5 py-1 rounded-full font-semibold">Bundle Value</span>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <button
                    type="button"
                    onClick={() => addItem(comboKit, comboKit.variants[0], 1)}
                    className="bg-[#C5A059] hover:bg-[#B38738] text-[#1C3326] py-3.5 px-7 rounded-full text-xs uppercase tracking-widest font-bold transition-all shadow-md flex items-center justify-center gap-2"
                  >
                    <span>Add Combo to Bag</span>
                    <Plus className="w-4 h-4" />
                  </button>

                  <Link
                    href={`/product/${comboKit.slug}`}
                    className="border border-[#C5A059]/40 hover:border-[#C5A059] text-[#FAF7F2] py-3.5 px-6 rounded-full text-xs uppercase tracking-widest font-medium transition-all flex items-center justify-center"
                  >
                    View Combo Specs
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </section>
      )}

      {/* 4. SHOP BY CATEGORY TILES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <span className="text-[11px] sm:text-xs uppercase font-bold tracking-widest text-[#8C6828]">Curated Collections</span>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#1C3326] mt-1">
            Browse by Sacred Concern
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
          {CATEGORIES_DATA.slice(0, 6).map((cat) => (
            <Link
              key={cat.id}
              href={`/category/${cat.slug}`}
              className="group bg-white border border-[#E8E2D9] rounded-2xl p-3.5 sm:p-4 text-center hover:border-[#C5A059] hover:shadow-md transition-all flex flex-col items-center"
            >
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden mb-3 border border-[#DFCDB2] bg-[#FAF7F2]">
                <Image src={cat.image_url} alt={cat.name} fill unoptimized className="object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              <h3 className="font-serif font-bold text-sm text-[#1C3326] group-hover:text-[#8C6828] transition-colors leading-tight mb-1">
                {cat.name}
              </h3>
              <span className="text-[11px] text-[#8C6828] font-medium inline-flex items-center gap-1 mt-auto">
                <span>Explore</span>
                <ArrowRight className="w-3 h-3" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. AYURVEDIC BOTANICAL GLOSSARY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-[#E8E2D9] shadow-xs">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <span className="text-[11px] sm:text-xs uppercase font-bold tracking-widest text-[#8C6828]">Raw Plant Alchemy</span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#1C3326] mt-1">
              Powerful Pure Ingredients
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-1 font-light">
              We craft with whole medicinal botanicals harvested at peak potency—never cheap synthetic concentrates.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div className="bg-[#FAF7F2] rounded-2xl p-5 border border-[#E8E2D9]">
              <span className="text-2xl sm:text-3xl block mb-2.5">🌺</span>
              <h3 className="font-serif font-bold text-base sm:text-lg text-[#1C3326] mb-1">Himalayan Manjistha</h3>
              <p className="text-xs text-gray-600 leading-relaxed font-light">
                Known in Ayurveda as the premier blood-purifier and glow herb; lightens stubborn pigmentation and calms breakouts.
              </p>
            </div>

            <div className="bg-[#FAF7F2] rounded-2xl p-5 border border-[#E8E2D9]">
              <span className="text-2xl sm:text-3xl block mb-2.5">🌱</span>
              <h3 className="font-serif font-bold text-base sm:text-lg text-[#1C3326] mb-1">Wild Amla &amp; Bhringraj</h3>
              <p className="text-xs text-gray-600 leading-relaxed font-light">
                Rich in bio-available vitamin C and iron to reverse hair thinning, revitalize dormant follicles, and halt premature graying.
              </p>
            </div>

            <div className="bg-[#FAF7F2] rounded-2xl p-5 border border-[#E8E2D9]">
              <span className="text-2xl sm:text-3xl block mb-2.5">🍋</span>
              <h3 className="font-serif font-bold text-base sm:text-lg text-[#1C3326] mb-1">Raw Ripe Papaya Enzymes</h3>
              <p className="text-xs text-gray-600 leading-relaxed font-light">
                Natural Papain fruit enzymes gently dissolve stubborn dead skin cells and sun tan without abrasion.
              </p>
            </div>

            <div className="bg-[#FAF7F2] rounded-2xl p-5 border border-[#E8E2D9]">
              <span className="text-2xl sm:text-3xl block mb-2.5">🌹</span>
              <h3 className="font-serif font-bold text-base sm:text-lg text-[#1C3326] mb-1">Damask Rose &amp; Saffron</h3>
              <p className="text-xs text-gray-600 leading-relaxed font-light">
                Steam-distilled petal hydrosol that balances natural skin pH, tightens enlarged pores, and calms redness.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. OUR STORY & FOUNDER'S JOURNEY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-5 sm:p-10 lg:p-14 border border-[#DFCDB2] shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            <div className="lg:col-span-5 relative aspect-square sm:aspect-[4/5] rounded-2xl overflow-hidden bg-[#FAF7F2] border border-[#DFCDB2] shadow-md">
              <Image
                src="/images/products/manjistha-night-cream.jpg"
                alt="AYURRA Handcrafted Botanical Remedies"
                fill
                unoptimized
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent flex flex-col justify-end p-5 sm:p-6">
                <span className="text-[#F7EBD6] text-[11px] font-semibold uppercase tracking-widest block mb-1">
                  Artisanal Heritage
                </span>
                <p className="font-serif text-white text-lg sm:text-xl font-bold leading-snug">
                  Small-Batch Purity from Anamika&apos;s Private Studio
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 bg-[#FAF5EE] border border-[#DFCDB2] px-3.5 py-1 rounded-full text-xs font-semibold text-[#8C6828] uppercase tracking-wider">
                <span>🌿</span>
                <span>The Founder&apos;s Journey</span>
              </div>

              <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl font-bold text-[#1C3326] leading-tight">
                Handcrafted with a Mother&apos;s Devotion.
              </h2>

              <div className="text-sm sm:text-base text-gray-700 leading-relaxed font-light space-y-3.5">
                <p>
                  <strong>AYURRA by Anamika</strong> was born in a loving family kitchen with an uncompromising promise: <em>&ldquo;Never put anything on your skin or hair that you wouldn&apos;t trust nature to create.&rdquo;</em>
                </p>
                <p>
                  Troubled by ubiquitous synthetic parabens, chemical sulfates, and artificial perfumes, Anamika turned to her ancestral Ayurvedic heirloom recipes. She began handcrafting cold-processed soaps, slow-brewed herbal hair elixirs, and winter cold creams using raw botanical extracts and cold-pressed oils.
                </p>
                <p>
                  Every jar and soap bar is still hand-poured, personally inspected by Anamika, and dispatched fresh.
                </p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3 sm:gap-4">
                <Link
                  href="/about"
                  className="bg-[#1C3326] hover:bg-[#2A4C39] text-[#FAF7F2] py-3.5 px-7 rounded-full text-xs uppercase tracking-widest font-semibold transition-all shadow-md inline-flex items-center justify-center gap-2"
                >
                  <span>Read Full Story</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/shop"
                  className="border border-[#DFCDB2] bg-white hover:border-[#8C6828] text-[#1C3326] py-3.5 px-7 rounded-full text-xs uppercase tracking-widest font-medium transition-all shadow-2xs inline-flex items-center justify-center"
                >
                  Browse Full Collection
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
