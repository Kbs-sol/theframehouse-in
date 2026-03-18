// ── Page Renderer — Full HTML Shell with OVO Cherry Design ──
import { SITE_CONFIG } from '../constants'

export interface PageContent {
  title: string
  description?: string
  keywords?: string
  ogImage?: string
  ogType?: string
  bodyClass?: string
  content: string
  includeAdmin?: boolean
  productSchema?: {
    name: string
    description: string
    image: string
    price: number
    availability: string
    ratingValue?: number
    reviewCount?: number
  }
  isHomePage?: boolean
}

export function renderPage(page: PageContent): string {
  const isAdmin = page.includeAdmin || false
  const defaultDesc = 'Premium handcrafted photo frames. Transform your memories into art with our curated collections of Supercars, Divine Deities, and Custom Frames.'
  const defaultKeywords = 'photo frames, wall art, home decor, custom frames, supercars art, divine krishna frames, hypercar poster, hindu god photo frames, india'
  
  // JSON-LD Structured Data
  let jsonLd = `
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "name": "The Frame House",
      "image": "https://theframehouse.in/static/logo.jpg",
      "@id": "https://theframehouse.in",
      "url": "https://theframehouse.in",
      "telephone": "+91-XXXXXXXXXX",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Your Street Name",
        "addressLocality": "Your City",
        "postalCode": "XXXXXX",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": XX.XXXXXX,
        "longitude": XX.XXXXXX
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday"
        ],
        "opens": "10:00",
        "closes": "20:00"
      },
      "sameAs": [
        "https://instagram.com/theframehouse",
        "https://facebook.com/theframehouse"
      ]
    }
    </script>`

  if (page.productSchema) {
    jsonLd += `
    <script type="application/ld+json">
    {
      "@context": "https://schema.org/",
      "@type": "Product",
      "name": "${page.productSchema.name}",
      "image": "${page.productSchema.image}",
      "description": "${page.productSchema.description}",
      "brand": {
        "@type": "Brand",
        "name": "The Frame House"
      },
      "offers": {
        "@type": "Offer",
        "url": "${SITE_CONFIG.url}",
        "priceCurrency": "${SITE_CONFIG.currency}",
        "price": "${page.productSchema.price}",
        "availability": "https://schema.org/${page.productSchema.availability}",
        "itemCondition": "https://schema.org/NewCondition"
      }${page.productSchema.ratingValue ? `,
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "${page.productSchema.ratingValue}",
        "reviewCount": "${page.productSchema.reviewCount}",
        "bestRating": "5",
        "worstRating": "1"
      }` : ''}
    }
    </script>`
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${page.title} — The Frame House</title>
  <meta name="description" content="${page.description || defaultDesc}">
  <meta name="keywords" content="${page.keywords || defaultKeywords}">
  
  <!-- SEO & Social Meta (Printo-style Optimization) -->
  <meta property="og:title" content="${page.title} | Premium Photo Frames">
  <meta property="og:description" content="${page.description || defaultDesc}">
  <meta property="og:type" content="${page.ogType || 'website'}">
  <meta property="og:image" content="${page.ogImage || '/static/og-main.jpg'}">
  <meta property="og:url" content="https://theframehouse.in">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${page.title}">
  <meta name="twitter:description" content="${page.description || defaultDesc}">
  
  <link rel="canonical" href="https://theframehouse.in">
  ${jsonLd}
  
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🖼</text></svg>">

  <!-- Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:wght@400;500;600;700&family=Inter:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet">

  <!-- Icons -->
  <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.5.0/css/all.min.css" rel="stylesheet">

  <!-- Tailwind -->
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            'frame-bg': '#0A0A0A',
            'frame-surface': '#141414',
            'frame-surface-2': '#1E1E1E',
            'frame-accent': '#C8A96E',
            'frame-accent-light': '#D4B97A',
            'frame-text': '#F5F5F5',
            'frame-muted': '#888888',
            'frame-border': '#2A2A2A',
          },
          fontFamily: {
            'display': ['Playfair Display', 'serif'],
            'heading': ['DM Sans', 'sans-serif'],
            'body': ['Inter', 'sans-serif'],
            'mono': ['DM Mono', 'monospace'],
          }
        }
      }
    }
  </script>

  <!-- GSAP for animations -->
  <script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js"></script>

  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body { 
      background: #0A0A0A; 
      color: #F5F5F5; 
      font-family: 'Inter', sans-serif;
      overflow-x: hidden;
    }
    ::selection { background: #C8A96E; color: #0A0A0A; }
    ::-webkit-scrollbar { width: 8px; }
    ::-webkit-scrollbar-track { background: #0A0A0A; }
    ::-webkit-scrollbar-thumb { background: #2A2A2A; border-radius: 4px; }
    ::-webkit-scrollbar-thumb:hover { background: #C8A96E; }

    /* Shimmer skeleton */
    .shimmer {
      background: linear-gradient(90deg, #141414 25%, #1E1E1E 50%, #141414 75%);
      background-size: 200% 100%;
      animation: shimmer 1.5s infinite;
    }
    @keyframes shimmer {
      0% { background-position: 200% 0; }
      100% { background-position: -200% 0; }
    }

    /* Gold flash page transition */
    .page-transition {
      position: fixed; inset: 0; z-index: 9999;
      background: #C8A96E;
      clip-path: circle(0% at 50% 50%);
      pointer-events: none;
    }
    .page-transition.active {
      animation: goldFlash 0.5s ease-in-out;
    }
    @keyframes goldFlash {
      0% { clip-path: circle(0% at 50% 50%); }
      50% { clip-path: circle(100% at 50% 50%); }
      100% { clip-path: circle(0% at 50% 50%); }
    }

    /* Magnetic button */
    .btn-magnetic {
      position: relative;
      transition: transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    }
    .btn-magnetic:hover {
      transform: scale(1.05);
    }

    /* Reveal animation */
    .reveal-text {
      opacity: 0;
      transform: translateY(40px);
      transition: opacity 0.8s ease, transform 0.8s ease;
    }
    .reveal-text.visible {
      opacity: 1;
      transform: translateY(0);
    }

    /* Marquee */
    .marquee-track {
      display: flex;
      animation: marquee 30s linear infinite;
    }
    @keyframes marquee {
      0% { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }

    /* Input focus */
    input:focus, textarea:focus, select:focus {
      outline: none;
      border-color: #C8A96E !important;
      box-shadow: 0 0 0 2px rgba(200, 169, 110, 0.2);
    }

    /* Marquee Animation */
    .marquee-track {
      animation: marquee 30s linear infinite;
      width: fit-content;
    }
    @keyframes marquee {
      0% { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }

    /* Product card hover */
    .product-card:hover .product-image {
      transform: scale(1.05);
    }
    .product-card:hover .quick-add {
      opacity: 1;
      transform: translateY(0);
    }
    .quick-add {
      opacity: 0;
      transform: translateY(10px);
      transition: all 0.3s ease;
    }

    /* Floating Discount Bar */
    #floatingDiscountBar {
      position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%) translateY(100px);
      z-index: 9995; background: #C8A96E; border-radius: 50px;
      padding: 10px 24px; display: flex; align-items: center; gap: 12px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.5);
      transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    #floatingDiscountBar.visible { transform: translateX(-50%) translateY(0); }

    /* Exit Intent Modal */
    #exitIntentModal {
      position: fixed; inset: 0; z-index: 10000;
      background: rgba(0,0,0,0.9);
      display: flex; align-items: center; justify-content: center;
      opacity: 0; pointer-events: none; transition: opacity 0.4s ease;
    }
    #exitIntentModal.active { opacity: 1; pointer-events: auto; }
    .modal-glow {
      position: absolute; width: 400px; height: 400px;
      background: #C8A96E; filter: blur(150px); opacity: 0.15;
      pointer-events: none;
    }

    /* Badges & Urgency */
    .badge-urgency {
      background: #ef4444; color: white;
      font-size: 10px; font-weight: 800; font-family: 'DM Mono', monospace;
      padding: 2px 8px; border-radius: 4px;
      animation: pulse-red 2s infinite;
    }
    @keyframes pulse-red {
      0% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.4); }
      70% { box-shadow: 0 0 0 10px rgba(239, 68, 68, 0); }
      100% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); }
    }

    /* Cart Shipping Progress */
    .shipping-progress-bg { background: #2A2A2A; border-radius: 10px; height: 6px; overflow: hidden; }
    .shipping-progress-bar { background: #C8A96E; height: 100%; transition: width 0.8s ease; }

    /* Toast notifications */
    .toast-container {
      position: fixed; bottom: 24px; right: 24px; z-index: 9998;
      display: flex; flex-direction: column; gap: 8px;
    }
    .toast {
      background: #1E1E1E; border: 1px solid #2A2A2A;
      padding: 14px 20px; border-radius: 8px;
      font-size: 14px; color: #F5F5F5;
      animation: slideIn 0.3s ease;
      display: flex; align-items: center; gap: 10px;
    }
    .toast.success { border-left: 3px solid #22c55e; }
    .toast.error { border-left: 3px solid #ef4444; }
    @keyframes slideIn {
      from { transform: translateX(100%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }

    /* Admin sidebar */
    .admin-sidebar a.active {
      background: #1E1E1E;
      color: #C8A96E;
      border-left: 3px solid #C8A96E;
    }

    /* Modal */
    .modal-backdrop {
      position: fixed; inset: 0; z-index: 9990;
      background: rgba(0,0,0,0.7);
      display: flex; align-items: center; justify-content: center;
    }
    .modal-content {
      background: #141414; border: 1px solid #2A2A2A;
      border-radius: 12px; max-width: 600px; width: 90%;
      max-height: 90vh; overflow-y: auto;
    }

    /* Accordion */
    .accordion-content {
      max-height: 0; overflow: hidden;
      transition: max-height 0.3s ease;
    }
    .accordion-content.open { max-height: 500px; }
  </style>
</head>
<body class="${page.bodyClass || ''}">
  <!-- Page Transition -->
  <div class="page-transition" id="pageTransition"></div>

  <!-- Toast Container -->
  <div class="toast-container" id="toastContainer"></div>

  ${page.content}

  <!-- Floating Discount Bar -->
  <div id="floatingDiscountBar">
    <div class="w-8 h-8 rounded-full bg-frame-bg flex items-center justify-center text-frame-accent">
      <i class="fas fa-gift text-sm"></i>
    </div>
    <span class="text-frame-bg font-heading font-bold text-sm">Save 15% Today!</span>
    <button onclick="document.getElementById('floatingDiscountBar').classList.remove('visible')" class="text-frame-bg/60 hover:text-frame-bg ml-2">
      <i class="fas fa-times text-xs"></i>
    </button>
  </div>

  <!-- Exit Intent Modal -->
  <div id="exitIntentModal">
    <div class="modal-glow"></div>
    <div class="bg-frame-surface border border-frame-border rounded-2xl p-8 max-w-lg w-[90%] relative overflow-hidden text-center">
      <div class="absolute top-0 left-0 w-full h-1.5 bg-frame-accent"></div>
      <button onclick="document.getElementById('exitIntentModal').classList.remove('active')" class="absolute top-4 right-4 text-frame-muted hover:text-frame-text">
        <i class="fas fa-times"></i>
      </button>
      
      <span class="font-mono text-xs text-frame-accent uppercase tracking-[0.3em]">Wait! Before you go...</span>
      <h2 class="font-display text-4xl font-black mt-4 mb-2">Claim Your Style Guide</h2>
      <p class="text-frame-muted mb-8 leading-relaxed">
        Get our exclusive <b>"Mastering Gallery Walls"</b> guide + <b>15% OFF</b> your first order.
      </p>
      
      <form class="space-y-4" onsubmit="return handleLeadCapture(event)">
        <input type="email" name="email" placeholder="your@email.com" required
          class="w-full bg-frame-surface-2 border border-frame-border rounded-lg px-4 py-3 text-frame-text placeholder-frame-muted focus:border-frame-accent transition-colors">
        <button type="submit" class="w-full bg-frame-accent text-frame-bg font-heading font-bold py-4 rounded-lg hover:bg-frame-accent-light transition-all shadow-lg shadow-frame-accent/20">
          Send Me The Guide
        </button>
      </form>
      <p class="text-[10px] text-frame-muted mt-6">Join 2,450+ home decorators. Secure & private.</p>
    </div>
  </div>

  <!-- Core App Script -->
  <script src="/static/app.js"></script>
  ${isAdmin ? '<script src="/static/admin.js"></script>' : ''}
</body>
</html>`
}
