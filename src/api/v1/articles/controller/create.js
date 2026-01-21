import {
  notFoundError,
  serverError,
  authenticationError,
  badRequestError
} from '../../../../utils/errors.js';
import * as articleService from '../../../../lib/articles/index.js';
import cloudinary from '../../../../utils/cloudinary.js';
const create = async (req, res, next) => {
  try {

    const { title, body } = JSON.parse(req.body.data);
    const user = req.user;


    const file = req.file;

    const isBlank = [title, body, file].some(value => value === '');
    if (isBlank) return null;
    const { url } = await cloudinary(file.path);
    
    const article = await articleService.create({ title, body, cover: url, author: user });
    const payload = {
      code: 201,
      message: 'success',
      article: article
    };
    // console.log(article)
    res.status(200).json(payload);

  } catch (error) {
    next(serverError());
  }
};
export default create;