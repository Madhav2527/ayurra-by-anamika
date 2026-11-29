// ==============================================================================
// AYURRA BY ANAMIKA — PRICING & CONTRIBUTION ENGINE
// Handcrafted Ayurvedic Remedies
// Rule: Selling Price = Supplier Cost + Markup (Default ₹50)
// ==============================================================================

export interface ActiveSaleSettings {
  enabled: boolean;
  title: string;
  discountPercent: number; // e.g. 10 for 10%
  code: string; // e.g. "AYURRA10"
  bannerText: string;
  freeDeliveryWithSale: boolean;
}

export interface PricingSettings {
  defaultMarkup: number; // default ₹50
  freeDeliveryEnabled: boolean; // default false (no free delivery)
  freeShippingThreshold: number; // default 999999 (disabled)
  flatShippingFee: number; // default ₹70
  paymentGatewayFeePercent: number; // default 2% for Razorpay
  paymentGatewayGstPercent: number; // default 18% on gateway fee
  activeSale: ActiveSaleSettings;
}

export const DEFAULT_PRICING_SETTINGS: PricingSettings = {
  defaultMarkup: 50,
  freeDeliveryEnabled: false,
  freeShippingThreshold: 999999,
  flatShippingFee: 70,
  paymentGatewayFeePercent: 0.02, // 2%
  paymentGatewayGstPercent: 0.18, // 18%
  activeSale: {
    enabled: false,
    title: "",
    discountPercent: 0,
    code: "",
    bannerText: "",
    freeDeliveryWithSale: false,
  },
};

/**
 * Calculates the consumer-facing selling price from the supplier cost.
 * Selling price = supplierCost + markup
 *
 * @param supplierCost The verified unit cost charged by the authorized supplier
 * @param customMarkup Optional specific markup; defaults to DEFAULT_PRICING_SETTINGS.defaultMarkup (₹50)
 * @returns sellingPrice (number)
 */
export function calculateSellingPrice(supplierCost: number, customMarkup?: number | null): number {
  const markup = customMarkup !== undefined && customMarkup !== null ? customMarkup : DEFAULT_PRICING_SETTINGS.defaultMarkup;
  const cost = Math.max(0, Number(supplierCost) || 0);
  return Math.round(cost + markup);
}

/**
 * Calculates shipping fee based on subtotal and admin settings.
 * Default: Standard shipping fee applies (₹70) with NO free delivery unless explicitly enabled in admin.
 */
export function calculateShippingFee(subtotal: number, settings: PricingSettings = DEFAULT_PRICING_SETTINGS): number {
  if (subtotal <= 0) return 0;
  // If free delivery is explicitly enabled in admin and threshold is met
  if (settings.freeDeliveryEnabled && subtotal >= settings.freeShippingThreshold) {
    return 0;
  }
  // If an active sale specifically has free delivery enabled
  if (settings.activeSale?.enabled && settings.activeSale?.freeDeliveryWithSale) {
    return 0;
  }
  return settings.flatShippingFee;
}

/**
 * Calculates discount based on active sale settings.
 */
export function calculateDiscount(subtotal: number, settings: PricingSettings = DEFAULT_PRICING_SETTINGS, appliedCode?: string): number {
  if (subtotal <= 0) return 0;
  if (!settings.activeSale || !settings.activeSale.enabled) return 0;

  // If sale requires a code and code doesn't match
  if (settings.activeSale.code && settings.activeSale.code.trim().toUpperCase() !== appliedCode?.trim().toUpperCase()) {
    return 0;
  }

  const percent = settings.activeSale.discountPercent || 0;
  return Math.round((subtotal * percent) / 100);
}

/**
 * Strips confidential supplier cost and internal margins before sending product data to client.
 */
export function sanitizePublicProduct<T extends { supplier_cost?: number; custom_markup?: number | null }>(product: T): Omit<T, "supplier_cost" | "custom_markup"> {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { supplier_cost, custom_markup, ...publicData } = product;
  return publicData;
}

export interface ContributionBreakdown {
  sellingPrice: number;
  supplierCost: number;
  grossMargin: number;
  shippingCustomerPaid: number;
  shippingActualCost: number;
  paymentGatewayFee: number;
  packagingCost: number;
  netContribution: number;
  contributionMarginPercent: number;
}

/**
 * Computes actual contribution after all fulfillment and operational deductions.
 * Formula: Net Contribution = Selling Price + Shipping Paid - Supplier Cost - Actual Shipping - Gateway Fee - Packaging
 */
export function calculateContribution(params: {
  sellingPrice: number;
  supplierCost: number;
  shippingCustomerPaid: number;
  shippingActualCost?: number;
  packagingCost?: number;
  gatewayFeePercent?: number;
}): ContributionBreakdown {
  const {
    sellingPrice,
    supplierCost,
    shippingCustomerPaid,
    shippingActualCost = 65, // Standard Delhivery/BlueDart e-commerce rate ~₹65
    packagingCost = 25, // Luxury branded box + butter paper + ribbon ~₹25
    gatewayFeePercent = 0.0236, // 2% Razorpay + 18% GST = 2.36%
  } = params;

  const totalCollected = sellingPrice + shippingCustomerPaid;
  const paymentGatewayFee = Math.round(totalCollected * gatewayFeePercent * 100) / 100;
  const grossMargin = sellingPrice - supplierCost;
  
  const totalExpenses = supplierCost + shippingActualCost + paymentGatewayFee + packagingCost;
  const netContribution = Math.round((totalCollected - totalExpenses) * 100) / 100;
  const contributionMarginPercent = totalCollected > 0 
    ? Math.round((netContribution / totalCollected) * 10000) / 100 
    : 0;

  return {
    sellingPrice,
    supplierCost,
    grossMargin,
    shippingCustomerPaid,
    shippingActualCost,
    paymentGatewayFee,
    packagingCost,
    netContribution,
    contributionMarginPercent,
  };
}
