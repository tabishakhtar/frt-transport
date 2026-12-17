
import 'dotenv/config';
import dns from 'node:dns';

// Configure DNS before connecting to MongoDB
dns.setServers(['8.8.8.8', '8.8.4.4']);

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import bcrypt from 'bcryptjs';
import rateLimit from 'express-rate-limit';

import connectDB from './config/db.js';
import Admin from './models/Admin.js';
import inquiryRoutes from './routes/inquiryRoutes.js';
import authRoutes from './routes/authRoutes.js';
import adminRoutes from './routes/adminRoutes.js';

const app = express();

app.set('trust proxy', 1);

app.use(helmet());

app.use(cors({
  origin: (origin, cb) => {
    const allowed = (process.env.CLIENT_ORIGIN || 'http://localhost:5173')
      .split(',')
      .map(s => s.trim());

    if (!origin || allowed.includes(origin)) {
      return cb(null, true);
    }

    return cb(new Error('Origin not allowed by CORS'));
  }
}));

app.use(express.json({ limit: '20kb' }));

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'FRT Transport API'
  });
});

app.use(
  '/api/inquiries',
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 12,
    standardHeaders: true,
    legacyHeaders: false
  }),
  inquiryRoutes
);

app.use(
  '/api/auth',
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 10,
    standardHeaders: true,
    legacyHeaders: false
  }),
  authRoutes
);

app.use('/api/admin', adminRoutes);

app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ message: 'Server error' });
});

const PORT = process.env.PORT || 5000;

try {
  await connectDB();

  if (process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD) {
    const email = process.env.ADMIN_EMAIL.toLowerCase();
    const exists = await Admin.findOne({ email });

    if (!exists) {
      const password = await bcrypt.hash(
        process.env.ADMIN_PASSWORD,
        12
      );

      await Admin.create({ email, password });
      console.log(`Initial admin created: ${email}`);
    } else {
      console.log('Initial admin already exists.');
    }
  }

  app.listen(PORT, () => {
    console.log(`FRT API listening on port ${PORT}`);
  });

} catch (err) {
  console.error('Startup failed:', err);
  process.exit(1);
}
