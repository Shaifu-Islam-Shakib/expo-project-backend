import findSingleUser from './utils/findSingleUser.js';
import User from '../../model/user.model.js';
import {
  notFoundError,
  serverError,
  authenticationError,
  badRequestError
} from '../../utils/errors.js';
const updateImage = async ({ userId, coverUri, avaterUri }) => {
  try {
    if (!userId) throw badRequestError();
    const user = await User.findById(userId);
    if (!user) throw badRequestError();

    coverUri
      ? user.cover.push(coverUri)
      : null;
    avaterUri
      ? user.avater.push(avaterUri)
      : null;

    await
      user.save();

    
    return user._doc;
  } catch (err) {

    throw serverError(err.message);
  }
};
export default updateImage