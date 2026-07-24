import type { Category, Product, ProductVariant, Customer, Order } from "./types";

export const categories: Category[] = [
  { id: "cat-1", name: "Glass Bangles", slug: "glass-bangles", description: "Hand-crafted glass bangles", image: "https://picsum.photos/seed/glass/200/200", productCount: 48, featured: true },
  { id: "cat-2", name: "Bridal Bangles", slug: "bridal-bangles", description: "Exquisite bridal sets", image: "https://picsum.photos/seed/bridal/200/200", productCount: 32, featured: true },
  { id: "cat-3", name: "Designer Bangles", slug: "designer-bangles", description: "Contemporary designs", image: "https://picsum.photos/seed/designer/200/200", productCount: 56, featured: true },
  { id: "cat-4", name: "Kids Bangles", slug: "kids-bangles", description: "Safe bangles for kids", image: "https://picsum.photos/seed/kids/200/200", productCount: 24, featured: false },
  { id: "cat-5", name: "Metal Bangles", slug: "metal-bangles", description: "Timeless metal pieces", image: "https://picsum.photos/seed/metal/200/200", productCount: 38, featured: true },
  { id: "cat-6", name: "Lac Bangles", slug: "lac-bangles", description: "Traditional lac bangles", image: "https://picsum.photos/seed/lac/200/200", productCount: 29, featured: false },
];

function makeVariants(productId: string, count: number): ProductVariant[] {
  const colors = [{ n: "Red", h: "#E53935" }, { n: "Blue", h: "#1E88E5" }, { n: "Green", h: "#43A047" }, { n: "Gold", h: "#C9A84C" }];
  const sizes: ("2.2" | "2.4" | "2.6" | "2.8")[] = ["2.2", "2.4", "2.6", "2.8"];
  const materials: ProductVariant["material"][] = ["Glass", "Metal", "Lac"];
  const variants: ProductVariant[] = [];
  for (let i = 0; i < count; i++) {
    const c = colors[i % colors.length];
    const s = sizes[i % sizes.length];
    const m = materials[i % materials.length];
    const stock = i % 7 === 0 ? 0 : i % 5 === 0 ? 3 : 15 + i;
    variants.push({
      id: `${productId}-v${i + 1}`,
      productId,
      color: c.n, colorHex: c.h, size: s, material: m,
      sku: `VM-${productId.toUpperCase()}-${c.n.slice(0, 2).toUpperCase()}-${s}`,
      price: 499 + i * 50,
      stock,
      stockStatus: stock === 0 ? "out_of_stock" : stock <= 5 ? "low_stock" : "in_stock",
    });
  }
  return variants;
}

export const products: Product[] = [
  { id: "p1", name: "Royal Kundan Glass Bangle Set", slug: "royal-kundan-glass-bangle-set", description: "Stunning hand-crafted glass bangles with kundan work.", categoryId: "cat-1", categoryName: "Glass Bangles", images: ["https://picsum.photos/seed/p1/400/400"], basePrice: 499, comparePrice: 799, variants: makeVariants("p1", 8), rating: 4.7, reviewCount: 312, tags: ["glass", "kundan"], status: "published", isFeatured: true, isTrending: true, isNewArrival: false, isBestSeller: true, createdAt: "2025-11-15" },
  { id: "p2", name: "Bridal Jadau Gold Bangle Set", slug: "bridal-jadau-gold-bangle-set", description: "Magnificent jadau-work gold-finish bangles for brides.", categoryId: "cat-2", categoryName: "Bridal Bangles", images: ["https://picsum.photos/seed/p2/400/400"], basePrice: 2499, comparePrice: 3499, variants: makeVariants("p2", 6), rating: 4.9, reviewCount: 187, tags: ["bridal", "jadau"], status: "published", isFeatured: true, isTrending: false, isNewArrival: false, isBestSeller: true, createdAt: "2025-10-20" },
  { id: "p3", name: "Emerald Lac Bangle — Meenakari", slug: "emerald-lac-meenakari", description: "Vibrant lacquer bangles with meenakari florals.", categoryId: "cat-6", categoryName: "Lac Bangles", images: ["https://picsum.photos/seed/p3/400/400"], basePrice: 349, comparePrice: 499, variants: makeVariants("p3", 8), rating: 4.5, reviewCount: 224, tags: ["lac", "meenakari"], status: "published", isFeatured: false, isTrending: true, isNewArrival: true, isBestSeller: false, createdAt: "2026-01-10" },
  { id: "p4", name: "Slim Gold Kada — Minimalist", slug: "slim-gold-kada", description: "Sleek minimalist metal kada.", categoryId: "cat-5", categoryName: "Metal Bangles", images: ["https://picsum.photos/seed/p4/400/400"], basePrice: 899, comparePrice: 1299, variants: makeVariants("p4", 6), rating: 4.6, reviewCount: 445, tags: ["metal", "kada"], status: "published", isFeatured: true, isTrending: false, isNewArrival: false, isBestSeller: true, createdAt: "2025-09-05" },
  { id: "p5", name: "Floral Enamel Glass Bangles", slug: "floral-enamel-glass", description: "Hand-painted enamel floral bangles.", categoryId: "cat-1", categoryName: "Glass Bangles", images: ["https://picsum.photos/seed/p5/400/400"], basePrice: 299, variants: makeVariants("p5", 8), rating: 4.4, reviewCount: 178, tags: ["glass", "enamel"], status: "published", isFeatured: false, isTrending: true, isNewArrival: true, isBestSeller: false, createdAt: "2026-02-14" },
  { id: "p6", name: "Kids Rainbow Plastic Bangles", slug: "kids-rainbow-plastic", description: "Safe BPA-free plastic bangles.", categoryId: "cat-4", categoryName: "Kids Bangles", images: ["https://picsum.photos/seed/p6/400/400"], basePrice: 149, comparePrice: 199, variants: makeVariants("p6", 6), rating: 4.8, reviewCount: 562, tags: ["kids", "plastic"], status: "published", isFeatured: false, isTrending: false, isNewArrival: false, isBestSeller: true, createdAt: "2025-08-20" },
  { id: "p7", name: "Stone-Set Designer Bangle", slug: "stone-set-designer", description: "Semi-precious stone inlay designer bangle.", categoryId: "cat-3", categoryName: "Designer Bangles", images: ["https://picsum.photos/seed/p7/400/400"], basePrice: 1299, comparePrice: 1799, variants: makeVariants("p7", 8), rating: 4.6, reviewCount: 167, tags: ["designer", "stone"], status: "draft", isFeatured: false, isTrending: false, isNewArrival: false, isBestSeller: false, createdAt: "2025-11-01" },
  { id: "p8", name: "Mirror Work Lac Bangles", slug: "mirror-work-lac", description: "Traditional Kutchi mirror-work bangles.", categoryId: "cat-6", categoryName: "Lac Bangles", images: ["https://picsum.photos/seed/p8/400/400"], basePrice: 449, comparePrice: 599, variants: makeVariants("p8", 6), rating: 4.7, reviewCount: 198, tags: ["lac", "mirror-work"], status: "published", isFeatured: false, isTrending: false, isNewArrival: false, isBestSeller: true, createdAt: "2025-09-15" },
];

export const customers: Customer[] = [
  { id: "cust-1", name: "Priya Sharma", email: "priya.sharma@email.com", phone: "9876543210", orderCount: 8, totalSpent: 12450, createdAt: "2024-06-15", status: "active", addresses: [] },
  { id: "cust-2", name: "Ananya Patel", email: "ananya.patel@email.com", phone: "9765432109", orderCount: 5, totalSpent: 8970, createdAt: "2024-08-22", status: "active", addresses: [] },
  { id: "cust-3", name: "Sneha Reddy", email: "sneha.reddy@email.com", phone: "9654321098", orderCount: 12, totalSpent: 19800, createdAt: "2024-03-10", status: "active", addresses: [] },
  { id: "cust-4", name: "Meera Nair", email: "meera.nair@email.com", phone: "9543210987", orderCount: 3, totalSpent: 3490, createdAt: "2025-01-20", status: "active", addresses: [] },
  { id: "cust-5", name: "Divya Krishnan", email: "divya.k@email.com", phone: "9432109876", orderCount: 7, totalSpent: 11230, createdAt: "2024-09-05", status: "active", addresses: [] },
  { id: "cust-6", name: "Pooja Gupta", email: "pooja.gupta@email.com", phone: "9321098765", orderCount: 15, totalSpent: 24600, createdAt: "2024-01-15", status: "active", addresses: [] },
  { id: "cust-7", name: "Kavitha Iyer", email: "kavitha.iyer@email.com", phone: "9210987654", orderCount: 4, totalSpent: 6780, createdAt: "2025-02-28", status: "active", addresses: [] },
  { id: "cust-8", name: "Ritu Agarwal", email: "ritu.agarwal@email.com", phone: "9109876543", orderCount: 2, totalSpent: 2349, createdAt: "2025-04-10", status: "blocked", addresses: [] },
];

const mockShippingAddress = { id: "a1", name: "Customer", phone: "9999999999", line1: "123 Main St", city: "Mumbai", state: "Maharashtra", pincode: "400001", isDefault: true, type: "home" as const };

export const orders: Order[] = [
  { id: "ord-1", orderNumber: "VM-2026-0001", customerId: "cust-1", customerName: "Priya Sharma", customerEmail: "priya.sharma@email.com", items: [{ productId: "p1", variantId: "p1-v1", productName: "Royal Kundan Glass Bangle Set", variantLabel: "Red / 2.4 / Glass", image: "https://picsum.photos/seed/p1/80/80", price: 499, quantity: 2, total: 998 }], shippingAddress: mockShippingAddress, subtotal: 998, shippingCharge: 0, discount: 0, total: 998, status: "delivered", paymentStatus: "paid", paymentMethod: "UPI", timeline: [{ status: "pending", date: "2026-05-01T10:00:00Z" }, { status: "delivered", date: "2026-05-06T12:00:00Z" }], createdAt: "2026-05-01T10:00:00Z", updatedAt: "2026-05-06T12:00:00Z" },
  { id: "ord-2", orderNumber: "VM-2026-0002", customerId: "cust-2", customerName: "Ananya Patel", customerEmail: "ananya.patel@email.com", items: [{ productId: "p2", variantId: "p2-v1", productName: "Bridal Jadau Gold Bangle Set", variantLabel: "Gold / 2.6 / Metal", image: "https://picsum.photos/seed/p2/80/80", price: 2499, quantity: 1, total: 2499 }], shippingAddress: mockShippingAddress, subtotal: 2499, shippingCharge: 0, discount: 200, total: 2299, status: "shipped", paymentStatus: "paid", paymentMethod: "Credit Card", timeline: [{ status: "pending", date: "2026-05-28T15:00:00Z" }, { status: "shipped", date: "2026-05-30T08:00:00Z" }], createdAt: "2026-05-28T15:00:00Z", updatedAt: "2026-05-30T08:00:00Z" },
  { id: "ord-3", orderNumber: "VM-2026-0003", customerId: "cust-3", customerName: "Sneha Reddy", customerEmail: "sneha.reddy@email.com", items: [{ productId: "p3", variantId: "p3-v1", productName: "Emerald Lac Bangle", variantLabel: "Green / 2.6 / Lac", image: "https://picsum.photos/seed/p3/80/80", price: 349, quantity: 3, total: 1047 }], shippingAddress: mockShippingAddress, subtotal: 1047, shippingCharge: 0, discount: 0, total: 1047, status: "confirmed", paymentStatus: "paid", paymentMethod: "Net Banking", timeline: [{ status: "pending", date: "2026-06-04T09:00:00Z" }, { status: "confirmed", date: "2026-06-04T09:30:00Z" }], createdAt: "2026-06-04T09:00:00Z", updatedAt: "2026-06-04T09:30:00Z" },
  { id: "ord-4", orderNumber: "VM-2026-0004", customerId: "cust-4", customerName: "Meera Nair", customerEmail: "meera.nair@email.com", items: [{ productId: "p6", variantId: "p6-v1", productName: "Kids Rainbow Plastic Bangles", variantLabel: "Multicolor / 2.2", image: "https://picsum.photos/seed/p6/80/80", price: 149, quantity: 3, total: 447 }], shippingAddress: mockShippingAddress, subtotal: 447, shippingCharge: 49, discount: 0, total: 496, status: "pending", paymentStatus: "paid", paymentMethod: "UPI", timeline: [{ status: "pending", date: "2026-06-05T08:00:00Z" }], createdAt: "2026-06-05T08:00:00Z", updatedAt: "2026-06-05T08:00:00Z" },
  { id: "ord-5", orderNumber: "VM-2026-0005", customerId: "cust-6", customerName: "Pooja Gupta", customerEmail: "pooja.gupta@email.com", items: [{ productId: "p5", variantId: "p5-v1", productName: "Stone-Set Designer Bangle", variantLabel: "Coral / 2.4", image: "https://picsum.photos/seed/p5/80/80", price: 1299, quantity: 2, total: 2598 }], shippingAddress: mockShippingAddress, subtotal: 2598, shippingCharge: 0, discount: 300, total: 2298, status: "cancelled", paymentStatus: "refunded", paymentMethod: "Credit Card", timeline: [{ status: "pending", date: "2026-04-20T12:00:00Z" }, { status: "cancelled", date: "2026-04-21T10:00:00Z" }], createdAt: "2026-04-20T12:00:00Z", updatedAt: "2026-04-21T10:00:00Z" },
  { id: "ord-6", orderNumber: "VM-2026-0006", customerId: "cust-5", customerName: "Divya Krishnan", customerEmail: "divya.k@email.com", items: [{ productId: "p4", variantId: "p4-v1", productName: "Slim Gold Kada", variantLabel: "Gold / 2.6 / Metal", image: "https://picsum.photos/seed/p4/80/80", price: 899, quantity: 1, total: 899 }], shippingAddress: mockShippingAddress, subtotal: 899, shippingCharge: 0, discount: 0, total: 899, status: "packed", paymentStatus: "paid", paymentMethod: "COD", timeline: [{ status: "pending", date: "2026-06-02T11:00:00Z" }, { status: "packed", date: "2026-06-03T10:00:00Z" }], createdAt: "2026-06-02T11:00:00Z", updatedAt: "2026-06-03T10:00:00Z" },
];

export const salesData = [
  { month: "Jan", sales: 45000, orders: 98 },
  { month: "Feb", sales: 52000, orders: 115 },
  { month: "Mar", sales: 48000, orders: 102 },
  { month: "Apr", sales: 61000, orders: 138 },
  { month: "May", sales: 58000, orders: 129 },
  { month: "Jun", sales: 72000, orders: 162 },
];
