import React, { useRef, useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { setRoom } from '../../features/room/roomSlice.js';
import Navbar from "../../components/Navbar/Navbar.jsx";

const ChatRoom = ({ socket }) => {
    const { roomId, roomName, members } = useSelector((state) => state.room);
    const { username } = useSelector((state) => state.user);

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([]);
    const hasJoined = useRef(false);

    const sendMessage = () => {
        if (message !== "") {
            const messageData = {
                roomId: roomId,
                roomName: roomName,
                author: username,
                message: message,
                time: new Date().toLocaleTimeString(),
            };

            socket.emit("send_message", messageData);
            setMessage("");
        }
    };

    const handleLeaveRoom = () => {
        socket.emit("leave_room", roomId);
        hasJoined.current = false;
        socket.emit("check_empty_room", roomId);

        navigate("/join");
    };

    useEffect(() => {
        if (roomId) {
            socket.emit("fetch_messages", roomId);
            socket.emit("fetch_members", roomId);
            hasJoined.current = true;
        }
    }, [roomId]);

    useEffect(() => {
        const handler = (data) => {
            setMessages((prev) => [...prev, data]);
        };

        socket.on("receive_message", handler);

        return () => {
            socket.off("receive_message", handler);
        };
    }, []);

    useEffect(() => {
        socket.on("previous_messages", (msgs) => {
            setMessages(msgs);
        });
        
        socket.on("room_members", (members) => {
            dispatch(setRoom({ roomId: roomId, roomName: roomName, members: members }));
        });

        return () => {
            socket.off("previous_messages");
            socket.off("room_members");
        };
    }, []);

    return (
        <div className="chatroom-container">
            <Navbar socket={socket} />
            <h2>{roomName}</h2>
            <p>Online: {members.length}</p>
            <ul>
                {members.map((member, index) => (
                    <li key={index}>{member.username}</li>
                ))}
            </ul>
            <input
                placeholder="Message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
            />
            <button onClick={sendMessage}>Send</button>

            <ul>
                {messages.map((msg, index) => (
                    <li key={index}>
                        {msg.author}: {msg.message}
                    </li>
                ))}
            </ul>
            <button onClick={handleLeaveRoom}>
                Leave room
            </button>
        </div>
    );
};

export default ChatRoom;