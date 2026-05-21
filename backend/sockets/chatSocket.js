const Message = require("../models/Message");
const Room = require("../models/Room");

const authUtils = require("../utils/authUtils");
const userUtils = require("../utils/userUtils");

const chatSocket = (io) => {
    io.on("connection", (socket) => {
        console.log(`User connected: ${socket.id}`);

        // Send message
        socket.on("send_message", async (data) => {
            try {
                await Message.create(data);
                io.to(data.roomId).emit("receive_message", data);
            } catch (err) {
                console.log("Save error:", err);
            }
        });

        // Fetch messages for room
        socket.on("fetch_messages", async (roomId) => {
            try {
                const messages = await Message.find({ roomId });
                socket.emit("previous_messages", messages);
            } catch (err) {
                console.log("Fetch error:", err);
            }
        });

        // Fetch members in room
        socket.on("fetch_members", async (roomId) => {
            try {
                const room = await Room.findOne({ id: roomId });
                if (room) {
                    socket.emit("room_members", room.members);
                }
            } catch (err) {
                console.log("Fetch members error:", err);
            }
        });

        // Remove messages of deleted room
        socket.on("remove_room_messages", async (roomId) => {
            try {
                await Message.deleteMany({ roomId });
            } catch (err) {
                console.log("Remove messages error:", err);
            }
        });

        // Disconnect user from socket
        socket.on("disconnect", async () => {
            try {
                const rooms = await Room.find({ "members.socketId": socket.id });
                for (const room of rooms) {
                    room.members = room.members.filter(
                        (m) => m.socketId !== socket.id
                    );

                    await room.save();
                    io.to(room.id).emit("room_members", room.members);
                }
            } catch (err) {
                console.log("Disconnect error:", err);
            } 
            
            authUtils.setUserOnlineStatus(socket.username, false);
            console.log(`User disconnected: ${socket.id}`);
        });
    });
};

module.exports = chatSocket;