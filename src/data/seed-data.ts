import { Product, Supplier } from "../lib/types";
import productsData from "../../data/products.json";

export const SEED_SUPPLIERS: Supplier[] = [];

// Base catalog loaded from data/products.json with exact flyer prices
export const SEED_PRODUCTS: Product[] = (productsData as unknown as Product[]).map((item) => ({
  ...item,
  selling_price: item.selling_price,
  created_at: item.created_at || new Date().toISOString(),
  updated_at: item.updated_at || new Date().toISOString(),
}));

export const CATEGORIES_DATA = [
  {
    id: "creams",
    name: "Creams & Moisturiser",
    slug: "creams",
    description: "Deep winter moisturizers, day repair shields, and restorative night creams infused with pure Himalayan Manjistha and saffron.",
    image_url: "/images/products/winter-moisturiser.jpg",
    subcategories: [
      { id: "winter-care", name: "Winter Moisturisers", slug: "winter-care" },
      { id: "day-night", name: "Day & Night Creams", slug: "day-night" },
      { id: "anti-aging", name: "Wrinkle & Firming", slug: "anti-aging" }
    ],
  },
  {
    id: "soaps",
    name: "Handmade Soaps",
    slug: "soaps",
    description: "Cold-process artisan soap bars handcrafted with pure organic juices, Kasturi Haldi, Fuller's Earth, and raw coconut oil.",
    image_url: "/images/products/beetroot-glow-soap.jpg",
    subcategories: [
      { id: "glow-bars", name: "Glow & Radiance Bars", slug: "glow-bars" },
      { id: "detox-bars", name: "Clay & Detox Bars", slug: "detox-bars" },
      { id: "sensitive-bars", name: "Sensitive & Rice Milk", slug: "sensitive-bars" }
    ],
  },
  {
    id: "hair-care",
    name: "Hair Care",
    slug: "hair-care",
    description: "Authentic slow-infused Ambal root elixirs, sulfate-free Amla Reetha shampoos, and 18-herb intensive follicle masks.",
    image_url: "/images/products/ambal-hair-oil.jpg",
    subcategories: [
      { id: "hair-oils", name: "Kashayam Hair Oils", slug: "hair-oils" },
      { id: "shampoos", name: "Herbal Cleansers", slug: "shampoos" },
      { id: "hair-masks", name: "Powdered Herb Packs", slug: "hair-masks" }
    ],
  },
  {
    id: "face-wash",
    name: "Face Wash",
    slug: "face-wash",
    description: "Gentle fruit enzyme and petal cleansers with zero harsh sulfates. Cleanses pores while preserving skin acid mantle.",
    image_url: "/images/products/papaya-face-wash.jpg",
    subcategories: [
      { id: "brightening-wash", name: "Fruit Enzyme Washes", slug: "brightening-wash" },
      { id: "purifying-wash", name: "Neem & Clarifying Washes", slug: "purifying-wash" },
      { id: "calming-wash", name: "Rose & Aloe Cleansers", slug: "calming-wash" }
    ],
  },
  {
    id: "ubtan-packs",
    name: "Ubtan & Packs",
    slug: "ubtan-packs",
    description: "Royal 14-herb bridal ubtans and stone-ground masks to exfoliate dead cellular buildup and fade tanning naturally.",
    image_url: "/images/products/ubtan-14-herbs.jpg",
    subcategories: [
      { id: "bridal-ubtan", name: "Royal Bridal Ubtan", slug: "bridal-ubtan" },
      { id: "hair-packs", name: "Follicle Revival Packs", slug: "hair-packs" }
    ],
  },
  {
    id: "lip-care",
    name: "Lip Care",
    slug: "lip-care",
    description: "Petroleum-free edible-grade lip balms prepared with organic beeswax, cocoa butter, and pure Damask rose oil.",
    image_url: "/images/products/rose-lip-balm.jpg",
    subcategories: [
      { id: "rose-balm", name: "Damask Rose Balm", slug: "rose-balm" },
      { id: "tinted-balm", name: "Tinted Beetroot Balm", slug: "tinted-balm" }
    ],
  },
  {
    id: "combo-offers",
    name: "Combo Offers",
    slug: "combo-offers",
    description: "Introductory combo sets, curated day-to-night rituals, and Buy 3 Get 1 Free artisan soap bundles.",
    image_url: "/images/products/skin-repair-kit-combo.jpg",
    subcategories: [
      { id: "introductory-offers", name: "Introductory Duos (₹259)", slug: "introductory-offers" },
      { id: "soap-kits", name: "Soap Kits (3 + 1 Free)", slug: "soap-kits" },
      { id: "winter-sets", name: "Winter & Body Sets", slug: "winter-sets" },
      { id: "skin-combos", name: "Day & Night Sets", slug: "skin-combos" }
    ],
  },
];
