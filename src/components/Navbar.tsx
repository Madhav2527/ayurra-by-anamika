"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Search, Menu, X, ChevronRight, Sparkles, Truck } from "lucide-react";
import { useCart } from "@/context/cart-context";

export default function Navbar() {
  const pathname = usePathname();
  const { openCart, itemCount } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (mobileMenuOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [mobileMenuOpen]);

  // Close drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // If inside /admin, suppress main customer navbar
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const navLinks = [
    { label: "Shop All", href: "/shop", tag: "27 Items" },
    { label: "Creams & Moisturisers", href: "/category/creams", tag: "5" },
    { label: "Handmade Soaps", href: "/category/soaps", tag: "9" },
    { label: "Hair Care", href: "/category/hair-care", tag: "3" },
    { label: "Face Wash", href: "/category/face-wash", tag: "6" },
    { label: "Ubtan & Packs", href: "/category/ubtan-packs", tag: "2" },
    { label: "Lip Care", href: "/category/lip-care", tag: "2" },
    { label: "Combos & Kits", href: "/category/combo-offers", tag: "Save" },
  ];

  const desktopLeft = navLinks.slice(0, 4);
  const desktopRight = [
    navLinks[4],
    navLinks[7],
    { label: "Our Story", href: "/about" },
    { label: "Track Order", href: "/track-order" },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E8E2D9] shadow-[0_1px_10px_rgba(28,51,38,0.04)] transition-all">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20 gap-2">
            
            {/* Mobile Left Controls */}
            <div className="flex items-center gap-0.5 lg:hidden shrink-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="p-2.5 -ml-1.5 text-[#1C3326] hover:text-[#8C6828] active:scale-95 transition-transform rounded-xl"
                aria-label="Open Navigation Menu"
                aria-expanded={mobileMenuOpen}
                aria-controls="ayurra-mobile-drawer"
              >
                <Menu className="w-5 h-5" />
              </button>
              <Link
                href="/search"
                className="p-2.5 text-[#1C3326] hover:text-[#8C6828] active:scale-95 transition-transform rounded-xl"
                aria-label="Search Remedies"
              >
                <Search className="w-5 h-5" />
              </Link>
            </div>

            {/* Desktop Left Nav */}
            <nav aria-label="Primary Collections" className="hidden lg:flex items-center space-x-6">
              {desktopLeft.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`text-xs uppercase tracking-wider font-sans transition-colors py-1 relative whitespace-nowrap ${
                      active ? "text-[#1C3326] font-semibold" : "text-[#1C3326]/75 hover:text-[#8C6828]"
                    }`}
                  >
                    {link.label}
                    {active && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C5A059] rounded-full" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Center Brand Identity */}
            <div className="flex items-center min-w-0">
              <Link href="/" className="flex items-center gap-2 sm:gap-3 group">
                <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full overflow-hidden border-2 border-[#C5A059] shadow-xs group-hover:scale-105 transition-transform shrink-0">
                  <Image
                    src="/images/logo.jpg"
                    alt="AYURRA by Anamika"
                    width={44}
                    height={44}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-left min-w-0">
                  <span className="font-serif text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-[#1C3326] block leading-none">
                    AYURRA
                  </span>
                  <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.2em] text-[#8C6828] font-sans block mt-0.5 whitespace-nowrap">
                    by Anamika &bull; Handmade
                  </span>
                </div>
              </Link>
            </div>

            {/* Desktop Right Nav & Actions */}
            <div className="hidden lg:flex items-center space-x-6">
              {desktopRight.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`text-xs uppercase tracking-wider font-sans transition-colors py-1 relative whitespace-nowrap ${
                      active ? "text-[#1C3326] font-semibold" : "text-[#1C3326]/75 hover:text-[#8C6828]"
                    }`}
                  >
                    {link.label}
                    {active && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C5A059] rounded-full" />
                    )}
                  </Link>
                );
              })}

              <div className="flex items-center space-x-2 pl-3 border-l border-[#E8E2D9]">
                <Link
                  href="/search"
                  className="p-2 text-[#1C3326] hover:text-[#8C6828] transition-colors rounded-full hover:bg-[#FAF7F2]"
                  aria-label="Search Remedies"
                >
                  <Search className="w-4 h-4" />
                </Link>

                <button
                  type="button"
                  onClick={openCart}
                  className="p-2 text-[#1C3326] hover:text-[#8C6828] transition-colors relative rounded-full hover:bg-[#FAF7F2]"
                  aria-label="Open Shopping Bag"
                >
                  <ShoppingBag className="w-5 h-5" />
                  {itemCount > 0 && (
                    <span className="absolute top-0.5 right-0 w-4 h-4 rounded-full bg-[#1C3326] text-[#FAF7F2] text-[10px] font-bold flex items-center justify-center font-sans">
                      {itemCount}
                    </span>
                  )}
                </button>
              </div>
            </div>

            {/* Mobile Right Action (Bag) */}
            <div className="flex items-center lg:hidden shrink-0">
              <button
                type="button"
                onClick={openCart}
                className="p-2.5 -mr-1 text-[#1C3326] hover:text-[#8C6828] relative active:scale-95 transition-transform rounded-xl"
                aria-label="Open Shopping Bag"
              >
                <ShoppingBag className="w-5 h-5" />
                {itemCount > 0 && (
                  <span className="absolute top-1 right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#1C3326] text-[#FAF7F2] text-[10px] font-bold flex items-center justify-center font-sans shadow-xs">
                    {itemCount}
                  </span>
                )}
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Native Top-Layer Slide-In Mobile Navigation Drawer */}
      <dialog
        ref={dialogRef}
        id="ayurra-mobile-drawer"
        aria-label="Navigation Menu"
        className="mobile-drawer"
        onCancel={(e) => {
          e.preventDefault();
          setMobileMenuOpen(false);
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            setMobileMenuOpen(false);
          }
        }}
      >
        <div className="drawer-panel h-full w-[min(85dvw,340px)] bg-[#FAF7F2] shadow-2xl flex flex-col border-r border-[#DFCDB2]">
          {/* Drawer Header */}
          <div className="px-5 py-4 bg-white border-b border-[#E8E2D9] flex items-center justify-between shrink-0">
            <Link href="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full overflow-hidden border border-[#C5A059] shrink-0">
                <Image src="/images/logo.jpg" alt="AYURRA" width={36} height={36} className="w-full h-full object-cover" />
              </div>
              <div>
                <span className="font-serif text-lg font-bold text-[#1C3326] leading-none block">AYURRA</span>
                <span className="text-[9px] uppercase tracking-widest text-[#8C6828] font-sans">by Anamika</span>
              </div>
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-full bg-[#FAF7F2] text-[#1C3326] hover:bg-[#F1EAE0] transition-colors"
              aria-label="Close Menu"
              autoFocus
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Search Shortcut inside Drawer */}
          <div className="p-4 border-b border-[#E8E2D9] bg-white/60">
            <Link
              href="/search"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center gap-2.5 bg-white border border-[#DFCDB2] rounded-full px-4 py-2.5 text-xs text-gray-500 shadow-2xs"
            >
              <Search className="w-4 h-4 text-[#8C6828]" />
              <span>Search soaps, creams, hair oils...</span>
            </Link>
          </div>

          {/* Collections List */}
          <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-1.5" aria-label="Mobile Categories">
            <span className="px-2 text-[10px] uppercase tracking-widest font-bold text-[#8C6828] block mb-2">
              Handcrafted Collections
            </span>
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-sans transition-colors ${
                    active
                      ? "bg-[#1C3326] text-[#FAF7F2] font-semibold"
                      : "bg-white/80 hover:bg-white text-[#1C3326] border border-[#E8E2D9]/60"
                  }`}
                >
                  <span>{link.label}</span>
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                      active ? "bg-[#C5A059] text-[#1C3326]" : "bg-[#FAF7F2] text-[#8C6828]"
                    }`}>
                      {link.tag}
                    </span>
                    <ChevronRight className="w-4 h-4 opacity-50" />
                  </div>
                </Link>
              );
            })}
          </nav>

          {/* Drawer Footer Links */}
          <div className="p-4 bg-white border-t border-[#E8E2D9] grid grid-cols-2 gap-2.5 shrink-0">
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border border-[#DFCDB2] bg-[#FAF7F2] text-xs font-semibold text-[#1C3326]"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#8C6828]" />
              <span>Our Story</span>
            </Link>
            <Link
              href="/track-order"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border border-[#DFCDB2] bg-[#FAF7F2] text-xs font-semibold text-[#1C3326]"
            >
              <Truck className="w-3.5 h-3.5 text-[#8C6828]" />
              <span>Track Order</span>
            </Link>
          </div>
        </div>
      </dialog>
    </>
  );
}
