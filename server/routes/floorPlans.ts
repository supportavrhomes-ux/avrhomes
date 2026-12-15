import fs from 'fs';
import path from 'path';
import { Router, type Request, type Response } from 'express';
import { FLOOR_PLAN_BASE_DIR, getProjectFloorPlans } from '../config/floorPlanMap.ts';
import { verifyFloorPlanAccessToken } from '../utils/floorPlanToken.ts';

const router = Router();

router.get('/:slug/:planId', (req: Request, res: Response) => {
  const slug = String(req.params.slug ?? '').trim().toLowerCase();
  const planId = String(req.params.planId ?? '').trim().toLowerCase();

  const authHeader = req.headers.authorization ?? '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';

  const payload = verifyFloorPlanAccessToken(token);
  if (!payload) {
    res.status(401).json({
      ok: false,
      error: 'Please submit the enquiry form to view floor plans for this project.',
    });
    return;
  }

  // Strict project-scoped access check: token for Project A cannot read Project B
  if (payload.slug !== slug) {
    res.status(403).json({
      ok: false,
      error: 'Access token is not valid for the requested project.',
    });
    return;
  }

  const plans = getProjectFloorPlans(slug);
  const record = plans.find((item) => item.id === planId);
  if (!record) {
    res.status(404).json({ ok: false, error: 'Requested floor plan was not found.' });
    return;
  }

  const resolvedPath = path.resolve(FLOOR_PLAN_BASE_DIR, record.relativePath);
  if (!resolvedPath.startsWith(FLOOR_PLAN_BASE_DIR + path.sep)) {
    res.status(403).json({ ok: false, error: 'Forbidden path.' });
    return;
  }

  if (!fs.existsSync(resolvedPath)) {
    res.status(404).json({ ok: false, error: 'Floor plan file is currently unavailable.' });
    return;
  }

  res.setHeader('Content-Type', record.mimeType);
  res.setHeader('Cache-Control', 'private, no-store, max-age=0');
  res.setHeader('Content-Disposition', 'inline');
  res.sendFile(resolvedPath);
});

export default router;
