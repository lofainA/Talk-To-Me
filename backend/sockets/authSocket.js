const User = require("../models/Users");

const authUtils = require("../utils/authUtils");

const authSocket = (io) => {
    io.on("connection", (socket) => {
        
        // Handle user registration
        socket.on ("register", async (data) => {
            console.log("AuthSocket: Received registration data:", data);
            try {
                const { username, password } = data;
                const existingUser = await User.findOne({ username });
                if (existingUser) {
                    socket.emit("register_response", { success: false, message: "Username already exists" });
                } else {
                    const newUser = new User({ username, password });
                    await newUser.save();
                    socket.emit("register_response", { success: true, message: "Registration successful" });
                    socket.username = username; 
                    authUtils.setUserOnlineStatus(username, true);
                }
            } catch (err) {
                console.log("Registration error:", err);
                socket.emit("register_response", { success: false, message: "An error occurred during registration" });
            }
        });

        // Handle user login
        socket.on("login", async (data) => {
            try {
                const { username, password } = data;
                const user = await User.findOne({ username });
                if(user.isOnline) {
                    socket.emit("login_response", { success: false, message: "User is already logged in" });
                    return;
                }
                if (user && user.password === password) {
                    socket.emit("login_response", { success: true, message: "Login successful" });
                    socket.username = username; 
                    authUtils.setUserOnlineStatus(username, true);
                } else {
                    socket.emit("login_response", { success: false, message: "Invalid username or password" });
                }
            } catch (err) {
                console.log("Login error:", err);
                socket.emit("login_response", { success: false, message: "An error occurred during login" });
            }
        });
    });
}

module.exports = authSocket;