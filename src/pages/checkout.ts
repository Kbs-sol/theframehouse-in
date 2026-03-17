import { PageContent } from './renderer'
import { navbar, footer } from './components'

export function checkoutPage(): PageContent {
  return {
    title: 'Checkout',
    content: `
${navbar()}

<section class="py-8 px-4 min-h-screen">
  <div class="max-w-5xl mx-auto">
    <h1 class="font-display text-4xl font-black mb-8">Checkout</h1>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Checkout Form -->
      <div class="lg:col-span-2 space-y-8">
        <!-- Auth Check -->
        <div class="bg-frame-surface border border-frame-border rounded-xl p-6" id="authSection">
          <div class="flex items-center justify-between">
            <h3 class="font-heading text-lg font-semibold text-frame-text"><i class="fas fa-user mr-2 text-frame-accent"></i>Account</h3>
            <span class="text-xs text-frame-muted" id="authStatus">Not signed in</span>
          </div>
          <div class="mt-4 flex flex-col sm:flex-row gap-3" id="authButtons">
            <button class="btn-magnetic bg-frame-surface-2 border border-frame-border text-frame-text font-heading text-sm py-2.5 px-4 rounded-lg hover:border-frame-accent transition-colors flex items-center justify-center gap-2" onclick="signInWithGoogle()">
              <i class="fab fa-google text-red-500"></i> Sign in with Google
            </button>
            <button class="btn-magnetic bg-frame-surface-2 border border-frame-border text-frame-text font-heading text-sm py-2.5 px-4 rounded-lg hover:border-frame-accent transition-colors" onclick="showEmailLogin()">
              <i class="fas fa-envelope mr-2"></i>Email Sign In
            </button>
            <span class="text-frame-muted text-sm self-center">or continue as guest</span>
          </div>
        </div>

        <!-- Shipping Address -->
        <div class="bg-frame-surface border border-frame-border rounded-xl p-6">
          <h3 class="font-heading text-lg font-semibold text-frame-text mb-6"><i class="fas fa-map-marker-alt mr-2 text-frame-accent"></i>Shipping Address</h3>
          <form id="addressForm" class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs text-frame-muted mb-1 font-heading">Full Name *</label>
              <input type="text" name="fullName" required class="w-full bg-frame-surface-2 border border-frame-border rounded-lg px-3 py-2.5 text-sm text-frame-text">
            </div>
            <div>
              <label class="block text-xs text-frame-muted mb-1 font-heading">Phone *</label>
              <input type="tel" name="phone" required pattern="[0-9]{10}" class="w-full bg-frame-surface-2 border border-frame-border rounded-lg px-3 py-2.5 text-sm text-frame-text">
            </div>
            <div class="sm:col-span-2">
              <label class="block text-xs text-frame-muted mb-1 font-heading">Email *</label>
              <input type="email" name="email" required class="w-full bg-frame-surface-2 border border-frame-border rounded-lg px-3 py-2.5 text-sm text-frame-text">
            </div>
            <div class="sm:col-span-2">
              <label class="block text-xs text-frame-muted mb-1 font-heading">Address Line 1 *</label>
              <input type="text" name="address1" required class="w-full bg-frame-surface-2 border border-frame-border rounded-lg px-3 py-2.5 text-sm text-frame-text">
            </div>
            <div class="sm:col-span-2">
              <label class="block text-xs text-frame-muted mb-1 font-heading">Address Line 2</label>
              <input type="text" name="address2" class="w-full bg-frame-surface-2 border border-frame-border rounded-lg px-3 py-2.5 text-sm text-frame-text">
            </div>
            <div>
              <label class="block text-xs text-frame-muted mb-1 font-heading">City *</label>
              <input type="text" name="city" required class="w-full bg-frame-surface-2 border border-frame-border rounded-lg px-3 py-2.5 text-sm text-frame-text">
            </div>
            <div>
              <label class="block text-xs text-frame-muted mb-1 font-heading">State *</label>
              <select name="state" required class="w-full bg-frame-surface-2 border border-frame-border rounded-lg px-3 py-2.5 text-sm text-frame-text">
                <option value="">Select State</option>
                ${['Andhra Pradesh','Assam','Bihar','Chhattisgarh','Delhi','Goa','Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal'].map(s => `<option value="${s}">${s}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="block text-xs text-frame-muted mb-1 font-heading">Pincode *</label>
              <input type="text" name="pincode" required pattern="[0-9]{6}" maxlength="6" class="w-full bg-frame-surface-2 border border-frame-border rounded-lg px-3 py-2.5 text-sm text-frame-text" id="checkoutPincode" oninput="checkCODEligibility(this.value)">
            </div>
            <div>
              <label class="block text-xs text-frame-muted mb-1 font-heading">Landmark</label>
              <input type="text" name="landmark" class="w-full bg-frame-surface-2 border border-frame-border rounded-lg px-3 py-2.5 text-sm text-frame-text">
            </div>
          </form>
        </div>

        <!-- Payment Method -->
        <div class="bg-frame-surface border border-frame-border rounded-xl p-6">
          <h3 class="font-heading text-lg font-semibold text-frame-text mb-6"><i class="fas fa-credit-card mr-2 text-frame-accent"></i>Payment Method</h3>
          <div class="space-y-3" id="paymentMethods">
            <label class="flex items-center gap-4 p-4 border border-frame-accent bg-frame-accent/5 rounded-lg cursor-pointer">
              <input type="radio" name="payment" value="online" checked class="accent-[#C8A96E]">
              <div class="flex-1">
                <span class="font-heading text-sm font-semibold text-frame-text">Pay Online</span>
                <p class="text-xs text-frame-muted mt-0.5">UPI, Cards, Net Banking, Wallets via Cashfree</p>
              </div>
              <div class="flex gap-1">
                <span class="text-xs bg-frame-surface-2 px-2 py-0.5 rounded text-frame-muted">UPI</span>
                <span class="text-xs bg-frame-surface-2 px-2 py-0.5 rounded text-frame-muted">Cards</span>
              </div>
            </label>
            <label class="flex items-center gap-4 p-4 border border-frame-border rounded-lg cursor-pointer hover:border-frame-accent/30 transition-colors" id="codOption">
              <input type="radio" name="payment" value="cod" class="accent-[#C8A96E]">
              <div class="flex-1">
                <span class="font-heading text-sm font-semibold text-frame-text">Cash on Delivery</span>
                <p class="text-xs text-frame-muted mt-0.5">OTP verification required. Extra Rs. 50 COD charge.</p>
              </div>
              <span class="text-xs font-mono text-frame-accent" id="codStatus">Checking...</span>
            </label>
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
