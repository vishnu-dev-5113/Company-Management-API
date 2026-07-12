const logger = (req, res, next) => {
  console.log(
    `Method: ${req.method} Origin: ${req.headers.origin} Path: ${req.path}`,
  );
  next();
};

module.exports = { logger };
