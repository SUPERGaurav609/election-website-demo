import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }

  try {
    const { name, phone, email, city, constituency, state, role, message, source } = req.body || {};

    if (!name || !phone) {
      return res.status(400).json({ success: false, message: 'Name and Phone are required' });
    }

    const configuredSmtpHost = process.env.SMTP_HOST?.trim();
    const smtpHost =
      !configuredSmtpHost || configuredSmtpHost.toLowerCase() === 'mail.vikasdarpan.com'
        ? '103.120.179.212'
        : configuredSmtpHost;
    const smtpPort = Number(process.env.SMTP_PORT) || 465;
    const smtpSecure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === 'true' : smtpPort === 465;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    if (!smtpHost || !smtpUser || !smtpPass) {
      console.error('Inquiry email SMTP configuration is incomplete');
      return res.status(503).json({ success: false, message: 'Email service is not configured' });
    }

    const phoneDigits = phone.replace(/\D/g, '');
    const phoneNumber = phoneDigits.length === 10 ? `+91${phoneDigits}` : `+${phoneDigits}`;
    const whatsappNumber = phoneDigits.length === 10 ? `91${phoneDigits}` : phoneDigits;

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
      tls: {
        servername: process.env.SMTP_TLS_SERVERNAME || 'mail.vikasdarpan.com',
      },
    });

    const mailSubject = `New website inquiry - ${name}`;

    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; background-color: #ffffff;">
        <div style="background: linear-gradient(135deg, #f26522, #0c2340); padding: 24px; text-align: center; color: #ffffff;">
          <h1 style="margin: 0; font-size: 22px; font-weight: 800;">विकास दर्पण (Vikas Darpan)</h1>
          <p style="margin: 4px 0 0; font-size: 13px; font-weight: 600; opacity: 0.95;">आपकी आवाज़ | बेहतर कल की ओर — जनता से जनहित तक</p>
          <p style="margin: 6px 0 0; font-size: 12px; opacity: 0.85;">नई वेबसाइट पूछताछ (New Website Inquiry / Demo Request)</p>
        </div>
        
        <div style="padding: 24px; color: #334155; line-height: 1.6;">
          <h2 style="font-size: 18px; color: #0c2340; border-bottom: 2px solid #f1f5f9; padding-bottom: 8px; margin-top: 0;">
            पूछताछ विवरण (Inquiry Details)
          </h2>
          
          <table style="width: 100%; border-collapse: collapse; margin-top: 12px;">
            <tr>
              <td style="padding: 8px 0; font-weight: bold; width: 140px; color: #64748b;">नाम (Name):</td>
              <td style="padding: 8px 0; font-weight: bold; color: #0f172a;">${name || 'N/A'}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #64748b;">मोबाइल (Phone):</td>
              <td style="padding: 8px 0; color: #0f172a;">
                <a href="tel:${phoneNumber}" style="color: #f26522; font-weight: bold; text-decoration: none;">${phone}</a>
              </td>
            </tr>
            ${email ? `
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #64748b;">ईमेल (Email):</td>
              <td style="padding: 8px 0; color: #0f172a;"><a href="mailto:${email}" style="color: #2563eb;">${email}</a></td>
            </tr>` : ''}
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #64748b;">स्थान / विधानसभा:</td>
              <td style="padding: 8px 0; color: #0f172a;">${city || constituency || 'N/A'} ${state ? `, ${state}` : ''}</td>
            </tr>
            ${role ? `
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #64748b;">पद / भूमिका (Role):</td>
              <td style="padding: 8px 0; color: #0f172a;">${role}</td>
            </tr>` : ''}
            ${message ? `
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #64748b;">संदेश (Message):</td>
              <td style="padding: 8px 0; color: #0f172a;">${message}</td>
            </tr>` : ''}
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #64748b;">स्रोत (Source):</td>
              <td style="padding: 8px 0; color: #64748b; font-size: 13px;">${source || 'Website Demo Form'}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #64748b;">तारीख व समय:</td>
              <td style="padding: 8px 0; color: #64748b; font-size: 13px;">${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}</td>
            </tr>
          </table>
          <table role="presentation" style="border-collapse: collapse; margin-top: 20px;">
            <tr>
              <td style="padding: 0 8px 8px 0;">
                <a href="tel:${phoneNumber}" style="display: inline-block; padding: 12px 18px; border-radius: 6px; background-color: #f26522; color: #ffffff; font-weight: bold; text-decoration: none;">Call</a>
              </td>
              <td style="padding: 0 8px 8px 0;">
                <a href="https://wa.me/${whatsappNumber}" style="display: inline-block; padding: 12px 18px; border-radius: 6px; background-color: #0a8543; color: #ffffff; font-weight: bold; text-decoration: none;">WhatsApp</a>
              </td>
              <td style="padding: 0 8px 8px 0;">
                <a href="sms:${phoneNumber}" style="display: inline-block; padding: 12px 18px; border-radius: 6px; background-color: #0c2340; color: #ffffff; font-weight: bold; text-decoration: none;">SMS</a>
              </td>
            </tr>
          </table>
        </div>
        
        <div style="background-color: #f8fafc; padding: 16px; text-align: center; font-size: 12px; color: #94a3b8; border-top: 1px solid #e2e8f0;">
          यह ईमेल विकास दर्पण (Vikas Darpan / DigiCoders) वेबसाइट इन्क्वायरी सिस्टम द्वारा स्वचालित भेजा गया है।
        </div>
      </div>
    `;

    const info = await transporter.sendMail({
      from: { name: 'Vikas Darpan Website', address: smtpUser },
      envelope: { from: smtpUser, to: 'digicoderstech@gmail.com' },
      to: 'digicoderstech@gmail.com',
      replyTo: email || smtpUser,
      subject: mailSubject,
      text: `New Inquiry:\nName: ${name}\nPhone: ${phone}\nCall: tel:${phoneNumber}\nWhatsApp: https://wa.me/${whatsappNumber}\nSMS: sms:${phoneNumber}\nLocation: ${city || constituency || ''}\nMessage: ${message || ''}`,
      html: htmlContent,
    });

    return res.status(200).json({
      success: true,
      message: 'Inquiry email sent successfully',
      messageId: info.messageId,
    });
  } catch (error) {
    console.error('Error sending inquiry email:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to send inquiry email',
      error: error.message,
    });
  }
}
