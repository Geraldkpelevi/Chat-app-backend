const Message = require("../models/messageModel");

const createNewMessage = (req, res) => {
  const newMessageData = new Message(req.body);
  newMessageData
    .save()
    .then((data) => {
      res.send({ ok: true, result: "Message created successfully" ,data});
    })
    .catch((error) => {
      res.send({ ok: false, error: error.message });
    });
};
const getAllMessages = (req, res) => {
  const { userid1, userid2 } = req.query;

  Message.find({
    userIds: { $all: [userid1, userid2] }
  })
    .then((data) => {
      res.send({ ok: true, result: data });
    })
    .catch((error) => {
      res.send({ ok: false, error: error.message });
    });
};


module.exports = { getAllMessages, createNewMessage };
