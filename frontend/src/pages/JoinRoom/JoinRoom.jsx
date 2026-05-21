import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import { setRoom, addMember } from '../../features/room/roomSlice.js';
import { useEffect } from 'react';

import "./join-room.css";

const JoinRoom = ({ socket }) => {
    const [roomId, setRoomId] = useState("");

    const [roomCreateName, setRoomCreateName] = useState("");
    const [roomName, setRoomName] = useState("");
    const [rooms, setRooms] = useState([]);

    const dispatch = useDispatch(); // used to send the state (roomId) to the store
    const navigate = useNavigate();
    const { username } = useSelector((state) => state.user);

    // Function to handle joining a room
    const handleJoinRoom = (roomName) => {
        console.log("Joining room from frontend:", roomName);
        socket.emit("join_room", roomName);
    };

    // Function to handle creating a room and joining it
    const handleCreateRoom = async () => {
        console.log("Creating room from frontend:", roomCreateName);
        socket.emit("create_room", { name: roomCreateName });
        
        const roomId = await new Promise((resolve) => {
            socket.on("room_created", ({ id }) => {
                resolve(id);
            });
        });
        setRoomId(roomId);
        handleJoinRoom(roomCreateName);
    };

    // Fetching the list of rooms when the component mounts to display
    useEffect(() => {
        socket.emit("fetch_rooms");
    }, []);

    useEffect(() => {

        // Listener to set room details in store and navigate to chat
        socket.on("room_joined", (data) => {
            socket.emit("add_member", { roomId: data.roomId, username: username, socketId: socket.id });
            dispatch(setRoom({ roomId: data.roomId, roomName: data.roomName })); 
            navigate("/chat");
        });

        // Listening for list of room from the server
        socket.on("all_rooms", (rooms) => {
            const tempRooms = [];
            for(let room of rooms) {
                tempRooms.push(room.name);
            }
            setRooms(tempRooms);
        });

        return () => {
            socket.off("room_joined");
            socket.off("all_rooms");
        }
    }, []);

    return (
        <div style={{ padding: "20px" }}>
            <h2>Create Room</h2>
            <input
                placeholder="Room Name"
                value={roomCreateName}
                onChange={(e) => setRoomCreateName(e.target.value)}
            />
            <button onClick={handleCreateRoom}>
                Create room
            </button>

            <h2>Join Room</h2>
            <input
                placeholder="Room Name"
                value={roomName}
                onChange={(e) => setRoomName(e.target.value)} 
            />
            <button onClick={() => handleJoinRoom(roomName)}>
                Join
            </button>

            <ul className='room-list'>
                {rooms.map((room, index) => (
                    <div key={index}
                         className="room-button">
                        <li key={index}>{room}</li>
                        <button onClick={() => handleJoinRoom(room)}>
                            Join room
                        </button>
                    </div>
                ))}
            </ul>
        </div>
    );
}

export default JoinRoom;