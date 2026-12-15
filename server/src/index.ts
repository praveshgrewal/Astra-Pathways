import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { ensureEspoDatabaseSeeded } from './db/seedEspo.js';
import { checkEspoCrmHealth } from './services/espocrm.js';
import {
  generateRobotsTxt,
  generateSitemapXml,
  injectSeoIntoHtml,
  resolveServerRouteSeo,
} from './utils/seo.js';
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
  'http://127.0.0.1:3000',
].map(normalizeOrigin);

const envOrigins = process.env.CLIENT_ORIGIN
  ? process.env.CLIENT_ORIGIN.split(',').map(normalizeOrigin).filter(Boolean)
  : [];

if (process.env.RENDER_EXTERNAL_URL) {
  envOrigins.push(normalizeOrigin(process.env.RENDER_EXTERNAL_URL));
}

const allowedOriginsSet = new Set([...defaultAllowedOrigins, ...envOrigins]);

const corsOptions: cors.CorsOptions = {
  origin: (origin, callback) => {
    if (!origin) {
      return callback(null, true);
    }

    const normalized = normalizeOrigin(origin);
    if (allowedOriginsSet.has(normalized)) {
      return callback(null, true);
    }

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
    'Origin',
  ],
  exposedHeaders: ['Content-Range', 'X-Content-Range'],
  maxAge: 86400,
  optionsSuccessStatus: 204,
};

app.use(cors(corsOptions));
app.options('*', cors(corsOptions));

// 2. HTTP Security Headers (Helmet)
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
    contentSecurityPolicy: isProd ? undefined : false,
  })
);

// 3. Rate Limiting Protection
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many requests, please try again later.' },
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many login attempts, please wait 15 minutes.' },
});

const leadsLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 25,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Inquiry rate limit reached, please wait a few minutes.' },
});

app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ extended: true, limit: '5mb' }));

// 4. Static uploads directory
const uploadsDir = path.join(process.cwd(), 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}
app.use('/uploads', express.static(uploadsDir));

// 5. API Routes (100% EspoCRM persistence)
app.use('/api/', apiLimiter);
app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/programs', programsRoutes);
app.use(
  '/api/leads',
  (req, res, next) => (req.method === 'POST' ? leadsLimiter(req, res, next) : next()),
  leadsRoutes
);
app.use('/api/content', contentRoutes);
app.use('/api/student', studentRoutes);
app.use('/api/admin', adminRoutes);
app.use(
  '/api/forms',
  (req, res, next) =>
    req.method === 'POST' && req.path !== '/upload' ? leadsLimiter(req, res, next) : next(),
  formsRoutes
);

// Health check endpoint verifying live EspoCRM backend
app.get('/api/health', async (_req, res) => {
  const crmHealth = await checkEspoCrmHealth();
  res.json({
    status: crmHealth.connected ? 'healthy' : 'degraded',
    storage: 'espocrm',
    espocrm: crmHealth,
    name: 'Astra Pathways EdTech Platform',
    version: '2.0.0',
    environment: process.env.NODE_ENV || 'development',
    timestamp: new Date().toISOString(),
  });
});

// 6. SEO Sitemap, Robots & Production Static Client Serving with SSR Meta Injection
app.get('/robots.txt', (_req, res) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.send(generateRobotsTxt());
});

app.get('/sitemap.xml', async (_req, res, next) => {
  try {
    const xml = await generateSitemapXml();
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.send(xml);
  } catch (err) {
    next(err);
  }
});

let clientDistPath: string | null = null;
const candidatePaths = [
  path.resolve(process.cwd(), 'client', 'dist'),
  path.resolve(process.cwd(), '..', 'client', 'dist'),
  path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../client/dist'),
];

for (const candidate of candidatePaths) {
  if (fs.existsSync(candidate) && fs.existsSync(path.join(candidate, 'index.html'))) {
    clientDistPath = candidate;
    break;
  }
}

if (clientDistPath) {
  console.log(`📦 Serving production client bundle from: ${clientDistPath}`);
  const baseIndexHtml = fs.readFileSync(path.join(clientDistPath, 'index.html'), 'utf-8');
  app.use(express.static(clientDistPath, { index: false }));

  app.get('*', async (req, res, next) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/uploads')) {
      return next();
    }
    try {
      const seo = await resolveServerRouteSeo(
        req.path,
        req.query as Record<string, unknown>
      );
      const html = injectSeoIntoHtml(baseIndexHtml, seo);
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.send(html);
    } catch {
      res.sendFile(path.join(clientDistPath!, 'index.html'));
    }
  });
} else {
  console.log('ℹ️ Client dist directory not found (running in standalone API mode)');
}

// 7. Sanitized Error Handling
app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  if (err.message === 'Cross-Origin Request Blocked by Security Policy') {
    return res.status(403).json({
      success: false,
      message: 'Cross-Origin Request Blocked by Security Policy',
    });
  }

  console.error('Unhandled server error:', err);
  const status = err.status || 500;
  res.status(status).json({
    success: false,
    message:
      isProd && status >= 500
        ? 'An unexpected error occurred. Please try again later.'
        : err.message || 'Internal Server Error',
  });
});

// 8. Initialize EspoCRM Starter Data & Bind Server
async function ensureSeedWithRetry(attemptsLeft = 12) {
  try {
    await ensureEspoDatabaseSeeded(false);
    console.log('✅ EspoCRM schema & starter catalog verified.');
  } catch (err: any) {
    console.warn('⚠️ EspoCRM auto-seed note:', err?.message || err);
    if (attemptsLeft > 1) {
      setTimeout(() => {
        void ensureSeedWithRetry(attemptsLeft - 1);
      }, 15000);
    }
  }
}

async function bootstrap() {
  await ensureSeedWithRetry();

  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Astra Pathways Server (100% EspoCRM) running on port ${PORT}`);
    console.log(`   Health check: http://localhost:${PORT}/api/health`);
    console.log(`   Environment:  ${process.env.NODE_ENV || 'development'}`);
  });

  const gracefulShutdown = (signal: string) => {
    console.log(`\nReceived ${signal}. Shutting down server gracefully...`);
    server.close(() => {
      console.log('HTTP server closed.');
      process.exit(0);
    });
  };

  process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
  process.on('SIGINT', () => gracefulShutdown('SIGINT'));
}

bootstrap();
