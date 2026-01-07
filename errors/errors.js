const authError = (errors) => {
  return {
    message: 'Not Authorized',
    statusCode: 401,
    type: 'AUTH',
    errors
  }
}

const noToken = (errors) => {
  return {
    message: 'No Token Provided',
    statusCode: 401,
    type: 'AUTH',
    errors
  }
}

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
  authError,
  noToken
};
