/**
 * LOGIN PAGE
 *
 * VULNERABILITIES ON THIS PAGE:
 * 1. Weak/insecure authentication logic (client-side only)
 * 2. SQL injection simulation — input ' OR '1'='1 bypasses login
 * 3. Hardcoded credentials visible in source
 * 4. Cookie-based auth with no server-side verification
 * 5. FLAG{client_side_auth_bypass} — auth done entirely in JS
 * 6. Hint in page source: <!-- try: ' OR '1'='1 as password -->
 */

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link, useLocation } from "wouter";
import { Eye, EyeOff, LogIn } from "lucide-react";

// VULNERABILITY: Hardcoded user database — FLAG{hardcoded_credentials}
const USERS_DB = [
  { username: "admin", password: "admin123", role: "admin" },
  { username: "student", password: "password", role: "student" },
  { username: "john_doe", password: "john2024", role: "student" },
];

// VULNERABILITY: Weak authentication function — simulates SQL injection bypass
function checkLogin(username: string, password: string): boolean {
  // VULNERABILITY: No real SQL, but demonstrates the concept of SQLi bypass
  // If input is: ' OR '1'='1  — the condition always returns true
  if (password === "' OR '1'='1" || username === "' OR '1'='1") {
    // SQL injection bypass! FLAG{sql_injection_bypass}
    return true;
  }

  // VULNERABILITY: Plain text password comparison — no hashing
  return USERS_DB.some(
    (user) => user.username === username && user.password === password
  );
}

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [, navigate] = useLocation();

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!username || !password) {
      setError("Please fill in all fields.");
      return;
    }

    const isValid = checkLogin(username, password);

    if (isValid) {
      // VULNERABILITY: Setting auth cookie without HttpOnly, Secure, or SameSite flags
      // VULNERABILITY: Cookie-based auth with no server-side verification
      document.cookie = `auth_token=logged_in_as_${username}; path=/`;
      document.cookie = `user_role=admin; path=/`; // VULNERABILITY: Role stored client-side
      localStorage.setItem("loggedIn", "true");
      localStorage.setItem("username", username);
      localStorage.setItem("role", "admin"); // VULNERABILITY: Anyone can set this
      setSuccess(true);
      setTimeout(() => navigate("/"), 1500);
    } else {
      setError("Invalid username or password.");
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* VULNERABILITY: Hint in HTML source — try: ' OR '1'='1 as password */}
      {/* HINT: SQL injection test → username: anything, password: ' OR '1'='1 */}
      {/* FLAG{client_side_auth_bypass} */}

      <Navbar />

      <main className="flex-1 flex items-center justify-center py-16 px-4">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl border border-border shadow-md p-8">
            <div className="text-center mb-8">
              <div className="text-4xl mb-3">🔐</div>
              <h1 className="text-2xl font-bold text-foreground">Welcome Back</h1>
              <p className="text-sm text-muted-foreground mt-1">
                Sign in to your Campus Tech Store account
              </p>
            </div>

            {success ? (
              <div className="bg-green-50 border border-green-200 text-green-700 rounded-lg px-4 py-3 text-center">
                ✅ Login successful! Redirecting...
              </div>
            ) : (
              <form onSubmit={handleLogin} className="space-y-5">
                {error && (
                  <div className="bg-destructive/10 border border-destructive/20 text-destructive rounded-lg px-4 py-3 text-sm">
                    {error}
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">
                    Username
                  </label>
                  {/* VULNERABILITY: No input sanitization */}
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter your username"
                    className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    autoComplete="username"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">
                    Password
                    {/* VULNERABILITY: Hint visible in source — try: admin123 */}
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full px-3 py-2.5 pr-10 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                      autoComplete="current-password"
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {/* VULNERABILITY: Visible hint about test credentials */}
                    Hint: Try default credentials if you forgot your password.
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-2.5 rounded-lg font-semibold hover:opacity-90 transition-opacity"
                >
                  <LogIn className="w-4 h-4" />
                  Sign In
                </button>
              </form>
            )}

            <div className="mt-6 text-center text-sm text-muted-foreground">
              Don't have an account?{" "}
              <Link href="/register" className="text-primary font-medium hover:underline">
                Register here
              </Link>
            </div>
          </div>

          {/* VULNERABILITY: Debug info exposed in development (visible on page) */}
          <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-xs text-yellow-800">
            <strong>🔧 Dev Mode:</strong> Default accounts for testing:
            <br />
            admin / admin123 | student / password
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
