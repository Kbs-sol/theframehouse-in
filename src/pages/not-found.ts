import { PageContent } from './renderer'
import { navbar, footer } from './components'

export function notFoundPage(): PageContent {
  return {
    title: '404 Not Found',
    content: `
${navbar()}
<section class="py-20 px-4 min-h-screen flex items-center">
  <div class="max-w-lg mx-auto text-center">
    <span class="font-display text-8xl font-black text-frame-accent">404</span>
    <h1 class="font-display text-3xl font-black mt-4 mb-2">Page Not Found</h1>
    <p class="text-frame-muted mb-8">The page you're looking for doesn't exist or has been moved.</p>
    <a href="/" class="navigate btn-magnetic inline-flex items-center gap-2 bg-frame-accent text-frame-bg font-heading font-bold text-sm px-8 py-3 rounded-lg">
      <i class="fas fa-home"></i> Go Home
    </a>
  </div>
</section>
${footer()}
`
  }
}
