import express from 'express';
const router = express.Router({ mergeParams: true })
import commnetRoutes from './commentRoutes.js';
router.use('/comments',commnetRoutes);

export default router;