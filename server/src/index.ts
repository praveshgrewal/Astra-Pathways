import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { initDatabase, db } from './db/index.js';
import { seedDatabase, ensureDualTrackPrograms } from './db/seed.js';
import authRoutes from './routes/auth.js';
import programsRoutes from './routes/programs.js';
import leadsRoutes from './routes/leads.js';
import contentRoutes from './routes/content.js';
import studentRoutes from './routes/student.js';
import adminRoutes from './routes/admin.js';
import formsRoutes from './routes/forms.js';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const isProd = process.env.NODE_ENV === 'production';

// Render / Reverse Proxy trust for accurate client IP rate limiting
app.set('trust proxy', 1);

// Initialize Database schema
initDatabase();

// Auto-seed initial data if database is fresh/empty, or upgrade legacy single-track programs to dual-track
try {
  const row = db.prepare('SELECT COUNT(*) as count FROM programs').get() as { count: number };
  if (row && row.count === 0) {
    console.log('🌱 Fresh empty database detected. Auto-seeding initial production data...');
    seedDatabase(false);
  } else {
    const hasLegacyOrMissingDual = db.prepare(
      "SELECT COUNT(*) as count FROM programs WHERE id IN ('ai-and-machine-learning', 'data-science-and-analytics', 'cybersecurity-fundamentals', 'cloud-computing-and-devops')"
    ).get() as { count: number };
    const dualCount = db.prepare(
      "SELECT COUNT(*) as count FROM programs WHERE id LIKE '%-learners' OR id LIKE '%-skill-to-scale'"
    ).get() as { count: number };
    const outdatedCurriculum = db.prepare(
      'SELECT COUNT(*) as count FROM programs WHERE (id LIKE \'%-learners\' OR id LIKE \'%-skill-to-scale\') AND curriculum_modules NOT LIKE \'%"MOD 01%\''
    ).get() as { count: number };
    if (
      (hasLegacyOrMissingDual && hasLegacyOrMissingDual.count > 0) ||
      (dualCount && dualCount.count < 10) ||
      (outdatedCurriculum && outdatedCurriculum.count > 0)
    ) {
      console.log('🔄 Synchronizing dual-track programs (Learner\'s & Skill-to-Scale official curricula)...');
      ensureDualTrackPrograms();
    }
  }
} catch (err) {
  console.warn('Auto-seed check note:', err);
}

// 1. Production & Local CORS Configuration
const normalizeOrigin = (url: string) =>
  url.trim().toLowerCase().replace(/:443$/, '').replace(/:80$/, '').replace(/\/+$/, '');

const defaultAllowedOrigins = [
  'https://astra-pathways.onrender.com',
  'https://madyanholdings.com',
  'https://www.madyanholdings.com',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:5000',
  'http://127.0.0.1:5000',
  'http://localhost:3000',
  'http://127.0.0.1:3000'
].map(normalizeOrigin);

const envOrigins = process.env.CLIENT_ORIGIN
  ? process.env.CLIENT_ORIGIN.split(',').map(normalizeOrigin).filter(Boolean)
  : [];

const allowedOriginsSet = new Set([...defaultAllowedOrigins, ...envOrigins]);

const corsOptions: cors.CorsOptions = {
  origin: (origin, callback) => {
    // Allow requests with no origin (e.g. same-origin static assets, mobile apps, curl, server-to-server)
    if (!origin) {
      return callback(null, true);
    }

    const normalized = normalizeOrigin(origin);
    if (allowedOriginsSet.has(normalized)) {
      return callback(null, true);
    }

    // In local development mode, allow localhost/local network origins flexibly
    if (!isProd) {
      return callback(null, true);
    }

    console.warn(`[CORS Blocked] Origin not allowed: ${origin}`);
    return callback(new Error('Cross-Origin Request Blocked by Security Policy'));
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: [
    'Content-Type',
    'Authorization',
    'X-Requested-With',
    'Accept',
    'Origin'
  ],
  exposedHeaders: ['Content-Range', 'X-Content-Range'],
  maxAge: 86400, // 24 hours preflight cache
  optionsSuccessStatus: 204
};

// CORS must be first in the middleware chain to handle preflight OPTIONS and attach headers
app.use(cors(corsOptions));
app.options('*', cors(corsOptions));

// 2. Security Headers (Helmet)
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com", "data:"],
      imgSrc: ["'self'", "data:", "blob:", "https:"],
      connectSrc: ["'self'", "https:", "http://localhost:*", "http://127.0.0.1:*"]
    }
  },
  crossOriginEmbedderPolicy: false,
  crossOriginResourcePolicy: { policy: "cross-origin" }
}));

// 3. Rate Limiters (skip OPTIONS preflight requests)
// General API rate limiter: 200 requests per 15 min
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) => req.method === 'OPTIONS',
  message: {
    success: false,
    message: 'Too many requests from this IP. Please try again after 15 minutes.'
  }
});

// Strict Auth limiter: 15 login/registration requests per 15 min (brute force protection)
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) => req.method === 'OPTIONS',
  message: {
    success: false,
    message: 'Too many authentication attempts. Please try again after 15 minutes.'
  }
});

// Lead / Contact inquiry limiter: 10 submissions per 15 min (anti-spam)
const leadsLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) => req.method === 'OPTIONS',
  message: {
    success: false,
    message: 'Too many inquiries submitted from this connection. Please wait a few minutes before submitting again.'
  }
});

app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ extended: true, limit: '5mb' }));

// 4. Static uploads directory
const uploadsDir = path.join(process.cwd(), 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}
app.use('/uploads', express.static(uploadsDir));

// 5. API Routes with rate limiting
app.use('/api/', apiLimiter);
app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/programs', programsRoutes);
app.use('/api/leads', leadsLimiter, leadsRoutes);
app.use('/api/content', contentRoutes);
app.use('/api/student', studentRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/forms', leadsLimiter, formsRoutes);

// Health check endpoint
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'healthy',
    name: 'Astra Pathways EdTech Platform',
    version: '1.0.0',
    environment: process.env.NODE_ENV || 'development',
    timestamp: new Date().toISOString()
  });
});

// 6. Production Static Client Serving & SPA Routing
let clientDistPath: string | null = null;
const candidatePaths = [
  path.resolve(process.cwd(), 'client', 'dist'),
  path.resolve(process.cwd(), '..', 'client', 'dist'),
  path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../client/dist')
];

for (const candidate of candidatePaths) {
  if (fs.existsSync(candidate) && fs.existsSync(path.join(candidate, 'index.html'))) {
    clientDistPath = candidate;
    break;
  }
}

if (clientDistPath) {
  console.log(`📦 Serving production client bundle from: ${clientDistPath}`);
  app.use(express.static(clientDistPath));

  // SPA fallback for all non-API and non-upload GET routes
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/uploads')) {
      return next();
    }
    res.sendFile(path.join(clientDistPath!, 'index.html'));
  });
} else {
  console.log('ℹ️ Client dist directory not found (running in standalone API mode)');
}

// 7. Sanitized Error Handling
app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  if (err.message === 'Cross-Origin Request Blocked by Security Policy') {
    return res.status(403).json({
      success: false,
      message: 'Cross-Origin Request Blocked by Security Policy'
    });
  }

  console.error('Unhandled server error:', err);
  const status = err.status || 500;
  res.status(status).json({
    success: false,
    message: isProd && status >= 500
      ? 'An unexpected error occurred. Please try again later.'
      : (err.message || 'Internal Server Error')
  });
});

// 8. Bind Server to 0.0.0.0
const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Astra Pathways Server running on port ${PORT}`);
  console.log(`   Health check: http://localhost:${PORT}/api/health`);
  console.log(`   Environment:  ${process.env.NODE_ENV || 'development'}`);
});

// 9. Graceful Process Termination
const gracefulShutdown = (signal: string) => {
  console.log(`\nReceived ${signal}. Shutting down server gracefully...`);
  server.close(() => {
    console.log('HTTP server closed.');
    try {
      db.close();
      console.log('Database connection closed cleanly.');
    } catch (e) {
      console.error('Error closing database:', e);
    }
    process.exit(0);
  });
};

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));
