# Campus Tech Store — Bug Hunt Site

> **Educational Use Only** — This website intentionally contains security vulnerabilities for a cybersecurity Bug Hunt competition.

## Overview

Campus Tech Store is a fictional student tech shop. It is designed for use in controlled cybersecurity competitions where students discover and report intentional vulnerabilities.

## Pages

| Page | URL | Description |
|------|-----|-------------|
| Home | `/` | Welcome page with product highlights |
| Login | `/login` | Login form with insecure authentication |
| Register | `/register` | Registration with weak validation |
| Products | `/products` | Product catalog with discount codes |
| Contact | `/contact` | Contact form with console flag |
| Admin | `/admin` | Admin panel — no authentication required! |

## How to Run

```bash
# Install dependencies
pnpm install

# Start the development server
pnpm --filter @workspace/campus-tech-store run dev
```

Visit `http://localhost:<PORT>` in your browser.

---

## ⚠️ Intentional Vulnerabilities

This site contains **15+ intentional security bugs** for educational purposes. Below is the full list:

| # | Vulnerability | Location | Flag |
|---|---------------|----------|------|
| 1 | Hidden HTML comment | `Home.tsx` source | `FLAG{hidden_comment_bug}` |
| 2 | Exposed JS variable in source | `Home.tsx` | `FLAG{exposed_js_variable}` |
| 3 | Hardcoded API key in client JS | `Home.tsx`, `Contact.tsx` | `FLAG{hardcoded_api_key}` |
| 4 | Exposed password variable | `Home.tsx` | `FLAG{exposed_password}` |
| 5 | SQL injection bypass (simulated) | `/login` page | `FLAG{sql_injection_bypass}` |
| 6 | Client-side-only authentication | `/login` page | `FLAG{client_side_auth_bypass}` |
| 7 | Hardcoded credentials in source | `Login.tsx` | `FLAG{hardcoded_credentials}` |
| 8 | Cookie auth without server verification | `Login.tsx` | (cookie set client-side) |
| 9 | Client-side role escalation | `Login.tsx` | role set in localStorage |
| 10 | Plaintext password storage in localStorage | `Register.tsx` | `FLAG{plaintext_password_storage}` |
| 11 | Weak/no input validation | `Register.tsx` | `FLAG{weak_validation}` |
| 12 | CSS comment with discount flag | `Products.tsx` | `FLAG{discount_css_bug}` |
| 13 | Hardcoded discount codes in JS | `Products.tsx` | `FLAG{hardcoded_discount_code}` |
| 14 | Internal cost data exposed in client | `Products.tsx` | `FLAG{internal_data_leak}` |
| 15 | Flag in browser console | `Contact.tsx` | `FLAG{console_discovery}` |
| 16 | API key logged to console | `Contact.tsx` | `FLAG{hardcoded_api_key}` |
| 17 | XSS comment hint in source | `Contact.tsx` | `FLAG{xss_vulnerability}` |
| 18 | Broken access control — admin page open | `/admin` | `FLAG{broken_access_control}` |
| 19 | Plaintext passwords displayed in admin | `Admin.tsx` | `FLAG{password_exposure}` |
| 20 | Hardcoded admin password | `Admin.tsx` | `FLAG{hardcoded_admin_password}` |
| 21 | DB connection string exposed | `Admin.tsx` | (visible in dashboard) |
| 22 | Hidden link in source comments | `Navbar.tsx`, `Footer.tsx` | `FLAG{hidden_source_link}` |
| 23 | Debug mode credentials shown on page | `Login.tsx` | (visible dev note) |
| 24 | Staff-only discount code exposed | `Products.tsx` | `FLAG{staff_discount_exposed}` |
| 25 | Admin 100% discount code in JS | `Products.tsx` | `FLAG{admin_discount_exposed}` |

---

## Flag Format

All flags follow this format: `FLAG{bug_name_here}`

---

## Disclaimer

This site is **intentionally insecure** and should only be deployed in a controlled, isolated environment (not the public internet). It is intended for cybersecurity education and training purposes only.
