/**
 * REGISTER PAGE
 *
 * VULNERABILITIES ON THIS PAGE:
 * 1. Client-side validation only — no server-side validation
 * 2. Weak phone number validation (accepts anything)
 * 3. No password strength enforcement
 * 4. Email accepts any format (no real validation)
 * 5. No CSRF protection
 * 6. FLAG{weak_validation} — in source
 */

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "wouter";
import { UserPlus } from "lucide-react";

// VULNERABILITY: FLAG{weak_validation} — only client-side validation
// VULNERABILITY: No server-side validation whatsoever

export default function RegisterPage() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    studentId: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function validate() {
    const newErrors: Record<string, string> = {};

    // VULNERABILITY: Weak username validation — no special char check
    if (!form.username) newErrors.username = "Username is required";

    // VULNERABILITY: No real email validation regex
    if (!form.email) newErrors.email = "Email is required";

    // VULNERABILITY: Phone accepts literally anything — FLAG{weak_phone_validation}
    // No format check, no length check, accepts "abc" as a valid phone number
    if (!form.phone) newErrors.phone = "Phone number is required";

    // VULNERABILITY: No password strength check — 1 character accepted
    if (!form.password) newErrors.password = "Password is required";

    // VULNERABILITY: Passwords compared client-side only
    if (form.password !== form.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    // VULNERABILITY: Student ID accepts any format
    if (!form.studentId) newErrors.studentId = "Student ID is required";

    return newErrors;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      // VULNERABILITY: Storing plaintext password in localStorage
      localStorage.setItem("registered_user", JSON.stringify({
        username: form.username,
        password: form.password, // plaintext — FLAG{plaintext_password_storage}
        email: form.email,
        role: "student",
      }));
      setSuccess(true);
    }
  }

  const fields = [
    { name: "username", label: "Username", type: "text", placeholder: "Choose a username" },
    { name: "email", label: "Email Address", type: "email", placeholder: "student@campus.edu" },
    {
      name: "phone",
      label: "Phone Number",
      type: "text",
      placeholder: "Any value accepted here...",
      // VULNERABILITY: Accepts any input — no phone format enforcement
    },
    { name: "studentId", label: "Student ID", type: "text", placeholder: "e.g. STU2024001" },
    { name: "password", label: "Password", type: "password", placeholder: "Choose a password (any length!)" },
    { name: "confirmPassword", label: "Confirm Password", type: "password", placeholder: "Repeat your password" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* VULNERABILITY: FLAG{weak_validation} — no server-side validation */}
      {/* TODO: Add server-side validation before production release */}

      <Navbar />

      <main className="flex-1 flex items-center justify-center py-16 px-4">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl border border-border shadow-md p-8">
            <div className="text-center mb-8">
              <div className="text-4xl mb-3">🎓</div>
              <h1 className="text-2xl font-bold text-foreground">Create Account</h1>
              <p className="text-sm text-muted-foreground mt-1">
                Join Campus Tech Store today
              </p>
            </div>

            {success ? (
              <div className="bg-green-50 border border-green-200 text-green-700 rounded-lg px-4 py-3 text-center">
                <p className="font-semibold">✅ Account Created!</p>
                <p className="text-sm mt-1">Welcome to Campus Tech Store.</p>
                <Link href="/login" className="text-sm text-primary underline mt-2 block">
                  Sign in now →
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {fields.map((field) => (
                  <div key={field.name}>
                    <label className="block text-sm font-medium text-foreground mb-1.5">
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      name={field.name}
                      value={form[field.name as keyof typeof form]}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                    {errors[field.name] && (
                      <p className="text-xs text-destructive mt-1">{errors[field.name]}</p>
                    )}
                  </div>
                ))}

                {/* VULNERABILITY: No CSRF token in form */}
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-2.5 rounded-lg font-semibold hover:opacity-90 transition-opacity"
                >
                  <UserPlus className="w-4 h-4" />
                  Create Account
                </button>
              </form>
            )}

            <div className="mt-6 text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link href="/login" className="text-primary font-medium hover:underline">
                Sign in
              </Link>
            </div>
          </div>

          {/* VULNERABILITY: Note about weak validation visible on page */}
          <div className="mt-4 text-xs text-muted-foreground text-center">
            Note: All validation is done in your browser only.
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
