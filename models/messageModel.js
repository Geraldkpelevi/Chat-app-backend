const mongoose = require("mongoose");

const MessageSchema = new mongoose.Schema({
  userIds: [{ type: String }, { type: String }],
  message: { type: String },
});

const Message = mongoose.model("message", MessageSchema);
module.exports = Message;
