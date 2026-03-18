import { PageContent } from './renderer'

const adminSidebar = (active: string) => `
<aside class="w-64 bg-frame-surface border-r border-frame-border min-h-screen py-6 px-4 flex-shrink-0 hidden lg:block admin-sidebar">
  <div class="flex items-center gap-3 mb-8 px-2">
    <span class="text-xl">🖼</span>
    <div>
      <span class="font-display text-sm font-bold text-frame-text">FRAME</span>
      <span class="font-display text-sm font-bold text-frame-accent">STORE</span>
      <span class="block text-[9px] font-mono text-frame-muted">Admin Panel</span>
    </div>
  </div>
  <nav class="space-y-1">
    ${[
      {id:'dashboard', icon:'fas fa-chart-pie', label:'Dashboard'},
      {id:'products', icon:'fas fa-box', label:'Products'},
      {id:'categories', icon:'fas fa-tags', label:'Categories'},
      {id:'orders', icon:'fas fa-shopping-bag', label:'Orders'},
      {id:'customers', icon:'fas fa-users', label:'Customers'},
      {id:'coupons', icon:'fas fa-ticket-alt', label:'Coupons'},
      {id:'leads', icon:'fas fa-magnet', label:'Leads'},
      {id:'content', icon:'fas fa-edit', label:'Content'},
      {id:'shipping', icon:'fas fa-truck', label:'Shipping'},
      {id:'analytics', icon:'fas fa-chart-bar', label:'Analytics'},
      {id:'settings', icon:'fas fa-cog', label:'Settings'},
    ].map(item => `
    <a href="/admin/${item.id}" class="navigate flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-heading transition-colors ${active === item.id ? 'active bg-frame-surface-2 text-frame-accent border-l-3 border-frame-accent font-semibold' : 'text-frame-muted hover:text-frame-text hover:bg-frame-surface-2'}">
      <i class="${item.icon} w-5 text-center text-xs"></i>${item.label}
    </a>`).join('')}
  </nav>
  <div class="mt-8 px-2">
    <a href="/" class="navigate flex items-center gap-2 text-xs text-frame-muted hover:text-frame-accent transition-colors">
      <i class="fas fa-external-link-alt"></i>View Store
    </a>
  </div>
</aside>`

const dashboardContent = () => `
<div class="space-y-8">
  <div class="flex items-center justify-between">
    <h1 class="font-display text-3xl font-black">Dashboard</h1>
    <span class="text-xs text-frame-muted font-mono">Last updated: Just now</span>
  </div>
  <!-- KPIs -->
  <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
    ${[
      {label:'Total Revenue', value:'Rs. 1,24,500', change:'+12.5%', icon:'fas fa-rupee-sign', color:'text-green-500'},
      {label:'Orders', value:'156', change:'+8.3%', icon:'fas fa-shopping-bag', color:'text-blue-500'},
      {label:'Customers', value:'89', change:'+15.2%', icon:'fas fa-users', color:'text-purple-500'},
      {label:'Avg. Order Value', value:'Rs. 798', change:'+3.1%', icon:'fas fa-chart-line', color:'text-frame-accent'}
    ].map(kpi => `
    <div class="bg-frame-surface border border-frame-border rounded-xl p-5">
      <div class="flex items-center justify-between mb-3">
        <span class="text-xs text-frame-muted font-heading">${kpi.label}</span>
        <i class="${kpi.icon} ${kpi.color}"></i>
      </div>
      <span class="font-display text-2xl font-black text-frame-text">${kpi.value}</span>
      <span class="text-xs ${kpi.color} font-mono ml-2">${kpi.change}</span>
    </div>`).join('')}
  </div>
  <!-- Charts Placeholder -->
  <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
    <div class="bg-frame-surface border border-frame-border rounded-xl p-6">
      <h3 class="font-heading text-sm font-semibold text-frame-text mb-4">Revenue (Last 30 Days)</h3>
      <div class="h-64 flex items-end gap-1" id="revenueChart">
        ${Array.from({length: 30}, (_, i) => {
          const h = 20 + Math.random() * 80
          return `<div class="flex-1 bg-frame-accent/30 hover:bg-frame-accent transition-colors rounded-t cursor-pointer" style="height:${h}%" title="Day ${i+1}"></div>`
        }).join('')}
      </div>
    </div>
    <div class="bg-frame-surface border border-frame-border rounded-xl p-6">
      <h3 class="font-heading text-sm font-semibold text-frame-text mb-4">Orders by Status</h3>
      <div class="space-y-4">
        ${[
          {label:'Pending', count:12, pct:15, color:'bg-yellow-500'},
          {label:'Processing', count:28, pct:35, color:'bg-blue-500'},
          {label:'Shipped', count:18, pct:22, color:'bg-purple-500'},
          {label:'Delivered', count:89, pct:70, color:'bg-green-500'},
          {label:'Cancelled', count:9, pct:8, color:'bg-red-500'}
        ].map(s => `
        <div>
          <div class="flex justify-between text-xs mb-1"><span class="text-frame-muted">${s.label}</span><span class="font-mono text-frame-text">${s.count}</span></div>
          <div class="h-2 bg-frame-surface-2 rounded-full overflow-hidden"><div class="${s.color} h-full rounded-full" style="width:${s.pct}%"></div></div>
        </div>`).join('')}
      </div>
    </div>
  </div>
  <!-- Low Stock Alerts -->
  <div class="bg-frame-surface border border-frame-border rounded-xl p-6">
    <h3 class="font-heading text-sm font-semibold text-frame-text mb-4"><i class="fas fa-exclamation-triangle text-yellow-500 mr-2"></i>Low Stock Alerts</h3>
    <div class="space-y-2">
      ${[
        {name:'Rosewood Classic 8x10', stock:3},
        {name:'Nordic White 6x8', stock:5},
        {name:'Brass Vintage A3', stock:2}
      ].map(p => `
      <div class="flex items-center justify-between py-2 border-b border-frame-border last:border-0">
        <span class="text-sm text-frame-text">${p.name}</span>
        <span class="text-xs font-mono text-red-400 bg-red-400/10 px-2 py-1 rounded">${p.stock} left</span>
      </div>`).join('')}
    </div>
  </div>
  <!-- Recent Orders -->
  <div class="bg-frame-surface border border-frame-border rounded-xl p-6">
    <div class="flex items-center justify-between mb-4">
      <h3 class="font-heading text-sm font-semibold text-frame-text">Recent Orders</h3>
      <a href="/admin/orders" class="navigate text-xs text-frame-accent">View All</a>
    </div>
    <div class="overflow-x-auto">
      <table class="w-full text-sm">
        <thead><tr class="border-b border-frame-border">
          <th class="text-left py-2 text-xs text-frame-muted font-heading">Order ID</th>
          <th class="text-left py-2 text-xs text-frame-muted font-heading">Customer</th>
          <th class="text-left py-2 text-xs text-frame-muted font-heading">Amount</th>
          <th class="text-left py-2 text-xs text-frame-muted font-heading">Status</th>
          <th class="text-left py-2 text-xs text-frame-muted font-heading">Date</th>
        </tr></thead>
        <tbody>
          ${Array.from({length: 5}, (_, i) => {
            const statuses = ['Delivered', 'Shipped', 'Processing', 'Pending', 'Delivered']
            const colors = ['green', 'purple', 'blue', 'yellow', 'green']
            return `<tr class="border-b border-frame-border/50 hover:bg-frame-surface-2"><td class="py-3 font-mono text-frame-accent">FS-${100000+i}</td><td class="py-3 text-frame-text">Customer ${i+1}</td><td class="py-3 font-mono">Rs. ${599+i*200}</td><td class="py-3"><span class="text-xs font-mono text-${colors[i]}-500 bg-${colors[i]}-500/10 px-2 py-0.5 rounded">${statuses[i]}</span></td><td class="py-3 text-frame-muted">Mar ${15-i}, 2026</td></tr>`
          }).join('')}
        </tbody>
      </table>
    </div>
  </div>
</div>`

const productsContent = () => `
<div class="space-y-6">
  <div class="flex items-center justify-between">
    <h1 class="font-display text-3xl font-black">Products</h1>
    <div class="flex gap-3">
      <button class="bg-frame-surface-2 border border-frame-border text-frame-muted text-xs font-heading px-4 py-2 rounded-lg hover:text-frame-text transition-colors" onclick="showBulkImportModal()"><i class="fas fa-file-csv mr-2"></i>CSV Import</button>
      <button class="bg-frame-accent text-frame-bg text-xs font-heading font-bold px-4 py-2 rounded-lg hover:bg-frame-accent-light transition-colors" onclick="showAddProductModal()"><i class="fas fa-plus mr-2"></i>Add Product</button>
    </div>
  </div>
  <div class="flex gap-3 mb-4">
    <input type="text" placeholder="Search products..." class="flex-1 bg-frame-surface border border-frame-border rounded-lg px-4 py-2 text-sm text-frame-text placeholder-frame-muted">
    <select class="bg-frame-surface border border-frame-border rounded-lg px-3 py-2 text-sm text-frame-muted"><option>All Categories</option><option>Classic</option><option>Modern</option><option>Vintage</option></select>
    <select class="bg-frame-surface border border-frame-border rounded-lg px-3 py-2 text-sm text-frame-muted"><option>All Status</option><option>Active</option><option>Draft</option><option>Out of Stock</option></select>
  </div>
  <div class="bg-frame-surface border border-frame-border rounded-xl overflow-hidden">
    <table class="w-full text-sm">
      <thead><tr class="border-b border-frame-border bg-frame-surface-2">
        <th class="text-left p-3 text-xs text-frame-muted font-heading"><input type="checkbox" class="accent-[#C8A96E]"></th>
        <th class="text-left p-3 text-xs text-frame-muted font-heading">Product</th>
        <th class="text-left p-3 text-xs text-frame-muted font-heading">Category</th>
        <th class="text-left p-3 text-xs text-frame-muted font-heading">Price</th>
        <th class="text-left p-3 text-xs text-frame-muted font-heading">Stock</th>
        <th class="text-left p-3 text-xs text-frame-muted font-heading">Status</th>
        <th class="text-left p-3 text-xs text-frame-muted font-heading">Actions</th>
      </tr></thead>
      <tbody id="productsTable">
        ${Array.from({length: 8}, (_, i) => {
          const names = ['Rosewood Classic', 'Nordic White', 'Brass Vintage', 'Shadow Box', 'Walnut Prime', 'Ivory Minimal', 'Bamboo Zen', 'Metro Black']
          const cats = ['Classic', 'Modern', 'Vintage', 'Modern', 'Classic', 'Modern', 'Floating', 'Modern']
          const prices = [799, 599, 1299, 899, 649, 449, 999, 549]
          const stocks = [45, 5, 12, 30, 3, 50, 18, 25]
          return `
        <tr class="border-b border-frame-border/50 hover:bg-frame-surface-2">
          <td class="p-3"><input type="checkbox" class="accent-[#C8A96E]"></td>
          <td class="p-3"><div class="flex items-center gap-3"><div class="w-10 h-10 bg-frame-surface-2 border border-frame-border rounded flex items-center justify-center"><i class="fas fa-image text-xs text-frame-border"></i></div><span class="font-heading font-semibold text-frame-text">${names[i]}</span></div></td>
          <td class="p-3 text-frame-muted">${cats[i]}</td>
          <td class="p-3 font-mono text-frame-accent">Rs. ${prices[i]}</td>
          <td class="p-3 font-mono ${stocks[i] < 10 ? 'text-red-400' : 'text-frame-text'}">${stocks[i]}</td>
          <td class="p-3"><span class="text-xs font-mono text-green-500 bg-green-500/10 px-2 py-0.5 rounded">Active</span></td>
          <td class="p-3"><div class="flex gap-2"><button class="text-frame-muted hover:text-frame-accent text-xs"><i class="fas fa-edit"></i></button><button class="text-frame-muted hover:text-red-400 text-xs"><i class="fas fa-trash"></i></button></div></td>
        </tr>`
        }).join('')}
      </tbody>
    </table>
  </div>
</div>`

const ordersContent = () => `
<div class="space-y-6">
  <div class="flex items-center justify-between">
    <h1 class="font-display text-3xl font-black">Orders</h1>
    <div class="flex gap-3">
      <button class="bg-frame-surface-2 border border-frame-border text-frame-muted text-xs font-heading px-4 py-2 rounded-lg"><i class="fas fa-download mr-2"></i>Export</button>
      <select class="bg-frame-surface border border-frame-border rounded-lg px-3 py-2 text-xs text-frame-muted"><option>All Status</option><option>Pending</option><option>Processing</option><option>Shipped</option><option>Delivered</option><option>Cancelled</option></select>
    </div>
  </div>
  <div class="bg-frame-surface border border-frame-border rounded-xl overflow-x-auto">
    <table class="w-full text-sm">
      <thead><tr class="border-b border-frame-border bg-frame-surface-2">
        <th class="text-left p-3 text-xs text-frame-muted font-heading">Order ID</th>
        <th class="text-left p-3 text-xs text-frame-muted font-heading">Customer</th>
        <th class="text-left p-3 text-xs text-frame-muted font-heading">Items</th>
        <th class="text-left p-3 text-xs text-frame-muted font-heading">Amount</th>
        <th class="text-left p-3 text-xs text-frame-muted font-heading">Payment</th>
        <th class="text-left p-3 text-xs text-frame-muted font-heading">Status</th>
        <th class="text-left p-3 text-xs text-frame-muted font-heading">Shipping</th>
        <th class="text-left p-3 text-xs text-frame-muted font-heading">Actions</th>
      </tr></thead>
      <tbody>
        ${Array.from({length: 10}, (_, i) => {
          const statuses = ['Pending','Processing','Shipped','Delivered','Delivered','Shipped','Processing','Cancelled','Delivered','Pending']
          const colors = ['yellow','blue','purple','green','green','purple','blue','red','green','yellow']
          const payments = ['Online','COD','Online','Online','COD','Online','Online','Online','COD','Online']
          return `
        <tr class="border-b border-frame-border/50 hover:bg-frame-surface-2">
          <td class="p-3 font-mono text-frame-accent">FS-${100000+i}</td>
          <td class="p-3 text-frame-text">Customer ${i+1}</td>
          <td class="p-3 text-frame-muted">${1+i%3} items</td>
          <td class="p-3 font-mono">Rs. ${599+i*150}</td>
          <td class="p-3"><span class="text-xs text-frame-muted">${payments[i]}</span></td>
          <td class="p-3"><span class="text-xs font-mono text-${colors[i]}-500 bg-${colors[i]}-500/10 px-2 py-0.5 rounded">${statuses[i]}</span></td>
          <td class="p-3"><span class="text-xs text-frame-muted">${statuses[i]==='Shipped'||statuses[i]==='Delivered'?'AWB: 123456'+i:'—'}</span></td>
          <td class="p-3"><div class="flex gap-2">
            <button class="text-frame-muted hover:text-frame-accent text-xs" title="View"><i class="fas fa-eye"></i></button>
            ${statuses[i]==='Processing'?'<button class="text-frame-muted hover:text-green-500 text-xs" title="Ship"><i class="fas fa-shipping-fast"></i></button>':''}
            ${statuses[i]==='Shipped'?'<button class="text-frame-muted hover:text-blue-500 text-xs" title="Label"><i class="fas fa-file-alt"></i></button>':''}
          </div></td>
        </tr>`
        }).join('')}
      </tbody>
    </table>
  </div>
</div>`

const genericAdminContent = (section: string) => {
  const titles: Record<string, string> = {
    categories: 'Categories', customers: 'Customers', coupons: 'Coupons',
    leads: 'Leads', content: 'Content', shipping: 'Shipping Zones',
    analytics: 'Analytics', settings: 'Settings'
  }
  const title = titles[section] || section
  
  const sections: Record<string, string> = {
    categories: `
      <div class="flex items-center justify-between mb-6"><h1 class="font-display text-3xl font-black">${title}</h1>
      <button class="bg-frame-accent text-frame-bg text-xs font-heading font-bold px-4 py-2 rounded-lg" onclick="showAddCategoryModal()"><i class="fas fa-plus mr-2"></i>Add Category</button></div>
      <div class="grid grid-cols-2 md:grid-cols-3 gap-4">${['Classic Wooden|24 products', 'Modern Minimal|18 products', 'Vintage|12 products', 'Gallery Walls|8 products', 'Collage|15 products', 'Floating|10 products'].map(c => { const [name, count] = c.split('|'); return `<div class="bg-frame-surface border border-frame-border rounded-xl p-5 hover:border-frame-accent/30 transition-colors"><div class="flex items-center justify-between mb-2"><h3 class="font-heading text-sm font-semibold text-frame-text">${name}</h3><div class="flex gap-2"><button class="text-frame-muted hover:text-frame-accent text-xs"><i class="fas fa-edit"></i></button><button class="text-frame-muted hover:text-red-400 text-xs"><i class="fas fa-trash"></i></button></div></div><span class="text-xs text-frame-muted font-mono">${count}</span></div>`}).join('')}</div>`,
    
    customers: `
      <h1 class="font-display text-3xl font-black mb-6">${title}</h1>
      <div class="bg-frame-surface border border-frame-border rounded-xl overflow-hidden"><table class="w-full text-sm"><thead><tr class="border-b border-frame-border bg-frame-surface-2"><th class="text-left p-3 text-xs text-frame-muted font-heading">Name</th><th class="text-left p-3 text-xs text-frame-muted font-heading">Email</th><th class="text-left p-3 text-xs text-frame-muted font-heading">Orders</th><th class="text-left p-3 text-xs text-frame-muted font-heading">Spent</th><th class="text-left p-3 text-xs text-frame-muted font-heading">Joined</th></tr></thead><tbody>${Array.from({length:8},(_, i)=>`<tr class="border-b border-frame-border/50 hover:bg-frame-surface-2"><td class="p-3 text-frame-text">Customer ${i+1}</td><td class="p-3 text-frame-muted font-mono text-xs">user${i+1}@email.com</td><td class="p-3 font-mono">${1+i*2}</td><td class="p-3 font-mono text-frame-accent">Rs. ${799+i*500}</td><td class="p-3 text-frame-muted text-xs">Mar ${i+1}, 2026</td></tr>`).join('')}</tbody></table></div>`,
    
    coupons: `
      <div class="flex items-center justify-between mb-6"><h1 class="font-display text-3xl font-black">${title}</h1>
      <button class="bg-frame-accent text-frame-bg text-xs font-heading font-bold px-4 py-2 rounded-lg"><i class="fas fa-plus mr-2"></i>Add Coupon</button></div>
      <div class="bg-frame-surface border border-frame-border rounded-xl overflow-hidden"><table class="w-full text-sm"><thead><tr class="border-b border-frame-border bg-frame-surface-2"><th class="text-left p-3 text-xs text-frame-muted font-heading">Code</th><th class="text-left p-3 text-xs text-frame-muted font-heading">Type</th><th class="text-left p-3 text-xs text-frame-muted font-heading">Value</th><th class="text-left p-3 text-xs text-frame-muted font-heading">Uses</th><th class="text-left p-3 text-xs text-frame-muted font-heading">Expiry</th><th class="text-left p-3 text-xs text-frame-muted font-heading">Status</th></tr></thead><tbody>${[{code:'WELCOME15',type:'Percentage',val:'15%',uses:'45/100',exp:'Apr 30, 2026',active:true},{code:'FLAT200',type:'Fixed',val:'Rs. 200',uses:'12/50',exp:'Mar 31, 2026',active:true},{code:'SUMMER10',type:'Percentage',val:'10%',uses:'0/200',exp:'Jun 30, 2026',active:false}].map(c=>`<tr class="border-b border-frame-border/50"><td class="p-3 font-mono text-frame-accent font-bold">${c.code}</td><td class="p-3 text-frame-muted">${c.type}</td><td class="p-3 font-mono text-frame-text">${c.val}</td><td class="p-3 text-frame-muted font-mono">${c.uses}</td><td class="p-3 text-frame-muted">${c.exp}</td><td class="p-3"><span class="text-xs font-mono ${c.active?'text-green-500 bg-green-500/10':'text-frame-muted bg-frame-surface-2'} px-2 py-0.5 rounded">${c.active?'Active':'Draft'}</span></td></tr>`).join('')}</tbody></table></div>`,

    leads: `
      <div class="flex items-center justify-between mb-6"><h1 class="font-display text-3xl font-black">${title}</h1>
      <div class="flex gap-3"><button class="bg-frame-surface-2 border border-frame-border text-frame-muted text-xs font-heading px-4 py-2 rounded-lg"><i class="fas fa-download mr-2"></i>Export CSV</button></div></div>
      <div class="bg-frame-surface border border-frame-border rounded-xl overflow-hidden"><table class="w-full text-sm"><thead><tr class="border-b border-frame-border bg-frame-surface-2"><th class="text-left p-3 text-xs text-frame-muted font-heading">Name</th><th class="text-left p-3 text-xs text-frame-muted font-heading">Email</th><th class="text-left p-3 text-xs text-frame-muted font-heading">Phone</th><th class="text-left p-3 text-xs text-frame-muted font-heading">Source</th><th class="text-left p-3 text-xs text-frame-muted font-heading">Contacted</th><th class="text-left p-3 text-xs text-frame-muted font-heading">Date</th></tr></thead><tbody>${Array.from({length:6},(_, i)=>`<tr class="border-b border-frame-border/50"><td class="p-3 text-frame-text">Lead ${i+1}</td><td class="p-3 text-frame-muted font-mono text-xs">lead${i+1}@email.com</td><td class="p-3 font-mono text-xs text-frame-muted">+91 98765 432${10+i}</td><td class="p-3 text-xs text-frame-muted">${['Newsletter','Lead Magnet','Contact Form','Newsletter','Lead Magnet','Footer'][i]}</td><td class="p-3"><button class="text-xs font-mono ${i<3?'text-green-500':'text-yellow-500'}">${i<3?'Yes':'No'}</button></td><td class="p-3 text-frame-muted text-xs">Mar ${15-i}, 2026</td></tr>`).join('')}</tbody></table></div>`,

    content: `
      <h1 class="font-display text-3xl font-black mb-6">${title}</h1>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="bg-frame-surface border border-frame-border rounded-xl p-6"><h3 class="font-heading font-semibold text-frame-text mb-4"><i class="fas fa-image text-frame-accent mr-2"></i>Banners</h3><div class="space-y-3">${['Hero Banner','Category Banner','Sale Banner'].map(b=>`<div class="flex items-center justify-between p-3 bg-frame-surface-2 rounded-lg"><span class="text-sm text-frame-text">${b}</span><button class="text-xs text-frame-accent hover:underline">Edit</button></div>`).join('')}<button class="w-full text-xs text-frame-muted border border-dashed border-frame-border rounded-lg py-3 hover:border-frame-accent/50 transition-colors"><i class="fas fa-plus mr-1"></i>Add Banner</button></div></div>
        <div class="bg-frame-surface border border-frame-border rounded-xl p-6"><h3 class="font-heading font-semibold text-frame-text mb-4"><i class="fas fa-newspaper text-frame-accent mr-2"></i>Blog Posts</h3><div class="space-y-3">${['10 Ways to Style a Gallery Wall','The Art of Choosing the Right Frame','Behind the Craft'].map(b=>`<div class="flex items-center justify-between p-3 bg-frame-surface-2 rounded-lg"><span class="text-sm text-frame-text truncate">${b}</span><button class="text-xs text-frame-accent hover:underline">Edit</button></div>`).join('')}<button class="w-full text-xs text-frame-muted border border-dashed border-frame-border rounded-lg py-3 hover:border-frame-accent/50 transition-colors"><i class="fas fa-plus mr-1"></i>Add Post</button></div></div>
      </div>`,

    shipping: `
      <div class="flex items-center justify-between mb-6"><h1 class="font-display text-3xl font-black">${title}</h1>
      <button class="bg-frame-accent text-frame-bg text-xs font-heading font-bold px-4 py-2 rounded-lg"><i class="fas fa-plus mr-2"></i>Add Zone</button></div>
      <div class="space-y-4">${[{zone:'Metro Cities',areas:'Mumbai, Delhi, Bangalore, Chennai, Hyderabad, Kolkata',rate:'Free (above Rs. 999) / Rs. 49',days:'3-5'},{zone:'Rest of India',areas:'All other serviceable pincodes',rate:'Free (above Rs. 1499) / Rs. 79',days:'5-7'},{zone:'Remote Areas',areas:'Northeast, J&K, Ladakh, Andaman',rate:'Rs. 149',days:'7-10'}].map(z=>`<div class="bg-frame-surface border border-frame-border rounded-xl p-5"><div class="flex items-center justify-between mb-2"><h3 class="font-heading text-sm font-semibold text-frame-text">${z.zone}</h3><button class="text-xs text-frame-accent hover:underline">Edit</button></div><p class="text-xs text-frame-muted mb-1">${z.areas}</p><div class="flex gap-4 text-xs"><span class="text-frame-muted">Rate: <span class="text-frame-text">${z.rate}</span></span><span class="text-frame-muted">Delivery: <span class="text-frame-text">${z.days} days</span></span></div></div>`).join('')}</div>`,

    analytics: `
      <h1 class="font-display text-3xl font-black mb-6">${title}</h1>
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">${[{l:'Page Views',v:'12,456',c:'+18%'},{l:'Conversion Rate',v:'3.2%',c:'+0.5%'},{l:'Avg Session',v:'4m 32s',c:'+12%'},{l:'Bounce Rate',v:'38%',c:'-5%'}].map(k=>`<div class="bg-frame-surface border border-frame-border rounded-xl p-5"><span class="text-xs text-frame-muted">${k.l}</span><div class="mt-2"><span class="font-display text-2xl font-black text-frame-text">${k.v}</span><span class="text-xs text-green-500 font-mono ml-2">${k.c}</span></div></div>`).join('')}</div>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div class="bg-frame-surface border border-frame-border rounded-xl p-6"><h3 class="font-heading text-sm font-semibold text-frame-text mb-4">Top Products</h3><div class="space-y-3">${['Rosewood Classic|Rs. 32,000|42 sold','Nordic White|Rs. 24,500|35 sold','Brass Vintage|Rs. 18,200|14 sold'].map(p=>{const[n,r,s]=p.split('|');return`<div class="flex items-center justify-between p-3 bg-frame-surface-2 rounded-lg"><span class="text-sm text-frame-text">${n}</span><div class="text-right"><span class="font-mono text-xs text-frame-accent">${r}</span><span class="text-xs text-frame-muted block">${s}</span></div></div>`}).join('')}</div></div>
        <div class="bg-frame-surface border border-frame-border rounded-xl p-6"><h3 class="font-heading text-sm font-semibold text-frame-text mb-4">Abandoned Carts</h3><div class="text-center py-8"><span class="font-display text-4xl font-black text-yellow-500">23</span><p class="text-sm text-frame-muted mt-2">carts abandoned this week</p><p class="text-xs text-frame-muted mt-1">Potential revenue: Rs. 18,400</p></div></div>
      </div>`,

    settings: `
      <h1 class="font-display text-3xl font-black mb-6">${title}</h1>
      <div class="max-w-2xl space-y-6">
        <div class="bg-frame-surface border border-frame-border rounded-xl p-6"><h3 class="font-heading text-sm font-semibold text-frame-text mb-4"><i class="fas fa-store text-frame-accent mr-2"></i>Store Information</h3><form class="space-y-4"><div><label class="block text-xs text-frame-muted mb-1">Store Name</label><input type="text" value="Frame Store" class="w-full bg-frame-surface-2 border border-frame-border rounded-lg px-3 py-2 text-sm text-frame-text"></div><div><label class="block text-xs text-frame-muted mb-1">Store Email</label><input type="email" value="hello@framestore.in" class="w-full bg-frame-surface-2 border border-frame-border rounded-lg px-3 py-2 text-sm text-frame-text"></div><div><label class="block text-xs text-frame-muted mb-1">Phone</label><input type="tel" value="+91 98765 43210" class="w-full bg-frame-surface-2 border border-frame-border rounded-lg px-3 py-2 text-sm text-frame-text"></div><button type="button" class="bg-frame-accent text-frame-bg text-xs font-heading font-bold px-6 py-2 rounded-lg">Save</button></form></div>
        <div class="bg-frame-surface border border-frame-border rounded-xl p-6"><h3 class="font-heading text-sm font-semibold text-frame-text mb-4"><i class="fas fa-key text-frame-accent mr-2"></i>API Keys (Environment Variables)</h3><div class="space-y-3 text-sm">${['SUPABASE_URL','SUPABASE_ANON_KEY','CASHFREE_APP_ID','SHIPROCKET_EMAIL'].map(k=>`<div class="flex items-center justify-between p-3 bg-frame-surface-2 rounded-lg"><span class="font-mono text-xs text-frame-muted">${k}</span><span class="text-xs text-green-500"><i class="fas fa-check-circle mr-1"></i>Set via env</span></div>`).join('')}</div><p class="text-xs text-frame-muted mt-3"><i class="fas fa-info-circle mr-1"></i>Secrets are managed via Cloudflare dashboard or wrangler CLI.</p></div>
      </div>`
  }
  return sections[section] || `<h1 class="font-display text-3xl font-black mb-6">${title}</h1><p class="text-frame-muted">Section content coming soon.</p>`
}

export function adminPage(section: string = 'dashboard'): PageContent {
  return {
    title: 'Admin Control Center',
    includeAdmin: true,
    content: `
<div id="adminAuthGate" class="min-h-screen bg-frame-bg flex items-center justify-center p-4">
  <div class="max-w-md w-full bg-frame-surface border border-frame-border rounded-2xl p-10 shadow-2xl relative overflow-hidden">
    <div class="absolute top-0 left-0 w-full h-1.5 bg-frame-accent"></div>
    <div class="text-center mb-8">
      <span class="text-4xl mb-4 block">🔒</span>
      <h2 class="font-display text-2xl font-black text-frame-text">Admin Secure Access</h2>
      <p class="text-frame-muted text-sm mt-1">Please enter your authorization key</p>
    </div>
    <form class="space-y-4" onsubmit="return handleAdminAuth(event)">
      <div>
        <input type="password" id="adminPass" placeholder="••••••••" required
          class="w-full bg-frame-surface-2 border border-frame-border rounded-lg px-4 py-3 text-frame-text placeholder-frame-muted text-center tracking-widest focus:border-frame-accent transition-colors">
      </div>
      <button type="submit" class="w-full bg-frame-accent text-frame-bg font-heading font-black py-4 rounded-lg hover:bg-frame-accent-light transition-all shadow-lg shadow-frame-accent/20">
        Unlock Dashboard
      </button>
    </form>
    <p class="text-[9px] text-frame-muted mt-8 text-center uppercase tracking-widest font-mono">Restricted Area &bull; Monitoring Active</p>
  </div>
</div>

<div id="adminPanelWrapper" class="hidden">
  <div class="flex min-h-screen">
    ${adminSidebar(section)}
    <!-- Main Content -->
    <main class="flex-1 p-6 lg:p-8 overflow-x-hidden">
      <!-- Mobile Admin Header -->
      <div class="lg:hidden flex items-center justify-between mb-6">
        <div class="flex items-center gap-3">
          <span class="text-xl">🖼</span>
          <span class="font-display text-sm font-bold text-frame-text">Admin</span>
        </div>
        <button class="text-frame-muted" onclick="toggleAdminMobileMenu()"><i class="fas fa-bars text-xl"></i></button>
      </div>
      <!-- Mobile Admin Nav -->
      <div class="hidden lg:hidden mb-6 overflow-x-auto" id="adminMobileMenu">
        <div class="flex gap-2 pb-2">
          ${['dashboard','products','categories','orders','customers','coupons','leads','content','shipping','analytics','settings'].map(s => `<a href="/admin/${s}" class="navigate whitespace-nowrap text-xs font-heading px-3 py-1.5 rounded-full ${section === s ? 'bg-frame-accent text-frame-bg' : 'bg-frame-surface border border-frame-border text-frame-muted'}">${s.charAt(0).toUpperCase()+s.slice(1)}</a>`).join('')}
        </div>
      </div>
      <div id="adminInnerContent">
        ${(() => {
          switch(section) {
            case 'dashboard': return dashboardContent();
            case 'products': return productsContent();
            case 'orders': return ordersContent();
            default: return genericAdminContent(section);
          }
        })()}
      </div>
  <script>
// ═══════════════════════════════════════
//  ADMIN SCRIPTS & DYNAMIC CONTENT
// ═══════════════════════════════════════

function showBulkImportModal() {
  const modal = document.createElement('div');
  modal.id = 'bulkImportModal';
  modal.className = 'modal-backdrop';
  modal.innerHTML = '<div class="modal-content p-8 relative">' +
      '<button onclick="this.closest(\'.modal-backdrop\').remove()" class="absolute top-4 right-4 text-frame-muted hover:text-frame-text"><i class="fas fa-times"></i></button>' +
      '<h2 class="font-display text-2xl font-black mb-2">Bulk Import Products</h2>' +
      '<p class="text-xs text-frame-muted mb-6">Upload a CSV file with columns: name, slug, description, price, sale_price, stock_qty, category_id</p>' +
      '<div class="space-y-4">' +
        '<div class="border-2 border-dashed border-frame-border rounded-xl p-10 text-center hover:border-frame-accent/50 transition-colors" id="dropZone">' +
          '<i class="fas fa-cloud-upload-alt text-4xl text-frame-muted mb-4 block"></i>' +
          '<span class="text-sm text-frame-muted">Drag and drop your CSV here, or</span>' +
          '<label class="text-frame-accent cursor-pointer ml-1 hover:underline">browse' +
            '<input type="file" id="csvFileInput" accept=".csv" class="hidden" onchange="handleFileSelect(event)">' +
          '</label>' +
        '</div>' +
        '<div id="importStats" class="hidden bg-frame-surface-2 p-4 rounded-lg border border-frame-border text-xs space-y-1 font-mono"></div>' +
        '<button id="startImportBtn" disabled onclick="processImport()" class="w-full bg-frame-accent text-frame-bg font-heading font-black py-3 rounded-lg opacity-50 cursor-not-allowed transition-all">Start Import</button>' +
      '</div>' +
    '</div>';
  document.body.appendChild(modal);
}

let pendingImportData = [];

function handleFileSelect(e) {
  const file = e.target.files[0];
  if (!file) return;
  
  const reader = new FileReader();
  reader.onload = (event) => {
    const text = event.target.result;
    const lines = text.split(\'\n\').filter(l => l.trim().length > 0);
    const headers = lines[0].split(\',\').map(h => h.trim().toLowerCase());
    
    pendingImportData = lines.slice(1).map(line => {
      const values = line.split(\',\').map(v => v.trim());
      const obj = {};
      headers.forEach((h, i) => obj[h] = values[i]);
      return obj;
    });

    const stats = document.getElementById(\'importStats\');
    const btn = document.getElementById(\'startImportBtn\');
    if (stats && btn) {
      stats.classList.remove(\'hidden\');
      stats.innerHTML = \'<div>File parsed: \' + file.name + \'</div><div>Rows found: \' + pendingImportData.length + \'</div>\';
      btn.disabled = false;
      btn.classList.remove(\'opacity-50\', \'cursor-not-allowed\');
    }
  };
  reader.readAsText(file);
}

async function processImport() {
  const btn = document.getElementById(\'startImportBtn\');
  if (btn) { btn.disabled = true; btn.innerHTML = \'<i class="fas fa-spinner fa-spin mr-2"></i>Importing...\'; }
  
  let success = 0;
  let fail = 0;

  for (const item of pendingImportData) {
    try {
      const res = await fetch(\'/api/products\', {
        method: \'POST\',
        headers: { \'Content-Type\': \'application/json\' },
        body: JSON.stringify({
          name: item.name,
          slug: item.slug || item.name.toLowerCase().replace(/\\s+/g, \'-\'),
          description: item.description || \'\',
          price: parseFloat(item.price),
          sale_price: item.sale_price ? parseFloat(item.sale_price) : null,
          stock_qty: parseInt(item.stock_qty) || 0,
          category_id: parseInt(item.category_id) || null
        })
      });
      if (res.ok) success++; else fail++;
    } catch { fail++; }
  }

  if (typeof showToast === \'function\') showToast(\'Import complete: \' + success + \' success, \' + fail + \' failed\');
  document.getElementById(\'bulkImportModal\')?.remove();
  if (window.location.pathname === \'/admin/products\') initAdminProducts();
}

async function initAdminProducts() {
  const tableBody = document.getElementById(\'productsTable\');
  if (!tableBody) return;

  try {
    const res = await fetch(\'/api/products?limit=100\');
    const products = await res.json();
    
    if (products.length === 0) {
      tableBody.innerHTML = \'<tr><td colspan="7" class="p-8 text-center text-frame-muted font-heading">No products found. Start by adding one!</td></tr>\';
      return;
    }

    tableBody.innerHTML = products.map(p => {
      const img = p.main_image ? \'<img src="\' + p.main_image + \'" class="w-full h-full object-cover">\' : \'<i class="fas fa-image text-xs text-frame-border"></i>\';
      const cat = (p.categories && p.categories.name) ? p.categories.name : \'Uncategorized\';
      const stockClass = p.stock_qty < 10 ? \'text-red-400\' : \'text-frame-text\';
      const statusLabel = p.is_active ? \'Active\' : \'Draft\';
      const statusClass = p.is_active ? \'text-green-500 bg-green-500/10\' : \'text-frame-muted bg-frame-surface-2\';

      return \'<tr class="border-b border-frame-border/50 hover:bg-frame-surface-2 transition-colors">\' +
        \'<td class="p-3"><input type="checkbox" class="accent-[#C8A96E]"></td>\' +
        \'<td class="p-3"><div class="flex items-center gap-3">\' +
          \'<div class="w-10 h-10 bg-frame-surface-2 border border-frame-border rounded flex items-center justify-center overflow-hidden">\' + img + \'</div>\' +
          \'<div class="flex flex-col">\' +
            \'<span class="font-heading font-semibold text-frame-text">\' + p.name + \'</span>\' +
            \'<span class="text-[10px] text-frame-muted font-mono uppercase tracking-tighter">\' + p.slug + \'</span>\' +
          \'</div></div></td>\' +
        \'<td class="p-3 text-frame-muted text-xs font-heading">\' + cat + \'</td>\' +
        \'<td class="p-3 font-mono text-frame-accent">Rs. \' + p.price + \'</td>\' +
        \'<td class="p-3 font-mono \' + stockClass + \'">\' + p.stock_qty + \'</td>\' +
        \'<td class="p-3"><span class="text-[10px] font-mono font-bold \' + statusClass + \' px-2 py-0.5 rounded uppercase tracking-widest">\' + statusLabel + \'</span></td>\' +
        \'<td class="p-3"><div class="flex gap-2">\' +
            \'<button class="w-7 h-7 rounded border border-frame-border flex items-center justify-center text-frame-muted hover:text-frame-accent transition-all" onclick="editProduct(\' + p.id + \')"><i class="fas fa-edit text-[10px]"></i></button>\' +
            \'<button class="w-7 h-7 rounded border border-frame-border flex items-center justify-center text-frame-muted hover:text-red-400 transition-all" onclick="deleteProduct(\' + p.id + \')"><i class="fas fa-trash text-[10px]"></i></button>\' +
          \'</div></td></tr>\';
    }).join(\'\');
  } catch (err) {
    console.error(\'Failed to load products:\', err);
  }
}

  function handleAdminAuth(e) {
    e.preventDefault();
    const pass = document.getElementById(\'adminPass\').value;
    if (pass === \'frameadmin2026\') {
      sessionStorage.setItem(\'fs_admin_auth\', \'true\');
      checkAdminAuth();
      if (typeof showToast === \'function\') showToast(\'Welcome back, Admin!\');
    } else {
      if (typeof showToast === \'function\') showToast(\'Unauthorized key\', \'error\');
    }
    return false;
  }

  async function initAdminDashboard() {
    const isAuth = sessionStorage.getItem(\'fs_admin_auth\') === \'true\';
    if (!isAuth) return;

    try {
      const res = await fetch(\'/api/admin/dashboard-stats\');
      const data = await res.json();
      
      if (data.error) throw new Error(data.error);

      // Update KPIs
      const kpis = document.querySelectorAll(\'#adminInnerContent .font-black.text-frame-text\');
      if (kpis.length >= 4) {
        kpis[0].textContent = "Rs. " + data.total_revenue.toLocaleString();
        kpis[1].textContent = data.total_orders;
        kpis[2].textContent = Math.round(data.total_orders * 0.7); 
        kpis[3].textContent = "Rs. " + Math.round(data.total_revenue / (data.total_orders || 1));
      }

      // Update Low Stock
      const stockContainer = document.querySelector(\'#adminInnerContent .bg-frame-surface .space-y-2\');
      if (stockContainer && data.low_stock && data.low_stock.length > 0) {
        stockContainer.innerHTML = data.low_stock.map(p => 
          \'<div class="flex items-center justify-between py-2 border-b border-frame-border last:border-0 text-sm">\' +
            \'<span class="text-frame-text">\' + p.name + \'</span>\' +
            \'<span class="text-xs font-mono text-red-400 bg-red-400/10 px-2 py-1 rounded">\' + p.stock_qty + \' left</span>\' +
          \'</div>\'
        ).join(\'\');
      } else if (stockContainer) {
        stockContainer.innerHTML = \'<p class="text-xs text-frame-muted text-center py-4">All products are healthy.</p>\';
      }

      // Update Recent Orders
      const orderTable = document.querySelector(\'#adminInnerContent tbody\');
      if (orderTable && data.recent_orders && data.recent_orders.length > 0) {
        orderTable.innerHTML = data.recent_orders.map((o, i) => {
          const statusColors = { pending: \'yellow\', confirmed: \'blue\', processing: \'blue\', shipped: \'purple\', delivered: \'green\', cancelled: \'red\' };
          const color = statusColors[o.status] || \'frame-muted\';
          return \'<tr class="border-b border-frame-border/50 hover:bg-frame-surface-2 transition-colors">\' +
              \'<td class="py-3 font-mono text-frame-accent">\' + o.order_number + \'</td>\' +
              \'<td class="py-3 text-frame-text">\' + (o.guest_email || \'Customer\') + \'</td>\' +
              \'<td class="py-3 font-mono">Rs. \' + o.total + \'</td>\' +
              \'<td class="py-3"><span class="text-[10px] font-mono text-\' + color + \'-500 bg-\' + color + \'-500/10 px-2 py-0.5 rounded">\' + o.status.toUpperCase() + \'</span></td>\' +
              \'<td class="py-3 text-frame-muted">\' + new Date(o.created_at).toLocaleDateString(\'en-IN\', { day: \'numeric\', month: \'short\' }) + \'</td>\' +
            \'</tr>\';
        }).join(\'\');
      }
    } catch (err) {
      console.error(\'Failed to load dashboard stats:\', err);
    }
  }

  function checkAdminAuth() {
    const isAuth = sessionStorage.getItem(\'fs_admin_auth\') === \'true\';
    if (isAuth) {
      document.getElementById(\'adminAuthGate\')?.classList.add(\'hidden\');
      document.getElementById(\'adminPanelWrapper\')?.classList.remove(\'hidden\');
      
      const path = window.location.pathname;
      if (path === \'/admin\' || path === \'/admin/dashboard\') {
        initAdminDashboard();
      } else if (path === \'/admin/products\') {
        initAdminProducts();
      }
    }
  }

  document.addEventListener(\'DOMContentLoaded\', checkAdminAuth);
  if (sessionStorage.getItem(\'fs_admin_auth\') === \'true\') {
    document.addEventListener(\'DOMContentLoaded\', () => {
      document.getElementById(\'adminAuthGate\')?.classList.add(\'hidden\');
      document.getElementById(\'adminPanelWrapper\')?.classList.remove(\'hidden\');
    });
  }

  async function editProduct(id) {
    if (typeof showToast === \'function\') showToast(\'Edit functionality coming soon for product \' + id, \'info\');
    // Future: Implement a proper edit modal
  }

  async function deleteProduct(id) {
    if (!confirm(\'Are you sure you want to delete this product?\')) return;
    
    try {
      const res = await fetch(\'/api/products/\' + id, { method: \'DELETE\' });
      if (res.ok) {
        if (typeof showToast === \'function\') showToast(\'Product deleted successfully\');
        initAdminProducts();
      } else {
        throw new Error(\'Failed to delete\');
      }
    } catch (err) {
      if (typeof showToast === \'function\') showToast(\'Error deleting product\', \'error\');
    }
  }
</script>
`
  }
}
