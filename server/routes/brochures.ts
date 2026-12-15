import fs from 'fs';
import path from 'path';
import { Router, type Request, type Response } from 'express';
import { BROCHURE_BASE_DIR, BROCHURE_MAP } from '../config/brochureMap.ts';

const router = Router();

router.get('/:slug', (req: Request, res: Response) => {
  const slug = String(req.params.slug ?? '').trim().toLowerCase();
  const record = BROCHURE_MAP[slug];

  if (!record) {
    res.status(404).json({ ok: false, error: 'Requested project brochure was not found.' });
    return;
  }

  const resolvedPath = path.resolve(BROCHURE_BASE_DIR, record.relativePath);
  if (!resolvedPath.startsWith(BROCHURE_BASE_DIR + path.sep)) {
    res.status(403).json({ ok: false, error: 'Forbidden path.' });
    return;
  }

  if (!fs.existsSync(resolvedPath)) {
    res.status(404).json({ ok: false, error: 'Brochure file is currently unavailable.' });
    return;
  }

  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="${record.downloadFilename}"`);
  res.setHeader('Cache-Control', 'public, max-age=86400');
  res.sendFile(resolvedPath);
});

export default router;
