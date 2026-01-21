
import * as userService from '../../../../lib/user/index.js';
import {
  notFoundError,
  serverError,
  authenticationError,
  badRequestError
} from '../../../../utils/errors.js';
const userProfile = async (req, res, next) => {
  try {
    const { userId } = req.params;

    if (!userId) throw badRequestError();
    const user = await userService.userProfile(userId);
    const newUser = { ...user };
    delete newUser.password;
    const response = {
      code: 200,
      data: newUser
    };
    res.status(200).json(response);
  } catch (err) {
    return next(err.message);

  }
};
export default userProfile; 