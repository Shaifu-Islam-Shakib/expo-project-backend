import * as userService from '../user/index.js';
import { generateHash, matchHash } from '../../utils/hasing.js';
const register = async ({ name, username, email, password, confirmPassword, phone, gender }) => {
  const isBlank = [name, username, email, password, confirmPassword, phone, gender].some(value => value === '');
  if (isBlank) throw new Error('Provide all information');
  console.log('auth service : ', isBlank)
  // checking is user already exist or not
  const isUserExist = await userService.isUserExist(email);
  if (isUserExist) throw new Error('User already exist');
  password = await generateHash(password);
  console.log('password: ', password)
  // checking confirm password idls valid or not
  if (await matchHash(confirmPassword, password)) {
    confirmPassword = confirmPassword;
    console.log('enterr')
  } else {
    throw new Error('Confirm password is not valid');
  }

  // create new user or register a new user 
  const user = await userService.createUser({
    name, username, email, password, confirmPassword, phone, gender
  });
  console.log(user)
  return user;
};
export default register;