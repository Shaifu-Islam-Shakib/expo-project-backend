import express from 'express';
import userRouter from './authRoute.js';
const router = express.Router();
router.use('/auth', userRouter);
export default router;