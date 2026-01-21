import * as articleService from '../../../../lib/articles/index.js';
import {notFoundError,
  serverError,
  authenticationError,
  badRequestError,
  authorizationError} from '../../../../utils/errors.js';

const updateStatus = async (req,res,next) =>{
  try {
  const {articleId} = req.params;
  const {status} = req.body;
    if(!articleId||!status) throw badRequestError();
    const article = await articleService.updateStatus(articleId,status);
    console.log(article);
    res.status(200).json({ data:article });
  } catch (err) {
    next(serverError())
    
  }
};
export default updateStatus;