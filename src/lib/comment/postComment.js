import Comments from '../../model/comment.model.js';
import Article from '../../model/article.model.js';
import { badRequestError } from '../../utils/errors.js';
const postComment = async ({ content, user, articleId }) => {
  try {
    if ([content, user, articleId].some(item => item === '')) return badRequestError();
    const article= await Article.findById(articleId);
    if(!article){
      return badRequestError('Article not found');
    }
    const comment = new Comments({
      content: content,
      articleId,
      author: user._id
    });
    await comment.save();
    
    return comment._doc;
  } catch (err) {
    console.error('Error:', err);
    return err.message
  }

};
export default postComment;