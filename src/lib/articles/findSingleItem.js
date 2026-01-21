import Article from '../../model/article.model.js';
import {
  notFoundError,
  serverError,
  authenticationError,
  badRequestError
} from '../../utils/errors.js';
const findSingleItem = async (id) => {
  if (!id) throw badRequestError('id is not exist');
  const article = await Article.findById(id);
  if (!article) throw notFoundError();
  return article._doc;
};
export default findSingleItem;