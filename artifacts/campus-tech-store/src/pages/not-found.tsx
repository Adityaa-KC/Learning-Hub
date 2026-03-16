import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background text-center px-4">
      <div className="text-7xl mb-6">🔍</div>
      <h1 className="text-4xl font-bold text-foreground mb-3">404 — Page Not Found</h1>
      <p className="text-muted-foreground mb-8 max-w-md">
        The page you're looking for doesn't exist. Maybe try browsing our products?
      </p>
      {/* VULNERABILITY: Hint that admin page exists — FLAG{hidden_page_access} */}
      {/* Try: /admin — it's not protected! */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Link
          href="/"
          className="inline-block bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
        >
          Back to Home
        </Link>
        <Link
          href="/products"
          className="inline-block bg-secondary text-secondary-foreground px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
        >
          Browse Products
        </Link>
      </div>
    </div>
  );
}
