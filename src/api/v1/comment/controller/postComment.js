import * as commentService from '../../../../lib/comment/index.js';
import { serverError } from '../../../../utils/errors.js';
const postComment = async (req, res, next) => {
  try {
    const { articleId } = req.params;
    const { content } = req.body;
    const user = req.user;
    // const comment = await
    const comment = await commentService.postComment({ articleId, content, user });
    if (!comment) return serverError();
    const payload = {
      code: 201,
      message: 'Comment created successfully',
      data: comment
    };
    res.status(201).json(payload);
  } catch (err) {
    console.error('Error:', err);
    next(err.message)
  }
};
export default postComment;