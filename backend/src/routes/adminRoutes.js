import { Router } from 'express';
import { protect, adminOnly } from '../middleware/auth.js';
import { overview } from '../controllers/adminController.js';
const router = Router();
router.get('/overview', protect, adminOnly, overview);
export default router;
