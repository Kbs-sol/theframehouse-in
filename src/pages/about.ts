import { PageContent } from './renderer'
import { navbar, footer } from './components'

export function aboutPage(): PageContent {
  return {
    title: 'About Us',
    content: `
${navbar()}
<section class="py-20 px-4">
  <div class="max-w-5xl mx-auto">
    <div class="text-center mb-16 reveal-text">
      <span class="font-mono text-xs text-frame-accent uppercase tracking-[0.3em]">Our Story</span>
      <h1 class="font-display text-5xl sm:text-6xl font-black mt-3">About Frame Store</h1>
      <p class="text-frame-muted text-xl mt-4 max-w-2xl mx-auto">We believe every photograph tells a story. Our job is to give that story the frame it deserves.</p>
    </div>
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
      <div class="aspect-[4/3] bg-frame-surface border border-frame-border rounded-2xl flex items-center justify-center">
        <i class="fas fa-store text-6xl text-frame-border"></i>
      </div>
      <div class="space-y-6 reveal-text">
        <h2 class="font-display text-3xl font-black">Crafted With Passion</h2>
        <p class="text-frame-muted leading-relaxed">Founded in 2024, Frame Store began with a simple mission: to create premium, handcrafted photo frames that transform your cherished moments into timeless art pieces. Every frame that leaves our workshop is made with sustainably sourced materials and meticulous attention to detail.</p>
        <p class="text-frame-muted leading-relaxed">From classic wooden frames to modern minimalist designs, our collection spans over 50 styles — each one designed to complement your photographs and elevate your living spaces.</p>
        <div class="grid grid-cols-3 gap-6 pt-4">
          <div><span class="font-display text-3xl font-black text-frame-accent">2000+</span><p class="text-xs text-frame-muted font-mono mt-1">Happy Customers</p></div>
          <div><span class="font-display text-3xl font-black text-frame-accent">50+</span><p class="text-xs text-frame-muted font-mono mt-1">Frame Styles</p></div>
          <div><span class="font-display text-3xl font-black text-frame-accent">4.9</span><p class="text-xs text-frame-muted font-mono mt-1">Avg. Rating</p></div>
        </div>
      </div>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
      ${[
        {icon: 'fas fa-leaf', title: 'Sustainable Materials', desc: 'We source our wood, bamboo, and materials from certified sustainable suppliers. Every frame is eco-friendly.'},
        {icon: 'fas fa-hand-holding-heart', title: 'Handcrafted Quality', desc: 'Each frame is assembled and finished by skilled artisans. No mass production — just quality craftsmanship.'},
        {icon: 'fas fa-shipping-fast', title: 'Pan-India Delivery', desc: 'We deliver across India with free shipping on orders above Rs. 999. COD available on eligible pincodes.'}
      ].map(item => `
      <div class="bg-frame-surface border border-frame-border rounded-xl p-6 text-center reveal-text">
        <div class="w-14 h-14 rounded-full bg-frame-accent/10 flex items-center justify-center mx-auto mb-4">
          <i class="${item.icon} text-frame-accent text-xl"></i>
        </div>
        <h3 class="font-heading text-lg font-semibold text-frame-text mb-2">${item.title}</h3>
        <p class="text-frame-muted text-sm leading-relaxed">${item.desc}</p>
      </div>`).join('')}
    </div>
  </div>
</section>
${footer()}
`
  }
}

export function contactPage(): PageContent {
  return {
    title: 'Contact Us',
    content: `
${navbar()}
<section class="py-20 px-4">
  <div class="max-w-5xl mx-auto">
    <div class="text-center mb-16">
      <span class="font-mono text-xs text-frame-accent uppercase tracking-[0.3em]">Get In Touch</span>
      <h1 class="font-display text-5xl font-black mt-3">Contact Us</h1>
      <p class="text-frame-muted text-lg mt-4">We'd love to hear from you. Drop us a line anytime.</p>
    </div>
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
      <form class="space-y-5" onsubmit="return handleContactForm(event)">
        <div class="grid grid-cols-2 gap-4">
          <div><label class="block text-xs text-frame-muted mb-1 font-heading">Name *</label><input type="text" required class="w-full bg-frame-surface border border-frame-border rounded-lg px-4 py-3 text-sm text-frame-text"></div>
          <div><label class="block text-xs text-frame-muted mb-1 font-heading">Email *</label><input type="email" required class="w-full bg-frame-surface border border-frame-border rounded-lg px-4 py-3 text-sm text-frame-text"></div>
        </div>
        <div><label class="block text-xs text-frame-muted mb-1 font-heading">Phone</label><input type="tel" class="w-full bg-frame-surface border border-frame-border rounded-lg px-4 py-3 text-sm text-frame-text"></div>
        <div><label class="block text-xs text-frame-muted mb-1 font-heading">Subject *</label>
          <select required class="w-full bg-frame-surface border border-frame-border rounded-lg px-4 py-3 text-sm text-frame-text">
            <option value="">Select a topic</option><option>Order Enquiry</option><option>Custom Frame</option><option>Bulk Order</option><option>Returns</option><option>General</option>
          </select>
        </div>
        <div><label class="block text-xs text-frame-muted mb-1 font-heading">Message *</label><textarea required rows="5" class="w-full bg-frame-surface border border-frame-border rounded-lg px-4 py-3 text-sm text-frame-text resize-none"></textarea></div>
        <button type="submit" class="btn-magnetic bg-frame-accent text-frame-bg font-heading font-bold text-sm px-8 py-3 rounded-lg">Send Message <i class="fas fa-paper-plane ml-2"></i></button>
      </form>
      <div class="space-y-8">
        <div class="bg-frame-surface border border-frame-border rounded-xl p-6 space-y-6">
          <div class="flex items-start gap-4"><div class="w-10 h-10 rounded-lg bg-frame-accent/10 flex items-center justify-center flex-shrink-0"><i class="fas fa-map-marker-alt text-frame-accent"></i></div><div><h4 class="font-heading text-sm font-semibold text-frame-text">Visit Us</h4><p class="text-sm text-frame-muted mt-1">123 Frame Street, Art Colony<br>Mumbai, Maharashtra 400001</p></div></div>
          <div class="flex items-start gap-4"><div class="w-10 h-10 rounded-lg bg-frame-accent/10 flex items-center justify-center flex-shrink-0"><i class="fas fa-envelope text-frame-accent"></i></div><div><h4 class="font-heading text-sm font-semibold text-frame-text">Email</h4><p class="text-sm text-frame-muted mt-1">hello@framestore.in</p></div></div>
          <div class="flex items-start gap-4"><div class="w-10 h-10 rounded-lg bg-frame-accent/10 flex items-center justify-center flex-shrink-0"><i class="fas fa-phone text-frame-accent"></i></div><div><h4 class="font-heading text-sm font-semibold text-frame-text">Phone</h4><p class="text-sm text-frame-muted mt-1">+91 98765 43210</p></div></div>
          <div class="flex items-start gap-4"><div class="w-10 h-10 rounded-lg bg-frame-accent/10 flex items-center justify-center flex-shrink-0"><i class="fab fa-whatsapp text-frame-accent"></i></div><div><h4 class="font-heading text-sm font-semibold text-frame-text">WhatsApp</h4><p class="text-sm text-frame-muted mt-1">+91 98765 43210</p></div></div>
        </div>
        <div class="bg-frame-surface border border-frame-border rounded-xl p-6"><h4 class="font-heading text-sm font-semibold text-frame-text mb-2">Business Hours</h4><div class="text-sm text-frame-muted space-y-1"><p>Mon – Sat: 10:00 AM – 7:00 PM IST</p><p>Sunday: Closed</p></div></div>
      </div>
    </div>
  </div>
</section>
${footer()}
`
  }
}
