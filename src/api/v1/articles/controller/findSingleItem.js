import * as articleService from '../../../../lib/articles/index.js';
import {
  notFoundError,
  serverError,
  authenticationError,
  badRequestError
} from '../../../../utils/errors.js';
const findSingleItem = async (req, res, next) => {
  const { articleId } = req.params;
  console.log(itemId)
  res.status(200).json('Hello world');
};
export default findSingleItem;