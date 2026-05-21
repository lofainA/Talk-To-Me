const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const connectDB = require("./config/db");
const chatSocket = require("./sockets/chatSocket");
const authSocket = require("./sockets/authSocket");
const roomSocket = require("./sockets/roomSocket");

const app = express();
app.use(cors());

// Connect DB
connectDB();

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

// Attach socket logic
chatSocket(io);
authSocket(io);
roomSocket(io);

server.listen(4000, () => {
  console.log("Server running on port 4000");
});