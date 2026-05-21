const Mongoose = require("mongoose");

const roomSchema = new Mongoose.Schema({
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    members: [{ username: String, socketId: String }],
});

module.exports = Mongoose.model("Room", roomSchema);