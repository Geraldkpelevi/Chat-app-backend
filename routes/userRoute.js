const {Router} = require("express");
const {getAllUsers} = require("../controllers/userController");

const route = Router();

route.get("/get-all-users", getAllUsers);

module.exports = route;