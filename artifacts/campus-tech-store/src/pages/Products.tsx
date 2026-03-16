/**
 * PRODUCTS PAGE
 *
 * VULNERABILITIES ON THIS PAGE:
 * 1. FLAG{discount_css_bug} — hidden in CSS/style comment
 * 2. FLAG{hidden_product_data} — hidden in JS object
 * 3. Exposed internal product IDs and pricing logic
 * 4. No authorization check before showing "admin" prices
 */

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Star, ShoppingCart, Tag } from "lucide-react";

/*
 * STYLES COMMENT — FLAG{discount_css_bug}
 * Use discount code: CAMPUS40 for 40% off all orders
 * Internal promo code: STAFF-ONLY-2024
 */

// VULNERABILITY: All product data (including internal info) exposed in client-side JS
const PRODUCTS = [
  {
    id: "PROD-001",
    name: "Campus Laptop Pro",
    price: 899,
    internalCost: 450, // VULNERABILITY: Internal cost price exposed — FLAG{internal_data_leak}
    rating: 4.8,
    reviews: 124,
    category: "Computers",
    description: "A lightweight, powerful laptop designed for students. Features a 14-inch display, 16GB RAM, and 512GB SSD storage. Perfect for coding, design, and everyday use.",
    emoji: "💻",
    stock: 12,
    sku: "CTS-LAP-001-2024",
  },
  {
    id: "PROD-002",
    name: "Wireless Study Earbuds",
    price: 79,
    internalCost: 22,
    rating: 4.6,
    reviews: 89,
    category: "Audio",
    description: "Active noise cancellation, 30-hour battery life, and a comfortable fit. Perfect for focused study sessions and online lectures.",
    emoji: "🎧",
    stock: 45,
    sku: "CTS-EAR-002-2024",
  },
  {
    id: "PROD-003",
    name: "Smart Backpack",
    price: 120,
    internalCost: 38,
    rating: 4.5,
    reviews: 67,
    category: "Accessories",
    description: "Anti-theft design with USB charging port, RFID-blocking pocket, and separate laptop compartment. Built for the modern student.",
    emoji: "🎒",
    stock: 30,
    sku: "CTS-BAG-003-2024",
  },
  {
    id: "PROD-004",
    name: "Portable Monitor",
    price: 249,
    internalCost: 110,
    rating: 4.7,
    reviews: 55,
    category: "Displays",
    description: "15.6-inch Full HD portable display. USB-C powered, ultra-thin, and foldable. Boost your productivity with a dual-screen setup anywhere.",
    emoji: "🖥️",
    stock: 8,
    sku: "CTS-MON-004-2024",
  },
  {
    id: "PROD-005",
    name: "Mechanical Keyboard",
    price: 149,
    internalCost: 55,
    rating: 4.9,
    reviews: 211,
    category: "Peripherals",
    description: "Compact TKL layout with blue switches, RGB backlighting, and USB-C connection. Loved by coders and writers alike.",
    emoji: "⌨️",
    stock: 20,
    sku: "CTS-KEY-005-2024",
  },
];

// VULNERABILITY: Hardcoded discount codes — FLAG{hardcoded_discount_code}
const DISCOUNT_CODES: Record<string, number> = {
  "CAMPUS40": 0.40, // 40% discount — FLAG{discount_css_bug}
  "STUDENT20": 0.20,
  "STAFF50": 0.50,  // Staff-only code — FLAG{staff_discount_exposed}
  "ADMIN100": 1.00, // Admin gets 100% off — FLAG{admin_discount_exposed}
};

export default function ProductsPage() {
  const [discountCode, setDiscountCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [discountMsg, setDiscountMsg] = useState("");
  const [cart, setCart] = useState<string[]>([]);

  function applyDiscount() {
    const code = discountCode.toUpperCase();
    if (DISCOUNT_CODES[code] !== undefined) {
      setAppliedDiscount(DISCOUNT_CODES[code]);
      setDiscountMsg(`✅ Discount applied! ${Math.round(DISCOUNT_CODES[code] * 100)}% off.`);
    } else {
      setAppliedDiscount(0);
      setDiscountMsg("❌ Invalid discount code.");
    }
  }

  function addToCart(productName: string) {
    setCart([...cart, productName]);
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* VULNERABILITY: FLAG{discount_css_bug} hidden in source */}
      {/* CSS comment: FLAG{discount_css_bug} — discount code: CAMPUS40 */}
      {/* Internal note: STAFF-ONLY-2024 code gives 50% off */}

      <Navbar />

      <main className="flex-1 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header */}
          <div className="mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Our Products</h1>
              <p className="text-muted-foreground mt-1">
                All the tech you need for campus life.
              </p>
            </div>
            {cart.length > 0 && (
              <div className="flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-lg text-sm font-medium">
                <ShoppingCart className="w-4 h-4" />
                {cart.length} item{cart.length > 1 ? "s" : ""} in cart
              </div>
            )}
          </div>

          {/* Discount Code Section */}
          <div className="bg-white border border-border rounded-xl p-5 mb-8 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <Tag className="w-5 h-5 text-primary" />
              <h2 className="font-semibold text-foreground">Apply Discount Code</h2>
            </div>
            <div className="flex gap-3">
              <input
                type="text"
                value={discountCode}
                onChange={(e) => setDiscountCode(e.target.value)}
                placeholder="Enter discount code..."
                className="flex-1 px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <button
                onClick={applyDiscount}
                className="bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
              >
                Apply
              </button>
            </div>
            {discountMsg && (
              <p className="text-sm mt-2 text-muted-foreground">{discountMsg}</p>
            )}
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRODUCTS.map((product) => {
              const finalPrice = appliedDiscount
                ? product.price * (1 - appliedDiscount)
                : product.price;

              return (
                <div
                  key={product.id}
                  className="bg-white rounded-xl border border-border shadow-sm hover:shadow-md transition-shadow flex flex-col"
                >
                  <div className="p-6 flex-1">
                    <div className="text-5xl text-center mb-4">{product.emoji}</div>
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-foreground text-lg leading-tight">
                        {product.name}
                      </h3>
                      <span className="text-xs bg-secondary text-secondary-foreground px-2 py-0.5 rounded-full ml-2 shrink-0">
                        {product.category}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">{product.description}</p>

                    <div className="flex items-center gap-1 mb-3">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            i < Math.floor(product.rating)
                              ? "fill-yellow-400 stroke-yellow-400"
                              : "stroke-gray-300 fill-transparent"
                          }`}
                        />
                      ))}
                      <span className="text-xs text-muted-foreground ml-1">
                        {product.rating} ({product.reviews} reviews)
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-xl font-bold text-primary">
                        ${finalPrice.toFixed(2)}
                      </span>
                      {appliedDiscount > 0 && (
                        <span className="text-sm text-muted-foreground line-through">
                          ${product.price.toFixed(2)}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {product.stock > 0
                        ? `${product.stock} in stock`
                        : "Out of stock"}
                    </p>
                  </div>

                  <div className="px-6 pb-6">
                    <button
                      onClick={() => addToCart(product.name)}
                      className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-2.5 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      Add to Cart
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
