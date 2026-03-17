import { PageContent } from './renderer'
import { navbar, footer } from './components'

export function trackOrderPage(): PageContent {
  return {
    title: 'Track Order',
    content: `
${navbar()}
<section class="py-8 px-4 min-h-screen">
  <div class="max-w-2xl mx-auto">
    <h1 class="font-display text-4xl font-black mb-2 text-center">Track Your Order</h1>
    <p class="text-frame-muted text-center mb-8">Enter your order ID and email to see live updates</p>

    <!-- Search Form -->
    <div class="bg-frame-surface border border-frame-border rounded-xl p-6 mb-8" id="trackForm">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label class="block text-xs text-frame-muted mb-1 font-heading">Order ID</label>
          <input type="text" placeholder="FS-XXXXXX" id="trackOrderId" class="w-full bg-frame-surface-2 border border-frame-border rounded-lg px-3 py-2.5 text-sm font-mono text-frame-text">
        </div>
        <div>
          <label class="block text-xs text-frame-muted mb-1 font-heading">Email Address</label>
          <input type="email" placeholder="your@email.com" id="trackEmail" class="w-full bg-frame-surface-2 border border-frame-border rounded-lg px-3 py-2.5 text-sm text-frame-text">
        </div>
      </div>
      <button class="btn-magnetic w-full bg-frame-accent text-frame-bg font-heading font-bold text-sm py-3 rounded-lg mt-4 hover:bg-frame-accent-light transition-colors" onclick="trackOrder()">
        Track Order <i class="fas fa-search ml-2"></i>
      </button>
    </div>

    <!-- Tracking Results -->
    <div class="hidden" id="trackResults">
      <div class="bg-frame-surface border border-frame-border rounded-xl p-6 mb-6">
        <div class="flex items-center justify-between mb-4">
          <div>
            <span class="font-mono text-xs text-frame-accent">Order <span id="trackResultId">FS-XXXXXX</span></span>
            <h3 class="font-heading text-lg font-semibold text-frame-text mt-1" id="trackResultStatus">In Transit</h3>
          </div>
          <div class="text-right">
            <span class="text-xs text-frame-muted">AWB Number</span>
            <p class="font-mono text-sm text-frame-text" id="trackAWB">—</p>
          </div>
        </div>

        <!-- Timeline -->
        <div class="space-y-0" id="trackTimeline">
          ${[
            {status: 'Order Placed', date: 'Mar 10, 2026 - 10:30 AM', desc: 'Your order has been confirmed', active: true, completed: true},
            {status: 'Processing', date: 'Mar 11, 2026 - 2:15 PM', desc: 'Your frame is being handcrafted', active: true, completed: true},
            {status: 'Shipped', date: 'Mar 12, 2026 - 6:00 PM', desc: 'Package picked up by courier', active: true, completed: true},
            {status: 'In Transit', date: 'Mar 13, 2026 - 9:00 AM', desc: 'Package in transit to your city', active: true, completed: false},
            {status: 'Out for Delivery', date: '', desc: 'Coming to your doorstep', active: false, completed: false},
            {status: 'Delivered', date: '', desc: 'Order delivered successfully', active: false, completed: false},
          ].map((step, i) => `
          <div class="flex gap-4">
            <div class="flex flex-col items-center">
              <div class="w-4 h-4 rounded-full ${step.completed ? 'bg-green-500' : step.active ? 'bg-frame-accent animate-pulse' : 'bg-frame-border'} flex-shrink-0"></div>
              ${i < 5 ? `<div class="w-0.5 h-12 ${step.completed ? 'bg-green-500' : 'bg-frame-border'}"></div>` : ''}
            </div>
            <div class="pb-8">
              <h4 class="font-heading text-sm font-semibold ${step.completed || step.active ? 'text-frame-text' : 'text-frame-muted'}">${step.status}</h4>
              <p class="text-xs text-frame-muted mt-0.5">${step.date || 'Pending'}</p>
              <p class="text-xs text-frame-muted mt-0.5">${step.desc}</p>
            </div>
          </div>`).join('')}
        </div>
      </div>

      <div class="text-center">
        <p class="text-xs text-frame-muted mb-2">Need help? Contact us anytime.</p>
        <a href="/contact" class="navigate text-frame-accent text-sm font-heading hover:text-frame-accent-light">
          <i class="fas fa-headset mr-1"></i>Contact Support
        </a>
      </div>
    </div>
  </div>
</section>
${footer()}
`
  }
}
