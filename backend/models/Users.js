const Mongoose = require("mongoose");
const { socket } = require("../../frontend/src/socket");

const userSchema = new Mongoose.Schema({
    socketId: { type: String, required: true, unique: true },
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    isOnline: { type: Boolean, default: false },
}); 

module.exports = Mongoose.model("User", userSchema);