function orderConfirmationTemplate({ orderId, customerName, itemsHtml, totalAmount, trackingNumber }) {
  return `
  <!doctype html>
  <html>
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
    <title>Order Confirmation</title>
    <style>
      body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; background:#f6f7fb; margin:0; padding:0; }
      .container { max-width:680px; margin:24px auto; background:#ffffff; border-radius:10px; overflow:hidden; box-shadow:0 10px 30px rgba(15,23,42,0.08); }
      .header { background: linear-gradient(90deg,#f97316,#d9480f); padding:20px 24px; color:white; text-align:center; }
      .brand { font-weight:800; letter-spacing:1px; font-size:20px; }
      .content { padding:22px 26px; color:#111827; }
      h1 { font-size:20px; margin:0 0 8px; }
      p { margin:0 0 12px; color:#4b5563; }
      .order-meta { background:#f8fafc; border-radius:8px; padding:12px; margin:12px 0; border:1px solid #eef2f7; }
      table { width:100%; border-collapse:collapse; margin-top:12px; }
      th { text-align:left; color:#374151; font-size:13px; padding-bottom:8px; }
      td { padding:10px 0; border-bottom:1px solid #f1f5f9; color:#374151; font-size:14px; }
      .total { text-align:right; font-weight:700; font-size:16px; padding-top:12px; }
      .cta { display:inline-block; margin-top:18px; background:#111827; color:white; padding:10px 18px; border-radius:8px; text-decoration:none; }
      .footer { background:#fbf7f4; padding:14px 22px; text-align:center; font-size:13px; color:#6b7280; }
      @media (max-width:600px) { .container{ margin:10px; } .header{padding:16px;} .content{padding:16px;} }
    </style>
  </head>
  <body>
    <div class="container">
      <div class="header">
        <div class="brand">FITHUB</div>
      </div>
      <div class="content">
        <h1>Thanks for your order, ${customerName || 'Customer'}!</h1>
        <p>We've received your order <strong>#${orderId}</strong>. We'll send another update when your order ships.</p>

        <div class="order-meta">
          <div><strong>Order ID:</strong> ${orderId}</div>
          ${trackingNumber ? `<div><strong>Tracking:</strong> ${trackingNumber}</div>` : ''}
        </div>

        <h2 style="font-size:15px; margin:14px 0 6px; color:#111827;">Order Summary</h2>
        <table>
          <thead>
            <tr><th>Item</th><th style="text-align:center">Qty</th><th style="text-align:right">Subtotal</th></tr>
          </thead>
          <tbody>
            ${itemsHtml}
          </tbody>
        </table>

        <div class="total">Total: PHP ${Number(totalAmount).toFixed(2)}</div>

        <div style="text-align:center; margin-top:18px;">
          <a class="cta" href="https://example.com/orders/${orderId}">View your order</a>
        </div>

        <p style="margin-top:18px; font-size:13px; color:#6b7280;">Questions? Reply to this email or contact our support team. We're here to help.</p>
      </div>
      <div class="footer">&copy; ${new Date().getFullYear()} FitHub Store • Move better, live better.</div>
    </div>
  </body>
  </html>
  `;
}

function registrationTemplate({ customerName }) {
  return `
  <!doctype html>
  <html>
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
    <title>Welcome to FitHub</title>
    <style>
      body{font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; background:#f6f7fb; margin:0;padding:0}
      .wrap{max-width:680px;margin:24px auto;background:#fff;border-radius:10px;overflow:hidden;box-shadow:0 8px 24px rgba(15,23,42,0.06)}
      .hero{background:linear-gradient(90deg,#f97316,#d9480f);padding:18px 22px;color:#fff;text-align:center}
      .content{padding:20px}
      .cta{display:inline-block;background:#111827;color:#fff;padding:10px 16px;border-radius:8px;text-decoration:none}
    </style>
  </head>
  <body>
    <div class="wrap">
      <div class="hero"><strong>FITHUB</strong></div>
      <div class="content">
        <h1 style="margin-top:0">Welcome, ${customerName || 'Friend'}!</h1>
        <p style="color:#4b5563">Thanks for registering at FitHub. You're all set — explore our latest fitness gear and start moving better today.</p>
        <p style="text-align:center;margin-top:18px"><a class="cta" href="${process.env.FRONTEND_URL || 'http://localhost:5500' }/login.html">Sign in to your account</a></p>
        <p style="margin-top:18px;color:#6b7280;font-size:13px">Need help? Reply to this email and our support team will assist you.</p>
      </div>
    </div>
  </body>
  </html>
  `;
}

function passwordResetTemplate({ customerName, resetUrl }) {
  return `
  <!doctype html>
  <html>
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
    <title>Password Reset</title>
    <style>
      body{font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; background:#f6f7fb; margin:0;padding:0}
      .wrap{max-width:680px;margin:24px auto;background:#fff;border-radius:10px;overflow:hidden;box-shadow:0 8px 24px rgba(15,23,42,0.06)}
      .hero{background:linear-gradient(90deg,#f97316,#d9480f);padding:18px 22px;color:#fff;text-align:center}
      .content{padding:20px}
      .cta{display:inline-block;background:#111827;color:#fff;padding:10px 16px;border-radius:8px;text-decoration:none}
    </style>
  </head>
  <body>
    <div class="wrap">
      <div class="hero"><strong>FITHUB</strong></div>
      <div class="content">
        <h1 style="margin-top:0">Reset your password</h1>
        <p style="color:#4b5563">Hi ${customerName || 'there'}, click the button below to reset your password. This link will expire in one hour.</p>
        <p style="text-align:center;margin-top:18px"><a class="cta" href="${resetUrl}">Reset password</a></p>
        <p style="margin-top:18px;color:#6b7280;font-size:13px">If you did not request a password reset, you can safely ignore this email.</p>
      </div>
    </div>
  </body>
  </html>
  `;
}

module.exports = { orderConfirmationTemplate, registrationTemplate, passwordResetTemplate };

