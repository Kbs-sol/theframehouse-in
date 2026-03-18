# 🖼 Photo Frame Store

Premium handcrafted photo frames e-commerce website with full admin panel, payment integration, and automated logistics.

## Project Overview
- **Name**: Photo Frame Store
- **Goal**: Full-featured e-commerce site for premium photo frames with lead generation, online payments, COD, automated shipping, and admin management
- **Design**: OVO Cherry inspired — dark theme (#0A0A0A), warm gold accent (#C8A96E), Playfair Display + DM Sans + Inter typography

## Features

### Customer-Facing
- **Homepage** — 11 sections: Hero, Categories, Best Sellers Marquee, Custom Frame CTA, Featured Collection, Lead Magnet, Reviews, USP Strip, Blog Preview, Instagram, Final CTA
- **Shop** — Filter by category, price, size, frame style; Sort; Quick-add to cart
- **Product Detail** — Image gallery, size/style selectors, quantity, pincode checker, reviews, upsell
- **Custom Frame Builder** — 4-step wizard: Upload photo → Choose frame → Preview → Add to cart
- **Cart** — Item management, coupon codes, order summary, upsells
- **Checkout** — Address form, payment selection (Online/COD), Google OAuth login
- **Order Tracking** — Enter order ID + email → live shipment timeline
- **Account** — Orders history, wishlist, saved addresses, profile settings
- **Blog** — Articles with styling tips and guides
- **About & Contact** — Store story, contact form, business info
- **Error Experience** — Custom high-end Error and 404 pages with unique trace IDs for better debugging

### Admin Panel (/admin/*)
- **Dashboard** — Live revenue tracking, total orders, customer KPIs; Interactive revenue chart; Real-time status breakdown; **Detailed Low Stock Alerts** (showing specific items); **Recent Orders Feed** with customer contact info
- **Products** — Full CRUD management; **Bulk CSV Import** with drag-and-drop & parsing; Multi-image support
- **Categories** — Manage and organize product collections
- **Orders** — View and filter order flow; Ship via Shiprocket; Status sync
- **Customers** — CRM view of customer value and history
- **Coupons** — Create and monitor discount code performance
- **Leads** — Real-time lead capture management with CSV export
- **Content** — Dynamic banner management and blog editor
- **Shipping Zones** — Configure geo-fenced rates and COD eligibility
- **Analytics** — Conversion funnels, top products, and abandoned cart insights
- **Settings** — Service credentials and environment status monitoring

### Integrations
- **Supabase** — Database (Postgres) + Auth (Email/Password + Google OAuth)
- **Cashfree** — Online payments (UPI, Cards, Net Banking, Wallets) + COD
- **Shiprocket** — Automated order creation, AWB assignment, pickup scheduling, label generation, webhook tracking
- **Gmail Apps Script** — Automated order status email notifications (every 5 minutes)
- **GitHub Actions** — Auto-deploy, nightly health check + keepalive, weekly DB backup

## URLs
- **Preview**: [Sandbox URL](https://3000-ihuxa33si63ydlju9txa8-18e660f9.sandbox.novita.ai)
- **API Health**: `/api/health`

## Tech Stack
| Layer | Technology |
|-------|-----------|
| Framework | Hono (TypeScript) |
| Hosting | Cloudflare Pages |
| Database | Supabase Postgres |
| Auth | Supabase Auth |
| Payments | Cashfree |
| Logistics | Shiprocket |
| Email | Gmail Apps Script |
| Frontend | Vanilla JS + Tailwind CSS + GSAP |
| Build | Vite |
| CI/CD | GitHub Actions |

## Data Architecture
- **profiles** — User accounts linked to Supabase Auth
- **products** — Product catalog with sizes, styles, pricing, images
- **categories** — Product categories (Classic, Modern, Vintage, etc.)
- **orders** — Full order lifecycle with Shiprocket integration fields
- **order_items** — Individual items per order with customisation support
- **reviews** — Product reviews with verified purchase flag
- **leads** — Email captures from lead magnets, newsletter, contact form
- **wishlist** — User wishlists
- **coupons** — Discount codes with usage limits and expiry
- **shipping_zones** — Delivery zones with rates and COD availability
- **shipment_events** — Shiprocket webhook data for tracking timeline

## Quick Start
```bash
# Install
npm install

# Local development
npm run build
npm run dev:sandbox  # or: pm2 start ecosystem.config.cjs

# Deploy to Cloudflare
npm run deploy:prod
```

## Post-Deployment Steps
1. Run `supabase/migrations/0001_initial_schema.sql` in Supabase SQL Editor
2. Run `supabase/seed.sql` for initial data
3. Set all environment secrets via `wrangler pages secret put`
4. Configure webhook URLs in Cashfree and Shiprocket dashboards
5. Deploy Gmail Apps Script from `apps-script/email-notifications.gs`
6. Add GitHub Secrets for CI/CD workflows

## Documentation
See [SYSTEM_LITERACY.md](./SYSTEM_LITERACY.md) for complete architecture, setup instructions, API reference, and maintenance guide.

---
*Built with Hono + Cloudflare Pages · March 2026*
