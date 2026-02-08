const Router = require("express");
const { signIn, createUser } = require("../controllers/userController");

const route = Router();

const userController = require("../controllers/userController");

route.post("/signin", signIn);
route.post("/signup", createUser);

module.exports = route;



