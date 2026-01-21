import express from 'express';
import authRouter from './auth/index.js';
import articleRouter from './aricle/index.js';
import userRouter from './user/index.js';
const router = express.Router();
router.use('/api/v1', authRouter);
router.use('/api/v1', articleRouter);
router.use('/api/v1', userRouter);
export default router;