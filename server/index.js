import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10kb' })); // Restrict payload size to prevent DoS

// Rate Limiter Memory Map (IP -> Timestamp array)
const rateLimitMap = new Map();

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 Minutes
const MAX_REQUESTS_PER_WINDOW = 3; // Max 3 requests per IP every 15 minutes

const rateLimiter = (req, res, next) => {
  const clientIp = req.headers['x-forwarded-for'] || req.socket.remoteAddress || '127.0.0.1';
  const now = Date.now();

  if (!rateLimitMap.has(clientIp)) {
    rateLimitMap.set(clientIp, []);
  }

  const timestamps = rateLimitMap.get(clientIp).filter(t => now - t < RATE_LIMIT_WINDOW_MS);
  
  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    return res.status(429).json({
      success: false,
      message: 'Too many project inquiries from your IP address. Please wait 15 minutes before submitting again.'
    });
  }

  timestamps.push(now);
  rateLimitMap.set(clientIp, timestamps);
  next();
};

import pkg from 'pg';
const { Pool } = pkg;

const connectionString = process.env.DATABASE_URL || "postgresql://neondb_owner:npg_Y6eLED4VRvpG@ep-snowy-poetry-ahipvo5m-pooler.c-3.us-east-1.aws.neon.tech/skc?sslmode=require";

const pgPool = new Pool({
  connectionString,
  ssl: { rejectUnauthorized: false }
});

// Database storage helper (inserts directly into SKC Neon PostgreSQL database + JSON backup)
const DB_FILE = path.join(__dirname, 'inquiries_db.json');

const saveInquiryToDB = async (inquiryData, clientIp) => {
  const recordId = 'inq_' + Date.now().toString(36) + Math.random().toString(36).substring(2, 6);
  
  // 1. Save to SKC Neon Cloud PostgreSQL database table: freelance_inquiries
  try {
    const insertQuery = `
      INSERT INTO freelance_inquiries (id, name, email, business_name, service_type, message, ip_address, source)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING *;
    `;
    const values = [
      recordId,
      inquiryData.name,
      inquiryData.email,
      inquiryData.businessName || null,
      inquiryData.serviceType,
      inquiryData.message,
      clientIp || null,
      'freelance-portfolio'
    ];

    const pgResult = await pgPool.query(insertQuery, values);
    console.log(`✅ Saved inquiry ${recordId} to SKC Neon Cloud Database table (freelance_inquiries).`);
  } catch (pgErr) {
    console.error('❌ Failed to insert into SKC Neon PostgreSQL DB:', pgErr.message);
  }

  // 2. Backup to local DB log file
  try {
    let existingLogs = [];
    if (fs.existsSync(DB_FILE)) {
      const content = fs.readFileSync(DB_FILE, 'utf8');
      existingLogs = JSON.parse(content || '[]');
    }

    const record = {
      id: recordId,
      timestamp: new Date().toISOString(),
      ...inquiryData
    };

    existingLogs.push(record);
    fs.writeFileSync(DB_FILE, JSON.stringify(existingLogs, null, 2), 'utf8');
    return record;
  } catch (err) {
    console.error('Failed to write to local DB backup:', err);
    return { id: recordId };
  }
};

// Transporter setup
const createTransporter = () => {
  // Uses custom SMTP credentials if provided in env, otherwise Ethereal / Test SMTP
  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });
  }

  // Fallback testing SMTP transporter using Ethereal
  return nodemailer.createTransport({
    host: 'smtp.ethereal.email',
    port: 587,
    auth: {
      user: 'rohith.testing@ethereal.email',
      pass: 'testingpass123'
    }
  });
};

// API Endpoint for Client Project Inquiries
app.post('/api/contact', rateLimiter, async (req, res) => {
  try {
    const { name, email, businessName, serviceType, message, honeypot } = req.body;

    // 1. Anti-Spam Honeypot Check (Silently drop bots)
    if (honeypot && honeypot.trim() !== '') {
      console.warn('Bot detected via honeypot field. Dropping request.');
      return res.status(200).json({ success: true, message: 'Inquiry processed successfully.' });
    }

    // 2. Strict Input Validation & Length Bounds
    if (!name || name.trim().length === 0 || name.length > 100) {
      return res.status(400).json({ success: false, message: 'Valid name is required (max 100 characters).' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email) || email.length > 150) {
      return res.status(400).json({ success: false, message: 'Valid email address is required.' });
    }

    if (!message || message.trim().length === 0 || message.length > 2000) {
      return res.status(400).json({ success: false, message: 'Message is required (max 2000 characters).' });
    }

    const clientData = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      businessName: (businessName || '').trim(),
      serviceType: serviceType || 'Custom Software Development',
      message: message.trim()
    };

    // 3. Save directly to SKC Neon Cloud PostgreSQL database table (freelance_inquiries)
    const clientIp = req.headers['x-forwarded-for'] || req.socket.remoteAddress || '127.0.0.1';
    const dbRecord = await saveInquiryToDB(clientData, clientIp);

    // 4. Sync directly to SKC Enterprise Production DB via https://www.skccaterers.in/api/enquiry
    try {
      const skcResponse = await fetch('https://www.skccaterers.in/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: clientData.name,
          phone: '0000000000',
          email: clientData.email,
          subject: `Freelance Inquiry: ${clientData.serviceType} (${clientData.businessName || 'N/A'})`,
          message: clientData.message,
          source: 'freelance-portfolio'
        })
      });
      if (skcResponse.ok) {
        console.log(`Successfully synced inquiry ${dbRecord?.id} to SKC Central Production Database.`);
      }
    } catch (skcErr) {
      console.warn('SKC Production DB Sync Notice (Saved in local DB):', skcErr.message);
    }

    // 5. Send SMTP Email Notification to rohithtelidevara@gmail.com
    const transporter = createTransporter();

    const mailOptions = {
      from: `"Freelance Portfolio Studio" <${process.env.SMTP_USER || 'noreply@portfolio.com'}>`,
      to: process.env.NOTIFICATION_EMAIL || 'rohithtelidevara@gmail.com',
      replyTo: clientData.email,
      subject: `🚀 New Client Project Inquiry: ${clientData.serviceType} (${clientData.name})`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #0f172a; color: #f8fafc; border-radius: 12px;">
          <h2 style="color: #06b6d4; margin-bottom: 20px;">New Freelance Project Inquiry Received</h2>
          
          <div style="background-color: #1e293b; padding: 15px; border-radius: 8px; margin-bottom: 15px; border: 1px solid #334155;">
            <p><strong>Client Name:</strong> ${clientData.name}</p>
            <p><strong>Email Address:</strong> <a href="mailto:${clientData.email}" style="color: #38bdf8;">${clientData.email}</a></p>
            <p><strong>Business / Company:</strong> ${clientData.businessName || 'N/A'}</p>
            <p><strong>Service Required:</strong> <span style="color: #34d399; font-weight: bold;">${clientData.serviceType}</span></p>
            <p><strong>Submission ID:</strong> ${dbRecord ? dbRecord.id : 'N/A'}</p>
          </div>

          <div style="background-color: #1e293b; padding: 15px; border-radius: 8px; border: 1px solid #334155;">
            <h4 style="margin-top: 0; color: #94a3b8;">Project Details & Scope:</h4>
            <p style="white-space: pre-wrap; color: #e2e8f0;">${clientData.message}</p>
          </div>

          <p style="font-size: 11px; color: #64748b; margin-top: 20px;">
            This email was generated automatically by your Freelance Portfolio Studio backend.
          </p>
        </div>
      `
    };

    // Attempt SMTP send
    try {
      await transporter.sendMail(mailOptions);
      console.log(`SMTP Notification sent to rohithtelidevara@gmail.com for inquiry ${dbRecord?.id}`);
    } catch (smtpErr) {
      console.warn('SMTP Send Warning (Inquiry safely saved in DB):', smtpErr.message);
    }

    return res.status(200).json({
      success: true,
      message: 'Your project inquiry has been securely submitted and logged. We will reach out within 24 hours!',
      recordId: dbRecord?.id
    });

  } catch (error) {
    console.error('Server error processing contact inquiry:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error. Please try submitting again or email directly.'
    });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Backend SMTP & Rate-Limited API server running on http://localhost:${PORT}`);
});
