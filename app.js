const express = require("express");
const { createServer } = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const createConnection = require("./configs/mongooseConnection");
const authRoute = require("./routes/authRoute");
const userRoute = require("./routes/userRoute");
const messageRouter = require("./routes/messageRoute");
var onlineUsers = [];
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoute);
app.use("/api/users", userRoute);
app.use("/api/messages", messageRouter);

const http_server = createServer(app);

const socket_server = new Server(http_server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
  },
});

socket_server.on("connection", (socket) => {
  // console.log("User connected:");
  // console.log(socket.id);

  socket.on("join", (id) => {
    socket.join(id);
    socket_server.emit("online", onlineUsers);
    onlineUsers.push(id);
    console.log(onlineUsers);
  });

  socket.on("send-message", (data) => {
    socket_server
      .to(data.userIds[0])
      .to(data.userIds[1])
      .emit("received-message", data);

    socket_server.to(data.userIds[0]).emit("message-delivered", data);
  });

  socket.on("message-read", (data) => {
    socket_server
      .to(data.userIds[0])
      .emit("message-read-confirm", data);
  });
});

http_server.listen(3000, () => {
  console.log("Server is running on port 3000");
  createConnection();
});
