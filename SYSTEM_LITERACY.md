# SYSTEM_LITERACY.md — Photo Frame Store

> **Purpose**: This file is the ultimate reference for the Photo Frame Store system.
> It is designed to be used as a prompt for AI agents to understand, maintain, and troubleshoot the system.

---

## 1. Overview

**Photo Frame Store** is a premium e-commerce website for handcrafted photo frames. It combines rich e-commerce functionality (product catalog, cart, checkout, order tracking, admin panel) with a bold editorial design (OVO Cherry inspired — dark theme, gold accents, typographic-first layout).

**Target Users:**
- **Customers**: Browse, purchase, and track photo frame orders
- **Admin**: Manage products, orders, customers, coupons, content, and shipping
- **Store Owner**: Monitor business via dashboard, analytics, and nightly reports

**Primary Goals:**
1. Lead generation (email capture, newsletter)
2. Product sales (online payments + COD)
3. Full order lifecycle (place → pay → ship → track → deliver → review)
4. Automated logistics via Shiprocket
5. Zero fixed monthly infrastructure cost (all free tiers)

---

## 2. Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLOUDFLARE PAGES                         │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │              Hono Framework (Edge Runtime)                │    │
│  │  ┌─────────────┐  ┌──────────────┐  ┌───────────────┐  │    │
│  │  │ Page Routes  │  │  API Routes   │  │ Static Files  │  │    │
│  │  │ / /shop /cart│  │ /api/products │  │ /static/*.js  │  │    │
│  │  │ /admin/*     │  │ /api/orders   │  │ /static/*.css │  │    │
│  │  │ /product/*   │  │ /api/webhooks │  │               │  │    │
│  │  └──────┬──────┘  └──────┬───────┘  └───────────────┘  │    │
│  └─────────┼────────────────┼──────────────────────────────┘    │
│            │                │                                    │
└────────────┼────────────────┼────────────────────────────────────┘
             │                │
     ┌───────▼───────┐ ┌─────▼──────────────────────────────┐
     │   Browser/    │ │         External Services            │
     │   Client JS   │ │                                      │
     │   (app.js)    │ │  ┌──────────┐  ┌──────────────────┐ │
     │   Cart state  │ │  │ Supabase │  │    Cashfree      │ │
     │   in localStorage│  │ (Auth+DB)│  │  (Payments)      │ │
     └───────────────┘ │  └──────────┘  └──────────────────┘ │
                       │  ┌──────────┐  ┌──────────────────┐ │
                       │  │Shiprocket│  │  Gmail Apps       │ │
                       │  │(Logistics│  │  Script (Email)   │ │
                       │  └──────────┘  └──────────────────┘ │
                       └──────────────────────────────────────┘

                       ┌──────────────────────────────────────┐
                       │         GitHub Actions               │
                       │  • deploy.yml → Cloudflare Pages     │
                       │  • nightly-health.yml → Keepalive    │
                       │  • weekly-backup.yml → DB Export      │
                       └──────────────────────────────────────┘
```

---

## 3. Tech Stack Table

| Layer | Technology | Role | Free Tier Limits | Why Chosen |
|-------|-----------|------|-----------------|------------|
| Framework | Hono | Edge-first web framework | N/A | Lightweight, TypeScript, Cloudflare-native |
| Hosting | Cloudflare Pages | Global edge deployment | Unlimited bandwidth, 500 deploys/mo | Zero cost, fast, global CDN |
| Database | Supabase Postgres | Relational data store | 500MB, 50K MAU, 2GB egress | Free tier, Postgres, built-in Auth |
| Auth | Supabase Auth | User authentication | 50K MAU | Google OAuth + Email, free |
| Payments | Cashfree | Online + COD payments | Pay per transaction | Indian payment gateway, UPI/Cards/COD |
| Logistics | Shiprocket | Shipping automation | Pay per shipment | Multi-courier, AWB, tracking, COD |
| Email | Gmail Apps Script | Order notification emails | 100 emails/day | Free, no third-party dependency |
| File Storage | Cloudflare R2 | Product images, uploads | 10GB storage, free egress | Zero egress cost |
| Edge Cache | Cloudflare KV | Token caching, rate limits | 100K reads/day, 1K writes/day | Edge-fast, simple |
| CI/CD | GitHub Actions | Auto deploy, health checks | 2000 mins/month | Free, integrated with GitHub |
| Frontend | Vanilla JS + Tailwind | Client-side interactivity | N/A | Zero bundle overhead, CDN-loaded |
| Animations | GSAP + ScrollTrigger | Scroll animations | N/A | Industry standard, CDN-loaded |
| Build | Vite | TypeScript compilation | N/A | Fast, Hono-compatible |

---

## 4. Data Flow — Order Lifecycle

```
1. BROWSE → Customer visits site, browses products
   └── Hono serves server-rendered HTML pages
   └── Client JS manages cart in localStorage

2. ADD TO CART → Items stored in browser localStorage
   └── No server call needed

3. CHECKOUT → Customer fills address, selects payment
   └── POST /api/orders → Creates order in Supabase (status: pending)

4. PAYMENT
   a. ONLINE → POST /api/payments/create-session → Cashfree
      └── Cashfree redirects to payment page
      └── On success: webhook → POST /api/webhooks/cashfree
      └── Worker updates order status → confirmed, payment_status → paid
   b. COD → Order created with payment_method: cod
      └── Cashfree CODFirm OTP verification (optional)

5. SHIPROCKET AUTO-CREATE
   └── After payment success, Worker calls Shiprocket API:
       1. POST /v1/external/orders/create/adhoc → sr_order_id, sr_shipment_id
       2. POST /v1/external/courier/assign/awb → awb_code, courier_name
       3. POST /v1/external/courier/generate/pickup → pickup scheduled
   └── All IDs stored in orders table

6. SHIPPING EVENTS
   └── Shiprocket webhook → POST /api/webhooks/shiprocket
   └── Events stored in shipment_events table (notified: false)

7. EMAIL NOTIFICATIONS
   └── Gmail Apps Script runs every 5 minutes
   └── Queries shipment_events WHERE notified = false
   └── Sends HTML email to customer
   └── Marks event as notified = true

8. TRACKING
   └── Customer visits /track-order → enters order ID + email
   └── POST /api/track → fetches order + shipment_events
   └── Displays timeline UI

9. DELIVERY / RTO
   └── Final Shiprocket webhook → status: delivered/rto
   └── Order status updated accordingly

10. ERROR HANDLING
    └── Global onError catch → custom errorPage (HTML)
    └── Global notFound catch → stylized notFoundPage (HTML)
    └── API onError catch → JSON error response with unique Ref ID
```

---

## 5. TypeScript & Environment Strategy

To maintain a zero-friction development flow on diverse environments (Cloudflare Pages, Hono), the project uses a specific typing strategy for complex bindings:

- **Complex Bindings (KV/R2)**: Typed as `any` in `src/index.tsx` and `src/api/index.ts`. This avoids dependency on `@cloudflare/workers-types` locally, which can cause conflict in non-worker environments like Vite dev-server.
- **Global Objects**: Uses `globalThis.fetch`, `globalThis.console`, and `globalThis.URL` to ensure the TypeScript compiler correctly identifies target objects in the `DOM` and `ESNext` library scopes.
- **Library Config**: `tsconfig.json` includes `DOM` and `DOM.Iterable` to provide standard web platform types (like `FileReader` for CSV imports) while remaining compatible with Hono's JSX.

---

## 6. Folder Structure

```
photo-frame-store/
├── src/
│   ├── index.tsx              # Main Hono app — routes all pages & API
│   ├── api/
│   │   └── index.ts           # All API routes (products, orders, payments, shipping)
│   └── pages/
│       ├── renderer.ts        # HTML shell with design tokens, CSS, meta tags
│       ├── components.ts      # Shared navbar + footer
│       ├── index.ts           # Page exports barrel
│       ├── home.ts            # Homepage (11 sections)
│       ├── shop.ts            # Shop page with filters
│       ├── product.ts         # Product Detail Page (PDP)
│       ├── customise.ts       # Custom Frame Builder (4-step wizard)
│       ├── cart.ts            # Shopping cart
│       ├── checkout.ts        # Checkout with address + payment
│       ├── order-confirmation.ts  # Post-purchase confirmation
│       ├── track-order.ts     # Order tracking with timeline
│       ├── account.ts         # User account (orders, wishlist, addresses, profile)
│       ├── about.ts           # About + Contact pages
│       ├── blog.ts            # Blog listing + Blog post
│       ├── admin.ts           # Full admin panel (11 sections)
│       └── not-found.ts       # 404 page
├── public/
│   └── static/
│       ├── app.js             # Frontend JavaScript (cart, navigation, animations)
│       └── admin.js           # Admin panel JavaScript (modals, CRUD)
├── supabase/
│   ├── migrations/
│   │   └── 0001_initial_schema.sql  # Full database schema with RLS
│   └── seed.sql               # Test data (categories, products, coupons)
├── apps-script/
│   └── email-notifications.gs # Gmail Apps Script for order emails
├── .github/
│   └── workflows/
│       ├── deploy.yml         # Auto-deploy on push to main
│       ├── nightly-health.yml # Daily keepalive + stats report
│       └── weekly-backup.yml  # Weekly full DB export
├── ecosystem.config.cjs       # PM2 config for local dev
├── vite.config.ts             # Vite build config
├── wrangler.jsonc             # Cloudflare Pages config
├── package.json               # Dependencies & scripts
├── tsconfig.json              # TypeScript config
├── .gitignore                 # Git ignore rules
├── .dev.vars                  # Local env vars (not committed)
├── .dev.vars.example          # Example env vars template
├── SYSTEM_LITERACY.md         # This file
└── README.md                  # User-facing documentation
```

---

## 7. Setup Instructions

### Prerequisites
Create accounts on (all free tier):
1. **Supabase** — supabase.com (database + auth)
2. **Cloudflare** — cloudflare.com (hosting + R2 + KV)
3. **Cashfree** — cashfree.com (payments)
4. **Shiprocket** — shiprocket.in (logistics)
5. **Gmail** — App Password for email notifications
6. **GitHub** — Repository for code + CI/CD

### Environment Variables

#### Cloudflare Workers (set via `wrangler pages secret put`)
| Variable | Description |
|----------|-------------|
| `SUPABASE_URL` | `https://xxxx.supabase.co` |
| `SUPABASE_ANON_KEY` | Supabase anon/public key |
| `SUPABASE_SERVICE_KEY` | Supabase service role key |
| `CASHFREE_APP_ID` | Cashfree App ID |
| `CASHFREE_SECRET_KEY` | Cashfree Secret Key |
| `CASHFREE_ENV` | `sandbox` or `production` |
| `SHIPROCKET_EMAIL` | Shiprocket login email |
| `SHIPROCKET_PASSWORD` | Shiprocket login password |
| `R2_PUBLIC_URL` | R2 public bucket URL |

#### GitHub Secrets (for Actions workflows)
| Secret | Description |
|--------|-------------|
| `CF_API_TOKEN` | Cloudflare API token |
| `CF_ACCOUNT_ID` | Cloudflare account ID |
| `SUPABASE_URL` | Supabase project URL |
| `SUPABASE_ANON_KEY` | Supabase anon key |
| `SUPABASE_SERVICE_KEY` | Supabase service role key |
| `CF_R2_BUCKET` | R2 bucket name |
| `GMAIL_USER` | Gmail address |
| `GMAIL_APP_PASSWORD` | Gmail App Password (16 chars) |
| `REPORT_EMAIL` | Email for nightly reports |

#### Gmail Apps Script Properties
| Property | Value |
|----------|-------|
| `SUPABASE_URL` | `https://xxxx.supabase.co` |
| `SUPABASE_SERVICE_KEY` | Service role key |
| `STORE_EMAIL` | Store email address |

### Deployment Steps

1. **Database Setup:**
   ```bash
   # Run the migration SQL in Supabase SQL Editor
   # File: supabase/migrations/0001_initial_schema.sql
   
   # Then run seed data
   # File: supabase/seed.sql
   ```

2. **Cloudflare Deployment:**
   ```bash
   npm install
   npm run build
   npx wrangler pages deploy dist --project-name photo-frame-store
   
   # Set secrets
   npx wrangler pages secret put SUPABASE_URL --project-name photo-frame-store
   # ... repeat for all env vars
   ```

3. **Gmail Apps Script:**
   - Go to script.google.com → New Project
   - Paste contents of `apps-script/email-notifications.gs`
   - Set Script Properties (see table above)
   - Add trigger: `processUnnotifiedEvents` → Every 5 minutes

4. **GitHub Actions:**
   - Push code to GitHub
   - Add all secrets in repo Settings → Secrets → Actions
   - Workflows will run automatically

---

## 8. Maintenance Guide

### Common Issues

| Issue | Cause | Fix |
|-------|-------|-----|
| Supabase paused | 7 days inactivity | nightly-health.yml pings daily; manually restart from dashboard |
| Webhook failures | Secret mismatch or URL change | Verify webhook URLs in Cashfree/Shiprocket dashboards |
| Shiprocket token expired | KV cache miss | Token auto-refreshes; check KV if persistent |
| Email not sending | Gmail App Password invalid | Regenerate at myaccount.google.com/apppasswords |
| Build fails | TypeScript error | Check `npm run build` output; ensure `globalThis` is used for fetch/console |
| 404 on deployed site | Route not in dist | Ensure `npm run build` succeeds before deploy |
| Type errors in worker | Missing KVNamespace | Use `any` type for bindings (see Section 5) |
| CSV import fails | Incorrect Headers | Verify CSV headers match: `name`, `price`, `stock_qty` |

### Data Pruning
- **Nightly job** archives orders > 90 days (delivered/cancelled)
- **Weekly backup** exports full DB as JSON artifact (90-day retention)
- R2 uploads: Set lifecycle rules for `/uploads/` (60 days) and `/labels/` (90 days)

### Monitoring
- **Cloudflare Analytics**: dash.cloudflare.com → your project → Analytics
- **Supabase Dashboard**: app.supabase.com → project → Database
- **Nightly Reports**: Automatic email at 00:01 IST with all service stats
- **GitHub Actions**: Check workflow runs for any failures

### Upgrading from Free Tier
| Trigger | Service | Action |
|---------|---------|--------|
| >500MB database | Supabase | Upgrade to Pro ($25/mo) |
| >100K requests/day | Cloudflare Workers | Upgrade to Paid ($5/mo) |
| >10GB storage | Cloudflare R2 | $0.015/GB/month |
| >2000 mins/month | GitHub Actions | Optimize or upgrade |

---

## 9. API Reference

### Public Endpoints
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/products` | List products (query: category, sort, limit, offset) |
| GET | `/api/products/:slug` | Get product by slug |
| GET | `/api/categories` | List categories |
| POST | `/api/orders` | Create new order |
| POST | `/api/track` | Track order (body: order_id, email) |
| POST | `/api/leads` | Capture lead |
| GET | `/api/reviews/:productId` | Get product reviews |
| POST | `/api/coupons/validate` | Validate coupon (body: code, subtotal) |
| GET | `/api/check-pincode/:pincode` | Check delivery + COD availability |
| POST | `/api/auth/signup` | User signup |
| POST | `/api/auth/login` | User login |
| GET | `/api/health` | Health check |

### Admin Endpoints
| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/products` | Create product |
| PATCH | `/api/products/:id` | Update product |
| DELETE | `/api/products/:id` | Delete product |
| GET | `/api/orders` | List all orders (admin) |
| PATCH | `/api/orders/:id` | Update order status |
| GET | `/api/leads` | List all leads |
| GET | `/api/admin/dashboard-stats` | Dashboard KPIs |

### Webhook Endpoints
| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/webhooks/cashfree` | Cashfree payment webhook |
| POST | `/api/webhooks/shiprocket` | Shiprocket shipment webhook |

### Shiprocket Proxy Endpoints
| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/shiprocket/create-order` | Create Shiprocket order |
| POST | `/api/shiprocket/generate-label` | Generate shipping label |
| POST | `/api/shiprocket/generate-manifest` | Generate manifest |
| POST | `/api/shiprocket/schedule-pickup` | Schedule courier pickup |
| GET | `/api/shiprocket/check-serviceability` | Check courier serviceability |

---

## 10. Design Tokens

| Token | Value | Usage |
|-------|-------|-------|
| Primary BG | `#0A0A0A` | Page background |
| Surface | `#141414` | Cards, panels |
| Surface 2 | `#1E1E1E` | Inputs, nested elements |
| Accent (Gold) | `#C8A96E` | CTAs, links, highlights |
| Accent Light | `#D4B97A` | Hover states |
| Text Primary | `#F5F5F5` | Headings, body text |
| Text Muted | `#888888` | Secondary text |
| Border | `#2A2A2A` | Dividers, card borders |
| Font Display | Playfair Display | Hero text, 80-120px |
| Font Heading | DM Sans | Section titles, 24-48px |
| Font Body | Inter | Body text, 14-16px |
| Font Mono | DM Mono | Prices, codes, 14px |

---

## 11. Future Extensions (Phase 2)

- [ ] AR Preview — Live camera frame overlay using WebXR
- [ ] Loyalty Points — Earn/redeem points on purchases
- [ ] Multi-language — Hindi, Tamil, Telugu support
- [ ] Advanced Analytics — Heatmaps, funnel analysis
- [ ] Bulk Discount — Tiered pricing for B2B orders
- [ ] Gift Cards — Digital gift card purchase and redemption
- [ ] Push Notifications — Order updates via Web Push API
- [ ] A/B Testing — Homepage hero variants
- [ ] Affiliate Program — Referral tracking and commissions

---

---

*Last updated: March 17, 2026 · Photo Frame Store v1.1.0 (Admin & Error UX Update)*
