const ejsController = (req, res, next) => {
  console.log(req.originalUrl);
  const err = new Error("sali");
  next(err);
  // res.send("ejs data");
};
module.exports = { ejsController };
