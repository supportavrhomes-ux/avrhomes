import { Router } from 'express';
import { enquiryRateLimiter } from '../middleware/security.ts';
import { createEnquiryHandler, listEnquiriesHandler } from '../controllers/enquiryController.ts';

const router = Router();

router.post('/', enquiryRateLimiter, createEnquiryHandler);
router.get('/', listEnquiriesHandler);

export default router;
