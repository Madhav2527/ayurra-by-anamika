"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Search, Menu, X, Compass, Shield } from "lucide-react";
import { useCart } from "@/context/cart-context";

export default function Navbar() {
  const pathname = usePathname();
  const { openCart, itemCount } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // If inside /admin, suppress main customer navbar
  const isAdminPage = pathname?.startsWith("/admin");
  if (isAdminPage) {
    return null;
  }

  const navLinks = [
    { label: "Shop All", href: "/shop" },
    { label: "Creams & Moisturisers", href: "/category/creams" },
    { label: "Handmade Soaps", href: "/category/soaps" },
    { label: "Hair Care", href: "/category/hair-care" },
    { label: "Face Wash", href: "/category/face-wash" },
    { label: "Combos & Kits", href: "/category/combo-offers" },
    { label: "Our Story", href: "/about" },
    { label: "Track Order", href: "/track-order" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E8E2D9] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Mobile hamburger button */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#1C3326] hover:text-[#8C6828] focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <Link href="/search" className="p-2 text-[#1C3326] hover:text-[#8C6828] ml-1" aria-label="Search Store">
              <Search className="w-5 h-5" />
            </Link>
          </div>

          {/* Desktop Left Nav */}
          <nav className="hidden lg:flex items-center space-x-7">
            {navLinks.slice(0, 4).map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-xs uppercase tracking-wider font-sans transition-colors py-1 relative ${
                    active ? "text-[#1C3326] font-semibold" : "text-[#1C3326]/75 hover:text-[#8C6828]"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C5A059]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Center Brand Identity / Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-3 text-center group">
              <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-[#C5A059] shadow-xs group-hover:scale-105 transition-transform shrink-0">
                <Image
                  src="/images/logo.jpg"
                  alt="AYURRA by Anamika"
                  width={44}
                  height={44}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-left">
                <span className="font-serif text-2xl md:text-3xl font-bold tracking-tight text-[#1C3326] block leading-none">
                  AYURRA
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#8C6828] font-sans block mt-0.5">
                  by Anamika &bull; Handmade
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Right Nav & Actions */}
          <div className="hidden lg:flex items-center space-x-7">
            {navLinks.slice(4).map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-xs uppercase tracking-wider font-sans transition-colors py-1 relative ${
                    active ? "text-[#1C3326] font-semibold" : "text-[#1C3326]/75 hover:text-[#8C6828]"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C5A059]" />
                  )}
                </Link>
              );
            })}

            <div className="flex items-center space-x-3 pl-3 border-l border-[#E8E2D9]">
              <Link
                href="/search"
                className="p-2 text-[#1C3326] hover:text-[#8C6828] transition-colors"
                aria-label="Search Remedies"
              >
                <Search className="w-4 h-4" />
              </Link>

              <button
                type="button"
                onClick={openCart}
                className="p-2 text-[#1C3326] hover:text-[#8C6828] transition-colors relative"
                aria-label="Open Shopping Bag"
              >
                <ShoppingBag className="w-5 h-5" />
                {itemCount > 0 && (
                  <span className="absolute top-1 right-0.5 w-4 h-4 rounded-full bg-[#1C3326] text-[#FAF7F2] text-[10px] font-bold flex items-center justify-center font-sans">
                    {itemCount}
                  </span>
                )}
              </button>

              <Link
                href="/admin"
                className="text-[11px] font-semibold text-[#8C6828] hover:text-[#1C3326] bg-[#FAF5EE] px-2.5 py-1 rounded border border-[#DFCDB2] transition-colors"
                title="Admin Control Center"
              >
                Admin
              </Link>
            </div>
          </div>

          {/* Mobile Right Action (Bag) */}
          <div className="flex items-center space-x-2 lg:hidden">
            <Link
              href="/admin"
              className="text-[10px] font-semibold text-[#8C6828] bg-[#FAF5EE] px-2 py-0.5 rounded border border-[#DFCDB2]"
            >
              Admin
            </Link>
            <button
              type="button"
              onClick={openCart}
              className="p-2 text-[#1C3326] hover:text-[#8C6828] relative"
              aria-label="Open Shopping Bag"
            >
              <ShoppingBag className="w-5 h-5" />
              {itemCount > 0 && (
                <span className="absolute top-1 right-0.5 w-4 h-4 rounded-full bg-[#1C3326] text-[#FAF7F2] text-[10px] font-bold flex items-center justify-center font-sans">
                  {itemCount}
                </span>
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E8E2D9] bg-white px-4 pt-3 pb-6 space-y-3">
          <div className="space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-sm text-[#1C3326] font-sans uppercase tracking-wider border-b border-[#F4EFEA]"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="pt-3 border-t border-[#E8E2D9] flex items-center justify-between text-xs text-gray-500 font-sans">
            <Link href="/about" onClick={() => setMobileMenuOpen(false)}>
              About Anamika
            </Link>
            <Link href="/track-order" onClick={() => setMobileMenuOpen(false)}>
              Track My Order
            </Link>
            <Link href="/admin" onClick={() => setMobileMenuOpen(false)} className="text-[#8C6828] font-semibold">
              Admin Portal
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
