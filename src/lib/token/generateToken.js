import jwt from 'jsonwebtoken';
import { serverError } from '../../utils/errors.js';
const generateAccessToken = (payload, algorithm = 'HS256', secret = process.env.ACCESS_TOKEN_SECRET_KEY) => {
  try {
    const token = jwt.sign(payload, secret, {
      algorithm: algorithm,
      expiresIn: process.env.ACCESS_TOKEN_EXPIRES.toString()
    });
    
    return token;
  } catch (error) {
    throw serverError(error.message);
  }
};

const decodeToken = (token, algorithm = 'HS256') => {
  try {
    return jwt.decode(token, {
      algorithm: [algorithm]
    });
  } catch (error) {
    throw serverError(error.message);
  }
};
const verifyToken = (token, secret = process.env.ACCESS_TOKEN_SECRET_KEY, algorithm = 'HS256') => {
  try {
    const decodeToken = jwt.verify(token, secret, {
      algorithm: [algorithm]
    });
    
    return decodeToken
  } catch (error) {
    throw serverError(error.message);
  }
};

/* const token = generateAccessToken({ name: 'abc', email: 'abc@gmail.com' });
console.log('token: ', token)
const decode = decodeToken(token)
console.log('decode: ', decode)
const verify = verifyToken(token)
console.log('verify: ', verify) */

export {
  generateAccessToken,
  decodeToken,
  verifyToken
};