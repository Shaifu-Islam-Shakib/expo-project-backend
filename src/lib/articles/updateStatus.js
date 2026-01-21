import {
  notFoundError,
  serverError,
  badRequestError
} from '../../utils/errors.js';

import Article from '../../model/article.model.js';
const updateStatus = async (articleId, newStatus) => {
  try {
    if (!articleId || !newStatus) throw badRequestError();
    const article = await Article.findById(articleId).populate('author', 'name email');
    if (!article) throw notFoundError();
    article.status = newStatus;
    await article.save();
    return article._doc;
  } catch (err) {
    throw serverError(err.message);
  }


};
export default updateStatus;