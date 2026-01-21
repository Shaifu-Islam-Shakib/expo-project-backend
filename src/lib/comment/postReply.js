import Comments from '../../model/comment.model.js';
import Article from '../../model/article.model.js';
import { notFoundError } from '../../utils/errors.js';
const postReply = async ({ articleId, parentCommentId, content, user }) => {

  const article = await Article.findById(articleId);
  if (!article) throw notFoundError();
  const parentComment = await Comments.findOne({ _id: parentCommentId, articleId: articleId });
  if (!parentComment) throw notFoundError('Parent comment not found');
  const reply = new Comments({
    content,
    parentComment: parentCommentId,
    author: user._id,
    articleId
  });
  await reply.save();
  return reply.populate('author','name username');


};
export default postReply;
