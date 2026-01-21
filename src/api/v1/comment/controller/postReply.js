import { badRequestError } from '../../../../utils/errors.js';
import * as commentService from '../../../../lib/comment/index.js';
const postReply = async (req, res, next) => {
  try {
    const { articleId, parentCommentId } = req.params;
    const { content } = req.body;
    const user = req.user;
    const isBlank = [articleId, parentCommentId, user, content].some(item => item === '');
    if (isBlank) return badRequestError();
    const reply = await commentService.postReply({ articleId, parentCommentId, content, user });
    const payload = {
      code: 201,
      reply
    };
    res.status(201).json(payload);
  } catch (err) {
    console.error('Error:', err);
    next(err);
  }
};
export default postReply;