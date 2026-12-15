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
    app.use(
      express.static(distDir, {
        maxAge: '7d',
        setHeaders: (res, filePath) => {
          if (filePath.endsWith('.html')) {
            res.setHeader('Cache-Control', 'no-cache');
          } else if (filePath.includes(`${path.sep}videos${path.sep}`)) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          }
        },
      }),
    );

    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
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
