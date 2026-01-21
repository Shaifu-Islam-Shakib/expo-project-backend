import User from '../../model/user.model.js';
const findUserByEmail = async (email) => {
  const user = await User.findOne({ email: email });

  return user ? user._doc : false;
};
const isUserExist = async (email) => {
  const user = await findUserByEmail(email);
  return user ? true : false;
};
const createUser = async ({ name, username, email, password, confirmPassword, phone, gender }) => {
  const isBlank = [name, username, email, password, confirmPassword, phone, gender].some(value => value.trim() === '');
  if (isBlank) throw new Error('Please Provide all tje field');
  const user = new User({
    name, username, email, password, confirmPassword, phone, gender
  });

  await user.save();
  return user._doc;
};
export {
  findUserByEmail, isUserExist, createUser
};