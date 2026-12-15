import 'dotenv/config';
import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { securityHeaders } from './server/middleware/security.ts';
import enquiryRoutes from './server/routes/enquiries.ts';
import brochureRoutes from './server/routes/brochures.ts';
import floorPlanRoutes from './server/routes/floorPlans.ts';
import googleReviewsRoutes from './server/routes/googleReviews.ts';
import { getStorageMode } from './server/database/leadStore.ts';

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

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
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(
      `[AVR HOMES] Server listening on http://0.0.0.0:${PORT} (${isProduction ? 'production' : 'development'}, leads: ${getStorageMode()})`,
    );
  });
}

startServer().catch((err) => {
  console.error('[AVR HOMES] Fatal server startup error:', err);
  process.exit(1);
});
