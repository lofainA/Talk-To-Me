import React, { useState, useEffect, use } from "react";
import { io } from "socket.io-client";
import { socket } from "./socket";
import { Routes, Route, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import Navbar from "./components/Navbar/Navbar";
import JoinRoom from "./pages/JoinRoom/JoinRoom";
import ChatRoom from "./pages/ChatRoom/ChatRoom";
import Login from "./pages/Login/Login";

import "./App.css";

const App = () => {

    const { roomId } = useSelector((state) => state.room);
    const { username } = useSelector((state) => state.user);
    const navigate = useNavigate();

    useEffect(() => {
        if (!socket.connected) {
            socket.connect();
        }

        return () => {
            socket.disconnect();
        };
    }, []);

    useEffect(() => {
        if(!username) {
            navigate("/");
        }
    }, []);

    return (
        <div>
            <Navbar socket={socket} />
            <Routes>
                <Route path="/" element={<Login socket={socket} />} />
                <Route path="/join" element={<JoinRoom socket={socket} />} />
                <Route path="/chat" element={<ChatRoom socket={socket} />} />
            </Routes>
        </div>
    );
}

export default App;
