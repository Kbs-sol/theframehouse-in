// ── Page Renderer — Full HTML Shell with OVO Cherry Design ──

export interface PageContent {
  title: string
  bodyClass?: string
  content: string
  includeAdmin?: boolean
}

export function renderPage(page: PageContent): string {
  const isAdmin = page.includeAdmin || false
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${page.title} — Photo Frame Store</title>
  <meta name="description" content="Premium handcrafted photo frames. Transform your memories into art.">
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

  <!-- Core App Script -->
  <script src="/static/app.js"></script>
  ${isAdmin ? '<script src="/static/admin.js"></script>' : ''}
</body>
</html>`
}
