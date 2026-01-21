import * as authService from '../../../../lib/auth/index.js';
import { notFoundError, serverError, authenticationError, badRequestError } from '../../../../utils/errors.js';
const login = async (req, res) => {
  
  const { email, password } = req.body;
  console.log(email,password)
  if (!email || !password) throw badRequestError('In valid credentials');
  const {token,user} = await authService.login({ email, password });
  res.cookie('token', token, {
    maxAge: 7 * 24 * 60 * 60 * 1000,
    httpOnly: true
  });
  res.status(200).json({
    code:200,
    status: 'success',
    message: 'Login successfully',
    userId:user._id
  });
};
export default login;