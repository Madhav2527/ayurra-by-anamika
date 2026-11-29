"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  Heart,
  Shield,
  Check,
  Star,
  CheckCircle2,
  Lock,
  Plus
} from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { PublicProduct } from "@/lib/types";
import { CATEGORIES_DATA } from "@/data/seed-data";
import { useCart } from "@/context/cart-context";

export default function HomePage() {
  const [products, setProducts] = useState<PublicProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [flyerModal, setFlyerModal] = useState<"launch" | "menu" | null>(null);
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

  // Filter products cleanly without duplication
  const launchSpecials = products.filter((p) => p.is_featured).slice(0, 8);
  const comboKit = products.find((p) => p.category === "combo-offers");

  return (
    <div className="space-y-16 sm:space-y-24 pb-16 bg-[#FAF7F2]">
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF7F2] via-[#F6EFE9] to-[#FAF7F2] border-b border-[#E8E2D9] pt-12 pb-16 md:pt-20 md:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <div className="inline-flex items-center gap-2 bg-[#FAF5EE] border border-[#DFCDB2] px-3.5 py-1 rounded-full text-xs font-semibold text-[#8C6828] mb-4 uppercase tracking-wider">
                <span>✨</span>
                <span>Grand Launch &bull; Handmade by Anamika</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#1C3326] leading-[1.1] mb-6">
                Ancient Ayurvedic Purity, <br />
                <span className="italic text-[#8C6828]">Handcrafted with Mother's Love.</span>
              </h1>

              <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-8 max-w-2xl font-light">
                Formulated in artisanal small batches by <strong>Anamika</strong> using sacred herbs, raw cold-pressed oils, and zero chemical preservatives. Discover pure remedies that honor your skin’s natural rhythm.
              </p>

              <div className="flex flex-wrap items-center gap-4 mb-10">
                <Link
                  href="/shop"
                  className="bg-[#1C3326] hover:bg-[#2A4C39] text-[#FAF7F2] py-3.5 px-8 rounded-full text-xs uppercase tracking-widest font-semibold transition-all shadow-md flex items-center gap-2"
                >
                  <span>Explore All 26 Remedies</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <button
                  type="button"
                  onClick={() => setFlyerModal("launch")}
                  className="border border-[#DFCDB2] hover:border-[#8C6828] bg-white text-[#1C3326] py-3 px-6 rounded-full text-xs uppercase tracking-widest font-medium transition-all shadow-xs flex items-center gap-2"
                >
                  <span>View Launch Flyer</span> 🔍
                </button>

                <button
                  type="button"
                  onClick={() => setFlyerModal("menu")}
                  className="text-xs text-[#8C6828] hover:underline font-semibold"
                >
                  View Price Menu Card &rarr;
                </button>
              </div>

              {/* Trust Badges Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full pt-8 border-t border-[#E8E2D9]">
                <div className="flex items-center gap-2.5">
                  <span className="text-2xl">🌿</span>
                  <div>
                    <span className="block text-xs font-bold text-[#1C3326]">100% Ayurvedic</span>
                    <span className="block text-[11px] text-gray-500">Pure Botanical Herbs</span>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="text-2xl">🧪</span>
                  <div>
                    <span className="block text-xs font-bold text-[#1C3326]">No Chemicals</span>
                    <span className="block text-[11px] text-gray-500">Zero Parabens/SLS</span>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="text-2xl">🌸</span>
                  <div>
                    <span className="block text-xs font-bold text-[#1C3326]">Handcrafted</span>
                    <span className="block text-[11px] text-gray-500">Fresh Small Batches</span>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="text-2xl">🚚</span>
                  <div>
                    <span className="block text-xs font-bold text-[#1C3326]">Free Delivery</span>
                    <span className="block text-[11px] text-gray-500">Orders Over ₹499</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Visual Hero Showcase */}
            <div className="lg:col-span-5 relative">
              <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden border border-[#DFCDB2] p-2">
                <div className="relative aspect-[4/3] bg-[#F4EFEA] rounded-xl overflow-hidden">
                  <Image
                    src="/images/products/winter-moisturiser.jpg"
                    alt="AYURRA Winter Moisturiser"
                    fill
                    priority
                    unoptimized
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-[#1C3326] text-[#F7EBD6] text-xs font-semibold px-3 py-1 rounded-full shadow-md">
                    ★ Launch Star: Winter Moisturiser
                  </div>
                  <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full shadow-md border border-[#DFCDB2]">
                    <span className="font-serif font-bold text-[#1C3326] text-base">₹249</span>
                    <span className="text-xs text-gray-500"> / 100g</span>
                  </div>
                </div>

                {/* 3 mini cards */}
                <div className="grid grid-cols-3 gap-2 mt-2 pt-2 border-t border-[#F0ECE4]">
                  <Link href="/product/beetroot-glow-soap" className="text-center group">
                    <div className="relative aspect-square rounded-lg overflow-hidden border border-[#E8E2D9] mb-1">
                      <Image src="/images/products/beetroot-glow-soap.jpg" alt="Beetroot Soap" fill unoptimized className="object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <span className="block text-[10px] font-semibold text-[#1C3326] truncate">Beetroot Soap</span>
                    <span className="block text-[10px] text-[#8C6828] font-bold">₹149</span>
                  </Link>

                  <Link href="/product/ambal-hair-oil" className="text-center group">
                    <div className="relative aspect-square rounded-lg overflow-hidden border border-[#E8E2D9] mb-1">
                      <Image src="/images/products/ambal-hair-oil.jpg" alt="Ambal Hair Oil" fill unoptimized className="object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <span className="block text-[10px] font-semibold text-[#1C3326] truncate">Ambal Hair Oil</span>
                    <span className="block text-[10px] text-[#8C6828] font-bold">₹199</span>
                  </Link>

                  <Link href="/product/papaya-glow-soap" className="text-center group">
                    <div className="relative aspect-square rounded-lg overflow-hidden border border-[#E8E2D9] mb-1">
                      <Image src="/images/products/papaya-glow-soap.jpg" alt="Papaya Soap" fill unoptimized className="object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <span className="block text-[10px] font-semibold text-[#1C3326] truncate">Papaya Soap</span>
                    <span className="block text-[10px] text-[#8C6828] font-bold">₹149</span>
                  </Link>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. FLAGSHIP LAUNCH HIGHLIGHTS (8 UNIQUE FLAGSHIP ITEMS ONLY) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 border-b border-[#E8E2D9] pb-4">
          <div>
            <span className="text-xs uppercase font-bold tracking-widest text-[#8C6828]">Authentic Launch Poster</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1C3326] mt-1">
              Flagship Handcrafted Creations
            </h2>
            <p className="text-sm text-gray-600 mt-1 font-light">
              Crafted fresh for our 27 November unveiling with genuine small-batch artisanal photography.
            </p>
          </div>
          <Link
            href="/shop"
            className="mt-4 md:mt-0 text-xs uppercase tracking-widest font-semibold text-[#8C6828] hover:text-[#1C3326] flex items-center gap-1.5"
          >
            <span>View All 26 Remedies</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="aspect-[3/4] bg-gray-200 animate-pulse rounded-lg" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {launchSpecials.map((product, idx) => (
              <ProductCard key={product.id} product={product} priority={idx < 4} />
            ))}
          </div>
        )}
      </section>

      {/* 3. COMBO OFFER SPOTLIGHT */}
      {comboKit && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#1C3326] text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden border border-[#C5A059]/40 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 bg-[#C5A059]/20 border border-[#C5A059] px-3.5 py-1 rounded-full text-xs font-semibold text-[#F7EBD6] mb-4">
                  <span>🎁</span>
                  <span>LIMITED LAUNCH COMBO &bull; SAVE ₹99</span>
                </div>

                <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#FAF7F2] mb-4">
                  Skin Repair Kit &bull; <span className="italic text-[#C5A059]">Day + Night Combo</span>
                </h3>

                <p className="text-sm sm:text-base text-gray-300 mb-6 leading-relaxed font-light">
                  The complete 24-hour Ayurvedic skin rejuvenation ritual. Includes <strong>Day Repair Cream (50g)</strong> to defend against sun fatigue and urban pollutants, plus <strong>Night Repair Cream (50g)</strong> with pure Kashmiri saffron for cellular overnight repair, plus a complimentary trial soap bar!
                </p>

                <div className="flex items-baseline gap-4 mb-8">
                  <span className="text-3xl sm:text-4xl font-bold text-[#C5A059]">₹599</span>
                  <span className="text-lg text-gray-400 line-through">₹698</span>
                  <span className="bg-green-600/30 text-green-300 text-xs px-2.5 py-1 rounded-full font-semibold">Special Value</span>
                </div>

                <div className="flex flex-wrap gap-4">
                  <button
                    type="button"
                    onClick={() => addItem(comboKit, comboKit.variants[0], 1)}
                    className="bg-[#C5A059] hover:bg-[#B38738] text-white py-3.5 px-8 rounded-full text-xs uppercase tracking-widest font-semibold transition-all shadow-md flex items-center gap-2"
                  >
                    <span>Add Combo to Bag</span>
                    <Plus className="w-4 h-4" />
                  </button>

                  <Link
                    href={`/product/${comboKit.slug}`}
                    className="border border-[#C5A059]/40 hover:border-[#C5A059] text-[#FAF7F2] py-3.5 px-6 rounded-full text-xs uppercase tracking-widest font-medium transition-all"
                  >
                    View Combo Specs
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative bg-white/10 p-3 rounded-2xl border border-[#C5A059]/30">
                  <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
                    <Image
                      src={comboKit.images[0]?.image_url || "/images/products/skin-repair-kit-combo.jpg"}
                      alt="Skin Repair Kit Day and Night Combo"
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                  <div className="absolute -top-3 -right-3 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                    Save ₹99
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>
      )}

      {/* 4. SHOP BY CATEGORY TILES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs uppercase font-bold tracking-widest text-[#8C6828]">Curated Collections</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1C3326] mt-1">
            Browse by Sacred Concern
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES_DATA.slice(0, 6).map((cat) => (
            <Link
              key={cat.id}
              href={`/category/${cat.slug}`}
              className="group bg-white border border-[#E8E2D9] rounded-2xl p-4 text-center hover:border-[#C5A059] hover:shadow-md transition-all flex flex-col items-center"
            >
              <div className="relative w-20 h-20 rounded-full overflow-hidden mb-3 border border-[#DFCDB2] bg-[#F4EFEA]">
                <Image src={cat.image_url} alt={cat.name} fill unoptimized className="object-cover group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h3 className="font-serif font-bold text-sm text-[#1C3326] group-hover:text-[#8C6828] transition-colors leading-tight mb-1">
                {cat.name}
              </h3>
              <span className="text-[11px] text-gray-500 font-sans">Explore &rarr;</span>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. PHARMACOPOEIA (SACRED INGREDIENTS) */}
      <section className="bg-white border-y border-[#E8E2D9] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs uppercase font-bold tracking-widest text-[#8C6828]">Pharmacopoeia</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1C3326] mt-1">
              Active Botanical Science
            </h2>
            <p className="text-sm text-gray-600 mt-2 font-light">
              We never use synthetic fragrance or artificial fillers. Every drop is powered by living Ayurvedic plant actives.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="p-6 bg-[#FAF7F2] rounded-2xl border border-[#E8E2D9] text-center">
              <span className="text-3xl block mb-2">🍂</span>
              <h3 className="font-serif font-bold text-base text-[#1C3326] mb-1">Himalayan Manjistha</h3>
              <p className="text-xs text-gray-600 leading-relaxed font-light">
                Revered skin purifier that clears dark spots, evens out hyperpigmentation, and restores uniform tone.
              </p>
            </div>

            <div className="p-6 bg-[#FAF7F2] rounded-2xl border border-[#E8E2D9] text-center">
              <span className="text-3xl block mb-2">✨</span>
              <h3 className="font-serif font-bold text-base text-[#1C3326] mb-1">Kasturi Manjal</h3>
              <p className="text-xs text-gray-600 leading-relaxed font-light">
                Wild aromatic turmeric. Powerful antibacterial that produces a natural bridal glow without yellow staining.
              </p>
            </div>

            <div className="p-6 bg-[#FAF7F2] rounded-2xl border border-[#E8E2D9] text-center">
              <span className="text-3xl block mb-2">🌿</span>
              <h3 className="font-serif font-bold text-base text-[#1C3326] mb-1">Ambal &amp; Bhringraj</h3>
              <p className="text-xs text-gray-600 leading-relaxed font-light">
                Ancient herbal elixirs for hair vitality. Strengthen roots, arrest excessive fall, and stimulate new growth.
              </p>
            </div>

            <div className="p-6 bg-[#FAF7F2] rounded-2xl border border-[#E8E2D9] text-center">
              <span className="text-3xl block mb-2">🌹</span>
              <h3 className="font-serif font-bold text-base text-[#1C3326] mb-1">Damask Rose Water</h3>
              <p className="text-xs text-gray-600 leading-relaxed font-light">
                Steam-distilled petal hydrosol that balances natural skin pH, tightens enlarged pores, and calms redness.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. OUR STORY & FOUNDER'S JOURNEY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5">
            <div className="bg-white p-3 rounded-2xl shadow-lg border border-[#DFCDB2]">
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden cursor-pointer" onClick={() => setFlyerModal("menu")}>
                <Image src="/images/products/flyer_menu.jpg" alt="AYURRA Price Menu Flyer" fill unoptimized className="object-cover" />
                <div className="absolute inset-0 bg-black/20 hover:bg-black/10 transition-colors flex items-center justify-center">
                  <span className="bg-white/95 text-[#1C3326] text-xs font-semibold px-4 py-2 rounded-full shadow-lg">
                    🔍 Zoom Price Menu Card
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs uppercase font-bold tracking-widest text-[#8C6828]">The Founder's Journey</span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#1C3326] leading-tight">
              Handcrafted with a Mother's Devotion.
            </h2>

            <div className="text-sm sm:text-base text-gray-700 leading-relaxed font-light space-y-4">
              <p>
                <strong>AYURRA by Anamika</strong> was born in a loving family kitchen with an uncompromising promise: <em>"Never put anything on your skin or hair that you wouldn't trust nature to create."</em>
              </p>
              <p>
                Troubled by ubiquitous synthetic parabens, chemical sulfates, and artificial perfumes, Anamika turned to her ancestral Ayurvedic heirloom recipes. She began handcrafting cold-processed soaps, slow-brewed herbal hair elixirs, and winter cold creams using raw botanical extracts and cold-pressed oils.
              </p>
              <p>
                Every jar and soap bar is still hand-poured, personally inspected by Anamika, and dispatched fresh.
              </p>
            </div>

            <div className="pt-4 flex flex-wrap gap-4">
              <Link href="/about" className="bg-[#1C3326] hover:bg-[#2A4C39] text-[#FAF7F2] py-3 px-6 rounded-full text-xs uppercase tracking-widest font-semibold transition-all">
                Read Full Story &rarr;
              </Link>
              <Link href="/track-order" className="border border-[#DFCDB2] bg-white text-[#1C3326] py-3 px-6 rounded-full text-xs uppercase tracking-widest font-medium transition-all">
                Track Existing Order
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* FLYER LIGHTBOX MODAL */}
      {flyerModal && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={() => setFlyerModal(null)}
        >
          <div
            className="relative max-w-2xl w-full bg-white rounded-2xl overflow-hidden p-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center pb-2 px-2 border-b border-gray-200">
              <span className="font-serif font-bold text-sm text-[#1C3326]">
                {flyerModal === "launch" ? "AYURRA Launch Poster (27 Nov)" : "AYURRA Price Menu Card"}
              </span>
              <button
                type="button"
                onClick={() => setFlyerModal(null)}
                className="text-gray-500 hover:text-black p-1 text-sm font-bold"
              >
                ✕ Close
              </button>
            </div>
            <div className="relative max-h-[80vh] overflow-y-auto mt-2">
              <Image
                src={flyerModal === "launch" ? "/images/products/flyer_launch.jpg" : "/images/products/flyer_menu.jpg"}
                alt="Flyer Document"
                width={800}
                height={1200}
                unoptimized
                className="w-full h-auto rounded-lg"
              />
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
