import { Hono } from 'hono'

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

export const apiRoutes = new Hono<{ Bindings: Bindings }>()

// ── API Error Handling ──
apiRoutes.onError((err, c) => {
  console.error(`API Error: ${err.message}`, err)
  return c.json({ 
    success: false, 
    error: err.message || 'Unknown API Exception',
    ref: Math.random().toString(36).substring(7).toUpperCase()
  }, 500)
})

apiRoutes.notFound((c) => {
  return c.json({ success: false, error: 'API Endpoint not found' }, 404)
})

// ── Helper: Supabase fetch ──
async function supabaseFetch(env: Bindings, path: string, options: RequestInit = {}, useServiceKey = false) {
  const key = useServiceKey ? env.SUPABASE_SERVICE_KEY : env.SUPABASE_ANON_KEY
  const url = `${env.SUPABASE_URL}/rest/v1/${path}`
  const res = await fetch(url, {
    ...options,
    headers: {
      'apikey': key,
      'Authorization': `Bearer ${key}`,
      'Content-Type': 'application/json',
      'Prefer': 'return=representation',
      ...(options.headers || {})
    }
  })
  return res
}

// ── Helper: Shiprocket Auth Token (cached in KV) ──
async function getShiprocketToken(env: Bindings): Promise<string> {
  if (env.KV) {
    const cached = await env.KV.get('shiprocket_token')
    if (cached) return cached
  }
  const res = await fetch('https://apiv2.shiprocket.in/v1/external/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: env.SHIPROCKET_EMAIL, password: env.SHIPROCKET_PASSWORD })
  })
  const data = await res.json() as { token: string }
  if (data.token && env.KV) {
    await env.KV.put('shiprocket_token', data.token, { expirationTtl: 86400 }) // 24h
  }
  return data.token
}

// ═══════════════════════════════════════
//  PRODUCTS API
// ═══════════════════════════════════════

apiRoutes.get('/products', async (c) => {
  const env = c.env
  const category = c.req.query('category')
  const sort = c.req.query('sort') || 'created_at.desc'
  const limit = c.req.query('limit') || '24'
  const offset = c.req.query('offset') || '0'

  let path = `products?select=*,categories(name,slug)&limit=${limit}&offset=${offset}&order=${sort}`
  if (category && category !== 'all') {
    path += `&categories.slug=eq.${category}`
  }

  const res = await supabaseFetch(env, path, {}, false)
  const data = await res.json()
  return c.json(data)
})

apiRoutes.get('/products/:slug', async (c) => {
  const slug = c.req.param('slug')
  const res = await supabaseFetch(c.env, `products?slug=eq.${slug}&select=*,categories(name,slug),reviews(*)`)
  const data = await res.json() as any[]
  if (!data || data.length === 0) return c.json({ error: 'Product not found' }, 404)
  return c.json(data[0])
})

apiRoutes.post('/products', async (c) => {
  const body = await c.req.json()
  const res = await supabaseFetch(c.env, 'products', {
    method: 'POST',
    body: JSON.stringify(body)
  }, true)
  const data = await res.json()
  return c.json(data, res.status === 201 ? 201 : 400)
})

apiRoutes.patch('/products/:id', async (c) => {
  const id = c.req.param('id')
  const body = await c.req.json()
  const res = await supabaseFetch(c.env, `products?id=eq.${id}`, {
    method: 'PATCH',
    body: JSON.stringify(body)
  }, true)
  const data = await res.json()
  return c.json(data)
})

apiRoutes.delete('/products/:id', async (c) => {
  const id = c.req.param('id')
  await supabaseFetch(c.env, `products?id=eq.${id}`, { method: 'DELETE' }, true)
  return c.json({ success: true })
})

// ═══════════════════════════════════════
//  CATEGORIES API
// ═══════════════════════════════════════

apiRoutes.get('/categories', async (c) => {
  const res = await supabaseFetch(c.env, 'categories?select=*&order=name')
  return c.json(await res.json())
})

// ═══════════════════════════════════════
//  ORDERS API
// ═══════════════════════════════════════

apiRoutes.post('/orders', async (c) => {
  const body = await c.req.json()
  const orderNumber = 'FS-' + Date.now().toString(36).toUpperCase()

  const orderData = {
    order_number: orderNumber,
    user_id: body.user_id || null,
    guest_email: body.email,
    guest_phone: body.phone,
    status: 'pending',
    payment_method: body.payment_method || 'online',
    items: JSON.stringify(body.items),
    shipping_address: JSON.stringify(body.address),
    subtotal: body.subtotal,
    shipping_cost: body.shipping_cost || 0,
    discount: body.discount || 0,
    total: body.total,
    coupon_code: body.coupon_code || null
  }

  const res = await supabaseFetch(c.env, 'orders', {
    method: 'POST',
    body: JSON.stringify(orderData)
  }, true)
  const data = await res.json() as any[]

  if (res.status === 201 && data?.[0]) {
    // Create order items
    if (body.items && Array.isArray(body.items)) {
      for (const item of body.items) {
        await supabaseFetch(c.env, 'order_items', {
          method: 'POST',
          body: JSON.stringify({
            order_id: data[0].id,
            product_id: item.product_id,
            variant: item.variant || null,
            quantity: item.quantity,
            unit_price: item.price,
            customisation_json: item.customisation ? JSON.stringify(item.customisation) : null
          })
        }, true)
      }
    }
    return c.json({ order_id: data[0].id, order_number: orderNumber }, 201)
  }
  return c.json({ error: 'Failed to create order', details: data }, 400)
})

apiRoutes.get('/orders/:id', async (c) => {
  const id = c.req.param('id')
  const res = await supabaseFetch(c.env, `orders?or=(id.eq.${id},order_number.eq.${id})&select=*,order_items(*)`, {}, true)
  const data = await res.json() as any[]
  if (!data || data.length === 0) return c.json({ error: 'Order not found' }, 404)
  return c.json(data[0])
})

apiRoutes.get('/orders', async (c) => {
  const status = c.req.query('status')
  let path = 'orders?select=*&order=created_at.desc&limit=50'
  if (status) path += `&status=eq.${status}`
  const res = await supabaseFetch(c.env, path, {}, true)
  return c.json(await res.json())
})

apiRoutes.patch('/orders/:id', async (c) => {
  const id = c.req.param('id')
  const body = await c.req.json()
  const res = await supabaseFetch(c.env, `orders?id=eq.${id}`, {
    method: 'PATCH',
    body: JSON.stringify(body)
  }, true)
  return c.json(await res.json())
})

// ═══════════════════════════════════════
//  TRACK ORDER (Public)
// ═══════════════════════════════════════

apiRoutes.post('/track', async (c) => {
  const { order_id, email } = await c.req.json()
  const res = await supabaseFetch(c.env,
    `orders?or=(order_number.eq.${order_id},id.eq.${order_id})&guest_email=eq.${email}&select=*,shipment_events(*)`,
    {}, true
  )
  const data = await res.json() as any[]
  if (!data || data.length === 0) return c.json({ error: 'Order not found or email mismatch' }, 404)
  return c.json(data[0])
})

// ═══════════════════════════════════════
//  LEADS API
// ═══════════════════════════════════════

apiRoutes.post('/leads', async (c) => {
  const body = await c.req.json()
  const res = await supabaseFetch(c.env, 'leads', {
    method: 'POST',
    body: JSON.stringify({
      name: body.name,
      email: body.email,
      phone: body.phone || null,
      source: body.source || 'website',
      whatsapp_opt_in: body.whatsapp_opt_in || false
    })
  }, true)
  if (res.status === 201) return c.json({ success: true, message: 'Thanks! Check your email for the discount code.' })
  return c.json({ error: 'Failed to save lead' }, 400)
})

apiRoutes.get('/leads', async (c) => {
  const res = await supabaseFetch(c.env, 'leads?select=*&order=created_at.desc', {}, true)
  return c.json(await res.json())
})

// ═══════════════════════════════════════
//  REVIEWS API
// ═══════════════════════════════════════

apiRoutes.get('/reviews/:productId', async (c) => {
  const productId = c.req.param('productId')
  const res = await supabaseFetch(c.env, `reviews?product_id=eq.${productId}&select=*&order=created_at.desc`)
  return c.json(await res.json())
})

apiRoutes.post('/reviews', async (c) => {
  const body = await c.req.json()
  const res = await supabaseFetch(c.env, 'reviews', {
    method: 'POST',
    body: JSON.stringify(body)
  }, true)
  return c.json(await res.json(), res.status === 201 ? 201 : 400)
})

// ═══════════════════════════════════════
//  COUPONS API
// ═══════════════════════════════════════

apiRoutes.post('/coupons/validate', async (c) => {
  const { code, subtotal } = await c.req.json()
  const res = await supabaseFetch(c.env,
    `coupons?code=eq.${code}&is_active=eq.true&select=*`,
    {}, true
  )
  const data = await res.json() as any[]
  if (!data || data.length === 0) return c.json({ valid: false, message: 'Invalid coupon code' })
  
  const coupon = data[0]
  if (new Date(coupon.expiry_at) < new Date()) return c.json({ valid: false, message: 'Coupon has expired' })
  if (coupon.min_order_value && subtotal < coupon.min_order_value) return c.json({ valid: false, message: `Minimum order value: Rs. ${coupon.min_order_value}` })
  if (coupon.usage_count >= coupon.max_uses) return c.json({ valid: false, message: 'Coupon usage limit reached' })
  
  let discount = 0
  if (coupon.type === 'percentage') {
    discount = Math.min((subtotal * coupon.value) / 100, coupon.max_discount || Infinity)
  } else {
    discount = coupon.value
  }
  
  return c.json({ valid: true, discount: Math.round(discount), coupon })
})

// ═══════════════════════════════════════
//  CASHFREE PAYMENTS
// ═══════════════════════════════════════

apiRoutes.post('/payments/create-session', async (c) => {
  const env = c.env
  const body = await c.req.json()
  const baseUrl = env.CASHFREE_ENV === 'sandbox'
    ? 'https://sandbox.cashfree.com/pg'
    : 'https://api.cashfree.com/pg'

  const res = await fetch(`${baseUrl}/orders`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-client-id': env.CASHFREE_APP_ID,
      'x-client-secret': env.CASHFREE_SECRET_KEY,
      'x-api-version': '2023-08-01'
    },
    body: JSON.stringify({
      order_id: body.order_number,
      order_amount: body.amount,
      order_currency: 'INR',
      customer_details: {
        customer_id: body.customer_id || `guest_${Date.now()}`,
        customer_email: body.email,
        customer_phone: body.phone,
        customer_name: body.name
      },
      order_meta: {
        return_url: `${body.return_url}?order_id=${body.order_number}`,
        notify_url: `${body.webhook_url || ''}/api/webhooks/cashfree`
      }
    })
  })
  const data = await res.json()
  return c.json(data)
})

// ── Cashfree Webhook ──
apiRoutes.post('/webhooks/cashfree', async (c) => {
  const body = await c.req.json()
  const event = body.type || body.event

  if (event === 'PAYMENT_SUCCESS_WEBHOOK' || body.data?.payment?.payment_status === 'SUCCESS') {
    const orderId = body.data?.order?.order_id
    if (orderId) {
      // Update order status
      await supabaseFetch(c.env, `orders?order_number=eq.${orderId}`, {
        method: 'PATCH',
        body: JSON.stringify({
          status: 'confirmed',
          payment_id: body.data?.payment?.cf_payment_id,
          payment_status: 'paid'
        })
      }, true)

      // Auto-create Shiprocket order
      try {
        await createShiprocketOrder(c.env, orderId)
      } catch (e) {
        console.error('Shiprocket auto-create failed:', e)
      }
    }
  }
  return c.json({ received: true })
})

// ═══════════════════════════════════════
//  SHIPROCKET INTEGRATION
// ═══════════════════════════════════════

async function createShiprocketOrder(env: Bindings, orderNumber: string) {
  const token = await getShiprocketToken(env)
  
  // Fetch order from Supabase
  const orderRes = await supabaseFetch(env,
    `orders?order_number=eq.${orderNumber}&select=*,order_items(*)`,
    {}, true
  )
  const orders = await orderRes.json() as any[]
  if (!orders || orders.length === 0) throw new Error('Order not found')
  
  const order = orders[0]
  const address = typeof order.shipping_address === 'string' ? JSON.parse(order.shipping_address) : order.shipping_address
  const items = typeof order.items === 'string' ? JSON.parse(order.items) : order.items

  const srPayload = {
    order_id: order.order_number,
    order_date: new Date(order.created_at).toISOString().split('T')[0],
    pickup_location: 'Primary',
    billing_customer_name: address.fullName?.split(' ')[0] || 'Customer',
    billing_last_name: address.fullName?.split(' ').slice(1).join(' ') || '',
    billing_address: address.address1 || '',
    billing_address_2: address.address2 || '',
    billing_city: address.city || '',
    billing_pincode: address.pincode || '',
    billing_state: address.state || '',
    billing_country: 'India',
    billing_email: order.guest_email || '',
    billing_phone: order.guest_phone || '',
    shipping_is_billing: true,
    order_items: (items || []).map((item: any) => ({
      name: item.name || 'Photo Frame',
      sku: item.product_id || 'SKU001',
      units: item.quantity || 1,
      selling_price: item.price || 0,
      discount: 0,
      tax: 0
    })),
    payment_method: order.payment_method === 'cod' ? 'COD' : 'Prepaid',
    sub_total: order.total,
    length: 30, width: 25, height: 5, weight: 0.8
  }

  const res = await fetch('https://apiv2.shiprocket.in/v1/external/orders/create/adhoc', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
    body: JSON.stringify(srPayload)
  })
  const data = await res.json() as any

  if (data.order_id) {
    // Update order with Shiprocket IDs
    await supabaseFetch(env, `orders?order_number=eq.${orderNumber}`, {
      method: 'PATCH',
      body: JSON.stringify({
        sr_order_id: data.order_id,
        sr_shipment_id: data.shipment_id,
        status: 'processing'
      })
    }, true)

    // Auto-assign AWB
    try {
      const awbRes = await fetch('https://apiv2.shiprocket.in/v1/external/courier/assign/awb', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ shipment_id: data.shipment_id })
      })
      const awbData = await awbRes.json() as any
      if (awbData.response?.data?.awb_code) {
        await supabaseFetch(env, `orders?order_number=eq.${orderNumber}`, {
          method: 'PATCH',
          body: JSON.stringify({
            awb_code: awbData.response.data.awb_code,
            courier_name: awbData.response.data.courier_name
          })
        }, true)
      }
    } catch (e) {
      console.error('AWB assignment failed:', e)
    }
  }
  return data
}

apiRoutes.post('/shiprocket/create-order', async (c) => {
  const { order_number } = await c.req.json()
  try {
    const data = await createShiprocketOrder(c.env, order_number)
    return c.json(data)
  } catch (e: any) {
    return c.json({ error: e.message }, 500)
  }
})

apiRoutes.post('/shiprocket/generate-label', async (c) => {
  const { shipment_id } = await c.req.json()
  const token = await getShiprocketToken(c.env)
  const res = await fetch('https://apiv2.shiprocket.in/v1/external/courier/generate/label', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
    body: JSON.stringify({ shipment_id: [shipment_id] })
  })
  return c.json(await res.json())
})

apiRoutes.post('/shiprocket/generate-manifest', async (c) => {
  const { shipment_id } = await c.req.json()
  const token = await getShiprocketToken(c.env)
  const res = await fetch('https://apiv2.shiprocket.in/v1/external/manifests/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
    body: JSON.stringify({ shipment_id: [shipment_id] })
  })
  return c.json(await res.json())
})

apiRoutes.post('/shiprocket/schedule-pickup', async (c) => {
  const { shipment_id } = await c.req.json()
  const token = await getShiprocketToken(c.env)
  const res = await fetch('https://apiv2.shiprocket.in/v1/external/courier/generate/pickup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
    body: JSON.stringify({ shipment_id: [shipment_id] })
  })
  return c.json(await res.json())
})

apiRoutes.get('/shiprocket/check-serviceability', async (c) => {
  const pickup = c.req.query('pickup_postcode') || '400001'
  const delivery = c.req.query('delivery_postcode')
  const weight = c.req.query('weight') || '0.8'
  const cod = c.req.query('cod') || '1'
  
  if (!delivery) return c.json({ error: 'delivery_postcode required' }, 400)
  
  const token = await getShiprocketToken(c.env)
  const res = await fetch(
    `https://apiv2.shiprocket.in/v1/external/courier/serviceability/?pickup_postcode=${pickup}&delivery_postcode=${delivery}&weight=${weight}&cod=${cod}`,
    { headers: { 'Authorization': `Bearer ${token}` } }
  )
  return c.json(await res.json())
})

// ── Shiprocket Webhook ──
apiRoutes.post('/webhooks/shiprocket', async (c) => {
  const body = await c.req.json()
  
  // Store shipment event
  if (body.awb || body.order_id) {
    await supabaseFetch(c.env, 'shipment_events', {
      method: 'POST',
      body: JSON.stringify({
        order_id: body.order_id,
        awb_code: body.awb,
        status: body.current_status || body.status,
        status_code: body.current_status_id,
        location: body.scans?.[0]?.location?.city || body.shipment_track?.[0]?.current_city || '',
        timestamp: body.etd || new Date().toISOString(),
        raw_payload: JSON.stringify(body),
        notified: false
      })
    }, true)

    // Update order status based on shipment event
    const statusMap: Record<string, string> = {
      '6': 'shipped', '7': 'delivered', '8': 'cancelled',
      'PICKED UP': 'shipped', 'IN TRANSIT': 'shipped',
      'OUT FOR DELIVERY': 'out_for_delivery', 'DELIVERED': 'delivered',
      'RTO': 'rto', 'NDR': 'ndr'
    }
    const mappedStatus = statusMap[body.current_status_id] || statusMap[body.current_status]
    if (mappedStatus && body.order_id) {
      await supabaseFetch(c.env, `orders?sr_order_id=eq.${body.order_id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status: mappedStatus })
      }, true)
    }
  }
  return c.json({ received: true })
})

// ═══════════════════════════════════════
//  AUTH (Supabase Proxy)
// ═══════════════════════════════════════

apiRoutes.post('/auth/signup', async (c) => {
  const { email, password } = await c.req.json()
  const res = await fetch(`${c.env.SUPABASE_URL}/auth/v1/signup`, {
    method: 'POST',
    headers: { 'apikey': c.env.SUPABASE_ANON_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  })
  return c.json(await res.json(), res.status as any)
})

apiRoutes.post('/auth/login', async (c) => {
  const { email, password } = await c.req.json()
  const res = await fetch(`${c.env.SUPABASE_URL}/auth/v1/token?grant_type=password`, {
    method: 'POST',
    headers: { 'apikey': c.env.SUPABASE_ANON_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  })
  return c.json(await res.json(), res.status as any)
})

// ═══════════════════════════════════════
//  ADMIN ENDPOINTS
// ═══════════════════════════════════════

apiRoutes.get('/admin/dashboard-stats', async (c) => {
  const env = c.env
  try {
    const [ordersRes, leadsRes, productsRes] = await Promise.all([
      supabaseFetch(env, 'orders?select=id,order_number,guest_email,total,status,created_at&order=created_at.desc&limit=100', {}, true),
      supabaseFetch(env, 'leads?select=id&order=created_at.desc', { headers: { 'Prefer': 'count=exact', 'Range': '0-0' } }, true),
      supabaseFetch(env, 'products?select=id,name,stock_qty&stock_qty=lt.10', {}, true)
    ])
    
    const orders = await ordersRes.json() as any[]
    const lowStock = await productsRes.json() as any[]
    
    const totalRevenue = (orders || []).filter((o: any) => o.status === 'delivered').reduce((sum: number, o: any) => sum + (o.total || 0), 0)
    
    return c.json({
      total_orders: orders?.length || 0,
      total_revenue: totalRevenue,
      low_stock_count: lowStock?.length || 0,
      low_stock: lowStock || [],
      recent_orders: (orders || []).slice(0, 10)
    })
  } catch (e: any) {
    return c.json({ error: e.message }, 500)
  }
})

// ═══════════════════════════════════════
//  PINCODE CHECK (COD Eligibility)
// ═══════════════════════════════════════

apiRoutes.get('/check-pincode/:pincode', async (c) => {
  const pincode = c.req.param('pincode')
  // Simple validation + Shiprocket serviceability check
  if (!/^\d{6}$/.test(pincode)) return c.json({ valid: false, message: 'Invalid pincode' })
  
  try {
    const token = await getShiprocketToken(c.env)
    const res = await fetch(
      `https://apiv2.shiprocket.in/v1/external/courier/serviceability/?pickup_postcode=400001&delivery_postcode=${pincode}&weight=0.8&cod=1`,
      { headers: { 'Authorization': `Bearer ${token}` } }
    )
    const data = await res.json() as any
    const available = data.data?.available_courier_companies || []
    const codAvailable = available.some((c: any) => c.cod === 1)
    const minDays = available.length > 0 ? Math.min(...available.map((c: any) => c.estimated_delivery_days || 7)) : null
    
    return c.json({
      valid: true,
      deliverable: available.length > 0,
      cod_available: codAvailable,
      estimated_days: minDays,
      message: available.length > 0
        ? `Delivery available. Est. ${minDays || 5}-${(minDays || 5) + 2} days.${codAvailable ? ' COD available.' : ' COD not available for this pincode.'}`
        : 'Delivery not available for this pincode.'
    })
  } catch {
    // Fallback: assume deliverable
    return c.json({
      valid: true, deliverable: true, cod_available: true,
      estimated_days: 5, message: 'Delivery available. Est. 5-7 days. COD available.'
    })
  }
})

// ═══════════════════════════════════════
//  WISHLIST API
// ═══════════════════════════════════════

apiRoutes.post('/wishlist', async (c) => {
  const body = await c.req.json()
  const res = await supabaseFetch(c.env, 'wishlist', {
    method: 'POST',
    body: JSON.stringify(body)
  }, true)
  return c.json(await res.json(), res.status === 201 ? 201 : 400)
})

apiRoutes.delete('/wishlist/:id', async (c) => {
  const id = c.req.param('id')
  await supabaseFetch(c.env, `wishlist?id=eq.${id}`, { method: 'DELETE' }, true)
  return c.json({ success: true })
})

// ═══════════════════════════════════════
//  CONTACT FORM
// ═══════════════════════════════════════

apiRoutes.post('/contact', async (c) => {
  const body = await c.req.json()
  // Store as a lead with source='contact_form'
  const res = await supabaseFetch(c.env, 'leads', {
    method: 'POST',
    body: JSON.stringify({
      name: body.name,
      email: body.email,
      phone: body.phone || null,
      source: 'contact_form',
      notes: `Subject: ${body.subject}\n\n${body.message}`
    })
  }, true)
  if (res.status === 201) return c.json({ success: true, message: 'Message sent! We will get back to you soon.' })
  return c.json({ error: 'Failed to send message' }, 400)
})

// ═══════════════════════════════════════
//  HEALTH CHECK
// ═══════════════════════════════════════

apiRoutes.get('/health', (c) => {
  return c.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'Photo Frame Store API',
    version: '1.0.0'
  })
})
