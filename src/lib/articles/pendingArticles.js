import {
  notFoundError,
  serverError,
  authenticationError,
  badRequestError
} from '../../utils/errors.js';
import Article from '../../model/article.model.js';
const pendingArticles = async () => {

  const articles = await Article.find({ status: 'pending' }).populate('author', 'name email');

  return articles ? articles._doc : null;
};
export default pendingArticles;