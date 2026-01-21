import {
  notFoundError,
  serverError,
  authenticationError,
  badRequestError
} from '../../../../utils/errors.js';
import * as articleService from '../../../../lib/articles/index.js';
const pendingArticles = async (req, res, next) => {
  try {
    const articles = await articleService.pendingArticles();
    if (!articles) {
      res.status(404).json({
        code: 404,
        message: ' there are not any pending articles'
      });
    } else {
      res.status(200).json({ 
    code:200,
    message:'Fetch all pending articles',
    articles
  });
    }
    
  
  } catch (err) {
    return next(serverError());

  }

};
export default pendingArticles;