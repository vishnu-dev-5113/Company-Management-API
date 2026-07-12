const errorHandler = (err, req, res, next) => {
  console.error(`${err.name} : ${err.message}`);
  res.status(500).send({
    status: 500,
    message: 'Something went wrong',
    error: err.message
  });
  next();
};

module.exports = errorHandler;
