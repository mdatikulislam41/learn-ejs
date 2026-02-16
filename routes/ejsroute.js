const { ejsController } = require("../controller/ejsController");

const ejsRouter = require("express").Router();
ejsRouter.route(["/login", "/signin"]).get(ejsController);
// ejsRouter.route(["/login", "/signin", /^\/api\/v[0-9]+$/]).get(ejsController);
// ejsRouter.get(["/login", "/signin", /^\/api\/v[0-9]+$/], ejsController);
// ejsRouter.get(/^\/api\/v[0-9]+$/, ejsController);

// ejsRouter.get("/error", (req, res, next) => {
//   const err = new Error("Something went wrong");
//   next(err); // Express-এর error handling middleware-তে পাঠাবে
// });
module.exports = { ejsRouter };
