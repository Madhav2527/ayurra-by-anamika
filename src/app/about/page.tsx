import Image from "next/image";
import Link from "next/link";
import { Sparkles, Heart, Leaf, ShieldCheck } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="space-y-16 sm:space-y-24 py-12 sm:py-20">
      
      {/* Hero Narrative */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6">
        <span className="text-xs uppercase tracking-[0.3em] text-taupe font-sans block">
          Ancient Wisdom &bull; Pure Botanical Craft &bull; Est. 2026
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl text-charcoal font-normal leading-tight">
          Handcrafted Ayurvedic Wellness for Everyday Living.
        </h1>
        <p className="text-base sm:text-lg text-charcoal/80 font-sans font-light max-w-2xl mx-auto leading-relaxed">
          AYURRA by Anamika was born from a devotion to authentic botanical healing. We formulate clean, small-batch Ayurvedic remedies designed to nourish your skin, scalp, and soul with nature’s finest herbs.
        </p>
      </section>

      {/* Editorial Split Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative aspect-square sm:aspect-[4/5] rounded-2xl bg-ivory border border-[#EBE3D8] overflow-hidden shadow-xl">
            <Image
              src="/images/products/manjistha-night-cream.jpg"
              alt="AYURRA pure botanical handcrafted skincare remedies"
              fill
              unoptimized
              className="object-cover object-center"
            />
          </div>

          <div className="lg:col-span-6 space-y-6 lg:pl-6">
            <span className="text-xs uppercase tracking-widest text-taupe font-sans block">
              Pure Ingredients &bull; Zero Shortcuts
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
              Rooted in the Healing Power of Indian Botanicals
            </h2>
            <div className="space-y-4 text-xs sm:text-sm text-charcoal/80 font-sans font-light leading-relaxed">
              <p>
                In a market filled with synthetic fragrances, harsh sulphates, and mass-manufactured chemical lotions, AYURRA returns to time-tested Ayurvedic preparations. Our formulations harness authentic active botanicals — from pure Kashmiri saffron and blood-purifying Manjistha to cold-pressed castor oils, wild hibiscus flowers, and rich goat milk bases.
              </p>
              <p>
                Every single jar of Day Repair Cream, bottle of 18-Herb Hair Oil, and cold-processed soap bar is prepared by Anamika in controlled micro-batches to guarantee freshness, potency, and medicinal integrity.
              </p>
            </div>
            
            <div className="pt-2">
              <Link href="/shop" className="btn-boutique-primary">
                Explore Botanical Remedies
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Craftsmanship Pillars */}
      <section className="bg-ivory border-y border-champagne/40 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-xs uppercase tracking-[0.25em] text-taupe font-sans block">
              Our Guiding Principles
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
              The AYURRA Standard
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="bg-white p-8 border border-[#EBE3D8] space-y-4 text-center">
              <div className="w-12 h-12 rounded-full bg-ivory flex items-center justify-center mx-auto text-taupe-dark border border-champagne">
                <Leaf className="w-5 h-5 text-emerald-700" />
              </div>
              <h3 className="font-serif text-xl text-charcoal">100% Herbal Actives</h3>
              <p className="text-xs text-charcoal/70 font-sans leading-relaxed font-light">
                Formulated exclusively with whole dried herbs, cold-pressed oils, pure floral waters, and mineral clays. Completely free from parabens, phthalates, and synthetic fillers.
              </p>
            </div>

            <div className="bg-white p-8 border border-[#EBE3D8] space-y-4 text-center">
              <div className="w-12 h-12 rounded-full bg-ivory flex items-center justify-center mx-auto text-taupe-dark border border-champagne">
                <Sparkles className="w-5 h-5 text-amber-700" />
              </div>
              <h3 className="font-serif text-xl text-charcoal">Artisanal Small Batches</h3>
              <p className="text-xs text-charcoal/70 font-sans leading-relaxed font-light">
                We make our products by hand in limited batches rather than warehousing dead inventory. This ensures that every drop of hair oil and cream arrives at peak freshness and potency.
              </p>
            </div>

            <div className="bg-white p-8 border border-[#EBE3D8] space-y-4 text-center">
              <div className="w-12 h-12 rounded-full bg-ivory flex items-center justify-center mx-auto text-taupe-dark border border-champagne">
                <ShieldCheck className="w-5 h-5 text-taupe-dark" />
              </div>
              <h3 className="font-serif text-xl text-charcoal">Holistic Integrity</h3>
              <p className="text-xs text-charcoal/70 font-sans leading-relaxed font-light">
                Safe, cruelty-free, and tested with love. We believe skin and hair thrive when treated with gentle, bio-compatible ingredients provided by mother nature.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Founder's Note Section */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-6">
        <Heart className="w-6 h-6 text-rose-500 mx-auto" />
        <h2 className="font-serif text-3xl text-charcoal">A Letter from Anamika</h2>
        <p className="text-xs sm:text-sm text-charcoal/80 font-sans font-light leading-relaxed italic">
          &ldquo;When I started creating these remedies in my kitchen, my only goal was to heal my family’s skin without harsh chemicals. Seeing the transformative results from herbs like Manjistha, Hibiscus, and cold-pressed coconut oil inspired me to bring AYURRA to everyone. Thank you for welcoming our handcrafted remedies into your daily wellness rituals.&rdquo;
        </p>
        <div className="pt-2">
          <p className="font-serif text-lg text-charcoal">Anamika</p>
          <span className="text-[11px] text-taupe font-sans uppercase tracking-widest block">
            Founder &bull; AYURRA by Anamika
          </span>
        </div>
      </section>

    </div>
  );
}
