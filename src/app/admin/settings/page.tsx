"use client";

import { useState, useEffect } from "react";
import { Sparkles, Check, AlertCircle, Tag, Truck, DollarSign, Megaphone, Shield } from "lucide-react";

export default function AdminSettingsPage() {
  // Promotion / Sale State
  const [saleEnabled, setSaleEnabled] = useState(false);
  const [saleTitle, setSaleTitle] = useState("");
  const [discountPercent, setDiscountPercent] = useState<number>(10);
  const [promoCode, setPromoCode] = useState("");
  const [bannerText, setBannerText] = useState("");
  const [freeDeliveryWithSale, setFreeDeliveryWithSale] = useState(false);

  // Shipping & Pricing Settings
  const [flatShippingFee, setFlatShippingFee] = useState(70);
  const [freeDeliveryEnabled, setFreeDeliveryEnabled] = useState(false);
  const [freeShippingThreshold, setFreeShippingThreshold] = useState(999);
  const [defaultMarkup, setDefaultMarkup] = useState(50);

  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadSettings = async () => {
    try {
      const res = await fetch("/api/admin/settings");
      const data = await res.json();
      if (res.ok && data.settings) {
        const s = data.settings;
        setDefaultMarkup(s.defaultMarkup || 50);
        setFlatShippingFee(s.flatShippingFee || 70);
        setFreeDeliveryEnabled(s.freeDeliveryEnabled || false);
        setFreeShippingThreshold(s.freeShippingThreshold || 999999);

        if (s.activeSale) {
          setSaleEnabled(s.activeSale.enabled || false);
          setSaleTitle(s.activeSale.title || "");
          setDiscountPercent(s.activeSale.discountPercent || 10);
          setPromoCode(s.activeSale.code || "");
          setBannerText(s.activeSale.bannerText || "");
          setFreeDeliveryWithSale(s.activeSale.freeDeliveryWithSale || false);
        }
      }
    } catch {
      // fallback
    }
  };

  useEffect(() => {
    loadSettings();
  }, []);

  const handleSaveAllSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    setError("");

    try {
      const payload = {
        defaultMarkup: Number(defaultMarkup),
        flatShippingFee: Number(flatShippingFee),
        freeDeliveryEnabled: Boolean(freeDeliveryEnabled),
        freeShippingThreshold: freeDeliveryEnabled ? Number(freeShippingThreshold) : 999999,
        activeSale: {
          enabled: Boolean(saleEnabled),
          title: saleTitle,
          discountPercent: Number(discountPercent),
          code: promoCode.trim().toUpperCase(),
          bannerText: bannerText.trim(),
          freeDeliveryWithSale: Boolean(freeDeliveryWithSale),
        },
      };

      const res = await fetch("/api/admin/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setMessage("Store settings & promotions updated successfully! Changes are live across the website.");
      } else {
        setError(data.error || "Failed to save settings.");
      }
    } catch {
      setError("Network error occurred while saving.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-4xl space-y-8 pb-16">
      
      {/* Header */}
      <div className="border-b border-[#EBE3D8] pb-5">
        <span className="text-xs uppercase tracking-[0.25em] text-taupe font-sans block mb-1">
          Store Operations &bull; Commercial Control
        </span>
        <h1 className="font-serif text-3xl text-charcoal">
          Promotions, Pricing &amp; Delivery Settings
        </h1>
        <p className="text-xs text-charcoal/70 font-sans mt-1">
          Manage promotional sales, discount percentages, announcements, and nationwide delivery rules.
        </p>
      </div>

      {message && (
        <div className="bg-emerald-50 border border-emerald-300 p-4 text-xs font-sans text-emerald-900 flex items-center gap-2 rounded-md">
          <Check className="w-4 h-4 shrink-0 text-emerald-700" />
          <span className="font-medium">{message}</span>
        </div>
      )}

      {error && (
        <div className="bg-rose-50 border border-rose-300 p-4 text-xs font-sans text-rose-900 flex items-center gap-2 rounded-md">
          <AlertCircle className="w-4 h-4 shrink-0 text-rose-700" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSaveAllSettings} className="space-y-8">
        
        {/* 1. SALE & PROMOTION MANAGER */}
        <div className="bg-white border-2 border-[#DFCDB2] p-6 sm:p-8 space-y-6 shadow-sm rounded-lg">
          <div className="flex items-center justify-between border-b border-[#DFCDB2] pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#FAF5EE] border border-[#DFCDB2] flex items-center justify-center text-[#8C6828]">
                <Tag className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serif text-xl text-[#1C3326]">
                  Live Sale &amp; Promotion Manager
                </h2>
                <p className="text-xs text-charcoal/70 font-sans">
                  Choose what sale to put on, set discount rates, and toggle live storewide promotions.
                </p>
              </div>
            </div>

            {/* Live Toggle Pill */}
            <div className="flex items-center gap-2">
              <span className={`text-xs font-sans font-bold uppercase tracking-wider ${saleEnabled ? "text-emerald-700" : "text-gray-500"}`}>
                {saleEnabled ? "🔥 Sale Active" : "Sale Inactive"}
              </span>
              <button
                type="button"
                onClick={() => setSaleEnabled(!saleEnabled)}
                className={`relative inline-flex h-6 w-12 items-center rounded-full transition-colors focus:outline-none ${
                  saleEnabled ? "bg-[#1C3326]" : "bg-gray-300"
                }`}
                role="switch"
                aria-checked={saleEnabled}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    saleEnabled ? "translate-x-7" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs font-sans">
            <div className="space-y-1.5 sm:col-span-2">
              <label className="block text-charcoal font-semibold uppercase tracking-wider">
                Sale Event Name / Campaign Title
              </label>
              <input
                type="text"
                value={saleTitle}
                onChange={(e) => setSaleTitle(e.target.value)}
                placeholder="e.g. Festive Glow Sale / Anamika's Seasonal Blessing"
                className="w-full bg-[#FAF7F2] border border-[#DFCDB2] p-3 text-xs text-charcoal focus:outline-none focus:border-[#1C3326] rounded"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-charcoal font-semibold uppercase tracking-wider">
                Discount Rate (%)
              </label>
              <div className="flex items-center">
                <input
                  type="number"
                  min="0"
                  max="70"
                  value={discountPercent}
                  onChange={(e) => setDiscountPercent(Number(e.target.value))}
                  className="w-full bg-[#FAF7F2] border border-[#DFCDB2] p-3 text-xs text-charcoal focus:outline-none focus:border-[#1C3326] rounded-l"
                />
                <span className="bg-[#FAF5EE] border border-l-0 border-[#DFCDB2] px-3.5 py-3 text-xs text-charcoal font-bold rounded-r">
                  %
                </span>
              </div>
              <p className="text-[11px] text-charcoal/60">
                Automatically deducted on cart &amp; checkout when active.
              </p>
            </div>

            <div className="space-y-1.5">
              <label className="block text-charcoal font-semibold uppercase tracking-wider">
                Promo Code (Optional)
              </label>
              <input
                type="text"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                placeholder="e.g. GLOW15 (leave blank to auto-apply to all)"
                className="w-full bg-[#FAF7F2] border border-[#DFCDB2] p-3 text-xs text-charcoal uppercase focus:outline-none focus:border-[#1C3326] rounded font-mono"
              />
              <p className="text-[11px] text-charcoal/60">
                If provided, shoppers enter this code in cart or checkout.
              </p>
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <label className="block text-charcoal font-semibold uppercase tracking-wider">
                Storewide Announcement Banner Text
              </label>
              <input
                type="text"
                value={bannerText}
                onChange={(e) => setBannerText(e.target.value)}
                placeholder="e.g. Festive Special: Enjoy 15% off all handcrafted remedies this week!"
                className="w-full bg-[#FAF7F2] border border-[#DFCDB2] p-3 text-xs text-charcoal focus:outline-none focus:border-[#1C3326] rounded"
              />
              <p className="text-[11px] text-charcoal/60">
                Appears at the very top of every page on the storefront when the sale is active.
              </p>
            </div>

            <div className="sm:col-span-2 pt-2 border-t border-[#DFCDB2]/60 flex items-center justify-between">
              <div>
                <span className="font-semibold text-charcoal block">
                  Include Free Delivery with this Sale?
                </span>
                <span className="text-[11px] text-charcoal/70 block">
                  Currently disabled. Enable only if you wish to offer zero-cost delivery during this specific promotion.
                </span>
              </div>
              <input
                type="checkbox"
                checked={freeDeliveryWithSale}
                onChange={(e) => setFreeDeliveryWithSale(e.target.checked)}
                className="w-5 h-5 text-[#1C3326] rounded cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* 2. SHIPPING & DELIVERY RULES */}
        <div className="bg-white border border-[#EBE3D8] p-6 sm:p-8 space-y-6 shadow-sm rounded-lg">
          <div className="flex items-center gap-3 border-b border-[#EBE3D8] pb-4">
            <div className="w-10 h-10 rounded-full bg-[#FAF5EE] border border-[#DFCDB2] flex items-center justify-center text-[#8C6828]">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-xl text-[#1C3326]">
                Nationwide Delivery &amp; Shipping Charges
              </h2>
              <p className="text-xs text-charcoal/70 font-sans">
                Set standard delivery charges across Indian PIN codes.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs font-sans">
            <div className="space-y-1.5">
              <label className="block text-charcoal font-semibold uppercase tracking-wider">
                Standard Express Shipping Fee (₹)
              </label>
              <div className="flex items-center">
                <span className="bg-[#FAF5EE] border border-r-0 border-[#DFCDB2] px-3.5 py-3 text-xs text-charcoal font-bold rounded-l">
                  ₹
                </span>
                <input
                  type="number"
                  min="0"
                  value={flatShippingFee}
                  onChange={(e) => setFlatShippingFee(Number(e.target.value))}
                  className="w-full bg-[#FAF7F2] border border-[#DFCDB2] p-3 text-xs text-charcoal focus:outline-none focus:border-[#1C3326] rounded-r"
                />
              </div>
              <p className="text-[11px] text-charcoal/60">
                Applied to all standard orders dispatched via BlueDart / Delhivery.
              </p>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="block text-charcoal font-semibold uppercase tracking-wider">
                  Permanent Free Delivery Policy
                </label>
                <span className={`text-[11px] font-bold ${freeDeliveryEnabled ? "text-emerald-700" : "text-gray-500"}`}>
                  {freeDeliveryEnabled ? "Enabled" : "Disabled (No Free Delivery)"}
                </span>
              </div>
              <div className="flex items-center gap-3 pt-2">
                <input
                  type="checkbox"
                  id="enableFreeDelivery"
                  checked={freeDeliveryEnabled}
                  onChange={(e) => setFreeDeliveryEnabled(e.target.checked)}
                  className="w-5 h-5 text-[#1C3326] rounded cursor-pointer"
                />
                <label htmlFor="enableFreeDelivery" className="text-xs text-charcoal/80 cursor-pointer">
                  Enable Free Delivery threshold for orders over a specific value
                </label>
              </div>

              {freeDeliveryEnabled && (
                <div className="pt-2">
                  <label className="block text-[11px] text-charcoal font-medium">Free Delivery Minimum Order (₹)</label>
                  <input
                    type="number"
                    value={freeShippingThreshold}
                    onChange={(e) => setFreeShippingThreshold(Number(e.target.value))}
                    className="w-full mt-1 bg-[#FAF7F2] border border-[#DFCDB2] p-2 text-xs text-charcoal rounded"
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 3. PRODUCT PRICING ENGINE */}
        <div className="bg-white border border-[#EBE3D8] p-6 sm:p-8 space-y-6 shadow-sm rounded-lg">
          <div className="flex items-center gap-3 border-b border-[#EBE3D8] pb-4">
            <div className="w-10 h-10 rounded-full bg-[#FAF5EE] border border-[#DFCDB2] flex items-center justify-center text-[#8C6828]">
              <DollarSign className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-xl text-[#1C3326]">
                Global Profit Margin &amp; Default Markup
              </h2>
              <p className="text-xs text-charcoal/70 font-sans">
                Base profit margin added to products when calculating selling prices from supplier costs.
              </p>
            </div>
          </div>

          <div className="max-w-xs space-y-1.5 text-xs font-sans">
            <label className="block text-charcoal font-semibold uppercase tracking-wider">
              Default Markup (₹)
            </label>
            <div className="flex items-center">
              <span className="bg-[#FAF5EE] border border-r-0 border-[#DFCDB2] px-3.5 py-3 text-xs text-charcoal font-bold rounded-l">
                ₹
              </span>
              <input
                type="number"
                min="0"
                value={defaultMarkup}
                onChange={(e) => setDefaultMarkup(Number(e.target.value))}
                className="w-full bg-[#FAF7F2] border border-[#DFCDB2] p-3 text-xs text-charcoal focus:outline-none focus:border-[#1C3326] rounded-r"
              />
            </div>
            <p className="text-[11px] text-charcoal/60">
              Selling Price = Supplier Cost + Markup (e.g. ₹150 + ₹{defaultMarkup} = ₹{150 + defaultMarkup}).
            </p>
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={saving}
            className="bg-[#1C3326] hover:bg-[#2A4C39] text-[#FAF7F2] py-4 px-10 rounded text-xs uppercase tracking-widest font-bold transition-all shadow-md disabled:opacity-50 flex items-center justify-center gap-2"
          >
            <span>{saving ? "Saving Store Configuration..." : "Save All Store & Sale Settings"}</span>
            <Check className="w-4 h-4" />
          </button>
        </div>

      </form>

    </div>
  );
}
