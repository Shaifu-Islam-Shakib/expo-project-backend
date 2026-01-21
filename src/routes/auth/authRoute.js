import express from 'express';
import authController from '../../api/v1/auth/index.js';
import authenticate from '../../middlewear/authentication.js';
import upload from '../../middlewear/multerMiddlewear.js';
const router = express.Router();
router.route("/register")
  .post(upload.single('file'), authController.register);
router.route('/login')
  .post(authController.login);
router.route('/logout')
  .post( authenticate,authController.logout);
export default router;