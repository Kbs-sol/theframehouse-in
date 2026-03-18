import { PageContent } from './renderer'
import { navbar, footer } from './components'

export function errorPage(error: string = 'Our apologies, something went wrong on our end.'): PageContent {
  return {
    title: 'Error Experience',
    content: `
${navbar()}
<section class="py-20 px-4 min-h-screen flex items-center bg-frame-bg">
  <div class="max-w-xl mx-auto text-center">
    <div class="relative inline-block mb-8">
      <div class="absolute inset-0 bg-red-500/10 blur-3xl rounded-full"></div>
      <span class="text-7xl">🧪</span>
    </div>
    <h1 class="font-display text-3xl font-black text-frame-text mb-4 mt-2">Unexpected Interrupt</h1>
    <p class="text-frame-muted mb-8 leading-relaxed max-w-md mx-auto">${error}</p>
    
    <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
      <a href="/" class="navigate w-full sm:w-auto bg-frame-accent text-frame-bg font-heading font-black text-xs px-10 py-4 rounded-lg hover:bg-white hover:text-black transition-all">
        Back to Safety
      </a>
      <button onclick="window.location.reload()" class="w-full sm:w-auto border border-frame-border text-frame-muted font-heading font-black text-xs px-10 py-4 rounded-lg hover:border-frame-accent hover:text-frame-text transition-all">
        Try Re-authenticating
      </button>
    </div>
    
    <p class="text-[9px] font-mono text-frame-muted/30 mt-12 uppercase tracking-widest">Error Trace: Ref-${Math.random().toString(36).substring(7).toUpperCase()}</p>
  </div>
</section>
${footer()}
`
  }
}
