import { PageContent } from './renderer'
import { navbar, footer } from './components'

export function orderConfirmationPage(): PageContent {
  return {
    title: 'Order Confirmed',
    content: `
${navbar()}
<section class="py-20 px-4 min-h-screen flex items-center">
  <div class="max-w-lg mx-auto text-center">
    <div class="w-24 h-24 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-8">
      <i class="fas fa-check-circle text-5xl text-green-500"></i>
    </div>
    <h1 class="font-display text-4xl font-black mb-3">Order Confirmed!</h1>
    <p class="text-frame-muted text-lg mb-2">Thank you for your purchase.</p>
    <div class="bg-frame-surface border border-frame-border rounded-xl p-6 my-8 text-left">
      <div class="space-y-3 text-sm">
        <div class="flex justify-between"><span class="text-frame-muted">Order ID</span><span class="font-mono text-frame-accent font-bold" id="confirmOrderId">FS-XXXXXX</span></div>
        <div class="flex justify-between"><span class="text-frame-muted">Status</span><span class="text-green-500 font-semibold">Confirmed</span></div>
        <div class="flex justify-between"><span class="text-frame-muted">Payment</span><span class="text-frame-text font-semibold" id="confirmPayment">Online</span></div>
        <div class="flex justify-between"><span class="text-frame-muted">Est. Delivery</span><span class="text-frame-text font-semibold">5-7 Business Days</span></div>
      </div>
    </div>
    <p class="text-sm text-frame-muted mb-8">We've sent a confirmation email to your registered address. You can track your order anytime.</p>
    <div class="flex flex-col sm:flex-row gap-3 justify-center">
      <a href="/track-order" class="navigate btn-magnetic bg-frame-accent text-frame-bg font-heading font-bold text-sm px-8 py-3 rounded-lg">
        Track Order <i class="fas fa-shipping-fast ml-2"></i>
      </a>
      <a href="/shop" class="navigate btn-magnetic border border-frame-border text-frame-text font-heading font-bold text-sm px-8 py-3 rounded-lg hover:border-frame-accent transition-colors">
        Continue Shopping
      </a>
      <button class="text-frame-accent font-heading text-sm hover:text-frame-accent-light" onclick="shareOnWhatsApp()">
        <i class="fab fa-whatsapp mr-1"></i>Share on WhatsApp
      </button>
    </div>
  </div>
</section>
${footer()}
`
  }
}
