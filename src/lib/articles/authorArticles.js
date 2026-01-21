import Article from '../../model/article.model.js'
import { badRequestError } from '../../utils/errors.js';
const authorArticles = async (userId) => {
  if (!userId) return next(badRequestError());
  const articles = await Article.find({ author: userId });
  return articles;
};
export default authorArticles;