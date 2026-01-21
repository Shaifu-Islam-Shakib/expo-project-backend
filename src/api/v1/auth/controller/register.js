import useCloudinary from '../../../../utils/cloudinary.js';
import * as authService from '../../../../lib/auth/index.js';
const register = async (req, res) => {
  const { name, username, email, password, confirmPassword, gender, phone
  } = req.body;

  const isBlank = [name, username, email, password, confirmPassword, phone, gender].some(value => value === '');
  console.log(isBlank)
  if (isBlank) throw new Error('Provide all information');

  const user = await authService.register({name,username,email,password,confirmPassword,phone ,gender});
console.log('user: ',user)

  res.status(201).json(user);
};
export default register;