const notFoundError = (msg='Not Found') => {
  const error = new Error(msg);
  error.status=404;
  return error;
};
const authenticationError = (msg='Ivnvalid credentiala') => {
  const error = new Error(msg);
  error.status=403;
  return error;
};
const badRequestError = (msg='Bad Request') => {
  const error = new Error(msg);
  error.status=400;
  return error;
};
const serverError = (msg='Something went wrong') => {
  const error = new Error(msg);
  error.status=500;
  return error;
};
const authorizationError = (msg = 'Permission denied') => {
  const error = new Error(msg);
  error.status = 403;
  return error;
};

export {
  notFoundError,
  serverError,
  authenticationError,
  badRequestError,
  authorizationError
};