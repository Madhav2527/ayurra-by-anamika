"use client";

import { useState, useMemo, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { PublicProduct } from "@/lib/types";
import { ArrowUpDown, Filter, Sparkles, X, Search } from "lucide-react";

function ShopContent() {
  const searchParams = useSearchParams();
  const [allProducts, setAllProducts] = useState<PublicProduct[]>([]);
  const [loading, setLoading] = useState(true);

  // Filter state
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<string>("featured");
  const [onlyInStock, setOnlyInStock] = useState<boolean>(false);

  // Sync initial query params
  useEffect(() => {
    const categoryParam = searchParams.get("category");
    const sortParam = searchParams.get("sort");
    const queryParam = searchParams.get("q");

    if (categoryParam) {
      setActiveCategory(categoryParam);
    }
    if (sortParam) {
      setSortBy(sortParam);
    }
    if (queryParam) {
      setSearchQuery(queryParam);
    }
  }, [searchParams]);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        if (data?.products && Array.isArray(data.products)) {
          setAllProducts(data.products);
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const categories = [
    { id: "all", label: "All Remedies", count: allProducts.length },
    { id: "creams", label: "Creams & Moisturiser", count: allProducts.filter((p) => p.category === "creams").length },
    { id: "soaps", label: "Handmade Soaps", count: allProducts.filter((p) => p.category === "soaps").length },
    { id: "hair-care", label: "Hair Care", count: allProducts.filter((p) => p.category === "hair-care").length },
    { id: "face-wash", label: "Face Wash", count: allProducts.filter((p) => p.category === "face-wash").length },
    { id: "ubtan-packs", label: "Ubtan & Packs", count: allProducts.filter((p) => p.category === "ubtan-packs").length },
    { id: "lip-care", label: "Lip Care", count: allProducts.filter((p) => p.category === "lip-care").length },
    { id: "combo-offers", label: "Combo Offers", count: allProducts.filter((p) => p.category === "combo-offers").length },
  ];

  // Filter & Sort
  const filteredProducts = useMemo(() => {
    let result = [...allProducts];

    if (activeCategory !== "all") {
      result = result.filter((p) => p.category === activeCategory);
    }

    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags?.some((t) => t.toLowerCase().includes(q))
      );
    }

    if (onlyInStock) {
      result = result.filter((p) => p.stock > 0);
    }

    if (sortBy === "price-low") {
      result.sort((a, b) => a.selling_price - b.selling_price);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.selling_price - a.selling_price);
    } else if (sortBy === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      // featured first
      result.sort((a, b) => (b.is_featured ? 1 : 0) - (a.is_featured ? 1 : 0));
    }

    return result;
  }, [allProducts, activeCategory, searchQuery, onlyInStock, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      
      {/* Title Header */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="text-xs uppercase font-bold tracking-widest text-[#8C6828]">Pharmacopoeia</span>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#1C3326] mt-1">
          Handcrafted Ayurvedic Formulary
        </h1>
        <p className="text-sm text-gray-600 mt-2 font-light">
          Explore all 33 authentic remedies &amp; introductory combo sets prepared with pure plant oils and zero synthetic preservatives.
        </p>
      </div>

      {/* Category Filter Pills (Horizontal Scroll) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setActiveCategory(cat.id)}
            className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all border ${
              activeCategory === cat.id
                ? "bg-[#1C3326] text-white border-[#1C3326] shadow-xs"
                : "bg-white text-gray-700 border-[#E8E2D9] hover:border-[#C5A059]"
            }`}
          >
            <span>{cat.label}</span>
            <span className="ml-1.5 opacity-60 text-[10px]">({cat.count})</span>
          </button>
        ))}
      </div>

      {/* Controls Bar (Search + Sort + InStock) */}
      <div className="bg-white p-4 rounded-2xl border border-[#E8E2D9] shadow-xs flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
        
        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search herbs, soaps, creams..."
            className="w-full pl-9 pr-8 py-2 text-xs bg-[#FAF7F2] border border-[#E8E2D9] rounded-full focus:outline-none focus:border-[#C5A059] transition-all"
          />
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-2.5 text-gray-400 hover:text-black"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Counter & Sort */}
        <div className="flex items-center justify-between w-full md:w-auto gap-4">
          <span className="text-xs text-gray-500 font-medium">
            Showing {filteredProducts.length} remedies
          </span>

          <div className="flex items-center gap-2">
            <label htmlFor="shop-sort" className="text-xs text-gray-500 whitespace-nowrap">Sort:</label>
            <select
              id="shop-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-xs font-medium bg-[#FAF7F2] border border-[#E8E2D9] rounded-lg px-3 py-1.5 focus:outline-none focus:border-[#C5A059] cursor-pointer"
            >
              <option value="featured">Featured / Launches</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name">Alphabetical</option>
            </select>
          </div>
        </div>

      </div>

      {/* Product Grid */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="aspect-[3/4] bg-[#EFE9DF] animate-pulse rounded-2xl" />
          ))}
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-[#E8E2D9] p-8">
          <span className="text-4xl block mb-2">🌿</span>
          <h3 className="font-serif text-xl font-bold text-[#1C3326] mb-1">No remedies found</h3>
          <p className="text-xs text-gray-500 mb-4">Try clearing filters or search terms.</p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory("all");
              setSearchQuery("");
            }}
            className="bg-[#1C3326] text-white text-xs px-5 py-2 rounded-full font-semibold"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-6">
          {filteredProducts.map((product, idx) => (
            <ProductCard key={product.id} product={product} priority={idx < 4} />
          ))}
        </div>
      )}

    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="p-16 text-center text-xs text-gray-500">Loading catalog...</div>}>
      <ShopContent />
    </Suspense>
  );
}
