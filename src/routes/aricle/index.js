import express from 'express';
import articleRoutes from './articleRoutes.js';
const router = express.Router();
router.use('/articles',articleRoutes);
export default router;