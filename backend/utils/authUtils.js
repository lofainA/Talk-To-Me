const { set } = require("mongoose");
const User = require("../models/Users");

const authUtils = {
    setUserOnlineStatus: async (username, isOnline) => {
        try {
            await User.findOneAndUpdate({ username }, { isOnline });
        } catch (err) {
            console.log("Error updating user online status:", err);
        }
    }
};

module.exports = authUtils;