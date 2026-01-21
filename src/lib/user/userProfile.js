import User from '../../model/user.model.js';
import {
  notFoundError,
  serverError,
  authenticationError,
  badRequestError
} from '../../utils/errors.js';
const userProfile = async (userId) => {
  try {
    if (!userId) throw badRequestError();
    const user = await User.findById(userId);
    if (!user) throw badRequestError();
    
    return user._doc;
  } catch (err) {
    console.log(err.message)
    throw serverError();

  }
};
export default userProfile;