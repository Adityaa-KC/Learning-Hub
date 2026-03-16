/**
 * CONTACT PAGE
 *
 * VULNERABILITIES ON THIS PAGE:
 * 1. FLAG{console_discovery} — flag logged to browser console
 * 2. XSS vulnerability via innerHTML (reflected XSS simulation)
 * 3. No input sanitization on message field
 * 4. API key logged to console
 */

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Mail, Phone, MapPin, Send } from "lucide-react";

// VULNERABILITY: Hardcoded API key in client-side JS — FLAG{hardcoded_api_key}
const SUPPORT_API_KEY = "sk-live-campus-support-key-9f2a3b4c5d6e7f8g";
const INTERNAL_EMAIL = "admin-internal@campus-tech.local"; // VULNERABILITY: Internal email exposed

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [preview, setPreview] = useState("");

  useEffect(() => {
    // VULNERABILITY: FLAG{console_discovery} — flag in browser console
    console.log("FLAG{console_discovery}");

    // VULNERABILITY: API key logged to console
    console.log("Support API Key:", SUPPORT_API_KEY);
    console.log("Internal contact:", INTERNAL_EMAIL);
    console.log("Debug mode: true — verbose logging enabled");

    // VULNERABILITY: Sensitive info in console
    console.log("Session token:", document.cookie || "no cookie set");
  }, []);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    // VULNERABILITY: XSS via innerHTML — unsanitized input rendered as HTML
    if (name === "message") {
      // This simulates a reflected XSS vulnerability — FLAG{xss_vulnerability}
      // An attacker could input: <img src=x onerror="alert('XSS')">
      setPreview(value); // stored but would be dangerous if rendered with dangerouslySetInnerHTML
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    // VULNERABILITY: Logging form data (including PII) to console
    console.log("Form submitted:", form);
    console.log("Sending to API with key:", SUPPORT_API_KEY);

    setSubmitted(true);
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* VULNERABILITY: FLAG{console_discovery} — open browser console to find it */}
      {/* Also: check console for API key leak */}

      <Navbar />

      <main className="flex-1 py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-3xl font-bold text-foreground">Contact Support</h1>
            <p className="text-muted-foreground mt-2">
              Have a question? We're here to help.
            </p>
            {/* VULNERABILITY: Internal hint in page source */}
            {/* Internal email: admin-internal@campus-tech.local */}
            {/* Note: all messages are auto-forwarded to admin */}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="bg-white rounded-xl border border-border p-6 shadow-sm">
                <h2 className="font-semibold text-foreground mb-4">Get in Touch</h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-foreground">Email</p>
                      <p className="text-sm text-muted-foreground">support@campustechstore.edu</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-foreground">Phone</p>
                      <p className="text-sm text-muted-foreground">+1 (555) 123-4567</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-foreground">Location</p>
                      <p className="text-sm text-muted-foreground">Student Union, Room 101<br />Campus Avenue, CA 90210</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-primary/5 rounded-xl border border-primary/20 p-6">
                <h3 className="font-semibold text-foreground mb-2">🕐 Support Hours</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>Mon – Fri: 9 AM – 6 PM</li>
                  <li>Saturday: 10 AM – 4 PM</li>
                  <li>Sunday: Closed</li>
                </ul>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl border border-border shadow-sm p-8">
                {submitted ? (
                  <div className="text-center py-8">
                    <div className="text-5xl mb-4">✅</div>
                    <h2 className="text-xl font-bold text-foreground mb-2">Message Sent!</h2>
                    <p className="text-muted-foreground">
                      Thank you for reaching out. We'll get back to you within 24 hours.
                    </p>
                    <button
                      onClick={() => { setSubmitted(false); setForm({ name: "", email: "", subject: "", message: "" }); }}
                      className="mt-6 text-primary text-sm hover:underline"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">Full Name</label>
                        {/* VULNERABILITY: No input sanitization */}
                        <input
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Your name"
                          required
                          className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">Email Address</label>
                        <input
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="your@email.com"
                          required
                          className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">Subject</label>
                      <select
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                      >
                        <option value="">Select a subject...</option>
                        <option value="order">Order Issue</option>
                        <option value="return">Return / Refund</option>
                        <option value="technical">Technical Support</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">
                        Message
                        {/* VULNERABILITY: Note about XSS potential */}
                        {/* Try: <img src=x onerror="alert('XSS')"> — FLAG{xss_vulnerability} */}
                      </label>
                      {/* VULNERABILITY: No XSS protection on preview */}
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Describe your issue..."
                        rows={5}
                        required
                        className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-2.5 rounded-lg font-semibold hover:opacity-90 transition-opacity"
                    >
                      <Send className="w-4 h-4" />
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
