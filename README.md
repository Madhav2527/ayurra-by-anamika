# 🌿 AYURRA by Anamika — Full-Stack E-Commerce Platform

> **"Handmade With Love • 100% Ayurvedic • Zero Chemical Preservatives"**

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FMadhav2527%2Fayurra-by-anamika)

A modern, production-grade full-stack e-commerce web application created for **AYURRA by Anamika**, an artisan Ayurvedic skincare, haircare, and wellness brand founded by Anamika. Built with the **Next.js 15 App Router**, **TypeScript**, **Tailwind CSS**, and **Razorpay** integration, matching the complete architecture of Pearl & Petal (`thepearlpetals.in`).

---

## 🚀 Make It Live (1-Click Deployment)

This repository is pre-configured with `vercel.json` for seamless production deployment:

1. **Go to Vercel:** Open [vercel.com/new](https://vercel.com/new) and log in with GitHub.
2. **Import Repository:** Select **`Madhav2527/ayurra-by-anamika`**.
3. **Click Deploy:** Vercel will automatically build and publish your live website (e.g., `ayurra-by-anamika.vercel.app`) with full serverless APIs, Razorpay checkout, and admin dashboard enabled. Every git push to `main` will automatically redeploy the live website.

---

## ✨ Features & Architecture

### 🌸 Front-End Boutique & Customer Experience
* **Next.js 15 App Router:** Server-Side Rendering (SSR), Incremental Static Regeneration (ISR), dynamic routing, and instant page transitions.
* **Editorial Aesthetic & Typography:** Warm luxury ivory palette (`#FAF8F5`), forest botanical green (`#1C3326`), metallic gold accents (`#C5A059`), and classic typography (*Cormorant Garamond* paired with *Plus Jakarta Sans*).
* **27 Strictly Unique Authentic Ayurvedic Remedies:**
  * Clean, deduplicated catalog matching the exact two flyers (`IMG_7148` & `IMG_7164`).
  * Real cropped photoshoot photography with genuine high-resolution assets.
* **Full E-Commerce Cart & Drawer:**
  * Client-side persistent cart with local storage backup.
  * Free shipping progress indicator (unlocked at ₹999).
  * Quantity increment/decrement, line totals, and instant cart updates.
* **Dual Checkout Options:**
  1. **Full Online Checkout (`/checkout`):** 256-bit encrypted checkout with Razorpay Standard Gateway (Instant UPI, Cards, NetBanking), simulated test fallback for staging, auto PIN code verification, and receipt generation.
  2. **1-Click WhatsApp Direct Ordering:** Direct button on every product page generating a pre-formatted WhatsApp chat inquiry with Anamika.
* **Order Tracking (`/track-order` & `/order-confirmation/[orderNumber]`):** Real-time fulfillment progress tracking (Order Confirmed → Inspection → Dispatched → Out for Delivery).

---

### 🛡️ Full Administrator Portal (`/admin`)

Full back-office control center for store operations:

* **Executive Dashboard (`/admin`):**
  * Real-time metrics: Gross Revenue, Operating Expenses, Net Contribution Margins, and Total Order Counts.
  * Top-performing remedies spotlight and recent order logs.
* **Product & Pricing Management (`/admin/products`):**
  * Live catalog table with category tabs and fast search.
  * Add, edit, or delete products with automatic pricing calculation.
  * Toggle Best Seller ("🔥 Hottest Pick"), Featured, and Visibility flags.
* **Order Fulfillment Center (`/admin/orders`):**
  * View customer orders, delivery addresses, phone numbers, and payment verification status.
  * Update order status (`paid`, `processing`, `shipped`, `delivered`, `cancelled`).
  * Assign Courier Partner (BlueDart, Delhivery) and AWB tracking numbers.
* **Store Settings (`/admin/settings`):**
  * Dynamic profit markup controls (Default ₹50).
  * Free shipping threshold controls (Default ₹999).
  * Announcement banner message updates.
* **Admin Authentication (`/admin/login`):**
  * **Login Credentials:**
    * Username: `admin` or `anamika` or `madhav8506`
    * Password: `anamika2026` or `creta8506`

---

## 📋 Master Catalog (27 Unique Products)

| # | Product Name | Category | Launch Price | Image Asset |
|---|---|---|---|---|
| 1 | **Winter Moisturiser** | Creams & Moisturiser | ₹249 | `/images/products/winter-moisturiser.jpg` |
| 2 | **Manjistha Night Cream** | Creams & Moisturiser | ₹299 | `/images/products/manjistha-night-cream.jpg` |
| 3 | **Day Repair Cream** | Creams & Moisturiser | ₹299 | `/images/products/day-repair-cream.jpg` |
| 4 | **Night Repair Cream** | Creams & Moisturiser | ₹299 | `/images/products/night-repair-cream.jpg` |
| 5 | **Wrinkle Defense Cream** | Creams & Moisturiser | ₹349 | `/images/products/wrinkle-cream.jpg` |
| 6 | **Papaya Face Wash** | Face Wash | ₹199 | `/images/products/papaya-face-wash.jpg` |
| 7 | **Rose Face Wash** | Face Wash | ₹199 | `/images/products/rose-face-wash.jpg` |
| 8 | **Neem Face Wash** | Face Wash | ₹199 | `/images/products/neem-face-wash.jpg` |
| 9 | **Aloe Vera Face Wash** | Face Wash | ₹199 | `/images/products/aloe-vera-face-wash.jpg` |
| 10 | **Orange Face Wash** | Face Wash | ₹199 | `/images/products/orange-face-wash.jpg` |
| 11 | **Strawberry Face Wash** | Face Wash | ₹199 | `/images/products/strawberry-face-wash.jpg` |
| 12 | **Ambal Hair Oil** | Hair Care | ₹199 | `/images/products/ambal-hair-oil.jpg` |
| 13 | **Amla Reetha Hibiscus Shampoo** | Hair Care | ₹199 | `/images/products/amla-reetha-hibiscus-shampoo.jpg` |
| 14 | **Hair Pack with 18 Herbs** | Hair Care | ₹250 | `/images/products/hair-pack-18-herbs.jpg` |
| 15 | **Beetroot Glow Soap** | Handmade Soaps | ₹149 | `/images/products/beetroot-glow-soap.jpg` |
| 16 | **Papaya Glow Soap** | Handmade Soaps | ₹149 | `/images/products/papaya-glow-soap.jpg` |
| 17 | **Multani Mitti Soap** | Handmade Soaps | ₹149 | `/images/products/multani-mitti-soap.jpg` |
| 18 | **Turmeric Haldi Soap** | Handmade Soaps | ₹149 | `/images/products/turmeric-haldi-soap.jpg` |
| 19 | **Rice Milk Soap** | Handmade Soaps | ₹149 | `/images/products/rice-milk-soap.jpg` |
| 20 | **Manjistha Clarifying Soap** | Handmade Soaps | ₹149 | `/images/products/manjistha-night-cream.jpg` |
| 21 | **Neem Tulsi Soap** | Handmade Soaps | ₹149 | `/images/products/neem-tulsi-soap.jpg` |
| 22 | **Aloe Vera Soap** | Handmade Soaps | ₹149 | `/images/products/aloe-vera-soap.jpg` |
| 23 | **Tan Removing Soap** | Handmade Soaps | ₹149 | `/images/products/tan-removing-soap.jpg` |
| 24 | **Ubtan with 14 Herbs** | Ubtan & Packs | ₹199 | `/images/products/ubtan-14-herbs.jpg` |
| 25 | **Rose Lip Balm** | Lip Care | ₹99 | `/images/products/rose-lip-balm.jpg` |
| 26 | **Beetroot Lip Balm** | Lip Care | ₹99 | `/images/products/beetroot-lip-balm.jpg` |
| 27 | **Skin Repair Kit (Day + Night Combo)** | Combo Offers | ₹599 | `/images/products/skin-repair-kit-combo.jpg` |

---

## 🛠️ Technology Stack

* **Framework:** Next.js 15.2 (App Router)
* **Language:** TypeScript 5.7
* **Styling:** Tailwind CSS 3.4
* **Icons:** Lucide React
* **Payment Gateway:** Razorpay SDK (Standard Modal & API verification)
* **Deployment:** Vercel ready (`vercel.json`)

---

## 🚀 Getting Started

### 1. Installation
```bash
git clone https://github.com/Madhav2527/ayurra-by-anamika.git
cd ayurra-by-anamika
npm install
```

### 2. Environment Configuration
Copy the `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```
Add your live Razorpay API keys (or leave blank to use the built-in staging simulation):
```env
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_live_...
RAZORPAY_KEY_ID=rzp_live_...
RAZORPAY_KEY_SECRET=...
ADMIN_SECRET_KEY=anamika_admin_2026
```

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the storefront, or [http://localhost:3000/admin/login](http://localhost:3000/admin/login) for the admin portal.

### 4. Build for Production
```bash
npm run build
npm start
```

---

## 📄 License & Credits
Crafted for **AYURRA by Anamika**. All remedies and formulations by Anamika.
