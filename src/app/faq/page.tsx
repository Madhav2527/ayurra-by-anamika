"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Sparkles } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
  category: "orders" | "shipping" | "care" | "returns" | "gifting";
}

const FAQS: FAQItem[] = [
  {
    category: "orders",
    question: "Why does AYURRA by Anamika operate exclusively on prepaid orders?",
    answer: "We are an artisanal Ayurvedic formulation studio. Every batch of creams, oils, and handmade soaps is fresh and prepared in limited quantities. Operating on secure prepaid transactions (UPI, Cards, NetBanking) allows us to dedicate resources to proper botanical amber packaging, minimize waste, and guarantee rapid dispatch.",
  },
  {
    category: "orders",
    question: "Which payment methods are accepted?",
    answer: "We support all major Indian digital payment modes via our 256-bit encrypted Razorpay gateway: Instant UPI (Google Pay, PhonePe, Paytm, BHIM), Debit & Credit Cards (Visa, MasterCard, RuPay), and Internet Banking from 50+ Indian banks.",
  },
  {
    category: "shipping",
    question: "What is your shipping timeline and which courier partners are used?",
    answer: "All in-stock herbal remedies are freshly inspected and dispatched within 24–48 business hours. We partner with India's premier express couriers (BlueDart and Delhivery). Standard delivery across tier-1 and metro cities takes 3–5 business days, while other locations take 4–6 business days.",
  },
  {
    category: "shipping",
    question: "How do I qualify for complimentary shipping?",
    answer: "All orders totaling ₹999 or above automatically receive Free Express Delivery at checkout. For orders under ₹999, a flat shipping fee of ₹99 is charged to cover secure express courier handling.",
  },
  {
    category: "care",
    question: "Are your remedies 100% natural and authentically Ayurvedic?",
    answer: "Yes. Every AYURRA product is formulated with pure, whole botanicals — including Manjistha, Amla, Reetha, Hibiscus, Kasturi Turmeric, Multani Mitti, Rice Milk, and cold-pressed essential oils. We never add parabens, mineral oils, sulphates, or harmful chemical fillers.",
  },
  {
    category: "care",
    question: "How should I store Ayurvedic creams and herbal oils?",
    answer: "Store all creams, herbal hair oils, and soaps in a cool, dry place away from direct sunlight. Always close jar lids tightly after each use to keep moisture out and preserve the active herbal antioxidants.",
  },
  {
    category: "returns",
    question: "What is your policy if an item arrives damaged in transit?",
    answer: "We pack every order with thick cushioning and tamper-evident seals. If your parcel arrives damaged or leaking, contact us at care@ayurrabyanamika.com within 7 days of delivery with an unboxing photo, and we will dispatch a replacement immediately at zero additional cost.",
  },
  {
    category: "returns",
    question: "Can I return a skincare product once opened?",
    answer: "For hygiene and botanical product safety reasons in accordance with Indian cosmetic health standards, skincare and haircare jars cannot be returned once their seal has been opened, unless there is a verifiable manufacturing defect or transit damage.",
  },
  {
    category: "gifting",
    question: "Can I send an AYURRA wellness bundle directly as a gift?",
    answer: "Yes! All AYURRA orders are packed in elegant gift-ready presentation boxes with tissue and care notes. We do not insert price tags inside gift parcels. Tax invoices are sent exclusively to the purchaser's email address.",
  },
];

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [openIndices, setOpenIndices] = useState<number[]>([0, 2]); // First few open by default

  const toggleIndex = (idx: number) => {
    setOpenIndices((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const filteredFaqs = activeCategory === "all"
    ? FAQS
    : FAQS.filter((f) => f.category === activeCategory);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 space-y-12">
      
      {/* Title */}
      <div className="text-center space-y-3">
        <span className="text-xs uppercase tracking-[0.25em] text-taupe font-sans block">
          Knowledge Base &bull; Boutique Care
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl text-charcoal">
          Frequently Asked Questions
        </h1>
        <p className="text-xs sm:text-sm text-charcoal/70 font-sans max-w-md mx-auto font-light">
          Everything you need to know about our handcrafted pearls, prepaid checkout, unboxing care, and express dispatch.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 border-b border-[#EBE3D8] pb-4">
        {[
          { label: "All Questions", value: "all" },
          { label: "Orders & Payments", value: "orders" },
          { label: "Shipping & Delivery", value: "shipping" },
          { label: "Jewelry Care", value: "care" },
          { label: "Returns & Replacements", value: "returns" },
          { label: "Gifting", value: "gifting" },
        ].map((tab) => (
          <button
            key={tab.value}
            type="button"
            onClick={() => setActiveCategory(tab.value)}
            className={`px-4 py-2 text-xs uppercase tracking-wider font-sans transition-all ${
              activeCategory === tab.value
                ? "bg-charcoal text-white font-medium"
                : "bg-white border border-[#EBE3D8] text-charcoal/70 hover:border-champagne hover:text-charcoal"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Accordion FAQ list */}
      <div className="space-y-4">
        {filteredFaqs.map((faq, idx) => {
          const isOpen = openIndices.includes(idx);
          return (
            <div
              key={faq.question}
              className="bg-white border border-[#EBE3D8] transition-all hover:border-champagne"
            >
              <button
                type="button"
                onClick={() => toggleIndex(idx)}
                className="w-full p-5 text-left flex items-center justify-between gap-4 focus:outline-none"
              >
                <h3 className="font-serif text-lg sm:text-xl text-charcoal leading-snug">
                  {faq.question}
                </h3>
                <ChevronDown
                  className={`w-4 h-4 text-taupe shrink-0 transition-transform duration-300 ${
                    isOpen ? "rotate-180 text-charcoal" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-charcoal/80 font-sans font-light leading-relaxed border-t border-[#EBE3D8]/50">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom Help Banner */}
      <div className="bg-ivory/60 border border-champagne p-8 text-center space-y-3">
        <Sparkles className="w-5 h-5 text-taupe mx-auto" />
        <h3 className="font-serif text-xl text-charcoal">Have an unanswered question?</h3>
        <p className="text-xs text-charcoal/70 font-sans max-w-sm mx-auto font-light">
          Our boutique concierge team is always delighted to assist you directly.
        </p>
        <div className="pt-2">
          <Link href="/contact" className="btn-boutique-primary">
            Contact Concierge
          </Link>
        </div>
      </div>

    </div>
  );
}
