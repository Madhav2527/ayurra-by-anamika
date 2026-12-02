"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function Footer() {
  const pathname = usePathname();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;

    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus("success");
        setMessage(data.message || "Thank you for joining The AYURRA Circle!");
        setEmail("");
      } else {
        setStatus("error");
        setMessage(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Could not connect. Please try again.");
    }
  };

  return (
    <footer className="bg-[#FAF7F2] border-t border-[#DFCDB2] pt-12 sm:pt-16 pb-10 text-[#1C3326]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Boutique Trust Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 pb-10 sm:pb-14 border-b border-[#E8E2D9] text-center">
          <div className="flex flex-col items-center">
            <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center mb-2.5 shadow-2xs border border-[#DFCDB2]">
              <span className="text-xl">🌿</span>
            </div>
            <h4 className="font-serif text-lg font-bold text-[#1C3326]">100% Ayurvedic Purity</h4>
            <p className="text-xs text-gray-600 mt-1 max-w-xs font-sans">
              Hand-selected natural botanicals, pure cold-pressed plant oils, and zero chemical preservatives.
            </p>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center mb-2.5 shadow-2xs border border-[#DFCDB2]">
              <span className="text-xl">❤️</span>
            </div>
            <h4 className="font-serif text-lg font-bold text-[#1C3326]">Handcrafted by Anamika</h4>
            <p className="text-xs text-gray-600 mt-1 max-w-xs font-sans">
              Prepared in small, fresh artisanal batches using grandmother&apos;s time-tested heirloom remedies.
            </p>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center mb-2.5 shadow-2xs border border-[#DFCDB2]">
              <span className="text-xl">📦</span>
            </div>
            <h4 className="font-serif text-lg font-bold text-[#1C3326]">Pan-India Express Dispatch</h4>
            <p className="text-xs text-gray-600 mt-1 max-w-xs font-sans">
              Dispatched fresh within 24–48 hours with live courier tracking and secure UPI, Card &amp; COD checkout.
            </p>
          </div>
        </div>

        {/* Navigation Grid */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-8 sm:gap-10 py-10 sm:py-14 border-b border-[#E8E2D9]">
          
          {/* Brand & Newsletter Column */}
          <div className="col-span-2 md:col-span-5 space-y-4">
            <span className="font-serif text-2xl font-bold tracking-tight text-[#1C3326] block">
              AYURRA by Anamika
            </span>
            <p className="text-xs uppercase tracking-[0.2em] text-[#8C6828] font-sans -mt-2">
              Handmade With Love &bull; 100% Ayurvedic
            </p>
            <p className="text-xs text-gray-700 leading-relaxed font-sans max-w-sm pt-1">
              An artisan sanctuary for pure cold-process soaps, rich winter moisturisers, restorative hair oils, and traditional ubtan remedies crafted to honor your skin&apos;s natural balance.
            </p>

            {/* Newsletter Subscription */}
            <div className="pt-2">
              <h5 className="text-xs uppercase tracking-widest font-sans font-bold text-[#1C3326] mb-1.5">
                Join The AYURRA Circle
              </h5>
              <p className="text-xs text-gray-600 mb-3 font-sans">
                Receive fresh batch restock alerts and seasonal ritual guides.
              </p>
              
              <form onSubmit={handleSubscribe} className="flex max-w-sm rounded-full overflow-hidden border border-[#DFCDB2] bg-white focus-within:border-[#C5A059]">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="bg-transparent px-4 py-2.5 text-xs text-[#1C3326] placeholder:text-gray-400 focus:outline-none flex-1 font-sans min-w-0"
                />
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="bg-[#1C3326] text-[#FAF7F2] px-4 py-2.5 text-xs font-sans uppercase tracking-widest hover:bg-[#2A4C39] transition-colors flex items-center justify-center shrink-0 disabled:opacity-50"
                  aria-label="Subscribe"
                >
                  {status === "loading" ? "..." : <ArrowRight className="w-4 h-4" />}
                </button>
              </form>

              {status === "success" && (
                <div className="flex items-center gap-1.5 text-xs text-emerald-800 mt-2 font-sans">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{message}</span>
                </div>
              )}
              {status === "error" && (
                <p className="text-xs text-rose-700 mt-2 font-sans">{message}</p>
              )}
            </div>
          </div>

          {/* Catalog Links */}
          <div className="col-span-1 md:col-span-2 space-y-3">
            <h5 className="text-xs uppercase tracking-widest font-sans font-bold text-[#1C3326]">
              Remedies
            </h5>
            <ul className="space-y-2 text-xs font-sans text-gray-700">
              <li><Link href="/shop" className="hover:text-[#8C6828] transition-colors">Shop All 27</Link></li>
              <li><Link href="/category/creams" className="hover:text-[#8C6828] transition-colors">Creams &amp; Moisturiser</Link></li>
              <li><Link href="/category/soaps" className="hover:text-[#8C6828] transition-colors">Handmade Soaps</Link></li>
              <li><Link href="/category/hair-care" className="hover:text-[#8C6828] transition-colors">Herbal Hair Care</Link></li>
              <li><Link href="/category/face-wash" className="hover:text-[#8C6828] transition-colors">Botanical Face Wash</Link></li>
              <li><Link href="/category/combo-offers" className="hover:text-[#8C6828] transition-colors">Combo Offers</Link></li>
            </ul>
          </div>

          {/* Boutique Service Links */}
          <div className="col-span-1 md:col-span-2 space-y-3">
            <h5 className="text-xs uppercase tracking-widest font-sans font-bold text-[#1C3326]">
              Customer Care
            </h5>
            <ul className="space-y-2 text-xs font-sans text-gray-700">
              <li><Link href="/track-order" className="hover:text-[#8C6828] transition-colors">Track Order</Link></li>
              <li><Link href="/about" className="hover:text-[#8C6828] transition-colors">Our Story</Link></li>
              <li><Link href="/contact" className="hover:text-[#8C6828] transition-colors">Contact Anamika</Link></li>
              <li><Link href="/faq" className="hover:text-[#8C6828] transition-colors">FAQ &amp; Rituals</Link></li>
              <li><Link href="/cart" className="hover:text-[#8C6828] transition-colors">Shopping Bag</Link></li>
            </ul>
          </div>

          {/* Policies */}
          <div className="col-span-2 sm:col-span-1 md:col-span-3 space-y-3">
            <h5 className="text-xs uppercase tracking-widest font-sans font-bold text-[#1C3326]">
              Policies &amp; Trust
            </h5>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-2 text-xs font-sans text-gray-700">
              <li><Link href="/shipping-policy" className="hover:text-[#8C6828] transition-colors">Shipping Policy</Link></li>
              <li><Link href="/returns-policy" className="hover:text-[#8C6828] transition-colors">Returns &amp; Refund Policy</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-[#8C6828] transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-[#8C6828] transition-colors">Terms &amp; Conditions</Link></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-600 font-sans gap-3 text-center sm:text-left">
          <p>
            &copy; {new Date().getFullYear()} AYURRA by Anamika. Handcrafted With Love. All rights reserved.
          </p>

          <div className="flex items-center space-x-4 text-[11px]">
            <span>100% Secure Online Checkout &bull; UPI &bull; Cards &bull; COD</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
