import User from '../../../model/user.model.js';
import {
  notFoundError,
  serverError,
  badRequestError
} from '../../../utils/errors.js';
const findSingleUser = async (userId) => {
  if (!userId) throw badRequestError();
  const user = await User.findById(userId);
  if(!user) throw notFoundError();
  return user._doc;
};
export default findSingleUser;