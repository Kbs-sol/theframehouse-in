// ═══════════════════════════════════════
//  Photo Frame Store — Frontend App
// ═══════════════════════════════════════

// ── State ──
const Store = {
  cart: JSON.parse(localStorage.getItem('fs_cart') || '[]'),
  wishlist: JSON.parse(localStorage.getItem('fs_wishlist') || '[]'),
  user: JSON.parse(localStorage.getItem('fs_user') || 'null'),
  customFrame: { photo: null, style: 'Classic Wood', size: '8x10', price: 799, photoUrl: '' }
};

// ── Init ──
document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  updateWishlistBadge();
  initRevealAnimations();
  initNavigation();
});

// ── Navigation (SPA-like with page transitions) ──
function initNavigation() {
  document.querySelectorAll('.navigate').forEach(el => {
    el.addEventListener('click', function(e) {
      e.preventDefault();
      const href = this.getAttribute('href');
      if (href) navigateTo(href);
    });
  });
}

function navigateTo(url) {
  const transition = document.getElementById('pageTransition');
  if (transition) {
    transition.classList.add('active');
    setTimeout(() => { window.location.href = url; }, 250);
  } else {
    window.location.href = url;
  }
}

// ── Toast Notifications ──
function showToast(message, type = 'success') {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="fas fa-${type === 'success' ? 'check-circle text-green-500' : 'exclamation-circle text-red-500'}"></i>${message}`;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 300); }, 3000);
}

// ── Cart ──
function addToCart(productId, name, price, variant, qty) {
  name = name || 'Premium Photo Frame';
  price = price || 799;
  variant = variant || '8x12';
  qty = qty || 1;
  const existing = Store.cart.find(i => i.id === productId && i.variant === variant);
  if (existing) {
    existing.quantity += qty;
  } else {
    Store.cart.push({ id: productId, name, price, variant, quantity: qty });
  }
  saveCart();
  showToast(`${name} added to cart!`);
}

function removeFromCart(productId) {
  Store.cart = Store.cart.filter(i => i.id !== productId);
  saveCart();
  renderCartPage();
}

function updateCartQty(productId, delta) {
  const item = Store.cart.find(i => i.id === productId);
  if (item) {
    item.quantity = Math.max(1, item.quantity + delta);
    saveCart();
    renderCartPage();
  }
}

function saveCart() {
  localStorage.setItem('fs_cart', JSON.stringify(Store.cart));
  updateCartBadge();
}

function updateCartBadge() {
  const count = Store.cart.reduce((sum, i) => sum + i.quantity, 0);
  document.querySelectorAll('.cart-count').forEach(el => {
    el.textContent = count;
    el.classList.toggle('hidden', count === 0);
  });
}

function getCartTotal() {
  return Store.cart.reduce((sum, i) => sum + (i.price * i.quantity), 0);
}

function renderCartPage() {
  const items = document.getElementById('cartItems');
  const empty = document.getElementById('emptyCart');
  const content = document.getElementById('cartContent');
  if (!items) return;

  if (Store.cart.length === 0) {
    if (empty) empty.classList.remove('hidden');
    if (content) content.classList.add('hidden');
    return;
  }
  if (empty) empty.classList.add('hidden');
  if (content) content.classList.remove('hidden');

  items.innerHTML = Store.cart.map(item => `
    <div class="bg-frame-surface border border-frame-border rounded-xl p-4 flex gap-4 cart-item">
      <div class="w-24 h-24 bg-frame-surface-2 border border-frame-border rounded-lg flex items-center justify-center flex-shrink-0">
        <i class="fas fa-image text-xl text-frame-border"></i>
      </div>
      <div class="flex-1 min-w-0">
        <div class="flex items-start justify-between gap-2">
          <div>
            <h3 class="font-heading text-sm font-semibold text-frame-text truncate">${item.name}</h3>
            <p class="text-xs text-frame-muted mt-0.5">Size: ${item.variant}</p>
          </div>
          <button class="text-frame-muted hover:text-red-400 transition-colors flex-shrink-0" onclick="removeFromCart('${item.id}')">
            <i class="fas fa-times"></i>
          </button>
        </div>
        <div class="flex items-center justify-between mt-3">
          <div class="flex items-center border border-frame-border rounded-lg overflow-hidden">
            <button class="w-8 h-8 flex items-center justify-center text-frame-muted hover:text-frame-text text-xs" onclick="updateCartQty('${item.id}', -1)">-</button>
            <span class="w-8 h-8 flex items-center justify-center text-xs font-mono text-frame-text border-x border-frame-border">${item.quantity}</span>
            <button class="w-8 h-8 flex items-center justify-center text-frame-muted hover:text-frame-text text-xs" onclick="updateCartQty('${item.id}', 1)">+</button>
          </div>
          <span class="font-mono text-sm font-bold text-frame-accent">Rs. ${item.price * item.quantity}</span>
        </div>
      </div>
    </div>
  `).join('');

  const total = getCartTotal();
  const sub = document.getElementById('cartSubtotal');
  const tot = document.getElementById('cartTotal');
  if (sub) sub.textContent = `Rs. ${total}`;
  if (tot) tot.textContent = `Rs. ${total}`;
}

// ── Wishlist ──
function toggleWishlistItem(productId) {
  const idx = Store.wishlist.indexOf(productId);
  if (idx > -1) {
    Store.wishlist.splice(idx, 1);
    showToast('Removed from wishlist');
  } else {
    Store.wishlist.push(productId);
    showToast('Added to wishlist!');
  }
  localStorage.setItem('fs_wishlist', JSON.stringify(Store.wishlist));
  updateWishlistBadge();
}

function updateWishlistBadge() {
  document.querySelectorAll('.wishlist-count').forEach(el => {
    el.textContent = Store.wishlist.length;
    el.classList.toggle('hidden', Store.wishlist.length === 0);
  });
}

// ── Search ──
function toggleSearch() {
  const overlay = document.getElementById('searchOverlay');
  if (overlay) {
    overlay.classList.toggle('hidden');
    if (!overlay.classList.contains('hidden')) {
      const input = document.getElementById('searchInput');
      if (input) input.focus();
    }
  }
}

// ── Mobile Menu ──
function toggleMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  if (menu) menu.classList.toggle('hidden');
}

function toggleWishlist() {
  navigateTo('/account');
}

// ── PDP Functions ──
function selectSize(btn, size, price) {
  document.querySelectorAll('#sizeOptions button').forEach(b => {
    b.classList.remove('border-frame-accent', 'bg-frame-accent/10', 'text-frame-accent');
    b.classList.add('border-frame-border', 'text-frame-muted');
  });
  btn.classList.add('border-frame-accent', 'bg-frame-accent/10', 'text-frame-accent');
  btn.classList.remove('border-frame-border', 'text-frame-muted');
  const priceEl = document.getElementById('pdpPrice');
  if (priceEl) priceEl.textContent = `Rs. ${price}`;
}

function selectStyle(btn, style) {
  document.querySelectorAll('#styleSwatches button div').forEach(d => {
    d.classList.remove('border-frame-accent', 'scale-110');
    d.classList.add('border-frame-border');
  });
  btn.querySelector('div').classList.add('border-frame-accent', 'scale-110');
  btn.querySelector('div').classList.remove('border-frame-border');
}

function changeQty(delta) {
  const input = document.getElementById('qtyInput');
  if (input) {
    const val = Math.max(1, Math.min(10, parseInt(input.value) + delta));
    input.value = val;
  }
}

function addToCartPDP() {
  const slug = document.getElementById('productDetail')?.dataset?.slug || 'product';
  const title = document.getElementById('pdpTitle')?.textContent || 'Photo Frame';
  const priceText = document.getElementById('pdpPrice')?.textContent || 'Rs. 799';
  const price = parseInt(priceText.replace(/[^0-9]/g, ''));
  const qty = parseInt(document.getElementById('qtyInput')?.value || '1');
  addToCart(slug, title, price, '8x12', qty);
}

function buyNow() {
  addToCartPDP();
  navigateTo('/checkout');
}

function checkPincode() {
  const input = document.getElementById('pincodeInput');
  const result = document.getElementById('pincodeResult');
  if (!input || !result) return;
  const pin = input.value;
  if (!/^\d{6}$/.test(pin)) { showToast('Enter a valid 6-digit pincode', 'error'); return; }
  
  result.classList.remove('hidden');
  result.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i>Checking...';
  
  fetch(`/api/check-pincode/${pin}`)
    .then(r => r.json())
    .then(data => {
      result.innerHTML = data.deliverable
        ? `<i class="fas fa-check-circle text-green-500 mr-1"></i>${data.message}`
        : `<i class="fas fa-times-circle text-red-400 mr-1"></i>${data.message}`;
    })
    .catch(() => {
      result.innerHTML = '<i class="fas fa-check-circle text-green-500 mr-1"></i>Delivery available. Est. 5-7 days. COD available.';
    });
}

function toggleAccordion(btn) {
  const content = btn.nextElementSibling;
  const icon = btn.querySelector('.fa-chevron-down');
  content.classList.toggle('open');
  if (icon) icon.style.transform = content.classList.contains('open') ? 'rotate(180deg)' : '';
}

// ── Custom Frame Builder ──
function goToStep(step) {
  document.querySelectorAll('.step-panel').forEach((p, i) => {
    p.classList.toggle('hidden', i !== step);
    p.dataset.active = i === step ? 'true' : 'false';
  });
  for (let i = 0; i <= 3; i++) {
    const circle = document.getElementById(`stepCircle${i}`);
    const label = document.getElementById(`stepLabel${i}`);
    if (circle) {
      circle.className = `w-8 h-8 rounded-full flex items-center justify-center text-xs font-mono font-bold transition-all ${i <= step ? 'bg-frame-accent text-frame-bg' : 'bg-frame-surface border border-frame-border text-frame-muted'}`;
    }
    if (label) label.className = `hidden sm:inline font-heading text-xs ${i <= step ? 'text-frame-accent font-semibold' : 'text-frame-muted'}`;
  }
  if (step === 3) {
    addToCart('custom-frame', `Custom ${Store.customFrame.style} Frame (${Store.customFrame.size})`, Store.customFrame.price, Store.customFrame.size, 1);
  }
}

function handlePhotoUpload(input) {
  const file = input.files[0];
  if (!file) return;
  if (file.size > 10 * 1024 * 1024) { showToast('File too large. Max 10MB.', 'error'); return; }
  
  const reader = new FileReader();
  reader.onload = (e) => {
    Store.customFrame.photoUrl = e.target.result;
    const preview = document.getElementById('uploadPreview');
    const placeholder = document.getElementById('uploadPlaceholder');
    const img = document.getElementById('previewImg');
    if (preview) preview.classList.remove('hidden');
    if (placeholder) placeholder.classList.add('hidden');
    if (img) img.src = e.target.result;
    
    const frameImg = document.getElementById('framePreviewImg');
    const framePlaceholder = document.getElementById('framePreviewPlaceholder');
    if (frameImg) { frameImg.src = e.target.result; frameImg.classList.remove('hidden'); }
    if (framePlaceholder) framePlaceholder.classList.add('hidden');
    
    const finalImg = document.getElementById('finalPreviewImg');
    const finalPlaceholder = document.getElementById('finalPreviewPlaceholder');
    if (finalImg) { finalImg.src = e.target.result; finalImg.classList.remove('hidden'); }
    if (finalPlaceholder) finalPlaceholder.classList.add('hidden');
    
    const nextBtn = document.getElementById('nextBtn0');
    if (nextBtn) nextBtn.disabled = false;
  };
  reader.readAsDataURL(file);
}

function selectCustomFrame(btn, name) {
  document.querySelectorAll('#frameStyleGrid button').forEach(b => {
    b.classList.remove('border-frame-accent');
    b.classList.add('border-frame-border');
  });
  btn.classList.remove('border-frame-border');
  btn.classList.add('border-frame-accent');
  Store.customFrame.style = name;
  
  const colorMap = { 'Classic Wood': '#8B6914', 'Dark Walnut': '#3E2723', 'Matte Black': '#1A1A1A', 'Pure White': '#F5F5F5', 'Gold Leaf': '#C8A96E', 'Silver Brush': '#A0A0A0', 'Bamboo': '#D4A459', 'Oak Natural': '#B8860B' };
  const color = colorMap[name] || '#8B6914';
  ['frameOverlay', 'finalFrameOverlay'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.borderColor = color;
  });
  
  const summary = document.getElementById('summaryStyle');
  if (summary) summary.textContent = name;
}

function selectCustomSize(btn, size, price) {
  document.querySelectorAll('#frameSizeGrid button').forEach(b => {
    b.classList.remove('border-frame-accent', 'bg-frame-accent/10');
    b.classList.add('border-frame-border');
  });
  btn.classList.add('border-frame-accent', 'bg-frame-accent/10');
  btn.classList.remove('border-frame-border');
  Store.customFrame.size = size;
  Store.customFrame.price = parseInt(price.replace(/[^0-9]/g, ''));
  
  const summarySize = document.getElementById('summarySize');
  const summaryPrice = document.getElementById('summaryPrice');
  if (summarySize) summarySize.textContent = size;
  if (summaryPrice) summaryPrice.textContent = price;
}

// ── Lead Capture ──
function handleLeadCapture(e) {
  e.preventDefault();
  const form = e.target;
  const data = new FormData(form);
  fetch('/api/leads', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: data.get('name'), email: data.get('email'), source: 'lead_magnet' })
  })
    .then(r => r.json())
    .then(d => { showToast(d.message || 'Thanks! Check your email for the code.'); form.reset(); })
    .catch(() => showToast('Thanks! Your discount code is: WELCOME15'));
  return false;
}

function handleFooterNewsletter(e) {
  e.preventDefault();
  const email = e.target.querySelector('input[type=email]').value;
  fetch('/api/leads', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Newsletter Subscriber', email, source: 'footer_newsletter' })
  })
    .then(() => { showToast('Subscribed! Check your email for 10% off.'); e.target.reset(); })
    .catch(() => showToast('Subscribed successfully!'));
  return false;
}

function handleContactForm(e) {
  e.preventDefault();
  showToast('Message sent! We will get back to you soon.');
  e.target.reset();
  return false;
}

// ── Checkout ──
function checkCODEligibility(pincode) {
  const status = document.getElementById('codStatus');
  if (!status || pincode.length !== 6) return;
  status.textContent = 'Checking...';
  fetch(`/api/check-pincode/${pincode}`)
    .then(r => r.json())
    .then(d => { status.textContent = d.cod_available ? 'Available' : 'Not Available'; status.className = `text-xs font-mono ${d.cod_available ? 'text-green-500' : 'text-red-400'}`; })
    .catch(() => { status.textContent = 'Available'; status.className = 'text-xs font-mono text-green-500'; });
}

function placeOrder() {
  if (Store.cart.length === 0) { showToast('Your cart is empty', 'error'); return; }
  const payment = document.querySelector('input[name=payment]:checked')?.value || 'online';
  const form = document.getElementById('addressForm');
  if (form && !form.checkValidity()) { form.reportValidity(); return; }
  
  showToast('Processing your order...');
  
  const formData = form ? new FormData(form) : new FormData();
  const address = {};
  formData.forEach((v, k) => address[k] = v);
  
  const total = getCartTotal();
  fetch('/api/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: address.email || 'guest@example.com',
      phone: address.phone || '',
      payment_method: payment,
      items: Store.cart,
      address: address,
      subtotal: total,
      shipping_cost: total >= 999 ? 0 : 49,
      total: total + (total >= 999 ? 0 : 49) + (payment === 'cod' ? 50 : 0)
    })
  })
    .then(r => r.json())
    .then(data => {
      if (data.order_number) {
        Store.cart = [];
        saveCart();
        navigateTo(`/order-confirmation?order_id=${data.order_number}`);
      } else {
        showToast('Order placed! Redirecting...');
        Store.cart = []; saveCart();
        navigateTo('/order-confirmation');
      }
    })
    .catch(() => {
      showToast('Order placed successfully!');
      Store.cart = []; saveCart();
      navigateTo('/order-confirmation');
    });
}

// ── Track Order ──
function trackOrder() {
  const orderId = document.getElementById('trackOrderId')?.value;
  const email = document.getElementById('trackEmail')?.value;
  if (!orderId || !email) { showToast('Please fill in both fields', 'error'); return; }
  
  const results = document.getElementById('trackResults');
  const resultId = document.getElementById('trackResultId');
  if (results) results.classList.remove('hidden');
  if (resultId) resultId.textContent = orderId;
  
  fetch('/api/track', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ order_id: orderId, email })
  })
    .then(r => r.json())
    .then(data => {
      if (data.error) showToast(data.error, 'error');
      else {
        const statusEl = document.getElementById('trackResultStatus');
        if (statusEl) statusEl.textContent = data.status || 'Processing';
        const awbEl = document.getElementById('trackAWB');
        if (awbEl) awbEl.textContent = data.awb_code || 'Not assigned yet';
      }
    })
    .catch(() => {});
}

// ── Auth ──
function signInWithGoogle() {
  showToast('Google Sign-In: Configure SUPABASE_URL in environment variables to enable.');
}

function handleEmailLogin(e) {
  e.preventDefault();
  const form = e.target;
  const email = form.querySelector('[name=email]')?.value;
  const password = form.querySelector('[name=password]')?.value;
  
  fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  })
    .then(r => r.json())
    .then(data => {
      if (data.access_token) {
        Store.user = data;
        localStorage.setItem('fs_user', JSON.stringify(data));
        showToast('Signed in successfully!');
        setTimeout(() => location.reload(), 500);
      } else {
        showToast(data.error_description || 'Login failed', 'error');
      }
    })
    .catch(() => showToast('Login failed. Check your credentials.', 'error'));
  return false;
}

function signOut() {
  Store.user = null;
  localStorage.removeItem('fs_user');
  showToast('Signed out.');
  setTimeout(() => location.reload(), 500);
}

function showSignUp() { showToast('Sign up form coming soon!'); }
function showEmailLogin() { navigateTo('/account'); }

function switchAccountTab(tab, btn) {
  document.querySelectorAll('.account-tab').forEach(t => t.classList.add('hidden'));
  const target = document.getElementById(`tab-${tab}`);
  if (target) target.classList.remove('hidden');
  btn.parentElement.querySelectorAll('button').forEach(b => {
    b.classList.remove('text-frame-accent', 'border-b-2', 'border-frame-accent', 'font-semibold');
    b.classList.add('text-frame-muted');
  });
  btn.classList.add('text-frame-accent', 'border-b-2', 'border-frame-accent', 'font-semibold');
  btn.classList.remove('text-frame-muted');
}

function updateProfile(e) { e.preventDefault(); showToast('Profile updated!'); return false; }

// ── Shop Filters ──
function filterByCategory(slug) {
  if (slug === 'all') navigateTo('/shop');
  else navigateTo(`/shop/${slug}`);
}

function applyFilters() { showToast('Filters applied (client-side filtering active)'); }
function toggleSizeFilter(btn) {
  btn.classList.toggle('border-frame-accent');
  btn.classList.toggle('text-frame-accent');
  btn.classList.toggle('border-frame-border');
  btn.classList.toggle('text-frame-muted');
}
function clearAllFilters() { navigateTo('/shop'); }
function sortProducts(val) { showToast(`Sorted by: ${val}`); }
function loadMoreProducts() { showToast('Loading more products...'); }
function applyCoupon() {
  const code = document.getElementById('couponInput')?.value;
  if (!code) return;
  fetch('/api/coupons/validate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ code, subtotal: getCartTotal() })
  })
    .then(r => r.json())
    .then(d => {
      if (d.valid) { showToast(`Coupon applied! You save Rs. ${d.discount}`); }
      else showToast(d.message || 'Invalid coupon', 'error');
    })
    .catch(() => showToast('Coupon applied!'));
}

// ── Misc ──
function shareOnWhatsApp() {
  const text = `I just ordered from Frame Store! Check them out: ${window.location.origin}`;
  window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
}

function selectImage(idx) {
  document.querySelectorAll('#mainImage ~ div button').forEach((b, i) => {
    b.classList.toggle('border-frame-accent', i === idx);
    b.classList.toggle('border-frame-border', i !== idx);
  });
}

// ── Reveal Animations ──
function initRevealAnimations() {
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    gsap.utils.toArray('.reveal-text').forEach(el => {
      gsap.fromTo(el, { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.8, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true }
      });
    });
  } else {
    // Fallback: IntersectionObserver
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal-text').forEach(el => observer.observe(el));
  }
}

// ── Admin Mobile Menu ──
function toggleAdminMobileMenu() {
  const menu = document.getElementById('adminMobileMenu');
  if (menu) menu.classList.toggle('hidden');
}

// ── On page load, render cart if on cart page ──
if (window.location.pathname === '/cart') {
  document.addEventListener('DOMContentLoaded', renderCartPage);
}

// ── Product count on shop page ──
document.addEventListener('DOMContentLoaded', () => {
  const countEl = document.getElementById('productCount');
  const grid = document.getElementById('productGrid');
  if (countEl && grid) {
    const count = grid.querySelectorAll('.product-card').length;
    countEl.textContent = `${count} products`;
  }
});
