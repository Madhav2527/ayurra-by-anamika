"use client";

import { use, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound, useRouter } from "next/navigation";
import { getPublicProductBySlug, getPublicProducts } from "@/lib/public-catalog";
import { PublicProduct } from "@/lib/types";
import { useCart } from "@/context/cart-context";
import ProductCard from "@/components/ProductCard";
import {
  Check,
  Truck,
  RotateCcw,
  ShieldCheck,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Heart,
  Share2,
  ExternalLink,
} from "lucide-react";

export default function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const router = useRouter();
  const initialProduct = getPublicProductBySlug(slug);
  const [product, setProduct] = useState<PublicProduct | null>(initialProduct);
  const [loading, setLoading] = useState(!initialProduct);

  const { addItem } = useCart();
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(initialProduct?.variants[0] || null);
  const [quantity, setQuantity] = useState(1);
  const [addedAnimation, setAddedAnimation] = useState(false);

  useEffect(() => {
    if (!product) {
      fetch(`/api/products/${encodeURIComponent(slug)}`)
        .then((res) => res.json())
        .then((data) => {
          if (data?.product) {
            setProduct(data.product);
            if (data.product.variants?.[0]) {
              setSelectedVariant(data.product.variants[0]);
            }
          }
        })
        .finally(() => setLoading(false));
    }
  }, [slug, product]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-28 text-center space-y-3 font-sans">
        <p className="font-serif text-2xl text-charcoal">Loading boutique piece...</p>
        <p className="text-xs text-taupe">Retrieving piece details from the collection</p>
      </div>
    );
  }

  if (!product) {
    notFound();
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const images = product.images.length > 0
    ? product.images.map((img: any, idx: number) => ({
        id: typeof img === "object" && img?.id ? img.id : `img-${idx}`,
        image_url: typeof img === "object" && img?.image_url ? img.image_url : (typeof img === "string" ? img : ""),
        alt_text: typeof img === "object" && img?.alt_text ? img.alt_text : `${product.name} - View ${idx + 1}`,
        display_order: idx + 1,
        is_primary: idx === 0,
      }))
    : [{ id: "fallback", image_url: "", alt_text: product.name, display_order: 1 }];

  const [relatedProducts, setRelatedProducts] = useState<PublicProduct[]>([]);

  useEffect(() => {
    if (product) {
      fetch(`/api/products?category=${encodeURIComponent(product.category)}`)
        .then((res) => res.json())
        .then((data) => {
          if (data?.products && Array.isArray(data.products)) {
            setRelatedProducts(data.products.filter((p: PublicProduct) => p.id !== product.id).slice(0, 4));
          }
        })
        .catch(() => {});
    }
  }, [product]);

  const currentPrice = selectedVariant?.price_override ?? product?.selling_price ?? 0;
  const currentStock = selectedVariant ? selectedVariant.stock : (product?.stock ?? 0);

  const handleAddToBag = () => {
    if (currentStock <= 0) return;
    addItem(product, selectedVariant || undefined, quantity);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 2000);
  };

  const handleBuyNow = () => {
    if (currentStock <= 0) return;
    addItem(product, selectedVariant || undefined, quantity);
    router.push("/checkout");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16">
      
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs font-sans text-taupe">
        <Link href="/" className="hover:text-charcoal transition-colors">Home</Link>
        <span>/</span>
        <Link href={`/category/${product.category}`} className="hover:text-charcoal transition-colors capitalize">
          {product.category.replace("-", " ")}
        </Link>
        <span>/</span>
        <span className="text-charcoal font-medium truncate max-w-xs">{product.name}</span>
      </nav>

      {/* Main Product Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        
        {/* Left Column: Image Gallery */}
        <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
          
          {/* Thumbnails (desktop left, mobile bottom) */}
          {images.length > 1 && (
            <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-visible shrink-0 pb-2 sm:pb-0">
              {images.map((img, idx) => (
                <button
                  key={img.id || idx}
                  type="button"
                  onClick={() => setSelectedImageIdx(idx)}
                  className={`relative w-16 h-20 sm:w-20 sm:h-24 bg-ivory border transition-all overflow-hidden shrink-0 ${
                    selectedImageIdx === idx ? "border-charcoal ring-1 ring-charcoal" : "border-[#EBE3D8] hover:border-champagne"
                  }`}
                >
                  <Image
                    src={img.image_url}
                    alt={img.alt_text || product.name}
                    fill
                    unoptimized
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.srcset = "";
                      target.src = "/images/products/winter-moisturiser.jpg";
                    }}
                    className="object-cover object-center"
                  />
                </button>
              ))}
            </div>
          )}

          {/* Main Display Image */}
          <div className="relative aspect-square flex-1 bg-[#FAF7F2] rounded-2xl border border-[#EBE3D8] overflow-hidden shadow-xs">
            {images[selectedImageIdx] && (
              <Image
                src={images[selectedImageIdx].image_url}
                alt={images[selectedImageIdx].alt_text || product.name}
                fill
                priority
                unoptimized
                referrerPolicy="no-referrer"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.srcset = "";
                  target.src = "/images/products/winter-moisturiser.jpg";
                }}
                className="object-cover object-center transition-all duration-500"
              />
            )}

            {/* Badges */}
            <div className="absolute top-3.5 left-3.5 flex flex-col gap-1.5">
              {product.is_bestseller && (
                <span className="bg-[#1C3326] text-[#FAF8F5] text-[10px] uppercase tracking-wider px-3 py-1 rounded-full font-sans font-semibold shadow-sm">
                  🔥 Hottest Pick
                </span>
              )}
              {product.is_new && !product.is_bestseller && (
                <span className="bg-white/95 text-[#1C3326] text-[10px] uppercase tracking-widest px-3 py-1 rounded-full font-sans font-semibold border border-[#C5A059]">
                  ✦ Fresh Batch
                </span>
              )}
            </div>
          </div>

        </div>

        {/* Right Column: Product Details & Actions */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Header & Price */}
          <div className="space-y-2 border-b border-[#EBE3D8] pb-6">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.25em] text-taupe font-sans block">
                {product.subcategory.replace("-", " ")} &bull; SKU: {selectedVariant?.sku || product.sku}
              </span>
              {(product.product_link || product.source_url) && (
                <a
                  href={product.product_link || product.source_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-sans text-taupe hover:text-charcoal transition-colors underline"
                  title="View original product source"
                >
                  <span>Source Reference</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl text-charcoal leading-snug">
              {product.name}
            </h1>
            <div className="pt-2 flex items-baseline gap-3 flex-wrap">
              <span className="text-2xl sm:text-3xl font-serif text-[#1C3326] font-bold">
                ₹{currentPrice.toLocaleString("en-IN")}
              </span>
              <span className="text-xs font-sans text-gray-500 font-light">
                Inclusive of all taxes &bull; UPI, Cards &amp; COD
              </span>
            </div>
          </div>

          {/* Product Description */}
          <div className="prose prose-sm text-charcoal/80 font-sans font-light leading-relaxed">
            <p>{product.description}</p>
          </div>

          {/* Variants Selector */}
          {product.variants.length > 1 && (
            <div className="space-y-2.5 pt-2">
              <label className="text-xs uppercase tracking-wider font-sans font-medium text-charcoal block">
                Select Option: <span className="font-normal text-taupe">{selectedVariant?.title}</span>
              </label>
              <div className="flex flex-wrap gap-2.5">
                {product.variants.map((v) => {
                  const isSelected = selectedVariant?.id === v.id;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setSelectedVariant(v)}
                      className={`px-4 py-2 text-xs font-sans transition-all border ${
                        isSelected
                          ? "bg-charcoal text-white border-charcoal font-medium shadow-sm"
                          : "bg-white text-charcoal/80 border-[#EBE3D8] hover:border-champagne"
                      }`}
                    >
                      {v.title}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Stock Status Indicator */}
          <div className="pt-1 flex items-center gap-2 text-xs font-sans">
            {currentStock > 5 ? (
              <span className="text-emerald-800 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                In Stock &amp; Ready for Immediate Dispatch
              </span>
            ) : currentStock > 0 ? (
              <span className="text-amber-800 flex items-center gap-1.5 font-medium">
                <span className="w-2 h-2 rounded-full bg-amber-600" />
                Only {currentStock} handcrafted pieces left in batch
              </span>
            ) : (
              <span className="text-rose-700 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-rose-600" />
                Currently Out of Stock &bull; Small Batch Restocking Soon
              </span>
            )}
          </div>

          {/* Quantity & CTA Buttons */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3">
              {/* Quantity Selector */}
              <div className="flex items-center border border-champagne bg-white h-12">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3.5 h-full text-charcoal hover:bg-ivory transition-colors"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-4 text-xs font-sans font-medium text-charcoal">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity(Math.min(currentStock, quantity + 1))}
                  disabled={quantity >= currentStock}
                  className="px-3.5 h-full text-charcoal hover:bg-ivory transition-colors disabled:opacity-30"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Add to Bag */}
              <button
                type="button"
                onClick={handleAddToBag}
                disabled={currentStock <= 0}
                className="btn-boutique-primary flex-1 h-12 flex items-center justify-center gap-2"
              >
                {addedAnimation ? (
                  <>
                    <Check className="w-4 h-4 text-champagne" />
                    <span>Added to Bag!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Bag</span>
                  </>
                )}
              </button>
            </div>

            {/* Direct Buy Now */}
            <button
              type="button"
              onClick={handleBuyNow}
              disabled={currentStock <= 0}
              className="btn-boutique-champagne w-full h-12 flex items-center justify-center gap-2"
            >
              <span>Buy Now with Instant Checkout</span>
            </button>

            {/* Optional Order or Consultation via WhatsApp */}
            <a
              href={`https://wa.me/918506000000?text=${encodeURIComponent(
                `Hello Anamika! I would like to order "${product.name}" (₹${currentPrice}) from AYURRA.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-12 flex items-center justify-center gap-2 border border-emerald-600/30 bg-emerald-50 hover:bg-emerald-100/70 text-emerald-900 text-xs font-sans font-medium transition-all"
            >
              <svg className="w-4 h-4 fill-emerald-700 shrink-0" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              <span>Or Order / Consult via WhatsApp</span>
            </a>
          </div>

          {/* Delivery & Care Trust Accordion */}
          <div className="border-t border-[#EBE3D8] pt-6 space-y-4 text-xs font-sans">
            <div className="flex items-start gap-3">
              <Truck className="w-4 h-4 text-[#8C6828] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#1C3326]">Express Shipping Across India</p>
                <p className="text-gray-600 mt-0.5 font-light">
                  Freshly packed and dispatched within 24–48 hours via BlueDart / Delhivery. Delivery in 3–6 business days.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <RotateCcw className="w-4 h-4 text-[#8C6828] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#1C3326]">7-Day Replacement Guarantee</p>
                <p className="text-gray-600 mt-0.5 font-light">
                  In the rare event of transit damage or leakage, we offer hassle-free replacements. Due to Ayurvedic hygiene and batch safety, products are non-returnable once opened.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <ShieldCheck className="w-4 h-4 text-[#8C6828] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#1C3326]">100% Authentic Small-Batch Craft</p>
                <p className="text-gray-600 mt-0.5 font-light">
                  Hand-poured without parabens, sulfates, or artificial fillers, and inspected personally before dispatch.
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Related Products Carousel/Grid */}
      {relatedProducts.length > 0 && (
        <section className="pt-10 border-t border-[#EBE3D8] space-y-6 sm:space-y-8">
          <div className="text-center space-y-1">
            <span className="text-xs uppercase tracking-widest text-[#8C6828] font-sans font-bold">
              Complete Your Ritual
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C3326]">
              Pairs Beautifully With
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
