import { createSlice } from "@reduxjs/toolkit";

const roomSlice = createSlice({
    name: "room",
    initialState: {
        roomId: "",
        roomName: "",
        members: [],
    },
    reducers: {
        setRoom: (state, action) => {
            state.roomId = action.payload.roomId;
            state.roomName = action.payload.roomName;
            state.members = action.payload.members || [];
        },
    },
});

export const { setRoom, addMember } = roomSlice.actions;
export default roomSlice.reducer;