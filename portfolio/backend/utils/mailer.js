const nodemailer = require('nodemailer');

const createTransporter = () => {
  // Gmail configuration
  if (process.env.GMAIL_USER && process.env.GMAIL_PASS) {
    return nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASS  // Use App Password, not account password
      }
    });
  }

  // Custom SMTP
  if (process.env.SMTP_HOST) {
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });
  }

  return null;
};

const sendContactNotification = async ({ name, email, message }) => {
  const transporter = createTransporter();
  
  if (!transporter) {
    console.log('⚠️  Email not configured. Skipping notification email.');
    return { success: false, reason: 'No email transporter configured' };
  }

  const ownerEmail = process.env.OWNER_EMAIL || process.env.GMAIL_USER;

  const mailOptions = {
    from: `"Portfolio Contact" <${process.env.GMAIL_USER || process.env.SMTP_USER}>`,
    to: ownerEmail,
    replyTo: email,
    subject: `🔔 New Portfolio Message from ${name}`,
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; margin: 0; padding: 0; background: #f8fafc; }
            .container { max-width: 600px; margin: 40px auto; background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.08); }
            .header { background: linear-gradient(135deg, #6366f1, #8b5cf6); padding: 32px; text-align: center; }
            .header h1 { color: white; margin: 0; font-size: 22px; font-weight: 700; }
            .header p { color: rgba(255,255,255,0.8); margin: 8px 0 0; font-size: 14px; }
            .body { padding: 32px; }
            .field { margin-bottom: 20px; }
            .label { font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; color: #94a3b8; margin-bottom: 6px; }
            .value { font-size: 15px; color: #1e293b; }
            .message-box { background: #f8fafc; border-left: 4px solid #6366f1; padding: 16px 20px; border-radius: 0 8px 8px 0; font-size: 15px; color: #334155; line-height: 1.6; }
            .footer { padding: 20px 32px; background: #f8fafc; text-align: center; font-size: 12px; color: #94a3b8; }
            .cta { display: inline-block; margin-top: 24px; padding: 12px 24px; background: linear-gradient(135deg, #6366f1, #8b5cf6); color: white; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 14px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>📬 New Contact Message</h1>
              <p>${new Date().toLocaleString('en-US', { dateStyle: 'full', timeStyle: 'short' })}</p>
            </div>
            <div class="body">
              <div class="field">
                <div class="label">From</div>
                <div class="value">${name}</div>
              </div>
              <div class="field">
                <div class="label">Email</div>
                <div class="value"><a href="mailto:${email}" style="color: #6366f1;">${email}</a></div>
              </div>
              <div class="field">
                <div class="label">Message</div>
                <div class="message-box">${message.replace(/\n/g, '<br>')}</div>
              </div>
              <a href="mailto:${email}?subject=Re: Your portfolio inquiry" class="cta">Reply to ${name}</a>
            </div>
            <div class="footer">Sent via your Portfolio Contact Form</div>
          </div>
        </body>
      </html>
    `,
    text: `New contact from ${name} (${email}):\n\n${message}`
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('📧 Email sent:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (err) {
    console.error('❌ Email send failed:', err.message);
    return { success: false, error: err.message };
  }
};

module.exports = { sendContactNotification };
