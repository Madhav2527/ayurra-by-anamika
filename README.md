# 🌿 AYURRA by Anamika — Official Website

> **"Handmade With Love • 100% Ayurvedic • Zero Chemical Preservatives"**

A high-end, responsive e-commerce web application created for **AYURRA by Anamika**, an artisan Ayurvedic skincare and haircare brand founded by Anamika. Inspired by the editorial boutique aesthetic of **Pearl & Petal**, **Forest Essentials**, and **Kama Ayurveda**.

---

## ✨ Features & Capabilities

### 🌸 Boutique Design & User Experience
* **Luxury Editorial Aesthetic:** Warm cream palette, rich herbal green (`#1C3326`), metallic gold accents (`#C5A059`), and classical serif typography (*Cormorant Garamond* paired with *Plus Jakarta Sans*).
* **Authentic Product Photography:** Real photoshoot crops extracted directly from the brand launch flyers (`img_7148` and `img_7164`).
* **Interactive Modals (`<dialog>`):** Built with modern HTML5 `<dialog>` specifications featuring backdrop blur, overscroll containment, accessible names, and light dismissal.
* **100% Mobile Responsive:** Optimized for desktop, tablet, and mobile with a native bottom navigation bar for seamless thumb browsing.

### 🛍️ Complete E-Commerce Suite
* **Interactive Slide-Out Cart Drawer:** Real-time quantity adjustment, total calculation, free shipping progress bar (orders over ₹499 unlock free delivery), and custom notes for Anamika.
* **Direct WhatsApp 1-Click Ordering:**
  * **Single Item Direct Order:** Generates a pre-formatted WhatsApp message for instant booking.
  * **Full Cart WhatsApp Checkout:** Converts the entire cart (with itemized pricing, discounts, shipping, customer details, and total) into a formatted WhatsApp inquiry.
* **Coupon & Discount Engine:** Built-in support for promo codes (e.g. `LAUNCH20` for 20% off, `AYURRA10` for 10% off, `MOMSLOVE` for ₹50 flat off).
* **Live Dynamic Search & Filtering:** Instant keyword filtering across ingredients, product titles, and skin concerns.
* **Wishlist:** Heart toggle with local storage persistence and quick "Move to Cart" button.
* **Product Quick View:** Detailed view with complete Ayurvedic ingredients list, benefits, and ritual usage guide.
* **Verified Patron Reviews:** Interactive reviews section with an embedded "Write a Review" submission form.
* **Flyers Lightbox:** Full-resolution modal to view Anamika's original Launch Poster and authentic Price Menu flyer.

---

## 📋 Complete Master Catalog (26 Products)

| # | Product Name | Category | Weight / Vol | Launch Price | Image File |
|---|---|---|---|---|---|
| 1 | **Winter Moisturiser** | Creams & Moisturiser | 100g | ₹249 | `winter-moisturiser.jpg` |
| 2 | **Ambal Hair Oil** | Hair Care | 100ml | ₹199 | `ambal-hair-oil.jpg` |
| 3 | **Amla Reetha Hibiscus Shampoo** | Hair Care | 200ml | ₹199 | `amla-reetha-hibiscus-shampoo.jpg` |
| 4 | **Beetroot Glow Soap** | Handmade Soaps | 100g | ₹149 | `beetroot-glow-soap.jpg` |
| 5 | **Papaya Glow Soap** | Handmade Soaps | 100g | ₹149 | `papaya-glow-soap.jpg` |
| 6 | **Multani Mitti Soap** | Handmade Soaps | 100g | ₹149 | `multani-mitti-soap.jpg` |
| 7 | **Turmeric Haldi Soap** | Handmade Soaps | 100g | ₹149 | `turmeric-haldi-soap.jpg` |
| 8 | **Rice Milk Soap** | Handmade Soaps | 100g | ₹149 | `rice-milk-soap.jpg` |
| 9 | **Skin Repair Kit (Day + Night Combo)** | Combo Offers | 2x 50g + Free Soap | ₹599 *(Save ₹99)* | `skin-repair-kit-combo.jpg` |
| 10 | **Manjistha Night Cream** | Creams & Moisturiser | 50g | ₹299 | `manjistha-night-cream.jpg` |
| 11 | **Day Repair Cream** | Creams & Moisturiser | 50g | ₹299 | `day-repair-cream.jpg` |
| 12 | **Night Repair Cream** | Creams & Moisturiser | 50g | ₹299 | `night-repair-cream.jpg` |
| 13 | **Wrinkle Defense Cream** | Creams & Moisturiser | 50g | ₹349 | `wrinkle-cream.jpg` |
| 14 | **Hair Pack with 18 Herbs** | Hair Care | 100g | ₹250 | `hair-pack-18-herbs.jpg` |
| 15 | **Ubtan with 14 Herbs** | Ubtan & Packs | 100g | ₹199 | `ubtan-14-herbs.jpg` |
| 16 | **Rose Lip Balm** | Lip Care | 8g | ₹99 | `rose-lip-balm.jpg` |
| 17 | **Beetroot Lip Balm** | Lip Care | 8g | ₹99 | `beetroot-lip-balm.jpg` |
| 18 | **Papaya Face Wash** | Face Wash | 100ml | ₹199 | `papaya-face-wash.jpg` |
| 19 | **Rose Face Wash** | Face Wash | 100ml | ₹199 | `rose-face-wash.jpg` |
| 20 | **Neem Face Wash** | Face Wash | 100ml | ₹199 | `neem-face-wash.jpg` |
| 21 | **Aloe Vera Face Wash** | Face Wash | 100ml | ₹199 | `aloe-vera-face-wash.jpg` |
| 22 | **Orange Face Wash** | Face Wash | 100ml | ₹199 | `orange-face-wash.jpg` |
| 23 | **Strawberry Face Wash** | Face Wash | 100ml | ₹199 | `strawberry-face-wash.jpg` |
| 24 | **Neem Tulsi Soap** | Handmade Soaps | 100g | ₹149 | `neem-tulsi-soap.jpg` |
| 25 | **Aloe Vera Soap** | Handmade Soaps | 100g | ₹149 | `aloe-vera-soap.jpg` |
| 26 | **Tan Removing Soap** | Handmade Soaps | 100g | ₹149 | `tan-removing-soap.jpg` |

---

## 🗂️ Project Directory Architecture

```
ayurra-by-anamika/
├── index.html                     # Semantic, accessible HTML5 single-page application
├── README.md                      # Brand & technical documentation
├── .gitignore                     # Standard git exclusions
└── assets/
    ├── css/
    │   └── style.css              # Custom styling, dialog backdrops, animations, typography
    ├── js/
    │   ├── products.js            # 26-product database, store configuration, pricing, coupons
    │   └── app.js                 # Cart state, search, dialogs, WhatsApp formatting, reviews
    └── images/
        ├── logo.jpg               # Official brand logo
        ├── flyer_launch.jpg       # Authentic Grand Launch Flyer
        ├── flyer_menu.jpg         # Authentic Full Price Menu Flyer
        ├── winter-moisturiser.jpg # Clean product photoshoot crop
        ├── ambal-hair-oil.jpg     # Clean product photoshoot crop
        ├── amla-reetha-hibiscus-shampoo.jpg
        ├── beetroot-glow-soap.jpg
        ├── papaya-glow-soap.jpg
        ├── multani-mitti-soap.jpg
        ├── turmeric-haldi-soap.jpg
        ├── rice-milk-soap.jpg
        └── ... (all matching product images)
```

---

## 🚀 How to Run Locally

Because the project is written in clean, modern vanilla JavaScript and standards-compliant HTML5/CSS, no complicated build step or runtime server is required!

1. Clone the repository:
   ```bash
   git clone https://github.com/Madhav2527/ayurra-by-anamika.git
   cd ayurra-by-anamika
   ```
2. Open `index.html` directly in your browser:
   * **macOS:** `open index.html`
   * **Windows:** `start index.html`
   * **Linux:** `xdg-open index.html`
3. Or serve with any static web server (e.g. `npx serve` or `python3 -m http.server 8000`).

---

## 🌐 Deploy to GitHub Pages (1-Click)

1. Open your repository on GitHub: `https://github.com/Madhav2527/ayurra-by-anamika`
2. Navigate to **Settings** > **Pages**
3. Under **Branch**, select `main` and `/ (root)`, then click **Save**.
4. Within 1-2 minutes, your live site will be hosted worldwide at:
   `https://madhav2527.github.io/ayurra-by-anamika/`

---

## 📱 Updating Anamika's Phone Number for WhatsApp Orders

To direct all orders to your mother's WhatsApp number, edit line 348 in `assets/js/products.js`:

```javascript
const STORE_CONFIG = {
  storeName: "AYURRA by Anamika",
  // Change to your mom's WhatsApp phone number (country code + 10 digits without spaces or plus sign)
  whatsappNumber: "919876543210", 
  freeShippingThreshold: 499,
  ...
};
```

---

## 📜 License
© 2026 AYURRA by Anamika. Handcrafted With Love. All Rights Reserved.
