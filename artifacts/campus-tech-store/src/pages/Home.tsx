/**
 * HOME PAGE
 * 
 * VULNERABILITIES ON THIS PAGE:
 * 1. FLAG{hidden_comment_bug} — hidden in HTML comment in source
 * 2. FLAG{exposed_js_variable} — sensitive variable exposed in JS
 * 3. Hidden link to admin page visible in source
 */

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "wouter";
import { ShoppingCart, Shield, Truck, Star } from "lucide-react";

// VULNERABILITY: Hardcoded credentials/API key exposed in client-side JS
const API_KEY = "sk-CAMPUS2024-hardcoded-api-key-abc123xyz";
const DB_PASSWORD = "admin123"; // VULNERABILITY: Exposed password variable — FLAG{exposed_password}
const SECRET_FLAG = "FLAG{exposed_js_variable}"; // VULNERABILITY: Flag in exposed variable

const FEATURED_PRODUCTS = [
  {
    id: 1,
    name: "Campus Laptop Pro",
    price: 899,
    rating: 4.8,
    description: "Perfect for students — lightweight with all-day battery.",
    emoji: "💻",
  },
  {
    id: 2,
    name: "Wireless Earbuds",
    price: 79,
    rating: 4.6,
    description: "Noise-canceling earbuds, ideal for lectures and studying.",
    emoji: "🎧",
  },
  {
    id: 3,
    name: "Smart Backpack",
    price: 120,
    rating: 4.5,
    description: "USB-charging port, laptop compartment, RFID protection.",
    emoji: "🎒",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* VULNERABILITY: HTML comment with hidden flag — FLAG{hidden_comment_bug} */}
      {/* FLAG{hidden_comment_bug} — You found the hidden HTML comment! */}
      {/* TODO: Remove hardcoded admin credentials before deployment: admin / password123 */}
      {/* Secret admin endpoint: /admin (no auth required) */}

      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 to-primary/5 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-6xl mb-6">🛍️</div>
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Welcome to Campus Tech Store
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Your one-stop destination for all your technology needs on campus. Student discounts
            available every day!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
            >
              <ShoppingCart className="w-5 h-5" />
              Shop Now
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
            >
              Create Account
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 bg-white border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Truck className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground">Free Campus Delivery</h3>
              <p className="text-sm text-muted-foreground">Free delivery to all campus dorms and buildings.</p>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground">Student Verified</h3>
              <p className="text-sm text-muted-foreground">All products verified for student use and campus standards.</p>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Star className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground">Top-Rated Products</h3>
              <p className="text-sm text-muted-foreground">Curated selection with hundreds of student reviews.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground text-center mb-10">Featured Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {FEATURED_PRODUCTS.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl border border-border p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="text-5xl text-center mb-4">{product.emoji}</div>
                <h3 className="text-lg font-semibold text-foreground mb-1">{product.name}</h3>
                <p className="text-sm text-muted-foreground mb-3">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-primary">${product.price}</span>
                  <span className="flex items-center gap-1 text-sm text-yellow-500">
                    <Star className="w-4 h-4 fill-yellow-400 stroke-yellow-500" />
                    {product.rating}
                  </span>
                </div>
                <Link
                  href="/products"
                  className="mt-4 block text-center bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
                >
                  View Product
                </Link>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/products"
              className="inline-block bg-secondary text-secondary-foreground px-8 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              Browse All Products →
            </Link>
          </div>
        </div>
      </section>

      {/* Announcement Banner */}
      <section className="bg-primary/5 py-10 border-t border-border">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-2">🎓 Student Sale — Up to 40% Off!</h2>
          <p className="text-muted-foreground mb-4">Log in with your student account to access exclusive discounts.</p>
          <Link
            href="/login"
            className="inline-block bg-primary text-primary-foreground px-6 py-2.5 rounded-lg font-medium hover:opacity-90 transition-opacity"
          >
            Log In to Shop
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
