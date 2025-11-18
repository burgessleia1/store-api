const errorHandlerMiddleware = (err, req, res, next) => {
  console.error(err); // log the full error
  return res.status(500).json({ msg: 'Something went wrong, please try again' });
};

module.exports = errorHandlerMiddleware;
