import { PageContent } from './renderer'
import { navbar, footer } from './components'
import { FRAME_STYLES, CUSTOM_SIZES, SITE_CONFIG } from '../constants'

export function customisePage(): PageContent {
  return {
    title: 'Custom Frame Builder — Design Your Perfect Frame Online',
    content: `
${navbar()}

<section class="py-8 px-4">
  <div class="max-w-5xl mx-auto">
    <div class="text-center mb-12">
      <span class="font-mono text-xs text-frame-accent uppercase tracking-[0.3em]">Made For You</span>
      <h1 class="font-display text-4xl sm:text-5xl font-black mt-3">Custom Frame Builder</h1>
      <p class="text-frame-muted text-lg mt-2">4 simple steps to your perfect custom frame</p>
    </div>

    <!-- Progress Steps -->
    <div class="flex items-center justify-center gap-4 mb-12">
      ${['Upload Photo', 'Choose Frame', 'Preview', 'Add to Cart'].map((step, i) => `
      <div class="flex items-center gap-2 step-indicator" data-step="${i}">
        <div class="w-8 h-8 rounded-full ${i === 0 ? 'bg-frame-accent text-frame-bg' : 'bg-frame-surface border border-frame-border text-frame-muted'} flex items-center justify-center text-xs font-mono font-bold transition-all" id="stepCircle${i}">${i + 1}</div>
        <span class="hidden sm:inline font-heading text-xs ${i === 0 ? 'text-frame-accent font-semibold' : 'text-frame-muted'}" id="stepLabel${i}">${step}</span>
        ${i < 3 ? '<div class="w-8 sm:w-16 h-px bg-frame-border"></div>' : ''}
      </div>`).join('')}
    </div>

    <!-- Step Panels -->
    <div id="customiserSteps">
      <!-- Step 1: Upload -->
      <div class="step-panel" id="step0" data-active="true">
        <div class="max-w-lg mx-auto">
          <div class="bg-frame-surface border-2 border-dashed border-frame-border rounded-2xl p-12 text-center hover:border-frame-accent/50 transition-colors cursor-pointer" id="dropZone" onclick="document.getElementById('photoUpload').click()">
            <div id="uploadPreview" class="hidden mb-4">
              <img id="previewImg" class="max-h-64 mx-auto rounded-lg" alt="Preview">
            </div>
            <div id="uploadPlaceholder">
              <i class="fas fa-cloud-upload-alt text-5xl text-frame-accent/50 mb-4"></i>
              <h3 class="font-heading text-lg font-semibold text-frame-text mb-2">Drop your photo here</h3>
              <p class="text-frame-muted text-sm">or click to browse. JPG, PNG, WebP up to 10MB</p>
            </div>
            <input type="file" id="photoUpload" accept="image/jpeg,image/png,image/webp" class="hidden" onchange="handlePhotoUpload(this)">
          </div>
          <div class="flex justify-end mt-6">
            <button class="btn-magnetic bg-frame-accent text-frame-bg font-heading font-bold text-sm px-8 py-3 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed" id="nextBtn0" disabled onclick="goToStep(1)">
              Next: Choose Frame <i class="fas fa-arrow-right ml-2"></i>
            </button>
          </div>
        </div>
      </div>

      <!-- Step 2: Choose Frame -->
      <div class="step-panel hidden" id="step1">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h3 class="font-heading text-lg font-semibold text-frame-text mb-4">Select Frame Style</h3>
            <div class="grid grid-cols-2 gap-3 mb-6" id="frameStyleGrid">
              ${FRAME_STYLES.map((f, i) => `
              <button class="flex items-center gap-3 p-3 bg-frame-surface-2 border ${i === 0 ? 'border-frame-accent' : 'border-frame-border'} rounded-lg text-left hover:border-frame-accent/50 transition-colors" onclick="selectCustomFrame(this, '${f.name}', '${f.color}')">
                <div class="w-8 h-8 rounded-md flex-shrink-0" style="background:${f.color};border:2px solid rgba(255,255,255,0.1)"></div>
                <span class="font-heading text-xs font-semibold text-frame-text">${f.name}</span>
              </button>`).join('')}
            </div>

            <h3 class="font-heading text-lg font-semibold text-frame-text mb-4">Select Size</h3>
            <div class="grid grid-cols-3 gap-2" id="frameSizeGrid">
              ${CUSTOM_SIZES.map((s, i) => `
              <button class="p-3 border ${i === 1 ? 'border-frame-accent bg-frame-accent/10' : 'border-frame-border'} rounded-lg text-center hover:border-frame-accent/50 transition-colors" onclick="selectCustomSize(this, '${s.size}', '${SITE_CONFIG.currencySymbol} ${s.price}')">
                <span class="font-mono text-sm font-bold text-frame-text block">${s.size}</span>
                <span class="text-[10px] text-frame-muted">${SITE_CONFIG.currencySymbol} ${s.price}</span>
              </button>`).join('')}
            </div>
          </div>

          <div>
            <h3 class="font-heading text-lg font-semibold text-frame-text mb-4">Preview</h3>
            <div class="aspect-[4/5] bg-frame-surface border border-frame-border rounded-xl overflow-hidden relative" id="framePreview">
              <div class="absolute inset-4 border-8 border-[#8B6914] rounded" id="frameOverlay">
                <div class="w-full h-full bg-frame-surface-2 flex items-center justify-center overflow-hidden" id="frameContent">
                  <img id="framePreviewImg" class="hidden w-full h-full object-cover" alt="Your photo">
                  <i class="fas fa-image text-4xl text-frame-border" id="framePreviewPlaceholder"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="flex justify-between mt-6">
          <button class="text-frame-muted font-heading text-sm hover:text-frame-text transition-colors" onclick="goToStep(0)">
            <i class="fas fa-arrow-left mr-2"></i>Back
          </button>
          <button class="btn-magnetic bg-frame-accent text-frame-bg font-heading font-bold text-sm px-8 py-3 rounded-lg" onclick="goToStep(2)">
            Next: Review <i class="fas fa-arrow-right ml-2"></i>
          </button>
        </div>
      </div>

      <!-- Step 3: Preview -->
      <div class="step-panel hidden" id="step2">
        <div class="max-w-2xl mx-auto">
          <div class="bg-frame-surface border border-frame-border rounded-2xl p-8">
            <h3 class="font-heading text-xl font-semibold text-frame-text mb-6 text-center">Your Custom Frame</h3>
            <div class="aspect-[4/5] bg-frame-surface-2 border border-frame-border rounded-xl overflow-hidden relative mb-4 max-w-md mx-auto" id="finalPreview">
              <div class="absolute inset-4 border-8 border-[#8B6914] rounded" id="finalFrameOverlay">
                <div class="w-full h-full bg-frame-surface-2 overflow-hidden flex items-center justify-center">
                  <img id="finalPreviewImg" class="hidden w-full h-full object-cover" alt="Final preview">
                  <i class="fas fa-image text-4xl text-frame-border" id="finalPreviewPlaceholder"></i>
                </div>
              </div>
            </div>
            <div class="flex justify-center mb-6">
              <button class="bg-frame-surface border border-frame-border text-frame-text text-xs font-heading font-semibold py-2 px-4 rounded-lg hover:border-frame-accent transition-colors flex items-center gap-2" onclick="downloadPreview()">
                <i class="fas fa-download"></i> Download Preview
              </button>
            </div>
            <div class="space-y-3">
              <div class="flex justify-between text-sm">
                <span class="text-frame-muted">Frame Style</span>
                <span class="text-frame-text font-semibold" id="summaryStyle">Classic Wood</span>
              </div>
              <div class="flex justify-between text-sm">
                <span class="text-frame-muted">Size</span>
                <span class="text-frame-text font-semibold" id="summarySize">8x10</span>
              </div>
              <div class="flex justify-between text-sm">
                <span class="text-frame-muted">Photo</span>
                <span class="text-green-500 font-semibold"><i class="fas fa-check-circle mr-1"></i>Uploaded</span>
              </div>
              <hr class="border-frame-border">
              <div class="flex justify-between text-lg">
                <span class="font-heading font-semibold text-frame-text">Total</span>
                <span class="font-display font-black text-frame-accent" id="summaryPrice">Rs. 799</span>
              </div>
            </div>
          </div>
        </div>
        <div class="flex justify-between mt-6">
          <button class="text-frame-muted font-heading text-sm hover:text-frame-text transition-colors" onclick="goToStep(1)">
            <i class="fas fa-arrow-left mr-2"></i>Back
          </button>
          <button class="btn-magnetic bg-frame-accent text-frame-bg font-heading font-bold text-sm px-8 py-3 rounded-lg" onclick="goToStep(3)">
            Add to Cart <i class="fas fa-shopping-bag ml-2"></i>
          </button>
        </div>
      </div>

      <!-- Step 4: Added -->
      <div class="step-panel hidden" id="step3">
        <div class="max-w-lg mx-auto text-center py-12">
          <div class="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-6">
            <i class="fas fa-check text-3xl text-green-500"></i>
          </div>
          <h3 class="font-display text-3xl font-black mb-2">Added to Cart!</h3>
          <p class="text-frame-muted text-lg mb-8">Your custom frame has been added to your cart.</p>
          <div class="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="/cart" class="navigate btn-magnetic bg-frame-accent text-frame-bg font-heading font-bold text-sm px-8 py-3 rounded-lg">
              View Cart <i class="fas fa-shopping-bag ml-2"></i>
            </a>
            <a href="/shop" class="navigate btn-magnetic border border-frame-border text-frame-text font-heading font-bold text-sm px-8 py-3 rounded-lg hover:border-frame-accent transition-colors">
              Continue Shopping
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

${footer()}
`
  }
}
