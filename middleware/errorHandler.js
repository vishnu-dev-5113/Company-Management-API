const errorHandler = (err, req, res, next) => {
  const { stack, statusCode, message } = err;
  console.error(stack);
  res.status(statusCode).json({
    status: statusCode ?? 500,
    message,
  });
  next();
};

module.exports = errorHandler;
