const validationError = (errors) => {
  return {
    message: 'Validation failed',
    statusCode: 400,
    type: 'VALIDATION',
    errors,
  };
};

const notFoundError = (message = 'Resource not found') => {
  return {
    message,
    statusCode: 404,
    type: 'NOT_FOUND',
  };
};

const dbError = (message = 'Database error') => {
  return {
    message,
    statusCode: 500,
    type: 'DB',
  };
};

module.exports = {
  validationError,
  notFoundError,
  dbError,
};
