import Articles from '../../model/article.model.js';
import {
  notFoundError,
  serverError,
  authenticationError,
  badRequestError
} from '../../utils/errors.js';

const create = async ({ title, body, cover, author }) => {
  const isBlank = [title, body, author].some(item => item === '');
  if (isBlank) throw badRequestError();
  const article = new Articles({
    title, body, author, cover
  });
  await article.save();
  return article;
};
export default create;