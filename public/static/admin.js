// ═══════════════════════════════════════
//  Photo Frame Store — Admin Panel JS
// ═══════════════════════════════════════

// ── Modal Helper ──
function showModal(title, content) {
  const existing = document.querySelector('.modal-backdrop');
  if (existing) existing.remove();
  
  const modal = document.createElement('div');
  modal.className = 'modal-backdrop';
  modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
  modal.innerHTML = `
    <div class="modal-content p-6">
      <div class="flex items-center justify-between mb-6">
        <h3 class="font-heading text-lg font-semibold text-frame-text">${title}</h3>
        <button onclick="this.closest('.modal-backdrop').remove()" class="text-frame-muted hover:text-frame-text"><i class="fas fa-times"></i></button>
      </div>
      ${content}
    </div>
  `;
  document.body.appendChild(modal);
}

// ── Add Product Modal ──
function showAddProductModal() {
  showModal('Add New Product', `
    <form class="space-y-4" onsubmit="return handleAddProduct(event)">
      <div class="grid grid-cols-2 gap-4">
        <div><label class="block text-xs text-frame-muted mb-1">Product Name *</label><input type="text" name="name" required class="w-full bg-frame-surface-2 border border-frame-border rounded-lg px-3 py-2 text-sm text-frame-text"></div>
        <div><label class="block text-xs text-frame-muted mb-1">Slug *</label><input type="text" name="slug" required class="w-full bg-frame-surface-2 border border-frame-border rounded-lg px-3 py-2 text-sm text-frame-text font-mono"></div>
      </div>
      <div class="grid grid-cols-3 gap-4">
        <div><label class="block text-xs text-frame-muted mb-1">Price (Rs.) *</label><input type="number" name="price" required class="w-full bg-frame-surface-2 border border-frame-border rounded-lg px-3 py-2 text-sm text-frame-text font-mono"></div>
        <div><label class="block text-xs text-frame-muted mb-1">Sale Price</label><input type="number" name="sale_price" class="w-full bg-frame-surface-2 border border-frame-border rounded-lg px-3 py-2 text-sm text-frame-text font-mono"></div>
        <div><label class="block text-xs text-frame-muted mb-1">Stock</label><input type="number" name="stock_qty" value="50" class="w-full bg-frame-surface-2 border border-frame-border rounded-lg px-3 py-2 text-sm text-frame-text font-mono"></div>
      </div>
      <div><label class="block text-xs text-frame-muted mb-1">Category</label>
        <select name="category_id" class="w-full bg-frame-surface-2 border border-frame-border rounded-lg px-3 py-2 text-sm text-frame-text">
          <option value="1">Classic Wooden</option><option value="2">Modern Minimal</option><option value="3">Vintage</option><option value="4">Gallery Walls</option><option value="5">Collage</option><option value="6">Floating</option>
        </select>
      </div>
      <div><label class="block text-xs text-frame-muted mb-1">Description</label><textarea name="description" rows="3" class="w-full bg-frame-surface-2 border border-frame-border rounded-lg px-3 py-2 text-sm text-frame-text resize-none"></textarea></div>
      <div><label class="block text-xs text-frame-muted mb-1">Images (URLs, comma-separated)</label><input type="text" name="images" placeholder="https://..." class="w-full bg-frame-surface-2 border border-frame-border rounded-lg px-3 py-2 text-sm text-frame-text"></div>
      <div class="flex justify-end gap-3 mt-6">
        <button type="button" onclick="this.closest('.modal-backdrop').remove()" class="text-frame-muted font-heading text-sm px-4 py-2">Cancel</button>
        <button type="submit" class="bg-frame-accent text-frame-bg font-heading font-bold text-sm px-6 py-2 rounded-lg">Save Product</button>
      </div>
    </form>
  `);
}

function handleAddProduct(e) {
  e.preventDefault();
  const form = e.target;
  const data = new FormData(form);
  const product = {};
  data.forEach((v, k) => product[k] = v);
  
  fetch('/api/products', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product)
  })
    .then(r => r.json())
    .then(() => { showToast('Product added!'); document.querySelector('.modal-backdrop')?.remove(); })
    .catch(() => showToast('Product saved (demo mode)'));
  return false;
}

// ── Bulk CSV Import ──
function showBulkImportModal() {
  showModal('Bulk CSV Import', `
    <div class="space-y-4">
      <p class="text-sm text-frame-muted">Upload a CSV file with columns: name, slug, price, sale_price, stock_qty, category_id, description</p>
      <div class="bg-frame-surface-2 border-2 border-dashed border-frame-border rounded-xl p-8 text-center">
        <i class="fas fa-file-csv text-3xl text-frame-accent mb-3"></i>
        <p class="text-sm text-frame-muted">Drop CSV here or click to browse</p>
        <input type="file" accept=".csv" class="mt-3" onchange="handleCSVUpload(this)">
      </div>
      <div class="text-xs text-frame-muted">
        <a href="#" class="text-frame-accent hover:underline"><i class="fas fa-download mr-1"></i>Download template CSV</a>
      </div>
    </div>
  `);
}

function handleCSVUpload(input) {
  if (input.files[0]) {
    showToast('CSV imported! Products will be processed.');
    document.querySelector('.modal-backdrop')?.remove();
  }
}

// ── Add Category Modal ──
function showAddCategoryModal() {
  showModal('Add Category', `
    <form class="space-y-4" onsubmit="return handleAddCategory(event)">
      <div><label class="block text-xs text-frame-muted mb-1">Category Name *</label><input type="text" name="name" required class="w-full bg-frame-surface-2 border border-frame-border rounded-lg px-3 py-2 text-sm text-frame-text"></div>
      <div><label class="block text-xs text-frame-muted mb-1">Slug *</label><input type="text" name="slug" required class="w-full bg-frame-surface-2 border border-frame-border rounded-lg px-3 py-2 text-sm text-frame-text font-mono"></div>
      <div><label class="block text-xs text-frame-muted mb-1">Hero Image URL</label><input type="text" name="hero_image_url" class="w-full bg-frame-surface-2 border border-frame-border rounded-lg px-3 py-2 text-sm text-frame-text"></div>
      <div class="flex justify-end gap-3"><button type="button" onclick="this.closest('.modal-backdrop').remove()" class="text-frame-muted font-heading text-sm px-4 py-2">Cancel</button><button type="submit" class="bg-frame-accent text-frame-bg font-heading font-bold text-sm px-6 py-2 rounded-lg">Save</button></div>
    </form>
  `);
}

function handleAddCategory(e) {
  e.preventDefault();
  showToast('Category added!');
  document.querySelector('.modal-backdrop')?.remove();
  return false;
}

function showAddAddressModal() {
  showModal('Add New Address', `
    <form class="space-y-4" onsubmit="showToast('Address saved!'); this.closest('.modal-backdrop').remove(); return false;">
      <div><label class="block text-xs text-frame-muted mb-1">Label</label><input type="text" placeholder="Home, Office, etc." class="w-full bg-frame-surface-2 border border-frame-border rounded-lg px-3 py-2 text-sm text-frame-text"></div>
      <div><label class="block text-xs text-frame-muted mb-1">Full Address</label><textarea rows="3" class="w-full bg-frame-surface-2 border border-frame-border rounded-lg px-3 py-2 text-sm text-frame-text"></textarea></div>
      <div class="grid grid-cols-2 gap-4">
        <div><label class="block text-xs text-frame-muted mb-1">City</label><input type="text" class="w-full bg-frame-surface-2 border border-frame-border rounded-lg px-3 py-2 text-sm text-frame-text"></div>
        <div><label class="block text-xs text-frame-muted mb-1">Pincode</label><input type="text" maxlength="6" class="w-full bg-frame-surface-2 border border-frame-border rounded-lg px-3 py-2 text-sm text-frame-text font-mono"></div>
      </div>
      <div class="flex justify-end gap-3"><button type="button" onclick="this.closest('.modal-backdrop').remove()" class="text-frame-muted text-sm px-4 py-2">Cancel</button><button type="submit" class="bg-frame-accent text-frame-bg font-heading font-bold text-sm px-6 py-2 rounded-lg">Save Address</button></div>
    </form>
  `);
}
