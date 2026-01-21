import * as tokenService from '../lib/token/generateToken.js';
import * as userService from '../lib/user/index.js';
import {
  notFoundError,
  serverError,
  authenticationError,
  badRequestError
} from '../utils/errors.js';
const authenticate = async (req, res, next) => {
  try {

    const token = req.headers.authcookie || req.headers.cookie.split('=')[1] || req.header['Set-Cookie']?.split('=')[1];
    
    if (!token) return next(authenticationError('You are not logged in'));

    const decodeToken = tokenService.decodeToken(token);
    /*  if (decodeToken.exp * 1000 < Date.now()) return next(authenticationError('Your token is expired.Please log in to the account'));*/

    const verifiedToken = tokenService.verifyToken(token);
    const user = await userService.findUserByEmail(verifiedToken.email);

    if (!user) return next(authenticationError());
    if (user.status !== 'active') return next(authenticationError(`Your account is ${user.status}`));
    const newUser = { ...user };

    delete newUser.password;
    delete newUser.confirmPassword;

    req.user = newUser;

    next();
  } catch (error) {
    console.log('error: ', error.message);
    console.log('error from authentication: ');

    return next(serverError(error.message));
  }
};
export default authenticate;