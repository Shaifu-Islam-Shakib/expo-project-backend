import express from 'express';
import authenticate from "../../middlewear/authentication.js";
const router = express.Router({ mergeParams: true });
import commentController from '../../api/v1/comment/index.js';
router.route('/')
  .get(commentController.findCommentByArticleId);

//user route 
router.use(authenticate);
router.route('/')
  .post(commentController.postComment);
router.route('/:parentCommentId/reply')
  .post(commentController.postReply);
export default router;
