const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;

  let response = {
    message: err.message,
  };

  // 👇 THIS PART WAS MISSING OR WRONG
  if (err.type === 'VALIDATION' && err.errors) {
    response.errors = err.errors;
  }
  if (err.type === 'AUTH' && err.errors) {
    response.errors = err.errors;
  }

  if (process.env.NODE_ENV !== 'production') {
    response.stack = err.stack;
  }

  res.status(statusCode).json(response);
};

module.exports = {
    errorHandler
}