import express from 'express';
import articleController from '../../api/v1/articles/index.js';
import userController from '../../api/v1/user/index.js';
import upload from '../../middlewear/multerMiddlewear.js';
import authenticate from '../../middlewear/authentication.js';
const router = express.Router();

router.route('/:userId/articles')
  .get(articleController.authorArticles);
router.route('/:userId/profile')
  .get(authenticate,userController.userProfile);
router.route('/:userId/uploads')
  .patch(authenticate, upload.fields([
    { name: 'avater', maxCount: 1 },
    { name: 'cover', maxCount: 1 },

  ]), userController.updateImage);
export default router; 