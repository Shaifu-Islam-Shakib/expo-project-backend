import * as commentService from '../../../../lib/comment/index.js';
const findCommentByArticleId = async (req, res, next) => {
  try {
    const articleId = req.params.articleId;
    const comments = await commentService.findCommentByArticleId(articleId);
    
    const payload = {
      code: 200,
      message: comments.length < 1 ? 'comments are not available for this post' : 'Fetch comments successfully',
      data: comments.length>0?comments:[]
    };
    res.status(200).json(payload);
  } catch (err) {
    console.error('Error:', err);
    next(err.message);
  }
};
export default findCommentByArticleId;