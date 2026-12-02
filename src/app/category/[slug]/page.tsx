"use client";

import { use, useState, useMemo, useEffect } from "react";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { getPublicProducts } from "@/lib/public-catalog";
import { CATEGORIES_DATA } from "@/data/seed-data";
import { ArrowLeft, ArrowUpDown } from "lucide-react";

export default function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);

  const matched = CATEGORIES_DATA.find((c) => c.slug === slug);
  const categoryMeta = matched || {
    id: slug,
    name: slug.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()),
    slug: slug,
    description: `Curated small-batch Ayurvedic ${slug.replace(/-/g, " ")} crafted by Anamika.`,
    image_url: "/images/products/winter-moisturiser.jpg",
    subcategories: [],
  };

  const [allProducts, setAllProducts] = useState(() => getPublicProducts({ category: slug }));

  useEffect(() => {
    fetch(`/api/products?category=${encodeURIComponent(slug)}`)
      .then((res) => res.json())
      .then((data) => {
        if (data?.products && Array.isArray(data.products) && data.products.length > 0) {
          setAllProducts(data.products);
        }
      })
      .catch(() => {});
  }, [slug]);

  const [selectedSub, setSelectedSub] = useState<string>("all");
  const [onlyHottest, setOnlyHottest] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<string>("relevance");

  const filtered = useMemo(() => {
    let result = [...allProducts];
    if (onlyHottest) {
      result = result.filter((p) => p.is_bestseller);
    }
    if (selectedSub !== "all") {
      result = result.filter((p) => p.subcategory === selectedSub);
    }
    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.selling_price - b.selling_price);
        break;
      case "price-desc":
        result.sort((a, b) => b.selling_price - a.selling_price);
        break;
      case "hottest":
        result.sort((a, b) => (b.is_bestseller ? 1 : 0) - (a.is_bestseller ? 1 : 0));
        break;
      case "newest":
        result.sort((a, b) => (b.is_new ? 1 : 0) - (a.is_new ? 1 : 0));
        break;
      case "alpha":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "relevance":
      default:
        result.sort((a, b) => {
          const scoreB = (b.is_bestseller ? 4 : 0) + (b.is_featured ? 2 : 0) + (b.is_new ? 1 : 0);
          const scoreA = (a.is_bestseller ? 4 : 0) + (a.is_featured ? 2 : 0) + (a.is_new ? 1 : 0);
          return scoreB - scoreA;
        });
        break;
    }
    return result;
  }, [allProducts, selectedSub, onlyHottest, sortBy]);

  const hottestCount = allProducts.filter((p) => p.is_bestseller).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14 space-y-7 sm:space-y-10">
      
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-sans text-[#8C6828]">
        <Link href="/" className="hover:text-[#1C3326] transition-colors">Home</Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-[#1C3326] transition-colors">Shop</Link>
        <span>/</span>
        <span className="text-[#1C3326] font-semibold truncate">{categoryMeta.name}</span>
      </nav>

      {/* Editorial Category Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2.5 sm:space-y-4">
        <span className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#8C6828] font-sans font-bold block">
          AYURRA Formulation Collection
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#1C3326]">
          {categoryMeta.name}
        </h1>
        <p className="text-xs sm:text-sm text-gray-600 font-sans font-light leading-relaxed">
          {categoryMeta.description}
        </p>
      </div>

      {/* Subcategory Pills & Sort */}
      <div className="border-y border-[#E8E2D9] py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3.5">
        
        {/* Horizontally scrollable on phone */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 md:pb-0 md:flex-wrap">
          <button
            type="button"
            onClick={() => {
              setSelectedSub("all");
              setOnlyHottest(false);
            }}
            className={`px-3.5 py-2 rounded-full text-[11px] sm:text-xs uppercase tracking-wider font-sans whitespace-nowrap transition-all ${
              selectedSub === "all" && !onlyHottest
                ? "bg-[#1C3326] text-[#FAF7F2] font-semibold shadow-2xs"
                : "bg-white border border-[#E8E2D9] text-[#1C3326]/75 hover:border-[#C5A059]"
            }`}
          >
            All ({allProducts.length})
          </button>

          {hottestCount > 0 && (
            <button
              type="button"
              onClick={() => setOnlyHottest(!onlyHottest)}
              className={`px-3.5 py-2 rounded-full text-[11px] sm:text-xs uppercase tracking-wider font-sans whitespace-nowrap transition-all flex items-center gap-1 ${
                onlyHottest
                  ? "bg-[#1C3326] text-[#FAF7F2] font-semibold shadow-2xs"
                  : "bg-[#FAF5EE] border border-[#DFCDB2] text-[#8C6828] hover:border-[#C5A059] font-semibold"
              }`}
            >
              <span>🔥 Hottest ({hottestCount})</span>
            </button>
          )}

          {categoryMeta.subcategories.map((sub) => {
            const count = allProducts.filter((p) => p.subcategory === sub.id).length;
            const isSelected = selectedSub === sub.id;
            return (
              <button
                key={sub.id}
                type="button"
                onClick={() => {
                  setSelectedSub(sub.id);
                  setOnlyHottest(false);
                }}
                className={`px-3.5 py-2 rounded-full text-[11px] sm:text-xs uppercase tracking-wider font-sans whitespace-nowrap transition-all flex items-center gap-1 ${
                  isSelected
                    ? "bg-[#1C3326] text-[#FAF7F2] font-semibold shadow-2xs"
                    : "bg-white border border-[#E8E2D9] text-[#1C3326]/75 hover:border-[#C5A059]"
                }`}
              >
                <span>{sub.name}</span>
                {count > 0 && (
                  <span className="text-[10px] opacity-75">({count})</span>
                )}
              </button>
            );
          })}
        </div>

        {/* Sort */}
        <div className="flex items-center justify-between md:justify-end gap-2 text-xs font-sans text-[#1C3326] shrink-0">
          <span className="text-gray-500 md:hidden">{filtered.length} remedies</span>
          <div className="flex items-center gap-1.5 bg-white border border-[#E8E2D9] rounded-full px-3 py-1.5">
            <ArrowUpDown className="w-3.5 h-3.5 text-[#8C6828]" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort remedies"
              className="bg-transparent text-[#1C3326] text-xs font-medium focus:outline-none cursor-pointer"
            >
              <option value="relevance">Curated Picks</option>
              <option value="price-asc">Price: Low to High (₹)</option>
              <option value="price-desc">Price: High to Low (₹)</option>
              <option value="hottest">🔥 Hottest First</option>
              <option value="newest">Fresh Batch</option>
              <option value="alpha">A – Z</option>
            </select>
          </div>
        </div>

      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-[#DFCDB2] p-8 sm:p-12 space-y-4 max-w-xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#FAF7F2] border border-[#DFCDB2] rounded-full text-[10px] uppercase tracking-widest text-[#8C6828] font-sans font-semibold">
            ✦ Small Batch In Preparation
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl text-[#1C3326]">
            {categoryMeta.name} Fresh Batch Restocking Soon
          </h3>
          <p className="text-xs text-gray-600 font-sans leading-relaxed max-w-md mx-auto">
            Anamika prepares every remedy in controlled micro-batches. Explore our full collection while a fresh batch cures.
          </p>
          <div className="pt-2">
            <Link href="/shop" className="bg-[#1C3326] text-[#FAF7F2] py-3 px-7 rounded-full text-xs uppercase tracking-widest font-semibold inline-block">
              View All Remedies
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {/* Back to shop */}
      <div className="pt-4 text-center">
        <Link href="/shop" className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-sans font-semibold text-[#1C3326] hover:text-[#8C6828] transition-colors">
          <ArrowLeft className="w-4 h-4" />
          <span>Explore All Categories</span>
        </Link>
      </div>

    </div>
  );
}
