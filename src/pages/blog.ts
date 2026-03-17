import { PageContent } from './renderer'
import { navbar, footer } from './components'

export function blogPage(): PageContent {
  return {
    title: 'Blog',
    content: `
${navbar()}
<section class="py-8 px-4 min-h-screen">
  <div class="max-w-5xl mx-auto">
    <div class="text-center mb-16">
      <span class="font-mono text-xs text-frame-accent uppercase tracking-[0.3em]">Journal</span>
      <h1 class="font-display text-5xl font-black mt-3">Frame Stories</h1>
      <p class="text-frame-muted text-lg mt-4">Tips, guides, and behind-the-scenes from our workshop</p>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="blogGrid">
      ${[
        {title: '10 Ways to Style a Gallery Wall', excerpt: 'Transform any blank wall into a curated masterpiece with these designer-approved tips and layout ideas.', tag: 'Styling', date: 'Mar 15, 2026'},
        {title: 'The Art of Choosing the Right Frame', excerpt: 'Not all frames are created equal. Learn how colour, material, and proportion affect the final look.', tag: 'Guide', date: 'Mar 10, 2026'},
        {title: 'Behind the Craft: Our Workshop', excerpt: 'Take a peek inside our workshop where every frame is handcrafted with care and attention to detail.', tag: 'Behind Scenes', date: 'Mar 5, 2026'},
        {title: 'Photo Printing: A Complete Guide', excerpt: 'From resolution to paper type — everything you need to know before printing your photos for framing.', tag: 'Guide', date: 'Feb 28, 2026'},
        {title: '5 Gift Ideas for Photo Lovers', excerpt: 'Looking for the perfect gift? A custom frame is always a winner. Here are our top gift-worthy picks.', tag: 'Gift Guide', date: 'Feb 20, 2026'},
        {title: 'Minimalist Frames for Modern Homes', excerpt: 'Less is more. Explore our collection of sleek, minimal frames perfect for contemporary interiors.', tag: 'Trends', date: 'Feb 14, 2026'}
      ].map((post, i) => `
      <article class="group cursor-pointer" onclick="navigateTo('/blog/post-${i+1}')">
        <div class="aspect-video bg-frame-surface border border-frame-border rounded-xl overflow-hidden mb-4 group-hover:border-frame-accent/30 transition-colors">
          <div class="w-full h-full flex items-center justify-center bg-frame-surface-2"><i class="fas fa-newspaper text-3xl text-frame-border"></i></div>
        </div>
        <div class="flex items-center gap-3 mb-2">
          <span class="font-mono text-[10px] text-frame-accent uppercase tracking-wider">${post.tag}</span>
          <span class="text-[10px] text-frame-muted">${post.date}</span>
        </div>
        <h2 class="font-heading text-lg font-semibold text-frame-text group-hover:text-frame-accent transition-colors">${post.title}</h2>
        <p class="text-frame-muted text-sm mt-2 line-clamp-2">${post.excerpt}</p>
        <span class="inline-block mt-3 text-xs text-frame-accent font-heading">Read More <i class="fas fa-arrow-right ml-1"></i></span>
      </article>`).join('')}
    </div>
  </div>
</section>
${footer()}
`
  }
}

export function blogPostPage(slug: string): PageContent {
  return {
    title: 'Blog Post',
    content: `
${navbar()}
<article class="py-8 px-4 min-h-screen">
  <div class="max-w-3xl mx-auto">
    <div class="flex items-center gap-2 text-xs text-frame-muted font-mono mb-8">
      <a href="/" class="navigate hover:text-frame-accent">Home</a><i class="fas fa-chevron-right text-[8px]"></i>
      <a href="/blog" class="navigate hover:text-frame-accent">Blog</a><i class="fas fa-chevron-right text-[8px]"></i>
      <span class="text-frame-text">${slug}</span>
    </div>
    <div class="mb-8">
      <span class="font-mono text-xs text-frame-accent uppercase tracking-wider">Styling Guide</span>
      <h1 class="font-display text-4xl sm:text-5xl font-black mt-3 leading-tight" id="blogPostTitle">Loading...</h1>
      <div class="flex items-center gap-4 mt-4 text-sm text-frame-muted">
        <span><i class="far fa-calendar mr-1"></i>Mar 15, 2026</span>
        <span><i class="far fa-clock mr-1"></i>5 min read</span>
        <span><i class="far fa-eye mr-1"></i>1,234 views</span>
      </div>
    </div>
    <div class="aspect-video bg-frame-surface border border-frame-border rounded-2xl mb-8 flex items-center justify-center">
      <i class="fas fa-newspaper text-5xl text-frame-border"></i>
    </div>
    <div class="prose prose-invert max-w-none space-y-6 text-frame-muted leading-relaxed">
      <p>A gallery wall is one of the most impactful ways to personalize your home. Whether you're working with family photos, art prints, or a mix of both, the right arrangement can transform a blank wall into a stunning visual story.</p>
      <h2 class="font-display text-2xl font-black text-frame-text mt-8 mb-4">1. Start with a Layout Plan</h2>
      <p>Before hammering any nails, lay out your frames on the floor. This gives you a bird's-eye view of how different sizes and styles work together. Aim for a balanced composition — not necessarily symmetrical, but visually weighted evenly.</p>
      <h2 class="font-display text-2xl font-black text-frame-text mt-8 mb-4">2. Choose a Colour Theme</h2>
      <p>Stick to 2-3 frame colours that complement your room's palette. Mixing wood tones with black or white creates a sophisticated, curated look. Avoid clashing materials — consistency is key.</p>
      <h2 class="font-display text-2xl font-black text-frame-text mt-8 mb-4">3. Vary Your Sizes</h2>
      <p>A gallery wall looks best with a mix of sizes. Use larger frames as anchor points and fill in with smaller ones. The variety creates visual interest and prevents the arrangement from looking monotonous.</p>
      <h2 class="font-display text-2xl font-black text-frame-text mt-8 mb-4">4. Maintain Consistent Spacing</h2>
      <p>Keep 2-3 inches between each frame for a clean look. Use painter's tape on the wall to map out positions before committing. This simple trick saves time and prevents unnecessary holes.</p>
      <h2 class="font-display text-2xl font-black text-frame-text mt-8 mb-4">5. Mix Photography and Art</h2>
      <p>Don't limit yourself to just photos. Mix in typography prints, illustrations, or even small mirrors. The eclectic mix adds personality and makes your gallery wall uniquely yours.</p>
    </div>
    <div class="mt-12 pt-8 border-t border-frame-border">
      <div class="flex items-center justify-between">
        <div class="flex gap-3">
          <span class="text-sm text-frame-muted">Share:</span>
          <button class="text-frame-muted hover:text-frame-accent"><i class="fab fa-whatsapp"></i></button>
          <button class="text-frame-muted hover:text-frame-accent"><i class="fab fa-twitter"></i></button>
          <button class="text-frame-muted hover:text-frame-accent"><i class="fab fa-facebook"></i></button>
          <button class="text-frame-muted hover:text-frame-accent"><i class="fas fa-link"></i></button>
        </div>
        <a href="/blog" class="navigate text-frame-accent text-sm font-heading"><i class="fas fa-arrow-left mr-1"></i>Back to Blog</a>
      </div>
    </div>
  </div>
</article>
${footer()}
`
  }
}
