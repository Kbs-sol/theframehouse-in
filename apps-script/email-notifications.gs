/**
 * ═══════════════════════════════════════
 *  Photo Frame Store — Email Notification Script
 *  Google Apps Script for Gmail-based order notifications
 * 
 *  SETUP:
 *  1. Go to script.google.com → New Project
 *  2. Replace the code with this file
 *  3. Set Script Properties (Project Settings → Script Properties):
 *     - SUPABASE_URL: https://your-project.supabase.co
 *     - SUPABASE_SERVICE_KEY: your-service-role-key
 *     - STORE_EMAIL: your-store@gmail.com
 *  4. Set up a time-driven trigger:
 *     - Function: processUnnotifiedEvents
 *     - Trigger: Time-driven → Minutes timer → Every 5 minutes
 * ═══════════════════════════════════════
 */

const PROPERTIES = PropertiesService.getScriptProperties();
const SUPABASE_URL = PROPERTIES.getProperty('SUPABASE_URL');
const SUPABASE_KEY = PROPERTIES.getProperty('SUPABASE_SERVICE_KEY');
const STORE_EMAIL = PROPERTIES.getProperty('STORE_EMAIL') || 'hello@framestore.in';

/**
 * Main function — runs every 5 minutes via time trigger
 */
function processUnnotifiedEvents() {
  try {
    // Fetch unnotified shipment events
    const events = supabaseGet(
      'shipment_events?notified=eq.false&order=created_at.asc&limit=20'
    );
    
    if (!events || events.length === 0) {
      Logger.log('No unnotified events found.');
      return;
    }
    
    Logger.log(`Found ${events.length} unnotified events.`);
    
    for (const event of events) {
      try {
        // Fetch order details
        const orders = supabaseGet(
          `orders?or=(order_number.eq.${event.order_id},sr_order_id.eq.${event.order_id})&select=*&limit=1`
        );
        
        if (!orders || orders.length === 0) {
          Logger.log(`Order not found for event ${event.id}`);
          markAsNotified(event.id);
          continue;
        }
        
        const order = orders[0];
        const email = order.guest_email;
        
        if (!email) {
          Logger.log(`No email for order ${order.order_number}`);
          markAsNotified(event.id);
          continue;
        }
        
        // Send email based on event status
        const emailSent = sendStatusEmail(order, event);
        
        if (emailSent) {
          markAsNotified(event.id);
          Logger.log(`Email sent for event ${event.id} → ${email}`);
        }
        
        // Small delay to avoid rate limiting
        Utilities.sleep(1000);
      } catch (e) {
        Logger.log(`Error processing event ${event.id}: ${e.message}`);
      }
    }
  } catch (e) {
    Logger.log(`Main error: ${e.message}`);
  }
}

/**
 * Send status update email to customer
 */
function sendStatusEmail(order, event) {
  const statusConfig = {
    'confirmed': { subject: 'Order Confirmed', icon: '✅', color: '#22c55e', message: 'Your order has been confirmed and is being prepared.' },
    'processing': { subject: 'Frame Being Crafted', icon: '🔨', color: '#3b82f6', message: 'Your frame is being handcrafted with care.' },
    'shipped': { subject: 'Order Shipped', icon: '📦', color: '#8b5cf6', message: 'Your order is on its way!' },
    'out_for_delivery': { subject: 'Out for Delivery', icon: '🚚', color: '#f59e0b', message: 'Your order is out for delivery today!' },
    'delivered': { subject: 'Order Delivered', icon: '🎉', color: '#22c55e', message: 'Your order has been delivered! We hope you love it.' },
    'rto': { subject: 'Delivery Issue', icon: '⚠️', color: '#ef4444', message: 'There was an issue with delivery. We are working on it.' },
    'ndr': { subject: 'Delivery Attempted', icon: '📋', color: '#f59e0b', message: 'Delivery was attempted but could not be completed.' }
  };
  
  const status = (event.status || '').toLowerCase();
  const config = statusConfig[status] || {
    subject: 'Order Update',
    icon: '📋',
    color: '#C8A96E',
    message: `Status update: ${event.status}`
  };
  
  const address = typeof order.shipping_address === 'string'
    ? JSON.parse(order.shipping_address || '{}')
    : (order.shipping_address || {});
  
  const html = buildEmailHTML({
    orderNumber: order.order_number,
    customerName: address.fullName || 'Customer',
    status: event.status,
    statusIcon: config.icon,
    statusColor: config.color,
    statusMessage: config.message,
    awbCode: order.awb_code || event.awb_code || '',
    courierName: order.courier_name || '',
    location: event.location || '',
    total: order.total,
    items: typeof order.items === 'string' ? JSON.parse(order.items || '[]') : (order.items || [])
  });
  
  try {
    GmailApp.sendEmail(
      order.guest_email,
      `${config.icon} ${config.subject} — Order ${order.order_number} | Frame Store`,
      `Your order ${order.order_number} status: ${event.status}. ${config.message}`,
      {
        htmlBody: html,
        name: 'Frame Store',
        replyTo: STORE_EMAIL
      }
    );
    return true;
  } catch (e) {
    Logger.log(`Email send error: ${e.message}`);
    return false;
  }
}

/**
 * Build HTML email template
 */
function buildEmailHTML(data) {
  const itemsHTML = (data.items || []).map(item =>
    `<tr>
      <td style="padding:8px 0;font-size:13px;color:#666">${item.name || 'Photo Frame'}</td>
      <td style="padding:8px 0;font-size:13px;color:#333;text-align:right">x${item.quantity || 1}</td>
      <td style="padding:8px 0;font-size:13px;color:#333;text-align:right;font-family:monospace">Rs. ${item.price || 0}</td>
    </tr>`
  ).join('');
  
  return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;background:#f5f5f5;margin:0;padding:20px">
<div style="max-width:560px;margin:0 auto;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,0.08)">
  
  <!-- Header -->
  <div style="background:#0A0A0A;padding:24px 28px">
    <div style="font-size:20px;font-weight:700;color:#fff">🖼 Frame Store</div>
    <div style="font-size:13px;color:#C8A96E;margin-top:4px">Order ${data.orderNumber}</div>
  </div>
  
  <!-- Status Banner -->
  <div style="background:${data.statusColor}15;border-left:4px solid ${data.statusColor};padding:16px 24px">
    <div style="font-size:24px;margin-bottom:4px">${data.statusIcon}</div>
    <div style="font-size:16px;font-weight:700;color:${data.statusColor}">${data.status}</div>
    <div style="font-size:13px;color:#666;margin-top:4px">${data.statusMessage}</div>
  </div>
  
  <!-- Details -->
  <div style="padding:24px 28px">
    <div style="font-size:14px;color:#333;margin-bottom:16px">
      Hi <strong>${data.customerName}</strong>,
    </div>
    
    ${data.awbCode ? `
    <div style="background:#f8f8f8;border-radius:8px;padding:12px 16px;margin-bottom:16px">
      <div style="font-size:11px;color:#888;text-transform:uppercase;letter-spacing:1px">Tracking</div>
      <div style="font-size:14px;font-weight:600;color:#333;margin-top:4px;font-family:monospace">AWB: ${data.awbCode}</div>
      ${data.courierName ? `<div style="font-size:12px;color:#666;margin-top:2px">via ${data.courierName}</div>` : ''}
      ${data.location ? `<div style="font-size:12px;color:#666;margin-top:2px">📍 ${data.location}</div>` : ''}
    </div>` : ''}
    
    <!-- Items -->
    ${itemsHTML ? `
    <div style="margin-bottom:16px">
      <div style="font-size:12px;color:#888;text-transform:uppercase;letter-spacing:1px;margin-bottom:8px">Items</div>
      <table style="width:100%;border-collapse:collapse">${itemsHTML}</table>
    </div>` : ''}
    
    <div style="border-top:1px solid #eee;padding-top:12px;text-align:right">
      <span style="font-size:12px;color:#888">Total:</span>
      <span style="font-size:18px;font-weight:700;color:#C8A96E;margin-left:8px;font-family:monospace">Rs. ${data.total || 0}</span>
    </div>
  </div>
  
  <!-- CTA -->
  <div style="padding:0 28px 24px;text-align:center">
    <a href="https://your-store.pages.dev/track-order" style="display:inline-block;background:#C8A96E;color:#0A0A0A;font-weight:700;font-size:13px;padding:12px 32px;border-radius:8px;text-decoration:none">
      Track Your Order
    </a>
  </div>
  
  <!-- Footer -->
  <div style="background:#f8f8f8;padding:16px 28px;text-align:center;border-top:1px solid #eee">
    <div style="font-size:11px;color:#aaa">Frame Store · Premium Handcrafted Photo Frames</div>
    <div style="font-size:11px;color:#aaa;margin-top:4px">hello@framestore.in · +91 98765 43210</div>
  </div>
  
</div>
</body>
</html>`;
}

/**
 * Supabase REST API helper
 */
function supabaseGet(path) {
  const res = UrlFetchApp.fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    headers: {
      'apikey': SUPABASE_KEY,
      'Authorization': `Bearer ${SUPABASE_KEY}`,
      'Content-Type': 'application/json'
    },
    muteHttpExceptions: true
  });
  return JSON.parse(res.getContentText());
}

function supabasePatch(path, data) {
  UrlFetchApp.fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    method: 'PATCH',
    headers: {
      'apikey': SUPABASE_KEY,
      'Authorization': `Bearer ${SUPABASE_KEY}`,
      'Content-Type': 'application/json',
      'Prefer': 'return=minimal'
    },
    payload: JSON.stringify(data),
    muteHttpExceptions: true
  });
}

function markAsNotified(eventId) {
  supabasePatch(`shipment_events?id=eq.${eventId}`, { notified: true });
}

/**
 * Test function — run manually to verify setup
 */
function testSetup() {
  Logger.log('Testing Supabase connection...');
  Logger.log(`URL: ${SUPABASE_URL}`);
  
  try {
    const result = supabaseGet('products?select=id&limit=1');
    Logger.log(`Connection successful! Got ${result.length} result(s).`);
  } catch (e) {
    Logger.log(`Connection failed: ${e.message}`);
  }
}
