import Comments from '../../model/comment.model.js';
import { badRequestError } from '../../utils/errors.js';
const findCommentByArticleId = async (articleId) => {
  if (!articleId) {
    return badRequestError();
  }
  const comments = await Comments.find({ articleId: articleId });
  
  return comments;

};
export default findCommentByArticleId;