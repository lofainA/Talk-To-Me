import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
    name: "user",
    initialState: {
        socketId: "",
        username: "",
    },
    reducers: {
        setUsername: (state, action) => {
            state.username = action.payload.username;
            state.socketId = action.payload.socketId;
        },
    },
});

export const { setUsername } = userSlice.actions;
export default userSlice.reducer;