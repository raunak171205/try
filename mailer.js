// ============ BAGGYPRO EMAIL SYSTEM ============
// Email configuration
const EMAIL_CONFIG = {
    sender: 'baggypro61@gmail.com',
    password: 'mwjbtcxhfxhfyjvx', // App password
    companyRecipients: [
        'jahanvighai20@gmail.com',
        'nishthagrover830@gmail.com',
        'sagarsandhusandhu8@gmail.com',
        'pranay0709sharma@gmail.com',
        'sanyamnadda27@gmail.com'
    ]
};

// Email sending function using SMTP.js
async function sendEmail(recipient, subject, htmlContent) {
    try {
        const response = await Email.send({
            SecureToken: 'your-secure-token', // You can get this from smtpjs.com
            Host: 'smtp.gmail.com',
            Port: '587',
            Username: EMAIL_CONFIG.sender,
            Password: EMAIL_CONFIG.password,
            To: recipient,
            From: EMAIL_CONFIG.sender,
            Subject: subject,
            Body: htmlContent
        });
        
        console.log(`Email sent to ${recipient}:`, response);
        return { success: true, response };
    } catch (error) {
        console.error(`Failed to send email to ${recipient}:`, error);
        return { success: false, error };
    }
}

// Format currency
function formatCurrency(amount) {
    return '₹' + parseFloat(amount).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
}

// Generate order confirmation email for CUSTOMER
function generateCustomerEmail(order, customer) {
    const date = new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });

    // Generate items HTML
    let itemsHtml = '';
    order.items.forEach(item => {
        const isCustom = item.type === 'custom' || item.customizationId;
        itemsHtml += `
            <tr style="border-bottom: 1px solid #eee;">
                <td style="padding: 12px 0;">
                    <strong style="color: #264653;">${item.name || 'BaggyPro Bag'}</strong>
                    ${isCustom ? '<br><span style="font-size: 12px; color: #b3684b;">✨ Custom Design</span>' : ''}
                    ${item.material ? `<br><span style="font-size: 12px; color: #5f7577;">Material: ${item.material}</span>` : ''}
                    ${item.monogram ? `<br><span style="font-size: 12px; color: #5f7577;">Monogram: ${item.monogram}</span>` : ''}
                </td>
                <td style="padding: 12px; text-align: center;">x${item.quantity || 1}</td>
                <td style="padding: 12px; text-align: right;">${formatCurrency(item.price * (item.quantity || 1))}</td>
            </tr>
        `;
    });

    return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <style>
                * { margin: 0; padding: 0; box-sizing: border-box; }
                body { 
                    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
                    background: #fcfaf7;
                    color: #1e2e2e;
                    line-height: 1.6;
                }
                .container {
                    max-width: 600px;
                    margin: 30px auto;
                    background: white;
                    border-radius: 32px;
                    box-shadow: 0 20px 40px rgba(0,0,0,0.05);
                    overflow: hidden;
                    border: 1px solid #ebe4dc;
                }
                .header {
                    background: linear-gradient(145deg, #264653, #1d3b3f);
                    padding: 32px 40px;
                    text-align: center;
                }
                .header h1 {
                    color: white;
                    font-size: 28px;
                    font-weight: 600;
                    letter-spacing: -0.5px;
                    margin-bottom: 8px;
                }
                .header p {
                    color: rgba(255,255,255,0.9);
                    font-size: 16px;
                }
                .content {
                    padding: 40px;
                }
                .order-badge {
                    background: #f0e9e2;
                    padding: 20px;
                    border-radius: 20px;
                    text-align: center;
                    margin-bottom: 30px;
                }
                .order-badge h2 {
                    color: #264653;
                    font-size: 32px;
                    font-weight: 700;
                    margin-bottom: 8px;
                }
                .order-badge p {
                    color: #5f7577;
                    font-size: 14px;
                }
                .section {
                    margin-bottom: 30px;
                }
                .section-title {
                    color: #264653;
                    font-size: 18px;
                    font-weight: 600;
                    margin-bottom: 16px;
                    padding-bottom: 8px;
                    border-bottom: 2px solid #b3684b;
                    display: inline-block;
                }
                .details-grid {
                    background: #f9f6f2;
                    border-radius: 20px;
                    padding: 24px;
                    margin-bottom: 20px;
                }
                .detail-row {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: 12px;
                }
                .detail-label {
                    color: #5f7577;
                    font-weight: 500;
                }
                .detail-value {
                    color: #264653;
                    font-weight: 600;
                }
                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin: 20px 0;
                }
                th {
                    background: #264653;
                    color: white;
                    padding: 12px;
                    text-align: left;
                }
                th:first-child { border-radius: 12px 0 0 12px; }
                th:last-child { border-radius: 0 12px 12px 0; }
                .total-section {
                    background: #264653;
                    color: white;
                    padding: 20px;
                    border-radius: 16px;
                    margin-top: 20px;
                }
                .total-row {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    font-size: 20px;
                    font-weight: 700;
                }
                .payment-info {
                    background: #f4efe9;
                    border-radius: 20px;
                    padding: 24px;
                    margin: 20px 0;
                    border: 1px solid #dccfc6;
                }
                .upi-detail {
                    background: white;
                    padding: 16px;
                    border-radius: 12px;
                    font-family: monospace;
                    font-size: 18px;
                    color: #264653;
                    border: 1px solid #b3684b;
                    margin-top: 12px;
                }
                .button {
                    display: inline-block;
                    background: #b3684b;
                    color: white;
                    text-decoration: none;
                    padding: 14px 32px;
                    border-radius: 50px;
                    font-weight: 600;
                    margin-top: 24px;
                }
                .footer {
                    background: #f8f3ef;
                    padding: 32px;
                    text-align: center;
                    color: #5f7577;
                    font-size: 14px;
                    border-top: 1px solid #e7dbd2;
                }
                .signature {
                    margin-top: 24px;
                    padding-top: 24px;
                    border-top: 1px dashed #d4c5bc;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>🎒 BaggyPro</h1>
                    <p>Handcrafted Heritage · Made for Keeps</p>
                </div>
                
                <div class="content">
                    <div class="order-badge">
                        <h2>#${order.orderId}</h2>
                        <p>Order confirmed · ${date}</p>
                    </div>
                    
                    <p style="font-size: 18px; margin-bottom: 24px; color: #264653;">
                        Dear ${customer.name.split(' ')[0] || 'Customer'},
                    </p>
                    
                    <p style="margin-bottom: 24px;">
                        Thank you for choosing BaggyPro! Your order has been confirmed and our artisans are preparing your pieces with care.
                    </p>
                    
                    <div class="section">
                        <div class="section-title">📋 Order Summary</div>
                        <div class="details-grid">
                            <div class="detail-row">
                                <span class="detail-label">Order Number:</span>
                                <span class="detail-value">${order.orderId}</span>
                            </div>
                            <div class="detail-row">
                                <span class="detail-label">Order Date:</span>
                                <span class="detail-value">${date}</span>
                            </div>
                            <div class="detail-row">
                                <span class="detail-label">Payment Method:</span>
                                <span class="detail-value">${order.paymentMethod}</span>
                            </div>
                            <div class="detail-row">
                                <span class="detail-label">Order Status:</span>
                                <span class="detail-value" style="color: #4caf50;">✓ Confirmed</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="section">
                        <div class="section-title">🛍️ Items Ordered</div>
                        <table>
                            <thead>
                                <tr>
                                    <th>Item</th>
                                    <th style="text-align: center;">Qty</th>
                                    <th style="text-align: right;">Price</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${itemsHtml}
                            </tbody>
                        </table>
                        
                        <div style="margin-top: 20px; padding: 16px; background: white; border-radius: 16px;">
                            <div class="detail-row">
                                <span class="detail-label">Subtotal:</span>
                                <span class="detail-value">${formatCurrency(order.subtotal)}</span>
                            </div>
                            <div class="detail-row">
                                <span class="detail-label">Shipping:</span>
                                <span class="detail-value">${order.shipping === 0 ? 'Free' : formatCurrency(order.shipping)}</span>
                            </div>
                            <div class="detail-row">
                                <span class="detail-label">GST (18%):</span>
                                <span class="detail-value">${formatCurrency(order.tax)}</span>
                            </div>
                            ${order.codCharges > 0 ? `
                            <div class="detail-row">
                                <span class="detail-label">COD Charges:</span>
                                <span class="detail-value">${formatCurrency(order.codCharges)}</span>
                            </div>
                            ` : ''}
                        </div>
                        
                        <div class="total-section">
                            <div class="total-row">
                                <span>Total Amount</span>
                                <span style="font-size: 28px;">${formatCurrency(order.total)}</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="section">
                        <div class="section-title">📦 Shipping Address</div>
                        <div class="details-grid">
                            <div style="margin-bottom: 12px;">
                                <span style="font-size: 16px; font-weight: 600; color: #264653;">${customer.name}</span>
                            </div>
                            <div style="color: #5f7577; margin-bottom: 4px;">${customer.address}</div>
                            <div style="color: #5f7577; margin-bottom: 4px;">${customer.city}</div>
                            <div style="color: #5f7577; margin-bottom: 4px;">${customer.pincode}</div>
                            <div style="color: #5f7577; margin-top: 12px;">
                                <span style="font-weight: 600;">📞</span> ${customer.phone}
                            </div>
                            <div style="color: #5f7577;">
                                <span style="font-weight: 600;">📧</span> ${customer.email}
                            </div>
                        </div>
                    </div>
                    
                    ${order.paymentMethod === 'UPI' ? `
                    <div class="payment-info">
                        <h3 style="color: #264653; margin-bottom: 16px;">💳 UPI Payment Details</h3>
                        <p style="margin-bottom: 8px;">Your payment was successful via UPI:</p>
                        <div class="upi-detail">
                            <strong>UPI ID:</strong> ${order.upiId}
                        </div>
                    </div>
                    ` : `
                    <div class="payment-info">
                        <h3 style="color: #264653; margin-bottom: 8px;">💵 Cash on Delivery</h3>
                        <p style="color: #5f7577;">Please keep ₹${order.codCharges} ready as COD charges. Pay the remaining amount at delivery.</p>
                    </div>
                    `}
                    
                    <div style="text-align: center;">
                        <a href="https://baggypro.com/track?order=${order.orderId}" class="button">
                            📍 Track Your Order
                        </a>
                    </div>
                    
                    <div class="signature">
                        <p style="font-style: italic; color: #5f7577; margin-bottom: 16px;">
                            "Every BaggyPro piece is handcrafted by master artisans. Your patience supports slow, ethical fashion."
                        </p>
                        <div style="display: flex; align-items: center; gap: 8px; justify-content: center;">
                            <span style="font-size: 14px; color: #264653;">With gratitude,</span>
                            <span style="font-weight: 700; color: #b3684b;">The BaggyPro Atelier</span>
                        </div>
                    </div>
                </div>
                
                <div class="footer">
                    <p style="margin-bottom: 16px;">
                        <span style="display: inline-block; margin: 0 12px;">📞 +91 9034680748</span>
                        <span style="display: inline-block; margin: 0 12px;">✉️ hello@baggypro.com</span>
                    </p>
                    <p style="margin-bottom: 12px;">
                        <span style="color: #264653;">Chandigarh · Atelier · Since 2025</span>
                    </p>
                    <p style="font-size: 12px; opacity: 0.8;">
                        This email was sent to ${customer.email}. For any queries, reply to this email.
                    </p>
                </div>
            </div>
        </body>
        </html>
    `;
}

// Generate order notification email for COMPANY TEAM
function generateCompanyEmail(order, customer) {
    const date = new Date().toLocaleString('en-IN');
    
    // Generate items summary
    let itemsSummary = '';
    order.items.forEach(item => {
        const isCustom = item.type === 'custom' || item.customizationId;
        itemsSummary += `
            <tr>
                <td style="padding: 8px; border-bottom: 1px solid #eee;">${item.name || 'Bag'}</td>
                <td style="padding: 8px; border-bottom: 1px solid #eee; text-align: center;">${isCustom ? '✨ Custom' : 'Standard'}</td>
                <td style="padding: 8px; border-bottom: 1px solid #eee; text-align: center;">${item.quantity || 1}</td>
                <td style="padding: 8px; border-bottom: 1px solid #eee; text-align: right;">${formatCurrency(item.price * (item.quantity || 1))}</td>
            </tr>
        `;
    });

    return `
        <!DOCTYPE html>
        <html>
        <head>
            <style>
                body { font-family: 'Inter', sans-serif; background: #f5f5f5; }
                .container { max-width: 650px; margin: 30px auto; background: white; border-radius: 24px; overflow: hidden; }
                .header { background: #264653; padding: 24px; color: white; }
                .content { padding: 32px; }
                .order-card { background: #f8f3ef; padding: 20px; border-radius: 16px; margin: 20px 0; }
                .badge { background: #b3684b; color: white; padding: 4px 12px; border-radius: 50px; font-size: 12px; }
                table { width: 100%; border-collapse: collapse; }
                th { text-align: left; background: #264653; color: white; padding: 10px; }
                td { padding: 10px; }
                .total { font-size: 20px; font-weight: 700; color: #264653; margin-top: 16px; text-align: right; }
                .footer { background: #f8f3ef; padding: 20px; text-align: center; color: #5f7577; }
                .customer-info { background: white; border: 1px solid #e7dbd2; border-radius: 12px; padding: 16px; margin: 16px 0; }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1 style="margin: 0; font-size: 24px;">📦 NEW ORDER RECEIVED</h1>
                    <p style="opacity: 0.9; margin-top: 8px;">BaggyPro · Atelier Alert</p>
                </div>
                
                <div class="content">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
                        <h2 style="color: #264653; margin: 0;">Order #${order.orderId}</h2>
                        <span class="badge">${order.paymentMethod}</span>
                    </div>
                    
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 24px;">
                        <div style="background: #264653; color: white; padding: 16px; border-radius: 12px;">
                            <div style="font-size: 14px; opacity: 0.9;">Order Value</div>
                            <div style="font-size: 28px; font-weight: 700;">${formatCurrency(order.total)}</div>
                        </div>
                        <div style="background: #b3684b; color: white; padding: 16px; border-radius: 12px;">
                            <div style="font-size: 14px; opacity: 0.9;">Items</div>
                            <div style="font-size: 28px; font-weight: 700;">${order.items.length}</div>
                        </div>
                    </div>
                    
                    <div class="customer-info">
                        <h3 style="color: #264653; margin-top: 0; margin-bottom: 16px; display: flex; align-items: center; gap: 8px;">
                            <i class="fas fa-user"></i> Customer Details
                        </h3>
                        <p><strong>Name:</strong> ${customer.name}</p>
                        <p><strong>Email:</strong> <a href="mailto:${customer.email}" style="color: #b3684b;">${customer.email}</a></p>
                        <p><strong>Phone:</strong> <a href="tel:${customer.phone}" style="color: #b3684b;">${customer.phone}</a></p>
                        <p><strong>Address:</strong> ${customer.address}, ${customer.city} - ${customer.pincode}</p>
                    </div>
                    
                    <h3 style="color: #264653; margin: 24px 0 16px;">🛒 Order Details</h3>
                    <table>
                        <thead>
                            <tr>
                                <th>Item</th>
                                <th>Type</th>
                                <th style="text-align: center;">Qty</th>
                                <th style="text-align: right;">Amount</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${itemsSummary}
                        </tbody>
                    </table>
                    
                    <div style="margin-top: 24px; padding: 16px; background: #f9f6f2; border-radius: 12px;">
                        <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                            <span>Subtotal:</span>
                            <span>${formatCurrency(order.subtotal)}</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                            <span>Shipping:</span>
                            <span>${order.shipping === 0 ? 'Free' : formatCurrency(order.shipping)}</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                            <span>GST (18%):</span>
                            <span>${formatCurrency(order.tax)}</span>
                        </div>
                        ${order.codCharges > 0 ? `
                        <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                            <span>COD Charges:</span>
                            <span>${formatCurrency(order.codCharges)}</span>
                        </div>
                        ` : ''}
                        <div style="display: flex; justify-content: space-between; margin-top: 16px; padding-top: 16px; border-top: 2px solid #264653; font-size: 20px; font-weight: 700; color: #264653;">
                            <span>TOTAL</span>
                            <span>${formatCurrency(order.total)}</span>
                        </div>
                    </div>
                    
                    <div style="margin-top: 24px; padding: 16px; background: #fff4e5; border-radius: 12px; border-left: 4px solid #b3684b;">
                        <p style="margin: 0; color: #264653;">
                            <strong>⏱️ Production Timeline:</strong> 5-7 business days
                        </p>
                        <p style="margin: 8px 0 0; color: #5f7577; font-size: 14px;">
                            Shipping via BlueDart · Tracking will be updated soon
                        </p>
                    </div>
                    
                    <div style="margin-top: 32px; text-align: center;">
                        <a href="https://baggypro.com/admin/orders/${order.orderId}" style="background: #264653; color: white; text-decoration: none; padding: 12px 32px; border-radius: 50px; font-weight: 600; display: inline-block;">
                            🏭 View in Admin Panel
                        </a>
                    </div>
                </div>
                
                <div class="footer">
                    <p style="margin: 0; font-size: 12px;">
                        BaggyPro Atelier · Chandigarh · This is an automated order notification
                    </p>
                    <p style="margin: 8px 0 0; font-size: 12px;">
                        Order received at ${date}
                    </p>
                </div>
            </div>
        </body>
        </html>
    `;
}

// Main function to send all order emails
async function sendOrderEmails(order, customer) {
    const results = {
        customer: null,
        company: []
    };

    try {
        // 1. Send email to CUSTOMER
        const customerEmailHtml = generateCustomerEmail(order, customer);
        results.customer = await sendEmail(
            customer.email,
            `🎒 Order Confirmed #${order.orderId} - Thank you for choosing BaggyPro`,
            customerEmailHtml
        );

        // 2. Send email to ALL COMPANY RECIPIENTS
        for (const recipient of EMAIL_CONFIG.companyRecipients) {
            const companyEmailHtml = generateCompanyEmail(order, customer);
            const result = await sendEmail(
                recipient,
                `🏭 NEW ORDER #${order.orderId} - ₹${order.total} - ${customer.name}`,
                companyEmailHtml
            );
            results.company.push({ recipient, result });
        }

        return { success: true, results };
    } catch (error) {
        console.error('Email sending failed:', error);
        return { success: false, error };
    }
}

// Make functions globally available
window.BaggyProMailer = {
    sendOrderEmails,
    formatCurrency,
    generateCustomerEmail,
    generateCompanyEmail
};