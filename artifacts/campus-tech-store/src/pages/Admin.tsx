/**
 * ADMIN PAGE
 *
 * VULNERABILITIES ON THIS PAGE:
 * 1. FLAG{broken_access_control} — no authentication required to access this page
 * 2. Sensitive user data displayed without authorization
 * 3. Admin functions accessible to any user
 * 4. Hardcoded admin password visible in source
 * 5. No server-side authorization check
 */

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Shield, Users, Package, Settings, Trash2, Eye } from "lucide-react";

// VULNERABILITY: Admin password hardcoded in client-side JS — FLAG{hardcoded_admin_password}
const ADMIN_PASSWORD = "SuperAdmin@2024";
const ADMIN_SECRET_KEY = "FLAG{broken_access_control}"; // VULNERABILITY: Flag exposed

// VULNERABILITY: Full user database exposed in client-side code
const ALL_USERS = [
  { id: 1, username: "admin", email: "admin@campustechstore.edu", role: "admin", password: "admin123", lastLogin: "2024-12-01 09:15" },
  { id: 2, username: "student", email: "student@campus.edu", role: "student", password: "password", lastLogin: "2024-12-03 14:22" },
  { id: 3, username: "john_doe", email: "john@campus.edu", role: "student", password: "john2024", lastLogin: "2024-12-02 11:45" },
  { id: 4, username: "jane_smith", email: "jane@campus.edu", role: "student", password: "jane5678", lastLogin: "2024-11-30 16:00" },
  { id: 5, username: "prof_taylor", email: "taylor@faculty.edu", role: "faculty", password: "Faculty@123", lastLogin: "2024-12-01 08:00" },
];

// VULNERABILITY: All orders exposed client-side — no auth check
const ALL_ORDERS = [
  { id: "ORD-001", user: "john_doe", product: "Campus Laptop Pro", total: 899, status: "Delivered", date: "2024-11-28" },
  { id: "ORD-002", user: "jane_smith", product: "Wireless Earbuds", total: 79, status: "Processing", date: "2024-12-01" },
  { id: "ORD-003", user: "student", product: "Smart Backpack", total: 120, status: "Shipped", date: "2024-12-02" },
];

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<"dashboard" | "users" | "orders" | "settings">("dashboard");
  const [showPasswords, setShowPasswords] = useState(false);

  // VULNERABILITY: No authentication check at all — page is fully accessible without login
  // Any user can visit /admin and see all data
  // FLAG{broken_access_control}

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* VULNERABILITY: No auth check — this page is fully open */}
      {/* FLAG{broken_access_control} — admin panel accessible without login */}
      {/* Admin credentials: admin / admin123 — FLAG{admin_credentials_exposed} */}

      <Navbar />

      <main className="flex-1 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Admin header — no auth required! */}
          <div className="bg-red-50 border border-red-200 rounded-xl px-5 py-4 mb-6 flex items-center gap-3">
            <Shield className="w-5 h-5 text-red-500 shrink-0" />
            <div>
              <p className="font-semibold text-red-700">Admin Panel — Restricted Area</p>
              <p className="text-sm text-red-600">
                ⚠️ You have accessed this page without authentication. This is a security vulnerability!
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-6">
            {/* Sidebar */}
            <aside className="sm:w-48 shrink-0">
              <div className="bg-white border border-border rounded-xl overflow-hidden shadow-sm">
                <div className="px-4 py-3 border-b border-border">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Admin Menu</p>
                </div>
                <nav className="p-2 space-y-1">
                  {[
                    { key: "dashboard", label: "Dashboard", icon: Shield },
                    { key: "users", label: "Users", icon: Users },
                    { key: "orders", label: "Orders", icon: Package },
                    { key: "settings", label: "Settings", icon: Settings },
                  ].map(({ key, label, icon: Icon }) => (
                    <button
                      key={key}
                      onClick={() => setActiveTab(key as typeof activeTab)}
                      className={`w-full flex items-center gap-2 px-3 py-2 text-sm rounded-lg transition-colors text-left ${
                        activeTab === key
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:bg-secondary"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {label}
                    </button>
                  ))}
                </nav>
              </div>
            </aside>

            {/* Main content */}
            <div className="flex-1 min-w-0">

              {/* Dashboard Tab */}
              {activeTab === "dashboard" && (
                <div className="space-y-6">
                  <h1 className="text-2xl font-bold text-foreground">Admin Dashboard</h1>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {[
                      { label: "Total Users", value: ALL_USERS.length, color: "bg-blue-50 text-blue-700 border-blue-200" },
                      { label: "Total Orders", value: ALL_ORDERS.length, color: "bg-green-50 text-green-700 border-green-200" },
                      { label: "Revenue", value: "$3,284", color: "bg-yellow-50 text-yellow-700 border-yellow-200" },
                      { label: "Products", value: 5, color: "bg-purple-50 text-purple-700 border-purple-200" },
                    ].map((stat) => (
                      <div key={stat.label} className={`rounded-xl border p-4 ${stat.color}`}>
                        <p className="text-xs font-medium uppercase tracking-wide opacity-70">{stat.label}</p>
                        <p className="text-2xl font-bold mt-1">{stat.value}</p>
                      </div>
                    ))}
                  </div>

                  {/* VULNERABILITY: Admin secret key displayed on page */}
                  <div className="bg-white border border-border rounded-xl p-5 shadow-sm">
                    <h2 className="font-semibold text-foreground mb-3">System Info</h2>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between py-1 border-b border-border">
                        <span className="text-muted-foreground">Admin Password</span>
                        <span className="font-mono text-foreground">{ADMIN_PASSWORD}</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-border">
                        <span className="text-muted-foreground">Secret Key</span>
                        <span className="font-mono text-foreground text-xs">{ADMIN_SECRET_KEY}</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-border">
                        <span className="text-muted-foreground">DB Connection</span>
                        <span className="font-mono text-foreground text-xs">postgres://admin:admin123@db.campus.local:5432/store</span>
                      </div>
                      <div className="flex justify-between py-1">
                        <span className="text-muted-foreground">Server Version</span>
                        <span className="text-foreground">Node.js 18.2.0 / Express 4.18.2</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Users Tab */}
              {activeTab === "users" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold text-foreground">All Users</h1>
                    <button
                      onClick={() => setShowPasswords(!showPasswords)}
                      className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground border border-border rounded-lg px-3 py-1.5"
                    >
                      <Eye className="w-4 h-4" />
                      {showPasswords ? "Hide" : "Show"} Passwords
                    </button>
                  </div>

                  {/* VULNERABILITY: User table with plaintext passwords exposed */}
                  <div className="bg-white rounded-xl border border-border shadow-sm overflow-hidden">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-border bg-secondary/30">
                          <th className="text-left px-4 py-3 font-medium text-foreground">ID</th>
                          <th className="text-left px-4 py-3 font-medium text-foreground">Username</th>
                          <th className="text-left px-4 py-3 font-medium text-foreground">Email</th>
                          <th className="text-left px-4 py-3 font-medium text-foreground">Role</th>
                          <th className="text-left px-4 py-3 font-medium text-foreground">Password</th>
                          <th className="text-left px-4 py-3 font-medium text-foreground">Last Login</th>
                          <th className="px-4 py-3"></th>
                        </tr>
                      </thead>
                      <tbody>
                        {ALL_USERS.map((user) => (
                          <tr key={user.id} className="border-b border-border last:border-0 hover:bg-secondary/20">
                            <td className="px-4 py-3 text-muted-foreground">{user.id}</td>
                            <td className="px-4 py-3 font-medium text-foreground">{user.username}</td>
                            <td className="px-4 py-3 text-muted-foreground">{user.email}</td>
                            <td className="px-4 py-3">
                              <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                                user.role === "admin"
                                  ? "bg-red-100 text-red-700"
                                  : user.role === "faculty"
                                  ? "bg-blue-100 text-blue-700"
                                  : "bg-green-100 text-green-700"
                              }`}>
                                {user.role}
                              </span>
                            </td>
                            {/* VULNERABILITY: Plaintext passwords shown — FLAG{password_exposure} */}
                            <td className="px-4 py-3 font-mono text-xs">
                              {showPasswords ? (
                                <span className="text-red-600">{user.password}</span>
                              ) : (
                                <span className="text-muted-foreground">••••••••</span>
                              )}
                            </td>
                            <td className="px-4 py-3 text-muted-foreground text-xs">{user.lastLogin}</td>
                            <td className="px-4 py-3">
                              <button className="text-destructive hover:opacity-80">
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Orders Tab */}
              {activeTab === "orders" && (
                <div className="space-y-4">
                  <h1 className="text-2xl font-bold text-foreground">All Orders</h1>
                  <div className="bg-white rounded-xl border border-border shadow-sm overflow-hidden">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-border bg-secondary/30">
                          <th className="text-left px-4 py-3 font-medium text-foreground">Order ID</th>
                          <th className="text-left px-4 py-3 font-medium text-foreground">User</th>
                          <th className="text-left px-4 py-3 font-medium text-foreground">Product</th>
                          <th className="text-left px-4 py-3 font-medium text-foreground">Total</th>
                          <th className="text-left px-4 py-3 font-medium text-foreground">Status</th>
                          <th className="text-left px-4 py-3 font-medium text-foreground">Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        {ALL_ORDERS.map((order) => (
                          <tr key={order.id} className="border-b border-border last:border-0 hover:bg-secondary/20">
                            <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{order.id}</td>
                            <td className="px-4 py-3 font-medium text-foreground">{order.user}</td>
                            <td className="px-4 py-3 text-muted-foreground">{order.product}</td>
                            <td className="px-4 py-3 font-semibold text-foreground">${order.total}</td>
                            <td className="px-4 py-3">
                              <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                                order.status === "Delivered"
                                  ? "bg-green-100 text-green-700"
                                  : order.status === "Shipped"
                                  ? "bg-blue-100 text-blue-700"
                                  : "bg-yellow-100 text-yellow-700"
                              }`}>
                                {order.status}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-muted-foreground text-xs">{order.date}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Settings Tab */}
              {activeTab === "settings" && (
                <div className="space-y-6">
                  <h1 className="text-2xl font-bold text-foreground">Settings</h1>
                  <div className="bg-white rounded-xl border border-border shadow-sm p-6 space-y-5">
                    {/* VULNERABILITY: All sensitive settings exposed */}
                    {[
                      { label: "Admin Email", value: "admin@campustechstore.edu", type: "text" },
                      { label: "Admin Password", value: ADMIN_PASSWORD, type: "password" },
                      { label: "Database URL", value: "postgres://admin:admin123@db.campus.local:5432/store", type: "text" },
                      { label: "SMTP Password", value: "smtp-secret-2024!", type: "text" },
                      { label: "Stripe API Key", value: "sk_test_campus2024abcdefghijklmnop", type: "text" },
                    ].map((setting) => (
                      <div key={setting.label}>
                        <label className="block text-sm font-medium text-foreground mb-1.5">{setting.label}</label>
                        <input
                          type={setting.type}
                          defaultValue={setting.value}
                          className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring font-mono"
                        />
                      </div>
                    ))}
                    <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
                      Save Settings
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
