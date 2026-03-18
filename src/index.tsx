import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { logger } from 'hono/logger'
import { apiRoutes } from './api/index'
import { renderPage } from './pages/renderer'
import * as pages from './pages/index'

type Bindings = {
  SUPABASE_URL: string
  SUPABASE_ANON_KEY: string
  SUPABASE_SERVICE_KEY: string
  CASHFREE_APP_ID: string
  CASHFREE_SECRET_KEY: string
  CASHFREE_ENV: string
  SHIPROCKET_EMAIL: string
  SHIPROCKET_PASSWORD: string
  R2_PUBLIC_URL: string
  KV: any
  R2: any
}

const app = new Hono<{ Bindings: Bindings }>()

app.use('*', logger())
app.use('/api/*', cors())

// ── API Routes ──
app.route('/api', apiRoutes)

// ── Global Error Handling ──
app.onError((err, c) => {
  console.error(`Global Error: ${err.message}`, err)
  return c.html(renderPage(pages.errorPage(err.message)), 500)
})

app.notFound((c) => {
  return c.html(renderPage(pages.notFoundPage()), 404)
})

// ── Public Pages ──
app.get('/', (c) => c.html(renderPage(pages.homePage())))
app.get('/shop', (c) => c.html(renderPage(pages.shopPage())))
app.get('/shop/:category', (c) => c.html(renderPage(pages.shopPage(c.req.param('category')))))
app.get('/product/:slug', async (c) => {
  const slug = c.req.param('slug')
  let productData = null
  
  try {
    const origin = new globalThis.URL(c.req.url).origin
    const res = await globalThis.fetch(`${origin}/api/products/${slug}`)
    if (res.ok) {
      productData = await res.json()
    }
  } catch (e) {
    globalThis.console.error('Failed to fetch product for SEO:', e)
  }

  return c.html(renderPage(pages.productPage(slug, productData)))
})
app.get('/customise', (c) => c.html(renderPage(pages.customisePage())))
app.get('/cart', (c) => c.html(renderPage(pages.cartPage())))
app.get('/checkout', (c) => c.html(renderPage(pages.checkoutPage())))
app.get('/order-confirmation', (c) => c.html(renderPage(pages.orderConfirmationPage())))
app.get('/track-order', (c) => c.html(renderPage(pages.trackOrderPage())))
app.get('/account', (c) => c.html(renderPage(pages.accountPage())))
app.get('/about', (c) => c.html(renderPage(pages.aboutPage())))
app.get('/contact', (c) => c.html(renderPage(pages.contactPage())))
app.get('/blog', (c) => c.html(renderPage(pages.blogPage())))
app.get('/blog/:slug', (c) => c.html(renderPage(pages.blogPostPage(c.req.param('slug')))))

// ── Admin Pages ──
app.get('/admin', (c) => c.html(renderPage(pages.adminPage('dashboard'))))
app.get('/admin/:section', (c) => c.html(renderPage(pages.adminPage(c.req.param('section')))))

// ── Fallback ──
app.get('*', (c) => c.html(renderPage(pages.notFoundPage())))

export default app
