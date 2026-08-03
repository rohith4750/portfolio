import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

async function testGmailSMTP() {
  console.log('Testing Gmail SMTP connection for rohithtelidevara@gmail.com...');
  
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });

  try {
    await transporter.verify();
    console.log('✅ Gmail SMTP Server Connection Verified Successfully!');

    const info = await transporter.sendMail({
      from: `"Freelance Studio" <${process.env.SMTP_USER}>`,
      to: 'rohithtelidevara@gmail.com',
      subject: '🚀 Gmail SMTP Integration Test - Freelance Portfolio',
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #0f172a; color: #ffffff; border-radius: 12px;">
          <h2 style="color: #10b981;">Gmail SMTP Working 100%!</h2>
          <p>Your Gmail App Password has been successfully authenticated.</p>
          <p>All client project inquiries will now be delivered instantly to <strong>rohithtelidevara@gmail.com</strong>.</p>
          <p style="font-size: 12px; color: #94a3b8; margin-top: 15px;">Timestamp: ${new Date().toLocaleString()}</p>
        </div>
      `
    });

    console.log('✅ Test email delivered! Message ID:', info.messageId);

  } catch (err) {
    console.error('❌ Gmail SMTP Error:', err.message);
  }
}

testGmailSMTP();
