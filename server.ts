import './server/bootstrap.ts';
import express from 'express';
import path from 'path';
import { securityHeaders } from './server/middleware/security.ts';
import enquiryRoutes from './server/routes/enquiries.ts';
import brochureRoutes from './server/routes/brochures.ts';
import floorPlanRoutes from './server/routes/floorPlans.ts';
import googleReviewsRoutes from './server/routes/googleReviews.ts';
import { getStorageMode } from './server/database/leadStore.ts';

const rawPort = process.env.PORT?.trim();
const PORT: number | string = rawPort ? (/^\d+$/.test(rawPort) ? Number(rawPort) : rawPort) : 3000;
const isBundledServer = Boolean(
  (globalThis as { __AVR_PRODUCTION_BUNDLE__?: boolean }).__AVR_PRODUCTION_BUNDLE__,
);
const isProduction =
  process.env.NODE_ENV === 'production' ||
  (isBundledServer && process.env.NODE_ENV !== 'development');

async function startServer() {
  const app = express();

  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(securityHeaders);
  app.use(express.json({ limit: '32kb' }));

  // Health endpoint
  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      service: 'avr-homes-ecosystem',
      storageMode: getStorageMode(),
    });
  });

  // Public Google Maps browser configuration (supports runtime env injection on Cloud Run)
  app.get('/api/maps/client-config', (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      apiKey: process.env.VITE_GOOGLE_MAPS_API_KEY || process.env.GOOGLE_MAPS_API_KEY || '',
      mapId: process.env.VITE_GOOGLE_MAPS_MAP_ID || 'DEMO_MAP_ID',
    });
  });

  // Live Google Business Profile reviews (Places API New, server-side proxy)
  app.use('/api/google-reviews', googleReviewsRoutes);

  // Lead capture, verified project brochure downloads, and enquiry-gated floor plans
  app.use('/api/enquiries', enquiryRoutes);
  app.use('/api/brochures', brochureRoutes);
  app.use('/api/floor-plans', floorPlanRoutes);

  if (isProduction) {
    const distDir = path.resolve(process.cwd(), 'dist');
    const validPrerenderRoutes = new Set([
      '/privacy-policy',
      '/insights/mogappair-connectivity-guide',
      '/insights/low-density-apartments-checklist',
      '/insights/villa-vs-apartment-west-chennai',
      '/projects/avr-aura',
      '/projects/avr-lorex',
      '/projects/avr-luxe',
      '/projects/avr-vista',
      '/projects/avr-grand',
      '/projects/avr-pansy',
      '/projects/avr-malar-enclave',
      '/projects/avr-duplex-villa',
      '/projects/avr-paradise',
      '/projects/avr-enclave',
    ]);

    app.use('/__routes', (_req, res) => {
      res.status(404).setHeader('Cache-Control', 'no-cache').sendFile(path.join(distDir, '404.html'));
    });

    app.get('/privacy-policy-2', (_req, res) => {
      res.redirect(301, '/privacy-policy');
    });

    app.use((req, res, next) => {
      if (
        (req.method === 'GET' || req.method === 'HEAD') &&
        req.path.length > 1 &&
        req.path.endsWith('/') &&
        !req.path.startsWith('/api/')
      ) {
        const queryIdx = req.originalUrl.indexOf('?');
        const query = queryIdx >= 0 ? req.originalUrl.slice(queryIdx) : '';
        res.redirect(301, `${req.path.slice(0, -1)}${query}`);
        return;
      }
      next();
    });

    app.use(
      express.static(distDir, {
        maxAge: '7d',
        redirect: false,
        setHeaders: (res, filePath) => {
          if (filePath.endsWith('.html')) {
            res.setHeader('Cache-Control', 'no-cache');
          } else if (filePath.includes(`${path.sep}videos${path.sep}`)) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          }
        },
      }),
    );

    app.get('*', (req, res) => {
      res.setHeader('Cache-Control', 'no-cache');
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ ok: false, error: 'Not found' });
        return;
      }
      if (validPrerenderRoutes.has(req.path)) {
        const relHtml = `${req.path.slice(1)}.html`;
        res.sendFile(path.join(distDir, '__routes', relHtml));
        return;
      }
      res.status(404).sendFile(path.join(distDir, '404.html'));
    });
  } else {
    // Never allow Vite dev middleware to serve private server assets or local lead data directly
    app.use((req, res, next) => {
      let decodedPath = req.path;
      try {
        decodedPath = decodeURIComponent(req.path);
      } catch {
        // Keep raw path if malformed encoding
      }
      const normalized = path.posix.normalize(decodedPath).toLowerCase();
      if (
        normalized === '/server' ||
        normalized.startsWith('/server/') ||
        normalized.includes('/server/private-assets/') ||
        normalized === '/data' ||
        normalized.startsWith('/data/')
      ) {
        res.status(403).json({ ok: false, error: 'Forbidden.' });
        return;
      }
      next();
    });

    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  const onListen = () => {
    const endpoint = typeof PORT === 'number' ? `http://0.0.0.0:${PORT}` : PORT;
    console.log(
      `[AVR HOMES] Server listening on ${endpoint} (${isProduction ? 'production' : 'development'}, leads: ${getStorageMode()})`,
    );
  };

  if (typeof PORT === 'number') {
    app.listen(PORT, '0.0.0.0', onListen);
  } else {
    app.listen(PORT, onListen);
  }
}

startServer().catch((err) => {
  console.error('[AVR HOMES] Fatal server startup error:', err);
  process.exit(1);
});
