import User from '../../model/user.model.js';
import {
  notFoundError, serverError, authenticationError, badRequestError
} from '../../utils/errors.js';
import * as userService from '../user/index.js';
import { generateAccessToken } from '../token/generateToken.js';
import { matchHash } from '../../utils/hasing.js';

const login = async ({ email, password }) => {
  try {

    if (!email || !password) throw badRequestError('Provide all credentials');
    const user = await userService.findUserByEmail(email);
    if (!user) throw notFoundError('User is not exist');
    const match = await matchHash(password, user.password);
    if (!match) throw badRequestError('Invalid credentials');
    const payload = {
      name: user.name,
      username: user.username,
      email: user.email
    };
    const token = generateAccessToken(payload);
    
    return { token, user };
  } catch (error) {

    throw serverError(error.message);
  }
};
export default login;