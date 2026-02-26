const mongoose = require("mongoose");

const MessageSchema = new mongoose.Schema(
  {
    userIds: [{ type: String }, { type: String }],
    message: { type: String },
    status: {
      type: String,
      enum: ["sent", "delivered", "read"],
      default: "sent",
    },
  },
  {
    timestamps: true,
  }
);


const Message = mongoose.model("message", MessageSchema);
module.exports = Message;
