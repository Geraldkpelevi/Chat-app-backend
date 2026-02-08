const {Router} = require("express");
const {createNewMessage, getAllMessages} = require("../controllers/messageController");

const route = Router();

route.post("/new-message", createNewMessage);
route.get("/get-all-messages", getAllMessages);

module.exports = route;