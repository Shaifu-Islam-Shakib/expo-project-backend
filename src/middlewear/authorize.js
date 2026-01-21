import { authorizationError, serverError } from '../utils/errors.js';
const authorized = (...authorize) => {
  return (req, res, next) => {
    try {
      if (!authorize.includes(req.user.role)) {
        return next(authorizationError(` ${req.user.role} havent access to this route`));
      }
      next();

    } catch (err) {
      return next(serverError(err.message));

    }
  };
};

export default authorized;