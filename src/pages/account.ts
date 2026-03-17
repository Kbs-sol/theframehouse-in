import { PageContent } from './renderer'
import { navbar, footer } from './components'

export function accountPage(): PageContent {
  return {
    title: 'My Account',
    content: `
${navbar()}
<section class="py-8 px-4 min-h-screen">
  <div class="max-w-5xl mx-auto">
    <!-- Not Signed In -->
    <div id="accountLogin" class="max-w-md mx-auto text-center py-16">
      <i class="fas fa-user-circle text-6xl text-frame-border mb-6"></i>
      <h1 class="font-display text-3xl font-black mb-2">My Account</h1>
      <p class="text-frame-muted mb-8">Sign in to view your orders, wishlist, and more.</p>
      <div class="space-y-3">
        <button class="btn-magnetic w-full bg-white text-gray-800 font-heading font-bold text-sm py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors" onclick="signInWithGoogle()">
          <i class="fab fa-google text-lg"></i> Continue with Google
        </button>
        <div class="relative my-4"><hr class="border-frame-border"><span class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-frame-bg px-3 text-xs text-frame-muted">or</span></div>
        <form onsubmit="return handleEmailLogin(event)" class="space-y-3">
          <input type="email" name="email" placeholder="Email address" required class="w-full bg-frame-surface border border-frame-border rounded-lg px-4 py-3 text-sm text-frame-text placeholder-frame-muted">
          <input type="password" name="password" placeholder="Password" required class="w-full bg-frame-surface border border-frame-border rounded-lg px-4 py-3 text-sm text-frame-text placeholder-frame-muted">
          <button type="submit" class="btn-magnetic w-full bg-frame-accent text-frame-bg font-heading font-bold text-sm py-3 rounded-lg">Sign In</button>
        </form>
        <p class="text-xs text-frame-muted">Don't have an account? <button class="text-frame-accent hover:underline" onclick="showSignUp()">Sign Up</button></p>
      </div>
    </div>

    <!-- Signed In Dashboard -->
    <div id="accountDashboard" class="hidden">
      <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8">
        <div>
          <h1 class="font-display text-3xl font-black">My Account</h1>
          <p class="text-frame-muted text-sm mt-1">Welcome back, <span id="accountName" class="text-frame-accent">User</span></p>
        </div>
        <button class="text-frame-muted text-sm hover:text-red-400 transition-colors mt-2 sm:mt-0" onclick="signOut()">
          <i class="fas fa-sign-out-alt mr-1"></i>Sign Out
        </button>
      </div>

      <!-- Tabs -->
      <div class="flex gap-1 mb-8 overflow-x-auto border-b border-frame-border">
        ${['Orders|fas fa-box', 'Wishlist|fas fa-heart', 'Addresses|fas fa-map-marker-alt', 'Profile|fas fa-user'].map((t, i) => {
          const [name, icon] = t.split('|')
          return `<button class="flex items-center gap-2 px-4 py-3 text-sm font-heading whitespace-nowrap ${i === 0 ? 'text-frame-accent border-b-2 border-frame-accent font-semibold' : 'text-frame-muted hover:text-frame-text'} transition-colors" onclick="switchAccountTab('${name.toLowerCase()}', this)">${name}</button>`
        }).join('')}
      </div>

      <!-- Orders Tab -->
      <div id="tab-orders" class="account-tab">
        <div class="space-y-4" id="ordersList">
          ${Array.from({length: 3}, (_, i) => {
            const statuses = ['Delivered', 'In Transit', 'Processing']
            const colors = ['green-500', 'blue-500', 'yellow-500']
            return `
          <div class="bg-frame-surface border border-frame-border rounded-xl p-5">
            <div class="flex items-center justify-between mb-3">
              <div>
                <span class="font-mono text-xs text-frame-accent">FS-${100000 + i}</span>
                <span class="text-xs text-frame-muted ml-3">Mar ${10 + i}, 2026</span>
              </div>
              <span class="text-xs font-mono font-bold text-${colors[i]} bg-${colors[i]}/10 px-2 py-1 rounded">${statuses[i]}</span>
            </div>
            <div class="flex items-center gap-3">
              <div class="w-16 h-16 bg-frame-surface-2 border border-frame-border rounded-lg flex items-center justify-center"><i class="fas fa-image text-frame-border"></i></div>
              <div class="flex-1"><p class="font-heading text-sm font-semibold text-frame-text">Premium Frame Order</p><p class="text-xs text-frame-muted">${1 + i} item(s)</p></div>
              <span class="font-mono text-sm font-bold text-frame-accent">Rs. ${799 + i * 300}</span>
            </div>
            <div class="flex gap-3 mt-4">
              <a href="/track-order" class="navigate text-xs text-frame-accent font-heading hover:underline"><i class="fas fa-shipping-fast mr-1"></i>Track</a>
              ${i === 0 ? '<button class="text-xs text-frame-muted font-heading hover:text-frame-text"><i class="fas fa-star mr-1"></i>Write Review</button>' : ''}
            </div>
          </div>`
          }).join('')}
        </div>
      </div>

      <!-- Wishlist Tab -->
      <div id="tab-wishlist" class="account-tab hidden">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4" id="wishlistGrid">
          <div class="text-center py-12 col-span-full">
            <i class="fas fa-heart text-4xl text-frame-border mb-4"></i>
            <p class="text-frame-muted text-sm">Your wishlist is empty</p>
            <a href="/shop" class="navigate text-frame-accent text-sm font-heading hover:underline mt-2 inline-block">Browse Frames</a>
          </div>
        </div>
      </div>

      <!-- Addresses Tab -->
      <div id="tab-addresses" class="account-tab hidden">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="bg-frame-surface border border-frame-border rounded-xl p-5">
            <div class="flex items-center justify-between mb-3">
              <span class="text-xs font-mono text-frame-accent bg-frame-accent/10 px-2 py-0.5 rounded">DEFAULT</span>
              <div class="flex gap-2">
                <button class="text-xs text-frame-muted hover:text-frame-text"><i class="fas fa-edit"></i></button>
                <button class="text-xs text-frame-muted hover:text-red-400"><i class="fas fa-trash"></i></button>
              </div>
            </div>
            <p class="font-heading text-sm font-semibold text-frame-text">Home</p>
            <p class="text-xs text-frame-muted mt-1 leading-relaxed">123 Frame Street, Art Colony<br>Mumbai, Maharashtra 400001</p>
          </div>
          <button class="bg-frame-surface border-2 border-dashed border-frame-border rounded-xl p-5 flex items-center justify-center gap-2 text-frame-muted hover:border-frame-accent/50 hover:text-frame-accent transition-colors" onclick="showAddAddressModal()">
            <i class="fas fa-plus"></i>
            <span class="font-heading text-sm">Add New Address</span>
          </button>
        </div>
      </div>

      <!-- Profile Tab -->
      <div id="tab-profile" class="account-tab hidden">
        <div class="max-w-lg">
          <form class="space-y-4" onsubmit="return updateProfile(event)">
            <div>
              <label class="block text-xs text-frame-muted mb-1 font-heading">Full Name</label>
              <input type="text" value="User" class="w-full bg-frame-surface border border-frame-border rounded-lg px-3 py-2.5 text-sm text-frame-text">
            </div>
            <div>
              <label class="block text-xs text-frame-muted mb-1 font-heading">Email</label>
              <input type="email" value="user@example.com" disabled class="w-full bg-frame-surface-2 border border-frame-border rounded-lg px-3 py-2.5 text-sm text-frame-muted">
            </div>
            <div>
              <label class="block text-xs text-frame-muted mb-1 font-heading">Phone</label>
              <input type="tel" placeholder="10-digit mobile number" class="w-full bg-frame-surface border border-frame-border rounded-lg px-3 py-2.5 text-sm text-frame-text">
            </div>
            <button type="submit" class="btn-magnetic bg-frame-accent text-frame-bg font-heading font-bold text-sm px-6 py-2.5 rounded-lg">Save Changes</button>
          </form>
        </div>
      </div>
    </div>
  </div>
</section>
${footer()}
`
  }
}
