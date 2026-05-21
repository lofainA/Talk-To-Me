const Room = require("../models/Room");
const Message = require("../models/Message");

const roomSocket = (io) => {
    io.on("connection", (socket) => {

        // Create room
        socket.on("create_room", ({ name }) => {
            const roomId = `${Date.now()}-${Math.random()}`;
            socket.join(roomId);
            Room.create({ id: roomId, name: name })
                .then(() => {
                    socket.emit("room_created", { id: roomId, name: name });
                    console.log(`Room created: ${name} (${roomId})`);
                })
                .catch((err) => {
                    console.log("Room creation error:", err);
                });
        });

        // Join room
        socket.on("join_room", async (roomName) => {
            try {
                console.log("Searching for:", roomName);
                const room = await Room.findOne({ name: roomName });

                if (!room) {
                    console.log("Room not found");
                    socket.emit("room_not_found");
                    return;
                }
                socket.join(room.id.toString()); 
                socket.emit("room_joined", { roomId: room.id.toString(), roomName: room.name });

                console.log(`${socket.id} joined room ${room.id}`);

            } catch (err) {
                console.log("Fetch error:", err);
                socket.emit("room_error");
            }
        });

        // Add member to room
        socket.on("add_member", async ({ roomId, username, socketId }) => {
            try {
                const room = await Room.findOne({ id: roomId });
                if (!room) {
                    console.log("Room not found for adding member");
                    return;
                }
                room.members.push({ username, socketId });
                await room.save();
                socket.to(roomId).emit("room_members", room.members);
            } catch (err) {
                console.log("Add member error:", err);
            }
        });

        // Leave from room
        socket.on("leave_room", async (roomId) => {
            try {
                const room = await Room.findOne({ id: roomId });
                if (!room) {
                    console.log("Room not found for removing member");
                    return;
                }
                room.members = room.members.filter(member => member.socketId !== socket.id);
                await room.save();
                socket.leave(roomId);
                socket.to(roomId).emit("room_members", room.members);
                console.log(`${socket.id} left room ${roomId}`);
            } catch (err) {
                console.log("Remove member error:", err);
            }
        });

        //Fetch all rooms
        socket.on("fetch_rooms", async () => {
            try {
                const rooms = await Room.find({});
                socket.emit("all_rooms", rooms);
            } catch (err) {
                console.log("Fetch error:", err);
            }
        });

        // Delete room when empty
        socket.on("check_empty_room", async (roomId) => {
            try {
                const room = await Room.findOne({ id: roomId });
                if (!room) {
                    console.log("Room not found for deletion");
                    return;
                }
                if (room.members.length === 0) {
                    await Room.deleteOne({ id: roomId });
                    console.log(`Room deleted: ${roomId}`);

                    socket.emit("remove_room_messages", roomId);
                }
            } catch (err) {
                console.log("Delete room error:", err);
            }
        });
    });
};

module.exports = roomSocket;
