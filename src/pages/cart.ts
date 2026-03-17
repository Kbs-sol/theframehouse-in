import { PageContent } from './renderer'
import { navbar, footer } from './components'

export function cartPage(): PageContent {
  return {
    title: 'Shopping Cart',
    content: `
${navbar()}

<section class="py-8 px-4 min-h-screen">
  <div class="max-w-5xl mx-auto">
    <h1 class="font-display text-4xl font-black mb-8">Shopping Cart</h1>

    <!-- Empty Cart State -->
    <div id="emptyCart" class="hidden text-center py-20">
      <i class="fas fa-shopping-bag text-6xl text-frame-border mb-6"></i>
      <h2 class="font-heading text-2xl font-semibold text-frame-text mb-2">Your cart is empty</h2>
      <p class="text-frame-muted mb-6">Looks like you haven't added any frames yet.</p>
      <a href="/shop" class="navigate btn-magnetic inline-flex items-center gap-2 bg-frame-accent text-frame-bg font-heading font-bold text-sm px-8 py-3 rounded-lg">
        Start Shopping <i class="fas fa-arrow-right"></i>
      </a>
    </div>

    <!-- Cart Content -->
    <div id="cartContent" class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Cart Items -->
      <div class="lg:col-span-2 space-y-4" id="cartItems">
        <!-- Items dynamically inserted -->
        <div class="bg-frame-surface border border-frame-border rounded-xl p-4 flex gap-4 cart-item" data-id="sample-1">
          <div class="w-24 h-24 bg-frame-surface-2 border border-frame-border rounded-lg flex items-center justify-center flex-shrink-0">
            <i class="fas fa-image text-xl text-frame-border"></i>
          </div>
          <div class="flex-1 min-w-0">
            <div class="flex items-start justify-between gap-2">
              <div>
                <h3 class="font-heading text-sm font-semibold text-frame-text truncate">Rosewood Classic Frame</h3>
                <p class="text-xs text-frame-muted mt-0.5">Size: 8x12 | Style: Natural Wood</p>
              </div>
              <button class="text-frame-muted hover:text-red-400 transition-colors flex-shrink-0" onclick="removeFromCart('sample-1')">
                <i class="fas fa-times"></i>
              </button>
            </div>
            <div class="flex items-center justify-between mt-3">
              <div class="flex items-center border border-frame-border rounded-lg overflow-hidden">
                <button class="w-8 h-8 flex items-center justify-center text-frame-muted hover:text-frame-text text-xs" onclick="updateCartQty('sample-1', -1)">−</button>
                <span class="w-8 h-8 flex items-center justify-center text-xs font-mono text-frame-text border-x border-frame-border">1</span>
                <button class="w-8 h-8 flex items-center justify-center text-frame-muted hover:text-frame-text text-xs" onclick="updateCartQty('sample-1', 1)">+</button>
              </div>
              <span class="font-mono text-sm font-bold text-frame-accent">Rs. 799</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Order Summary -->
      <div class="lg:col-span-1">
        <div class="bg-frame-surface border border-frame-border rounded-xl p-6 sticky top-24">
          <h3 class="font-heading text-lg font-semibold text-frame-text mb-6">Order Summary</h3>

          <!-- Coupon -->
          <div class="flex gap-2 mb-6">
            <input type="text" placeholder="Coupon code" id="couponInput"
              class="flex-1 bg-frame-surface-2 border border-frame-border rounded-lg px-3 py-2 text-sm font-mono text-frame-text placeholder-frame-muted">
            <button class="bg-frame-accent/10 text-frame-accent font-heading font-semibold text-xs px-4 rounded-lg hover:bg-frame-accent/20 transition-colors" onclick="applyCoupon()">
              Apply
            </button>
          </div>

          <div class="space-y-3 text-sm">
            <div class="flex justify-between">
              <span class="text-frame-muted">Subtotal</span>
              <span class="text-frame-text font-mono" id="cartSubtotal">Rs. 799</span>
            </div>
            <div class="flex justify-between" id="cartDiscount" style="display:none">
              <span class="text-green-500">Discount</span>
              <span class="text-green-500 font-mono" id="cartDiscountAmount">-Rs. 0</span>
            </div>
            <div class="flex justify-between">
              <span class="text-frame-muted">Shipping</span>
              <span class="text-frame-text font-mono" id="cartShipping">Calculated at checkout</span>
            </div>
            <hr class="border-frame-border">
            <div class="flex justify-between text-lg">
              <span class="font-heading font-semibold text-frame-text">Total</span>
              <span class="font-display font-black text-frame-accent" id="cartTotal">Rs. 799</span>
            </div>
          </div>

          <a href="/checkout" class="navigate btn-magnetic w-full bg-frame-accent text-frame-bg font-heading font-bold text-sm py-3 rounded-lg hover:bg-frame-accent-light transition-colors text-center block mt-6">
            Proceed to Checkout <i class="fas fa-arrow-right ml-2"></i>
          </a>

          <a href="/shop" class="navigate block text-center text-sm text-frame-muted hover:text-frame-accent transition-colors mt-4">
            <i class="fas fa-arrow-left mr-1"></i>Continue Shopping
          </a>

          <!-- Trust Badges -->
          <div class="mt-6 pt-6 border-t border-frame-border grid grid-cols-2 gap-3 text-center">
            <div class="text-xs text-frame-muted"><i class="fas fa-lock text-frame-accent mr-1"></i>Secure Payment</div>
            <div class="text-xs text-frame-muted"><i class="fas fa-truck text-frame-accent mr-1"></i>Free Shipping</div>
            <div class="text-xs text-frame-muted"><i class="fas fa-undo text-frame-accent mr-1"></i>7-Day Returns</div>
            <div class="text-xs text-frame-muted"><i class="fas fa-headset text-frame-accent mr-1"></i>24/7 Support</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Upsell Strip -->
    <div class="mt-16">
      <h2 class="font-display text-2xl font-black mb-6">You Might Also Like</h2>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        ${Array.from({length: 4}, (_, i) => {
          const names = ['Frame Hook Set', 'Cleaning Cloth', 'Photo Mat Board', 'Gift Wrap']
          const prices = [149, 99, 199, 49]
          return `
        <div class="product-card group cursor-pointer">
          <div class="relative aspect-square bg-frame-surface border border-frame-border rounded-xl overflow-hidden">
            <div class="absolute inset-0 flex items-center justify-center">
              <i class="fas fa-gift text-2xl text-frame-border"></i>
            </div>
            <div class="absolute bottom-0 inset-x-0 p-2 bg-gradient-to-t from-frame-bg">
              <button class="quick-add w-full bg-frame-accent text-frame-bg text-[10px] font-heading font-bold py-1.5 rounded-lg">Add Rs. ${prices[i]}</button>
            </div>
          </div>
          <p class="font-heading text-xs font-semibold text-frame-text mt-2">${names[i]}</p>
        </div>`
        }).join('')}
      </div>
    </div>
  </div>
</section>

${footer()}
`
  }
}
