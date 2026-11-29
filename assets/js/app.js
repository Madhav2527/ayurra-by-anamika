/**
 * AYURRA by Anamika - Core Application Engine
 * Handles State, Cart Drawer, Wishlist, WhatsApp Orders, Native Dialogs, and Search
 */

(function () {
  'use strict';

  // State Management
  const STATE = {
    cart: JSON.parse(localStorage.getItem('ayurra_cart') || '[]'),
    wishlist: JSON.parse(localStorage.getItem('ayurra_wishlist') || '[]'),
    activeCategory: 'all',
    searchQuery: '',
    sortBy: 'featured',
    appliedCoupon: JSON.parse(localStorage.getItem('ayurra_coupon') || 'null'),
    reviews: JSON.parse(localStorage.getItem('ayurra_reviews') || 'null') || [
      {
        id: 1,
        author: "Meera Sen",
        location: "Bengaluru",
        rating: 5,
        date: "24 Nov 2026",
        product: "Winter Moisturiser",
        comment: "This Winter Moisturiser is pure magic. I have extremely dry skin during winter, and this kept my face supple and glowing all day without any greasiness. Plus knowing Anamika ji makes it with pure cold-pressed oils gives such peace of mind!",
        verified: true
      },
      {
        id: 2,
        author: "Pooja Malhotra",
        location: "Delhi",
        rating: 5,
        date: "25 Nov 2026",
        product: "Beetroot Glow Soap & Hair Oil",
        comment: "The Beetroot Glow soap smells heavenly and leaves a natural healthy rosy tint. My daughter and I are both in love. The Ambal hair oil has noticeably reduced my seasonal hair fall in just two weeks!",
        verified: true
      },
      {
        id: 3,
        author: "Dr. Ananya Roy",
        location: "Kolkata",
        rating: 5,
        date: "26 Nov 2026",
        product: "Skin Repair Kit — Day + Night Combo",
        comment: "As someone who inspects ingredients strictly, I appreciate that AYURRA is completely free of chemical parabens and artificial fragrance. The Night Repair Cream with saffron is luxurious and genuinely restores the skin barrier.",
        verified: true
      },
      {
        id: 4,
        author: "Sunita Verma",
        location: "Lucknow",
        rating: 5,
        date: "27 Nov 2026",
        product: "Rice Milk Soap",
        comment: "I have sensitive skin prone to redness. This Rice Milk soap is so gentle and creamy, it felt like bathing in pure milk and honey. Absolutely wonderful handmade quality!",
        verified: true
      }
    ]
  };

  // Helper to save state
  function saveState() {
    localStorage.setItem('ayurra_cart', JSON.stringify(STATE.cart));
    localStorage.setItem('ayurra_wishlist', JSON.stringify(STATE.wishlist));
    localStorage.setItem('ayurra_coupon', JSON.stringify(STATE.appliedCoupon));
    localStorage.setItem('ayurra_reviews', JSON.stringify(STATE.reviews));
    updateCartBadges();
    updateWishlistBadges();
  }

  // Toast Notification
  function showToast(message, icon = '🌿') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;
    container.appendChild(toast);
    
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.25s ease';
      setTimeout(() => toast.remove(), 250);
    }, 2800);
  }

  // Currency Formatter
  function formatINR(amount) {
    return '₹' + Math.round(amount).toLocaleString('en-IN');
  }

  // ==========================================================================
  // Product Filtering & Sorting
  // ==========================================================================
  function getFilteredProducts() {
    let list = [...PRODUCTS];

    // Filter by Category
    if (STATE.activeCategory !== 'all') {
      list = list.filter(p => p.category === STATE.activeCategory);
    }

    // Filter by Search Query
    if (STATE.searchQuery.trim() !== '') {
      const q = STATE.searchQuery.toLowerCase().trim();
      list = list.filter(p => 
        p.name.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.ingredients.some(ing => ing.toLowerCase().includes(q))
      );
    }

    // Sort Products
    if (STATE.sortBy === 'price-low') {
      list.sort((a, b) => a.price - b.price);
    } else if (STATE.sortBy === 'price-high') {
      list.sort((a, b) => b.price - a.price);
    } else if (STATE.sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    } else if (STATE.sortBy === 'name') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      // Featured / Launch specials first
      list.sort((a, b) => (b.launchSpecial ? 1 : 0) - (a.launchSpecial ? 1 : 0));
    }

    return list;
  }

  // ==========================================================================
  // Product Card Renderer
  // ==========================================================================
  function renderProducts() {
    const grid = document.getElementById('products-grid');
    const emptyState = document.getElementById('products-empty');
    const countDisplay = document.getElementById('product-count-display');
    
    if (!grid) return;

    const products = getFilteredProducts();

    if (countDisplay) {
      countDisplay.textContent = `Showing ${products.length} of ${PRODUCTS.length} handmade creations`;
    }

    if (products.length === 0) {
      grid.innerHTML = '';
      if (emptyState) emptyState.classList.remove('hidden');
      return;
    }

    if (emptyState) emptyState.classList.add('hidden');

    grid.innerHTML = products.map(product => {
      const isWishlisted = STATE.wishlist.includes(product.id);
      const discountPercent = product.originalPrice 
        ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) 
        : 0;

      return `
        <div class="product-card group" data-id="${product.id}">
          <!-- Image Box -->
          <div class="product-image-container">
            <img src="${product.image}" alt="${product.name}" loading="lazy" />
            
            <!-- Badges -->
            <div class="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
              ${product.launchSpecial ? `
                <span class="bg-[#1C3326] text-[#F7EBD6] text-[11px] font-semibold px-2.5 py-0.5 rounded-full shadow-sm">
                  Launch Special
                </span>
              ` : ''}
              ${product.badge ? `
                <span class="bg-[#C5A059] text-white text-[11px] font-semibold px-2.5 py-0.5 rounded-full shadow-sm">
                  ${product.badge}
                </span>
              ` : ''}
            </div>

            <!-- Wishlist Button -->
            <button type="button" 
                    class="wishlist-btn absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-gray-700 hover:text-red-500 flex items-center justify-center transition-all shadow-sm z-10 ${isWishlisted ? 'text-red-500 fill-current' : ''}"
                    onclick="window.AyurraApp.toggleWishlist('${product.id}')"
                    aria-label="Save ${product.name} to Wishlist">
              <svg class="w-4 h-4 ${isWishlisted ? 'fill-red-500 text-red-500' : 'none'}" fill="${isWishlisted ? 'currentColor' : 'none'}" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
              </svg>
            </button>

            <!-- Quick View Overlay Action -->
            <div class="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex gap-2 z-10">
              <button type="button" 
                      class="flex-1 bg-white/95 hover:bg-white text-[#1C3326] text-xs font-semibold py-2 px-3 rounded-full shadow-md transition-all flex items-center justify-center gap-1.5 backdrop-blur-sm"
                      onclick="window.AyurraApp.openProductModal('${product.id}')">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                Quick View
              </button>
            </div>
          </div>

          <!-- Product Details -->
          <div class="p-4 flex flex-col flex-grow">
            <!-- Category & Weight -->
            <div class="flex items-center justify-between text-xs text-gray-500 mb-1">
              <span class="font-medium text-[#8C6828] uppercase tracking-wider text-[10px]">${product.categoryName}</span>
              <span class="bg-[#F5F2EB] px-2 py-0.5 rounded text-[11px] font-medium text-gray-600">${product.weight}</span>
            </div>

            <!-- Product Title -->
            <h3 class="font-serif text-lg font-semibold text-[#1C3326] group-hover:text-[#8C6828] transition-colors leading-snug mb-1">
              <a href="javascript:void(0)" onclick="window.AyurraApp.openProductModal('${product.id}')">
                ${product.name}
              </a>
            </h3>

            <!-- Rating & Reviews -->
            <div class="flex items-center gap-1.5 mb-2">
              <div class="flex text-[#C5A059] text-xs">
                ${'★'.repeat(Math.floor(product.rating))}${product.rating % 1 !== 0 ? '½' : ''}
              </div>
              <span class="text-xs font-semibold text-gray-700">${product.rating}</span>
              <span class="text-xs text-gray-400">(${product.reviewCount})</span>
            </div>

            <!-- Short description -->
            <p class="text-xs text-gray-600 line-clamp-2 mb-3 flex-grow">
              ${product.shortDesc}
            </p>

            <!-- Price & Actions Footer -->
            <div class="pt-3 border-t border-[#F0ECE4] flex items-center justify-between gap-2 mt-auto">
              <div>
                <div class="flex items-baseline gap-1.5">
                  <span class="text-lg font-bold text-[#1C3326]">${formatINR(product.price)}</span>
                  ${product.originalPrice ? `
                    <span class="text-xs text-gray-400 line-through">${formatINR(product.originalPrice)}</span>
                  ` : ''}
                </div>
                ${discountPercent > 0 ? `
                  <span class="text-[10px] text-green-700 font-semibold">Save ${discountPercent}%</span>
                ` : ''}
              </div>

              <div class="flex items-center gap-1.5">
                <!-- Direct WhatsApp Order button -->
                <button type="button" 
                        class="w-9 h-9 rounded-full bg-[#E8F8EE] hover:bg-[#25D366] text-[#25D366] hover:text-white flex items-center justify-center transition-all"
                        title="Order ${product.name} directly on WhatsApp"
                        onclick="window.AyurraApp.orderSingleViaWhatsApp('${product.id}', 1)">
                  <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86.173.086.275.072.376-.043.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.043.072.043.419-.101.824z"/>
                  </svg>
                </button>

                <!-- Add to Cart button -->
                <button type="button" 
                        class="bg-[#1C3326] hover:bg-[#2A4C39] text-white text-xs font-semibold px-3 py-2 rounded-full transition-all flex items-center gap-1 shadow-sm"
                        onclick="window.AyurraApp.addToCart('${product.id}', 1)">
                  <span>Add</span>
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // ==========================================================================
  // Category Pills Renderer
  // ==========================================================================
  function renderCategories() {
    const container = document.getElementById('categories-container');
    if (!container) return;

    container.innerHTML = CATEGORIES.map(cat => {
      const isActive = STATE.activeCategory === cat.id;
      return `
        <button type="button" 
                class="category-pill ${isActive ? 'active' : ''}" 
                onclick="window.AyurraApp.setCategory('${cat.id}')">
          <span>${cat.icon}</span>
          <span>${cat.name}</span>
          <span class="pill-count">${cat.count}</span>
        </button>
      `;
    }).join('');
  }

  // ==========================================================================
  // Cart Engine & Drawer Renderer
  // ==========================================================================
  function addToCart(productId, quantity = 1) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const existing = STATE.cart.find(item => item.id === productId);
    if (existing) {
      existing.quantity += quantity;
    } else {
      STATE.cart.push({ id: productId, quantity });
    }

    saveState();
    renderCart();
    showToast(`Added ${product.name} to cart!`, '🛍️');
  }

  function updateCartQuantity(productId, delta) {
    const item = STATE.cart.find(i => i.id === productId);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
      STATE.cart = STATE.cart.filter(i => i.id !== productId);
    }

    saveState();
    renderCart();
  }

  function removeFromCart(productId) {
    const item = STATE.cart.find(i => i.id === productId);
    if (item) {
      STATE.cart = STATE.cart.filter(i => i.id !== productId);
      saveState();
      renderCart();
      showToast('Item removed from cart', '🗑️');
    }
  }

  function calculateCartTotals() {
    let subtotal = 0;
    let itemCount = 0;

    STATE.cart.forEach(item => {
      const prod = PRODUCTS.find(p => p.id === item.id);
      if (prod) {
        subtotal += prod.price * item.quantity;
        itemCount += item.quantity;
      }
    });

    let discount = 0;
    if (STATE.appliedCoupon) {
      if (STATE.appliedCoupon.discountPercent) {
        discount = (subtotal * STATE.appliedCoupon.discountPercent) / 100;
      } else if (STATE.appliedCoupon.discountAmount) {
        discount = Math.min(subtotal, STATE.appliedCoupon.discountAmount);
      }
    }

    const shipping = subtotal >= STORE_CONFIG.freeShippingThreshold || subtotal === 0 
      ? 0 
      : STORE_CONFIG.defaultShippingFee;
      
    const total = Math.max(0, subtotal - discount + shipping);

    return { subtotal, discount, shipping, total, itemCount };
  }

  function renderCart() {
    const cartItemsEl = document.getElementById('cart-items-container');
    const cartEmptyEl = document.getElementById('cart-empty-state');
    const cartFooterEl = document.getElementById('cart-footer-section');
    const shippingBarEl = document.getElementById('cart-shipping-bar');
    const shippingTextEl = document.getElementById('cart-shipping-text');

    if (!cartItemsEl) return;

    const { subtotal, discount, shipping, total, itemCount } = calculateCartTotals();

    // Shipping progress bar
    if (shippingBarEl && shippingTextEl) {
      const freeThreshold = STORE_CONFIG.freeShippingThreshold;
      const progress = Math.min(100, (subtotal / freeThreshold) * 100);
      shippingBarEl.style.width = `${progress}%`;

      if (subtotal >= freeThreshold) {
        shippingTextEl.innerHTML = `🎉 <strong>Congratulations!</strong> You have unlocked <strong>FREE Delivery</strong> across India!`;
        shippingBarEl.className = 'h-2 rounded-full transition-all duration-300 bg-green-500';
      } else {
        const remaining = freeThreshold - subtotal;
        shippingTextEl.innerHTML = `Add <strong>${formatINR(remaining)}</strong> more to get <strong>FREE Delivery</strong>!`;
        shippingBarEl.className = 'h-2 rounded-full transition-all duration-300 bg-[#C5A059]';
      }
    }

    if (STATE.cart.length === 0) {
      cartItemsEl.innerHTML = '';
      if (cartEmptyEl) cartEmptyEl.classList.remove('hidden');
      if (cartFooterEl) cartFooterEl.classList.add('hidden');
      return;
    }

    if (cartEmptyEl) cartEmptyEl.classList.add('hidden');
    if (cartFooterEl) cartFooterEl.classList.remove('hidden');

    cartItemsEl.innerHTML = STATE.cart.map(item => {
      const product = PRODUCTS.find(p => p.id === item.id);
      if (!product) return '';

      return `
        <div class="flex items-center gap-3.5 p-3.5 bg-[#FAF7F2] rounded-xl border border-[#EDE7DE] relative">
          <!-- Thumbnail -->
          <img src="${product.image}" alt="${product.name}" class="w-16 h-16 rounded-lg object-cover bg-white border border-[#E5DEC9]" />
          
          <!-- Details -->
          <div class="flex-grow min-w-0">
            <h4 class="font-serif font-semibold text-sm text-[#1C3326] truncate">${product.name}</h4>
            <div class="text-xs text-gray-500 mb-1.5">${product.weight} • ${formatINR(product.price)}</div>

            <!-- Quantity Controls -->
            <div class="flex items-center gap-2">
              <div class="flex items-center border border-[#DDD4C5] rounded-full bg-white px-2 py-0.5 shadow-xs">
                <button type="button" class="text-xs text-gray-600 hover:text-black px-1 font-bold" onclick="window.AyurraApp.updateCartQuantity('${product.id}', -1)">-</button>
                <span class="text-xs font-semibold px-2 min-w-[20px] text-center">${item.quantity}</span>
                <button type="button" class="text-xs text-gray-600 hover:text-black px-1 font-bold" onclick="window.AyurraApp.updateCartQuantity('${product.id}', 1)">+</button>
              </div>
              <span class="text-xs font-bold text-[#1C3326]">${formatINR(product.price * item.quantity)}</span>
            </div>
          </div>

          <!-- Remove Item -->
          <button type="button" 
                  class="text-gray-400 hover:text-red-500 p-1 transition-colors"
                  onclick="window.AyurraApp.removeFromCart('${product.id}')"
                  title="Remove item">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
          </button>
        </div>
      `;
    }).join('');

    // Update Totals
    const subtotalEl = document.getElementById('cart-subtotal-val');
    const discountEl = document.getElementById('cart-discount-val');
    const discountRowEl = document.getElementById('cart-discount-row');
    const shippingEl = document.getElementById('cart-shipping-val');
    const grandTotalEl = document.getElementById('cart-grand-total-val');

    if (subtotalEl) subtotalEl.textContent = formatINR(subtotal);
    if (shippingEl) shippingEl.textContent = shipping === 0 ? 'FREE' : formatINR(shipping);
    if (grandTotalEl) grandTotalEl.textContent = formatINR(total);

    if (discountRowEl && discountEl) {
      if (discount > 0) {
        discountRowEl.classList.remove('hidden');
        discountEl.textContent = '-' + formatINR(discount);
      } else {
        discountRowEl.classList.add('hidden');
      }
    }
  }

  function updateCartBadges() {
    const count = STATE.cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll('.cart-badge-count').forEach(el => {
      el.textContent = count;
      if (count > 0) {
        el.classList.remove('hidden');
      } else {
        el.classList.add('hidden');
      }
    });
  }

  // ==========================================================================
  // Wishlist Engine
  // ==========================================================================
  function toggleWishlist(productId) {
    const index = STATE.wishlist.indexOf(productId);
    const prod = PRODUCTS.find(p => p.id === productId);

    if (index > -1) {
      STATE.wishlist.splice(index, 1);
      showToast(`Removed from Wishlist`, '🤍');
    } else {
      STATE.wishlist.push(productId);
      showToast(`Saved to Wishlist!`, '❤️');
    }

    saveState();
    renderProducts();
    renderWishlist();
  }

  function renderWishlist() {
    const listEl = document.getElementById('wishlist-items-container');
    const emptyEl = document.getElementById('wishlist-empty-state');
    if (!listEl) return;

    if (STATE.wishlist.length === 0) {
      listEl.innerHTML = '';
      if (emptyEl) emptyEl.classList.remove('hidden');
      return;
    }

    if (emptyEl) emptyEl.classList.add('hidden');

    listEl.innerHTML = STATE.wishlist.map(id => {
      const product = PRODUCTS.find(p => p.id === id);
      if (!product) return '';

      return `
        <div class="flex items-center gap-3.5 p-3.5 bg-[#FAF7F2] rounded-xl border border-[#EDE7DE] relative">
          <img src="${product.image}" alt="${product.name}" class="w-16 h-16 rounded-lg object-cover bg-white" />
          <div class="flex-grow min-w-0">
            <h4 class="font-serif font-semibold text-sm text-[#1C3326] truncate">${product.name}</h4>
            <div class="text-xs font-semibold text-[#8C6828] mb-2">${formatINR(product.price)}</div>
            
            <button type="button" 
                    class="text-xs bg-[#1C3326] hover:bg-[#2A4C39] text-white px-3 py-1 rounded-full font-medium shadow-xs"
                    onclick="window.AyurraApp.addToCart('${product.id}', 1); window.AyurraApp.toggleWishlist('${product.id}');">
              Move to Cart
            </button>
          </div>

          <button type="button" 
                  class="text-gray-400 hover:text-red-500 p-1"
                  onclick="window.AyurraApp.toggleWishlist('${product.id}')"
                  title="Remove from wishlist">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>
      `;
    }).join('');
  }

  function updateWishlistBadges() {
    const count = STATE.wishlist.length;
    document.querySelectorAll('.wishlist-badge-count').forEach(el => {
      el.textContent = count;
      if (count > 0) {
        el.classList.remove('hidden');
      } else {
        el.classList.add('hidden');
      }
    });
  }

  // ==========================================================================
  // WhatsApp Orders Integration (Mom's Business Specialty)
  // ==========================================================================
  function orderSingleViaWhatsApp(productId, quantity = 1) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const message = `*Namaste Anamika ji!* 🙏\n\nI would like to order this handcrafted product from *AYURRA by Anamika*:\n\n` +
      `🌿 *Product:* ${product.name} (${product.weight})\n` +
      `📦 *Quantity:* ${quantity}\n` +
      `💰 *Price:* ${formatINR(product.price * quantity)}\n\n` +
      `Please let me know how to pay (UPI / Bank Transfer / COD) and delivery timeline to my address. Thank you!`;

    const encoded = encodeURIComponent(message);
    const url = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encoded}`;
    window.open(url, '_blank');
  }

  function orderCartViaWhatsApp() {
    const { subtotal, discount, shipping, total, itemCount } = calculateCartTotals();
    if (STATE.cart.length === 0) {
      showToast('Your cart is empty!', '⚠️');
      return;
    }

    let itemsText = '';
    STATE.cart.forEach((item, idx) => {
      const prod = PRODUCTS.find(p => p.id === item.id);
      if (prod) {
        itemsText += `${idx + 1}. *${prod.name}* (${prod.weight}) × ${item.quantity} = ${formatINR(prod.price * item.quantity)}\n`;
      }
    });

    const noteInput = document.getElementById('cart-order-note');
    const orderNote = noteInput && noteInput.value.trim() ? `\n📝 *Special Request:* ${noteInput.value.trim()}\n` : '';

    const couponText = STATE.appliedCoupon ? `\n🏷️ *Coupon Applied:* ${STATE.appliedCoupon.code} (-${formatINR(discount)})` : '';

    const message = `*Namaste Anamika ji!* 🙏\n\nI want to place an order on *AYURRA by Anamika*:\n\n` +
      `*ORDER SUMMARY (${itemCount} items):*\n` +
      `-----------------------------------\n` +
      itemsText +
      `-----------------------------------\n` +
      `💵 *Subtotal:* ${formatINR(subtotal)}` +
      couponText +
      `\n🚚 *Shipping:* ${shipping === 0 ? 'FREE' : formatINR(shipping)}` +
      `\n⭐ *TOTAL PAYABLE:* ${formatINR(total)}\n` +
      orderNote +
      `-----------------------------------\n` +
      `Please confirm availability, payment details (UPI/COD), and estimated delivery. Thank you!`;

    const encoded = encodeURIComponent(message);
    const url = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encoded}`;
    window.open(url, '_blank');
  }

  // ==========================================================================
  // Coupon System
  // ==========================================================================
  function applyCoupon(code) {
    if (!code) return;
    const cleanCode = code.toUpperCase().trim();
    const coupon = STORE_CONFIG.coupons[cleanCode];

    if (!coupon) {
      showToast('Invalid coupon code', '❌');
      return;
    }

    STATE.appliedCoupon = { code: cleanCode, ...coupon };
    saveState();
    renderCart();
    showToast(`Coupon ${cleanCode} applied successfully!`, '🎉');
  }

  function removeCoupon() {
    STATE.appliedCoupon = null;
    saveState();
    renderCart();
    showToast('Coupon removed', 'ℹ️');
  }

  // ==========================================================================
  // Dialog Open/Close Handlers (Native <dialog> standards)
  // ==========================================================================
  function openDialog(dialogId) {
    const dialog = document.getElementById(dialogId);
    if (!dialog) return;

    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
  }

  function closeDialog(dialogId) {
    const dialog = document.getElementById(dialogId);
    if (!dialog) return;

    if (typeof dialog.close === 'function') {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
    }
  }

  // Quick View Product Modal
  function openProductModal(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const modal = document.getElementById('product-modal');
    const container = document.getElementById('product-modal-content');
    if (!modal || !container) return;

    container.innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 md:p-8 max-h-[85vh] overflow-y-auto">
        <!-- Left: Image & Launch Tags -->
        <div class="flex flex-col gap-4">
          <div class="aspect-square rounded-2xl overflow-hidden bg-[#F4EFEA] border border-[#E8DEC9] relative shadow-inner">
            <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover" />
            <div class="absolute top-4 left-4 flex flex-col gap-2">
              ${product.launchSpecial ? `<span class="bg-[#1C3326] text-[#F7EBD6] text-xs font-semibold px-3 py-1 rounded-full">New Launch</span>` : ''}
              ${product.badge ? `<span class="bg-[#C5A059] text-white text-xs font-semibold px-3 py-1 rounded-full">${product.badge}</span>` : ''}
            </div>
          </div>
          
          <div class="bg-[#FAF7F2] p-4 rounded-xl border border-[#EDE7DE] flex items-center justify-around text-center text-xs text-gray-600">
            <div>
              <span class="block text-lg">🌿</span>
              <span class="font-semibold text-[#1C3326]">100% Ayurvedic</span>
            </div>
            <div class="w-px h-8 bg-gray-200"></div>
            <div>
              <span class="block text-lg">🧪</span>
              <span class="font-semibold text-[#1C3326]">Zero Chemicals</span>
            </div>
            <div class="w-px h-8 bg-gray-200"></div>
            <div>
              <span class="block text-lg">❤️</span>
              <span class="font-semibold text-[#1C3326]">Handmade</span>
            </div>
          </div>
        </div>

        <!-- Right: Information & Actions -->
        <div class="flex flex-col">
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs uppercase tracking-wider font-semibold text-[#8C6828]">${product.categoryName}</span>
            <span class="text-xs bg-[#F5F2EB] px-2.5 py-1 rounded-full font-medium text-gray-600">${product.weight}</span>
          </div>

          <h2 class="font-serif text-2xl md:text-3xl font-bold text-[#1C3326] mb-2 leading-tight">${product.name}</h2>

          <div class="flex items-center gap-2 mb-4">
            <div class="flex text-[#C5A059] text-sm">${'★'.repeat(Math.floor(product.rating))}</div>
            <span class="text-sm font-semibold text-gray-800">${product.rating}</span>
            <span class="text-xs text-gray-500">(${product.reviewCount} customer reviews)</span>
          </div>

          <!-- Price -->
          <div class="flex items-baseline gap-3 mb-4 pb-4 border-b border-[#F0ECE4]">
            <span class="text-2xl font-bold text-[#1C3326]">${formatINR(product.price)}</span>
            ${product.originalPrice ? `<span class="text-sm text-gray-400 line-through">${formatINR(product.originalPrice)}</span>` : ''}
            <span class="text-xs text-green-700 bg-green-50 px-2 py-0.5 rounded font-medium">Inclusive of all taxes</span>
          </div>

          <!-- Description -->
          <p class="text-sm text-gray-700 leading-relaxed mb-5">${product.description}</p>

          <!-- Key Benefits -->
          <div class="mb-5">
            <h4 class="font-semibold text-xs uppercase tracking-wider text-[#1C3326] mb-2">Key Ayurvedic Benefits</h4>
            <ul class="text-xs text-gray-600 space-y-1.5">
              ${product.benefits.map(b => `<li class="flex items-start gap-2"><span class="text-[#C5A059] font-bold">✓</span><span>${b}</span></li>`).join('')}
            </ul>
          </div>

          <!-- Ingredients List -->
          <div class="mb-5">
            <h4 class="font-semibold text-xs uppercase tracking-wider text-[#1C3326] mb-1.5">Sacred Ingredients</h4>
            <div class="flex flex-wrap gap-1.5">
              ${product.ingredients.map(ing => `<span class="text-[11px] bg-[#FAF5EE] text-[#6E5425] border border-[#E8DEC9] px-2.5 py-1 rounded-full font-medium">${ing}</span>`).join('')}
            </div>
          </div>

          <!-- How to Use -->
          <div class="mb-6 bg-[#FAF7F2] p-3 rounded-lg border border-[#EDE7DE] text-xs text-gray-700">
            <strong class="text-[#1C3326] block mb-1">Ritual & Usage:</strong>
            ${product.howToUse}
          </div>

          <!-- Actions -->
          <div class="flex flex-col sm:flex-row gap-3 pt-4 border-t border-[#F0ECE4] mt-auto">
            <button type="button" 
                    class="btn-primary flex-1 py-3 text-sm"
                    onclick="window.AyurraApp.addToCart('${product.id}', 1); window.AyurraApp.closeDialog('product-modal');">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
              Add to Cart
            </button>
            <button type="button" 
                    class="btn-whatsapp py-3 px-6 text-sm"
                    onclick="window.AyurraApp.orderSingleViaWhatsApp('${product.id}', 1)">
              <span>Order via WhatsApp</span>
            </button>
          </div>
        </div>
      </div>
    `;

    openDialog('product-modal');
  }

  // Flyer Lightbox Modal (To view Mom's authentic posters)
  function openFlyerModal(type = 'launch') {
    const modal = document.getElementById('flyer-modal');
    const imgEl = document.getElementById('flyer-modal-img');
    const titleEl = document.getElementById('flyer-modal-title');
    if (!modal || !imgEl) return;

    if (type === 'menu') {
      imgEl.src = 'assets/images/flyer_menu.jpg';
      if (titleEl) titleEl.textContent = 'AYURRA by Anamika — Authentic Handcrafted Price Menu';
    } else {
      imgEl.src = 'assets/images/flyer_launch.jpg';
      if (titleEl) titleEl.textContent = 'AYURRA by Anamika — Grand Launching Poster (27 Nov)';
    }

    openDialog('flyer-modal');
  }

  // Reviews Renderer & Form Submission
  function renderReviews() {
    const container = document.getElementById('reviews-container');
    if (!container) return;

    container.innerHTML = STATE.reviews.map(rev => `
      <div class="review-card">
        <div class="flex items-center justify-between mb-3">
          <div class="flex text-[#C5A059] text-sm">
            ${'★'.repeat(rev.rating)}
          </div>
          <span class="text-[11px] text-gray-400 font-medium">${rev.date}</span>
        </div>
        <p class="text-sm text-gray-700 italic leading-relaxed mb-4">"${rev.comment}"</p>
        <div class="flex items-center justify-between pt-3 border-t border-[#F0ECE4] text-xs">
          <div>
            <div class="font-semibold text-[#1C3326]">${rev.author}</div>
            <div class="text-gray-500">${rev.location}</div>
          </div>
          <span class="text-[10px] bg-[#EBF5EE] text-[#1B5E20] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1">
            ✓ Verified Buyer
          </span>
        </div>
      </div>
    `).join('');
  }

  function handleReviewSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const author = form.elements['author'].value.trim();
    const location = form.elements['location'].value.trim() || 'Verified Customer';
    const rating = parseInt(form.elements['rating'].value, 10) || 5;
    const comment = form.elements['comment'].value.trim();

    if (!author || !comment) {
      showToast('Please fill in your name and review', '⚠️');
      return;
    }

    const newReview = {
      id: Date.now(),
      author,
      location,
      rating,
      date: 'Just now',
      comment,
      verified: true
    };

    STATE.reviews.unshift(newReview);
    saveState();
    renderReviews();
    form.reset();
    closeDialog('review-form-modal');
    showToast('Thank you! Your review has been added.', '🌸');
  }

  // Checkout Form Submission
  function handleCheckoutSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const name = form.elements['name'].value.trim();
    const phone = form.elements['phone'].value.trim();
    const address = form.elements['address'].value.trim();
    const city = form.elements['city'].value.trim();
    const pincode = form.elements['pincode'].value.trim();
    const payment = form.elements['payment'].value;

    if (!name || !phone || !address || !pincode) {
      showToast('Please fill all delivery details', '⚠️');
      return;
    }

    const { subtotal, discount, shipping, total, itemCount } = calculateCartTotals();
    const orderId = 'AYU-' + Math.floor(100000 + Math.random() * 900000);

    // Build success screen inside modal
    const checkoutContainer = document.getElementById('checkout-modal-content');
    if (checkoutContainer) {
      checkoutContainer.innerHTML = `
        <div class="p-8 text-center max-w-lg mx-auto">
          <div class="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
            ✓
          </div>
          <h3 class="font-serif text-2xl font-bold text-[#1C3326] mb-2">Order Placed Successfully!</h3>
          <p class="text-sm text-gray-600 mb-6">
            Thank you, <strong>${name}</strong>! Anamika has received your order request. She will hand-pack your fresh batch remedies with love.
          </p>

          <div class="bg-[#FAF7F2] p-4 rounded-xl border border-[#EDE7DE] text-left text-xs space-y-2 mb-6">
            <div class="flex justify-between font-semibold text-[#1C3326]">
              <span>Order Number:</span>
              <span>${orderId}</span>
            </div>
            <div class="flex justify-between text-gray-600">
              <span>Items Count:</span>
              <span>${itemCount} Products</span>
            </div>
            <div class="flex justify-between text-gray-600">
              <span>Payment Mode:</span>
              <span class="font-medium text-[#1C3326] uppercase">${payment}</span>
            </div>
            <div class="flex justify-between text-gray-600">
              <span>Shipping Address:</span>
              <span class="text-right max-w-[200px] truncate">${address}, ${city} - ${pincode}</span>
            </div>
            <div class="flex justify-between font-bold text-sm text-[#1C3326] pt-2 border-t border-gray-200">
              <span>Grand Total:</span>
              <span>${formatINR(total)}</span>
            </div>
          </div>

          <div class="flex flex-col sm:flex-row gap-3">
            <button type="button" 
                    class="btn-whatsapp flex-1 text-xs py-3"
                    onclick="window.AyurraApp.sendReceiptToWhatsApp('${orderId}', '${name}', '${phone}', '${address}, ${city} - ${pincode}', '${payment}', ${total})">
              Send Invoice to Anamika on WhatsApp
            </button>
            <button type="button" 
                    class="btn-outline text-xs py-3"
                    onclick="window.AyurraApp.closeDialog('checkout-modal'); location.reload();">
              Back to Store
            </button>
          </div>
        </div>
      `;
    }

    // Clear cart
    STATE.cart = [];
    STATE.appliedCoupon = null;
    saveState();
    renderCart();
  }

  function sendReceiptToWhatsApp(orderId, name, phone, address, payment, total) {
    const message = `*Namaste Anamika ji!* 🙏\n\nI have just placed an order on your website:\n\n` +
      `🧾 *Order ID:* ${orderId}\n` +
      `👤 *Customer:* ${name} (${phone})\n` +
      `📍 *Address:* ${address}\n` +
      `💳 *Payment Method:* ${payment.toUpperCase()}\n` +
      `💰 *Total Amount:* ${formatINR(total)}\n\n` +
      `Please confirm my shipment and send tracking info. Thank you!`;

    const encoded = encodeURIComponent(message);
    const url = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encoded}`;
    window.open(url, '_blank');
  }

  // ==========================================================================
  // Global Event Listeners & Light Dismiss Setup
  // ==========================================================================
  function setupEventListeners() {
    // Category pill click handler
    document.querySelectorAll('.category-pill').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const cat = e.currentTarget.dataset.category;
        if (cat) window.AyurraApp.setCategory(cat);
      });
    });

    // Search input handler
    const searchInputs = document.querySelectorAll('.product-search-input');
    searchInputs.forEach(input => {
      input.addEventListener('input', (e) => {
        STATE.searchQuery = e.target.value;
        renderProducts();
      });
    });

    // Sort select handler
    const sortSelect = document.getElementById('sort-products-select');
    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        STATE.sortBy = e.target.value;
        renderProducts();
      });
    }

    // Coupon code form handler
    const couponForm = document.getElementById('coupon-apply-form');
    if (couponForm) {
      couponForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = document.getElementById('coupon-input-field');
        if (input) applyCoupon(input.value);
      });
    }

    // Review form handler
    const reviewForm = document.getElementById('add-review-form');
    if (reviewForm) {
      reviewForm.addEventListener('submit', handleReviewSubmit);
    }

    // Checkout form handler
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
      checkoutForm.addEventListener('submit', handleCheckoutSubmit);
    }

    // Light-dismiss on all modal dialogs (Click outside dialog content closes dialog)
    document.querySelectorAll('dialog').forEach(dialog => {
      dialog.addEventListener('click', (e) => {
        const rect = dialog.getBoundingClientRect();
        const isInDialog = (
          rect.top <= e.clientY &&
          e.clientY <= rect.top + rect.height &&
          rect.left <= e.clientX &&
          e.clientX <= rect.left + rect.width
        );

        // For drawer dialogs, clicking anywhere outside the drawer-content closes it
        const isDrawer = dialog.classList.contains('drawer-dialog');
        if (isDrawer) {
          const content = dialog.querySelector('.drawer-content');
          if (content && !content.contains(e.target)) {
            dialog.close();
          }
        } else if (!isInDialog) {
          dialog.close();
        }
      });
    });
  }

  // ==========================================================================
  // Public Interface for Inline Handlers
  // ==========================================================================
  window.AyurraApp = {
    setCategory: function (catId) {
      STATE.activeCategory = catId;
      renderCategories();
      renderProducts();
      const grid = document.getElementById('products-section');
      if (grid) grid.scrollIntoView({ behavior: 'smooth' });
    },
    addToCart,
    updateCartQuantity,
    removeFromCart,
    toggleWishlist,
    openDialog,
    closeDialog,
    openProductModal,
    openFlyerModal,
    orderSingleViaWhatsApp,
    orderCartViaWhatsApp,
    applyCoupon,
    removeCoupon,
    sendReceiptToWhatsApp,
    showToast
  };

  // Initialization
  document.addEventListener('DOMContentLoaded', () => {
    renderCategories();
    renderProducts();
    renderCart();
    renderWishlist();
    renderReviews();
    updateCartBadges();
    updateWishlistBadges();
    setupEventListeners();
  });

})();
