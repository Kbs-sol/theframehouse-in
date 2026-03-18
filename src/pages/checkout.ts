import { PageContent } from './renderer'
import { navbar, footer } from './components'
import { SITE_CONFIG } from '../constants'

export function checkoutPage(): PageContent {
  return {
    title: 'Checkout',
    content: `
${navbar()}

<section class="py-8 px-4 min-h-screen">
  <div class="max-w-5xl mx-auto">
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Checkout Steps Accordion -->
      <div class="lg:col-span-2 space-y-4">
        <!-- Step 1: Contact & Shipping -->
        <div class="bg-frame-surface border border-frame-border rounded-xl overflow-hidden shadow-sm" id="step1Container">
          <button class="w-full flex items-center justify-between p-6 text-left hover:bg-frame-surface-2 transition-colors" onclick="toggleCheckoutStep(1)">
            <h3 class="font-heading text-lg font-semibold text-frame-text flex items-center gap-3">
              <span class="w-8 h-8 rounded-full bg-frame-accent text-frame-bg flex items-center justify-center text-sm font-bold">1</span>
              Contact & Shipping
            </h3>
            <span class="text-xs text-frame-accent font-mono hidden" id="step1Summary">Completed</span>
            <i class="fas fa-chevron-up text-xs text-frame-muted" id="step1Icon"></i>
          </button>
          
          <div class="p-6 border-t border-frame-border" id="step1Content">
            <!-- Auth Check -->
            <div class="mb-8 p-4 bg-frame-surface-2 border border-frame-border rounded-lg" id="authSection">
              <div class="flex items-center justify-between mb-4">
                <span class="text-xs text-frame-muted" id="authStatus">Not signed in</span>
              </div>
              <div class="flex flex-col sm:flex-row gap-3" id="authButtons">
                <button class="bg-frame-bg border border-frame-border text-frame-text font-heading text-xs py-2 px-4 rounded hover:border-frame-accent transition-colors flex items-center justify-center gap-2" onclick="signInWithGoogle()">
                  <i class="fab fa-google text-red-500"></i> Google Sign In
                </button>
                <span class="text-frame-muted text-[10px] self-center">or continue as guest</span>
              </div>
            </div>

            <form id="addressForm" class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div class="sm:col-span-2">
                <label class="block text-[10px] text-frame-muted mb-1 font-heading uppercase tracking-wider">Email *</label>
                <input type="email" name="email" required class="w-full bg-frame-bg border border-frame-border rounded-lg px-3 py-2.5 text-sm text-frame-text">
              </div>
              <div>
                <label class="block text-[10px] text-frame-muted mb-1 font-heading uppercase tracking-wider">Full Name *</label>
                <input type="text" name="fullName" required class="w-full bg-frame-bg border border-frame-border rounded-lg px-3 py-2.5 text-sm text-frame-text">
              </div>
              <div>
                <label class="block text-[10px] text-frame-muted mb-1 font-heading uppercase tracking-wider">Phone *</label>
                <input type="tel" name="phone" required pattern="[0-9]{10}" class="w-full bg-frame-bg border border-frame-border rounded-lg px-3 py-2.5 text-sm text-frame-text">
              </div>
              <div class="sm:col-span-2">
                <label class="block text-[10px] text-frame-muted mb-1 font-heading uppercase tracking-wider">Address *</label>
                <input type="text" name="address1" required placeholder="House No, Street, Area" class="w-full bg-frame-bg border border-frame-border rounded-lg px-3 py-2.5 text-sm text-frame-text">
              </div>
              <div>
                <label class="block text-[10px] text-frame-muted mb-1 font-heading uppercase tracking-wider">Pincode *</label>
                <input type="text" name="pincode" required pattern="[0-9]{6}" maxlength="6" class="w-full bg-frame-bg border border-frame-border rounded-lg px-3 py-2.5 text-sm text-frame-text" id="checkoutPincode" oninput="checkCODEligibility(this.value)">
              </div>
              <div>
                <label class="block text-[10px] text-frame-muted mb-1 font-heading uppercase tracking-wider">City *</label>
                <input type="text" name="city" required class="w-full bg-frame-bg border border-frame-border rounded-lg px-3 py-2.5 text-sm text-frame-text">
              </div>
              <div class="sm:col-span-2">
                <button type="button" class="w-full bg-frame-accent text-frame-bg font-heading font-bold text-sm py-4 rounded-lg mt-4 shadow-lg shadow-frame-accent/10" onclick="validateStep1()">
                  Continue to Payment
                </button>
              </div>
            </form>
          </div>
        </div>

        <!-- Step 2: Payment -->
        <div class="bg-frame-surface border border-frame-border rounded-xl overflow-hidden opacity-50 pointer-events-none" id="step2Container">
          <button class="w-full flex items-center justify-between p-6 text-left" onclick="toggleCheckoutStep(2)">
            <h3 class="font-heading text-lg font-semibold text-frame-text flex items-center gap-3">
              <span class="w-8 h-8 rounded-full bg-frame-surface-2 border border-frame-border text-frame-muted flex items-center justify-center text-sm font-bold" id="step2Circle">2</span>
              Payment Method
            </h3>
            <i class="fas fa-chevron-down text-xs text-frame-muted" id="step2Icon"></i>
          </button>
          
          <div class="p-6 border-t border-frame-border hidden" id="step2Content">
            <div class="space-y-3" id="paymentMethods">
              <label class="flex items-center gap-4 p-4 border border-frame-accent bg-frame-accent/5 rounded-lg cursor-pointer transition-all">
                <input type="radio" name="payment" value="online" checked class="accent-[#C8A96E]">
                <div class="flex-1">
                  <span class="font-heading text-sm font-semibold text-frame-text">Pay Securely Online</span>
                  <p class="text-[10px] text-frame-muted mt-0.5">UPI, Cards, Net Banking via Cashfree</p>
                </div>
                <div class="flex gap-1">
                  <i class="fab fa-google-pay text-2xl text-frame-muted/50"></i>
                  <i class="fab fa-cc-visa text-2xl text-frame-muted/50"></i>
                </div>
              </label>
              <label class="flex items-center gap-4 p-4 border border-frame-border rounded-lg cursor-pointer hover:border-frame-accent/30 transition-all" id="codOption">
                <input type="radio" name="payment" value="cod" class="accent-[#C8A96E]">
                <div class="flex-1">
                  <span class="font-heading text-sm font-semibold text-frame-text">Cash on Delivery</span>
                  <p class="text-[10px] text-frame-muted mt-0.5">OTP verified. Rs. 50 COD fee applies.</p>
                </div>
                <span class="text-[10px] font-mono text-frame-accent" id="codStatus">Loading...</span>
              </label>
            </div>

            <div class="mt-8">
              <button class="btn-magnetic w-full bg-frame-accent text-frame-bg font-heading font-bold text-sm py-4 rounded-lg shadow-xl shadow-frame-accent/20" onclick="placeOrder()">
                Place Order <i class="fas fa-lock ml-2"></i>
              </button>
              <p class="text-[9px] text-frame-muted text-center mt-4 uppercase tracking-tighter">Secure 256-bit SSL Encrypted Payment</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Order Summary Sidebar -->
      <div class="lg:col-span-1">
        <div class="bg-frame-surface border border-frame-border rounded-xl p-6 sticky top-24">
          <h3 class="font-heading text-lg font-semibold text-frame-text mb-4">Order Summary</h3>
          <div class="space-y-3 mb-6" id="checkoutItems">
            <div class="flex items-center gap-3">
              <div class="w-14 h-14 bg-frame-surface-2 border border-frame-border rounded-lg flex items-center justify-center flex-shrink-0">
                <i class="fas fa-image text-frame-border"></i>
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-sm text-frame-text font-heading truncate">Rosewood Classic</p>
                <p class="text-xs text-frame-muted">8x12 x 1</p>
              </div>
              <span class="font-mono text-sm text-frame-accent">Rs. 799</span>
            </div>
          </div>
          <div class="space-y-2 text-sm border-t border-frame-border pt-4">
            <div class="flex justify-between"><span class="text-frame-muted">Subtotal</span><span class="font-mono" id="coSubtotal">Rs. 799</span></div>
            <div class="flex justify-between"><span class="text-frame-muted">Shipping</span><span class="font-mono text-green-500" id="coShipping">FREE</span></div>
            <div class="flex justify-between" id="coCodCharge" style="display:none"><span class="text-frame-muted">COD Charge</span><span class="font-mono">Rs. 50</span></div>
            <hr class="border-frame-border">
            <div class="flex justify-between text-lg"><span class="font-heading font-bold">Total</span><span class="font-display font-black text-frame-accent" id="coTotal">Rs. 799</span></div>
          </div>

          <button class="btn-magnetic w-full bg-frame-accent text-frame-bg font-heading font-bold text-sm py-3.5 rounded-lg hover:bg-frame-accent-light transition-colors mt-6" onclick="placeOrder()">
            Place Order <i class="fas fa-lock ml-2"></i>
          </button>
          <p class="text-[10px] text-frame-muted text-center mt-3">By placing this order, you agree to our Terms & Privacy Policy.</p>
        </div>
      </div>
    </div>
  </div>
</section>

${footer()}
`
  }
}
