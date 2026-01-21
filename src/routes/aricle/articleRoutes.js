import express from 'express';
import articleController from '../../api/v1/articles/index.js';
import authenticate from '../../middlewear/authentication.js';
import upload from '../../middlewear/multerMiddlewear.js';
import authorized from '../../middlewear/authorize.js';
import commentRoutes from '../comment/index.js'
//console.log(commentRoutes)
const router = express.Router();

/*Guest Route*/
router.route('/')
  .get(articleController.findAll);
router.route('/:articleId')
  .get(articleController.findSingleItem);
router.use('/:articleId', commentRoutes);

/*User Route*/
router.use(authenticate);
router.route('/')
  .post(upload.single('file'), articleController.create);


/* admin route */
router.use(authorized('admin'));
router.route('/admin/pending')
  .get(articleController.pendingArticles);
router.route('/:articleId/admin/updateStatus')
  .patch(articleController.updateStatus);

export default router;